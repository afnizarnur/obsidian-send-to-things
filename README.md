<div align="center">
  <img src=".github/icon.svg" width="90" alt="">
  <h1>Send to Things</h1>
  <p>Send the open to-dos in an Obsidian note to Things 3 in one click.</p>
  <p><a href="https://github.com/afnizarnur/obsidian-send-to-things/releases/latest">Latest release</a> · <a href="https://culturedcode.com/things/">Things 3</a></p>
</div>

## Install

With [BRAT](https://github.com/TfTHacker/obsidian42-brat), add this beta plugin, then turn on *Send to Things* in Settings → Community plugins:

```text
afnizarnur/obsidian-send-to-things
```

**By hand:** download `main.js` and `manifest.json` from the [latest release](https://github.com/afnizarnur/obsidian-send-to-things/releases/latest) into `<vault>/.obsidian/plugins/send-to-things/`.

It needs Things 3 on the same device: Mac, iPhone or iPad.

## Use

Write to-dos the way you normally would, then press the send icon at the top right of the note.

```markdown
- [ ] Share the prototype with the content team 2026-12-08
- [ ] Prepare the workshop
	- [ ] Book the room
	- [x] Draft the agenda
- [x] Already done (not sent)
```

That sends two to-dos to your Things Inbox:

- **Share the prototype with the content team 2026-12-08**, with a deadline of 8 December 2026
- **Prepare the workshop**, with a checklist: *Book the room* and *Draft the agenda* (already ticked)

Each one links back to the note it came from.

You can also right-click in the editor, use the ribbon icon, or run *Send open to-dos to Things* from the command palette and give it a hotkey. Select some lines first to send only those.

## Rules

- Only open to-dos (`- [ ]`) are sent. Ticked ones (`- [x]`) and plain bullets are skipped.
- A to-do indented under an open to-do becomes a checklist item, and ticked ones arrive ticked. Things checklists are one level deep, so deeper levels join the same checklist.
- A to-do indented under a ticked to-do or a plain bullet is sent on its own.
- A date written as `YYYY-MM-DD` becomes the deadline.
- Wiki links and Markdown links turn into plain text.
- The note never changes. Sending twice creates the to-dos twice.

## Develop

Clone the repo and copy the plugin into a vault:

```bash
./install.sh "/path/to/vault"
```

The plugin builds a [Things link](https://culturedcode.com/things/support/articles/2803573/) (`things:///json`) and opens it. It makes no network requests and has no dependencies or settings.

## License

[MIT](LICENSE) © [Afnizar Nur Ghifari](https://afnizarnur.com)
