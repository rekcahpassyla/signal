# Signal: notes and tempo together

This fork adds a **Notes + Tempo** tab (Cmd+4 on Mac, Ctrl+4 elsewhere).
The piano roll sits above the tempo graph, sharing the same horizontal scroll,
zoom, playback position and bar lines. Drag the divider to change their heights.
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

## Add rubato

1. Open a `.mid` file using **File → Open**, or drag it into the editor.
2. Choose **Notes + Tempo**. Select the track whose notes you want to follow.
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

The additional regression test checks bidirectional shared scroll/zoom and
independent snapping. Browser checks cover note creation, sub-beat tempo points,
shared zoom and divider resizing.
