import styled from "@emotion/styled"
import { useStore } from "jotai"
import { useContext, useMemo } from "react"
import {
  createQuantizerScope,
  QuantizerProvider,
} from "../../../hooks/useQuantizer"
import { usePianoRoll } from "../../piano-roll/hooks/usePianoRoll"
import { TempoEditorStoreContext } from "../hooks/useTempoEditor"
import { useTempoEditorKeyboardShortcut } from "../hooks/useTempoEditorKeyboardShortcut"
import { TempoGraph } from "./TempoGraph"
import { TempoGraphToolbar } from "./toolbar/TempoGraphToolbar"

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  outline: none;
  &:focus-within { box-shadow: inset 0 2px var(--color-theme); }
`

function Content({ axisWidth }: { axisWidth: number }) {
  const shortcuts = useTempoEditorKeyboardShortcut()
  const { setActivePane } = usePianoRoll()
  return (
    <Container
      {...shortcuts}
      role="region"
      aria-label="Tempo editor"
      tabIndex={0}
      onFocus={() => setActivePane("tempo")}
      onMouseDown={(e) => {
        // Canvas clicks must focus this pane before keyboard editing.
        if (
          e.target === e.currentTarget ||
          e.target instanceof HTMLCanvasElement
        ) {
          e.currentTarget.focus()
        }
      }}
    >
      <TempoGraphToolbar />
      <TempoGraph axisWidth={axisWidth} embedded />
    </Container>
  )
}

export function EmbeddedTempoEditor({ axisWidth }: { axisWidth: number }) {
  const store = useStore()
  const tempoStore = useContext(TempoEditorStoreContext)
  // Inherit the piano roll's timeline and beats. Only snapping is independent.
  const quantizerScope = useMemo(() => createQuantizerScope(store), [store])
  const linkedStore = useMemo(
    () => ({
      ...tempoStore,
      tickScrollScope: store,
      quantizerScope,
    }),
    [tempoStore, store, quantizerScope],
  )
  return (
    <TempoEditorStoreContext.Provider value={linkedStore}>
      <QuantizerProvider scope={quantizerScope} quantize={16}>
        <Content axisWidth={axisWidth} />
      </QuantizerProvider>
    </TempoEditorStoreContext.Provider>
  )
}
