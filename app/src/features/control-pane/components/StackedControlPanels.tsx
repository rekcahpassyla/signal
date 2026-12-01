import styled from "@emotion/styled"
import { useStore } from "jotai"
import { MIDIControlEventNames } from "midifile-ts"
import { useMemo, useState } from "react"
import { usePlayer } from "../../../hooks/usePlayer"
import { useTickScroll } from "../../../hooks/useTickScroll"
import { usePianoRoll } from "../../piano-roll/hooks/usePianoRoll"
import { EmbeddedTempoEditor } from "../../tempo-editor/components/EmbeddedTempoEditor"
import {
  type ControlMode,
  controlModeKey,
  defaultControlModes,
} from "../entities/ControlMode"
import {
  ControlPaneScope,
  createControlPaneScope,
} from "../hooks/useControlPane"
import { ControlName } from "./ControlName"
import ControlPane from "./ControlPane"

export type Panel = { type: "tempo" } | ControlMode
export const panelKey = (panel: Panel) =>
  panel.type === "tempo" ? "tempo" : controlModeKey(panel)
export function togglePanel(panels: Panel[], panel: Panel): Panel[] {
  const key = panelKey(panel)
  return panels.some((p) => panelKey(p) === key)
    ? panels.filter((p) => panelKey(p) !== key)
    : [...panels, panel]
}
const initialPanels: Panel[] = [
  { type: "tempo" },
  { type: "controller", controllerType: 11 },
]
const choices: Panel[] = [{ type: "tempo" }, ...defaultControlModes]
const Container = styled.div`
  height: 100%; display: flex; flex-direction: column; min-height: 0;
  background: var(--color-background);
`
const Toolbar = styled.div`
  display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 0.9rem;
  padding: 0.5rem; border-bottom: 1px solid var(--color-divider);
  font-size: 0.75rem; flex-shrink: 0;
  label { display: inline-flex; align-items: center; gap: 0.25rem; cursor: pointer; }
  input { accent-color: var(--color-theme); }
  select { background: var(--color-background); color: var(--color-text); max-width: 12rem; }
`
const Stack = styled.div`
  display: flex; flex-direction: column; flex: 1; min-height: 0;
  overflow-y: auto; overflow-x: hidden; scrollbar-width: thin;
`
const Lane = styled.section`
  flex: 1 0 192px; min-height: 192px; overflow: hidden;
  border-bottom: 1px solid var(--color-divider);
`
function ControllerPanel({
  mode,
  axisWidth,
}: {
  mode: ControlMode
  axisWidth: number
}) {
  const store = useStore()
  const scope = useMemo(() => createControlPaneScope(store), [store])
  return (
    <ControlPaneScope scope={scope} mode={mode}>
      <ControlPane axisWidth={axisWidth} fixedMode />
    </ControlPaneScope>
  )
}

export function StackedControlPanels({ axisWidth }: { axisWidth: number }) {
  const [panels, setPanels] = useState<Panel[]>(initialPanels)
  const { selectedTrackId } = usePianoRoll()
  const { autoScroll, setAutoScroll } = useTickScroll()
  const { isPlaying } = usePlayer()
  const selected = new Set(panels.map(panelKey))
  const extras = panels.filter(
    (p) => !choices.some((c) => panelKey(c) === panelKey(p)),
  )
  return (
    <Container>
      <Toolbar aria-label="Visible control panels">
        <strong>Panels</strong>
        {[...choices, ...extras].map((panel) => (
          <label key={panelKey(panel)}>
            <input
              type="checkbox"
              checked={selected.has(panelKey(panel))}
              onChange={() =>
                setPanels((previous) => togglePanel(previous, panel))
              }
            />
            {panel.type === "tempo" ? "Tempo" : <ControlName mode={panel} />}
          </label>
        ))}
        <select
          aria-label="Add MIDI controller"
          value=""
          onChange={(e) => {
            if (e.target.value !== "") {
              const controllerType = Number(e.target.value)
              setPanels((previous) => [
                ...previous,
                { type: "controller", controllerType },
              ])
            }
          }}
        >
          <option value="">More controls…</option>
          {Array.from({ length: 128 }, (_, i) => (
            <option
              key={i}
              value={i}
              disabled={selected.has(`controller-${i}`)}
            >
              CC {i}: {MIDIControlEventNames[i]}
            </option>
          ))}
        </select>
        <label title="Playback re-enables following each time it starts">
          <input
            type="checkbox"
            checked={autoScroll}
            onChange={(e) => setAutoScroll(e.target.checked)}
          />
          Follow playback{isPlaying ? " ▶" : ""}
        </label>
      </Toolbar>
      <Stack>
        {panels.map((panel) => (
          <Lane key={panelKey(panel)} aria-label={`${panelKey(panel)} panel`}>
            {panel.type === "tempo" ? (
              <EmbeddedTempoEditor axisWidth={axisWidth} />
            ) : (
              <ControllerPanel
                key={`${selectedTrackId}-${panelKey(panel)}`}
                mode={panel}
                axisWidth={axisWidth}
              />
            )}
          </Lane>
        ))}
        {panels.length === 0 && (
          <p>Select controls above to add panels below the notes.</p>
        )}
      </Stack>
    </Container>
  )
}
