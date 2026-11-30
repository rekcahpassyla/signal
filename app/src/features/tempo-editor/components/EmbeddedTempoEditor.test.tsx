import { fireEvent, render, screen } from "@testing-library/react"
import { createStore, Provider } from "jotai"
import { describe, expect, it, vi } from "vitest"
import { useQuantizer } from "../../../hooks/useQuantizer"
import {
  createTickScrollScope,
  TickScrollProvider,
  useTickScroll,
} from "../../../hooks/useTickScroll"
import {
  TempoEditorStoreContext,
  useTempoTickScroll,
} from "../hooks/useTempoEditor"
import { EmbeddedTempoEditor } from "./EmbeddedTempoEditor"

vi.mock("../../../hooks/usePlayer", () => ({
  usePlayer: () => ({ position: 0 }),
}))
vi.mock("../../../hooks/useSong", () => ({
  useSong: () => ({ timebase: 480, measures: [], endOfSong: 10000 }),
}))
vi.mock("../../piano-roll/hooks/usePianoRoll", () => ({
  usePianoRoll: () => ({ setActivePane: vi.fn() }),
}))
vi.mock("../hooks/useTempoEditorKeyboardShortcut", () => ({
  useTempoEditorKeyboardShortcut: () => ({}),
}))
vi.mock("./toolbar/TempoGraphToolbar", () => ({
  TempoGraphToolbar: () => null,
}))
vi.mock("./TempoGraph", () => ({
  TempoGraph: () => {
    const { scaleX, scrollLeftTicks, setScaleX, setScrollLeftInPixels } =
      useTempoTickScroll()
    const { quantize, setQuantize } = useQuantizer()
    return (
      <>
        <output data-testid="tempo-position">
          {scaleX}:{scrollLeftTicks}
        </output>
        <output data-testid="tempo-snap">{quantize}</output>
        <button
          type="button"
          onClick={() => {
            setScaleX(3)
            setScrollLeftInPixels(90)
            setQuantize(32)
          }}
        >
          Edit tempo viewport
        </button>
      </>
    )
  },
}))

function Notes() {
  const { scaleX, scrollLeftTicks, setScaleX, setScrollLeftInPixels } =
    useTickScroll()
  const { quantize } = useQuantizer()
  return (
    <>
      <output data-testid="notes-position">
        {scaleX}:{scrollLeftTicks}
      </output>
      <output data-testid="notes-snap">{quantize}</output>
      <button
        type="button"
        onClick={() => {
          setScaleX(2)
          setScrollLeftInPixels(40)
        }}
      >
        Edit notes viewport
      </button>
      <EmbeddedTempoEditor axisWidth={64} />
    </>
  )
}

describe("notes and tempo shared timeline", () => {
  it("keeps zoom and scroll linked in both directions, with independent snapping", () => {
    const store = createTickScrollScope(createStore())
    render(
      <Provider store={store}>
        <TempoEditorStoreContext.Provider
          value={{
            tickScrollScope: createStore(),
            quantizerScope: createStore(),
            beatsScope: createStore(),
          }}
        >
          <TickScrollProvider scope={store} minScaleX={0.15} maxScaleX={15}>
            <Notes />
          </TickScrollProvider>
        </TempoEditorStoreContext.Provider>
      </Provider>,
    )
    expect(screen.getByTestId("tempo-snap")).toHaveTextContent("16")
    expect(screen.getByTestId("notes-snap")).toHaveTextContent("4")
    fireEvent.click(screen.getByText("Edit notes viewport"))
    expect(screen.getByTestId("tempo-position").textContent).toBe(
      screen.getByTestId("notes-position").textContent,
    )
    expect(screen.getByTestId("tempo-position")).toHaveTextContent("2:200")
    fireEvent.click(screen.getByText("Edit tempo viewport"))
    const [scale, tick] = (
      screen.getByTestId("notes-position").textContent ?? ""
    )
      .split(":")
      .map(Number)
    expect(scale).toBe(3)
    expect(tick).toBeCloseTo(300)
    expect(screen.getByTestId("tempo-position").textContent).toBe(
      screen.getByTestId("notes-position").textContent,
    )
    expect(screen.getByTestId("tempo-snap")).toHaveTextContent("32")
    expect(screen.getByTestId("notes-snap")).toHaveTextContent("4")
  })
})
