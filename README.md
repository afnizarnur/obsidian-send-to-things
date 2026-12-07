# Send to Things

An Obsidian plugin that sends the open to-dos in a note to [Things 3](https://culturedcode.com/things/) in one click.

Write to-dos as you normally would, then send them:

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

Each to-do carries a link back to the note in its Notes, so you can jump from Things to where it came from.

## Sending

- **Note header:** the send icon at the top right of every note.
- **Right-click** in the editor: *Send to-dos to Things*.
- **Command palette:** *Send open to-dos to Things*. Give it a hotkey in Settings → Hotkeys.
- **Ribbon:** the send icon, when the ribbon is shown.

With nothing selected it sends every open to-do in the note; select some lines to send only those.

## Rules

- Only open to-dos (`- [ ]`) are sent; ticked ones (`- [x]`) and plain bullets are skipped.
- A to-do indented under an open to-do becomes a checklist item of it; ticked ones arrive ticked. Things checklists are one level deep, so deeper levels join the same checklist.
- A to-do indented under a ticked to-do or a plain bullet is sent on its own.
- A date written as `YYYY-MM-DD` in a to-do becomes its deadline.
- Wiki links and markdown links are turned into their plain text.
- The note is never changed. Sending twice creates the to-dos twice.

## How it works

It builds a [Things URL scheme](https://culturedcode.com/things/support/articles/2803573/) `things:///json` link and opens it. No network requests, no dependencies, no settings. It needs Things 3 on the same device (macOS, iOS or iPadOS).

## Install

**With [BRAT](https://github.com/TfTHacker/obsidian42-brat):** add the beta plugin `afnizarnur/obsidian-send-to-things`.

**By hand:** download `main.js` and `manifest.json` from the [latest release](https://github.com/afnizarnur/obsidian-send-to-things/releases/latest) into `<vault>/.obsidian/plugins/send-to-things/`, or clone this repo and run `./install.sh "/path/to/vault"`. Then enable *Send to Things* in Settings → Community plugins.

## License

MIT
