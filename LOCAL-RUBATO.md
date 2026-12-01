# Signal: notes and controls together

This fork adds a **Notes + Controls** tab (Cmd+4 on Mac, Ctrl+4 elsewhere).
The piano roll sits above a stack of selectable control panels, sharing horizontal
scroll, zoom and playback position. Tempo and Expression are visible initially.
Use the Panels checkboxes to append or remove Velocity, Pitch Bend, Volume,
Pan, Hold Pedal and Modulation. More controls offers all 128 MIDI CCs.
Extra panels appear at the bottom; scroll vertically when the stack grows.
Drag the divider to change how much space the notes and panels receive.
Playback automatically re-enables Follow playback each time it starts.
You can temporarily turn following off or scroll manually while playing.
The original Piano Roll, Arrange and Tempo tabs remain available.

## Run the copy already prepared on this Mac

Double-click `Start Signal.command` in Finder, or run:

```bash
cd ~/github.com/rekcahpassyla/signal
./"Start Signal.command"
```

Open http://127.0.0.1:3001/edit.html in Chrome, Firefox or Safari.
Keep the Terminal window open; press Ctrl+C there to stop the server.
This launcher uses Python 3 and the production build already generated in `dist`.
If port 3001 is occupied, run `PORT=3002 ./"Start Signal.command"` instead.

## Install from the fork on another machine

Install Node.js **24.x**, then install the pinned package manager:

```bash
npm install --global pnpm@10.34.5
mkdir -p ~/github.com/rekcahpassyla
git clone --branch codex/notes-tempo-split https://github.com/rekcahpassyla/signal.git ~/github.com/rekcahpassyla/signal
cd ~/github.com/rekcahpassyla/signal
pnpm install --frozen-lockfile
pnpm build
pnpm --dir app dev
```

Open http://localhost:3000/edit. The initial build is required for internal
packages. After editing source files, the development server updates automatically.
To update the production copy used by the launcher, run `pnpm build` again.

No Firebase account or `.env` is required for local MIDI editing. Cloud login,
publishing and cloud storage require your own Firebase setup; use local Open and
Save/Download instead. The default instrument sounds load from the internet.
If the initialisation message asks you to enable audio, click it or press a key.

## Adjust the vertical display range

Each Tempo, Expression, Velocity and controller panel has a **Range** row.
Enter the minimum and maximum, then click **Apply** (or press Enter).
For example, use **110 to 130 BPM** for a passage around 120, then switch to
**50 to 70 BPM** for a slower passage. Decimal BPM limits are supported.
**Reset** restores the full default display range. Each control panel is independent.
These are view settings: existing MIDI values are unchanged, and values outside
the range remain in the file but are outside the visible graph. Drawing and dragging
use the enlarged scale. The range stays fixed during playback until you change it.

## Add rubato

1. Open a `.mid` file using **File → Open**, or drag it into the editor.
2. Choose **Notes + Controls**. Select the track whose notes you want to follow.
3. In the lower toolbar, use the pencil and set the tempo grid to **16** for
   sixteenth notes, **32** for thirty-second notes, or a finer value. The musical
   note button toggles snapping. This setting is independent of note snapping.
4. Draw tempo changes directly beneath the relevant notes. The graph defaults
   to sixteenth-note snapping in the combined view.
5. Use the shared bottom scrollbar and its +/- zoom buttons. Drag the divider
   above the Tempo toolbar to resize the panels.
6. Click a pane before using its editing shortcuts. Space plays/pauses;
   Cmd/Ctrl+Z undoes edits. Save/download a MIDI copy when finished.

Tempo changes affect all tracks. The regular Piano Roll tab still provides
velocity/controller editing below the notes.

## Validation

```bash
pnpm --dir app test
pnpm --dir app typecheck
pnpm --filter @signal-app/tempo-editor test
pnpm build
```

Regression tests cover shared scroll/zoom, independent snapping and panel selections,
panel ordering, and playback following. Browser checks cover note creation, sub-beat tempo points,
shared zoom and divider resizing.
