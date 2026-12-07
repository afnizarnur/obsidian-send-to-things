// Send to Things: sends open `- [ ]` to-dos from the current note (or the
// selected lines) to Things 3 through its URL scheme (things:///json).
// Each to-do gets a link back to the note; an ISO date in the line
// (YYYY-MM-DD) becomes its deadline. To-dos indented under an open to-do
// become checklist items of it (ticked ones arrive ticked). Nothing in the
// note is changed.
const { Plugin, Notice, MarkdownView } = require("obsidian");

const TASK = /^(\s*)[-*+] \[(.)\] (.+)$/;
const LIST = /^(\s*)[-*+] /;
const ISO_DATE = /\b(\d{4}-\d{2}-\d{2})\b/;

function cleanTitle(text) {
  return text
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2") // [[note|alias]] -> alias
    .replace(/\[\[([^\]]+)\]\]/g, "$1")             // [[note]] -> note
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")        // [text](url) -> text
    .trim();
}

function plural(n, word) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function indentWidth(ws) {
  return ws.replace(/\t/g, "    ").length;
}

// Lines -> Things JSON to-dos. A list line's parent is the nearest earlier
// list line with less indent; a task whose top-level ancestor chain reaches
// an open to-do goes into that to-do's checklist.
function buildTodos(text, back) {
  const todos = [];
  const stack = []; // { indent, todo } for open list ancestors; todo is null for non-task lines
  for (const line of text.split("\n")) {
    const list = line.match(LIST);
    if (!list) continue;
    const indent = indentWidth(list[1]);
    while (stack.length && stack[stack.length - 1].indent >= indent) stack.pop();
    const owner = stack.find((s) => s.todo); // outermost open to-do above this line
    const m = line.match(TASK);
    let todo = null;
    if (m) {
      const title = cleanTitle(m[3]);
      const open = m[2] === " ";
      if (title && owner) {
        owner.todo.attributes["checklist-items"].push({
          type: "checklist-item",
          attributes: { title, completed: !open },
        });
      } else if (title && open) {
        todo = { type: "to-do", attributes: { title, notes: back, "checklist-items": [] } };
        const d = title.match(ISO_DATE);
        if (d) todo.attributes.deadline = d[1];
        todos.push(todo);
      }
    }
    stack.push({ indent, todo });
  }
  for (const t of todos) if (!t.attributes["checklist-items"].length) delete t.attributes["checklist-items"];
  return todos;
}

module.exports = class SendToThings extends Plugin {
  onload() {
    this.addRibbonIcon("send", "Send to-dos to Things", () => this.send());
    this.addCommand({
      id: "send-todos",
      name: "Send open to-dos to Things (selection, or the whole note)",
      editorCallback: (editor, view) => this.send(editor, view),
    });
    this.registerEvent(
      this.app.workspace.on("editor-menu", (menu, editor, view) => {
        menu.addItem((item) =>
          item.setTitle("Send to-dos to Things").setIcon("send").onClick(() => this.send(editor, view))
        );
      })
    );
    // A send button in each note's header, since the ribbon may be hidden.
    this.withButton = new WeakSet();
    const addButtons = () =>
      this.app.workspace.getLeavesOfType("markdown").forEach((leaf) => {
        const view = leaf.view;
        if (!(view instanceof MarkdownView) || this.withButton.has(view)) return;
        this.withButton.add(view);
        const el = view.addAction("send", "Send to-dos to Things", () => this.send(view.editor, view));
        this.register(() => el.remove());
      });
    this.app.workspace.onLayoutReady(addButtons);
    this.registerEvent(this.app.workspace.on("layout-change", addButtons));
  }

  send(editor, view) {
    view = view || this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view || !view.file) {
      new Notice("Open a note first.");
      return;
    }
    editor = editor || view.editor;
    const selected = editor.somethingSelected();
    const text = selected ? editor.getSelection() : editor.getValue();
    const back = `obsidian://open?vault=${encodeURIComponent(this.app.vault.getName())}&file=${encodeURIComponent(view.file.path)}`;
    const todos = buildTodos(text, back);

    if (todos.length === 0) {
      new Notice(selected ? "No open to-dos in the selection." : "No open to-dos in this note.");
      return;
    }
    window.open("things:///json?reveal=true&data=" + encodeURIComponent(JSON.stringify(todos)));
    const items = todos.reduce((n, t) => n + (t.attributes["checklist-items"] || []).length, 0);
    let message = `Sent ${plural(todos.length, "to-do")} to Things`;
    if (items) message += ` (with ${plural(items, "checklist item")})`;
    new Notice(message + ".");
  }
};
