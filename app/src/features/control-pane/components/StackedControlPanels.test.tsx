import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { StackedControlPanels } from "./StackedControlPanels"

vi.mock("../../../hooks/usePlayer", () => ({
  usePlayer: () => ({ isPlaying: false }),
}))
vi.mock("../../../hooks/useTickScroll", () => ({
  useTickScroll: () => ({ autoScroll: true, setAutoScroll: vi.fn() }),
}))
vi.mock("../../piano-roll/hooks/usePianoRoll", () => ({
  usePianoRoll: () => ({ selectedTrackId: 1 }),
}))
vi.mock("../../tempo-editor/components/EmbeddedTempoEditor", () => ({
  EmbeddedTempoEditor: () => <div>Tempo graph</div>,
}))
vi.mock("./ControlName", () => ({
  ControlName: ({
    mode,
  }: {
    mode: { type: string; controllerType?: number }
  }) => (
    <>{mode.type === "controller" ? `CC ${mode.controllerType}` : mode.type}</>
  ),
}))
vi.mock("./ControlPane", () => ({ default: () => <div>Control graph</div> }))
describe("panel selection", () => {
  it("appends selected panels and removes only the unchecked panel", () => {
    render(<StackedControlPanels axisWidth={64} />)
    const names = () =>
      screen.getAllByRole("region").map((el) => el.getAttribute("aria-label"))
    expect(names()).toEqual(["tempo panel", "controller-11 panel"])
    fireEvent.click(screen.getByLabelText("pitchBend"))
    expect(names()).toEqual([
      "tempo panel",
      "controller-11 panel",
      "pitchBend panel",
    ])
    fireEvent.click(screen.getByLabelText("CC 11"))
    expect(names()).toEqual(["tempo panel", "pitchBend panel"])
    fireEvent.click(screen.getByLabelText("CC 11"))
    expect(names()).toEqual([
      "tempo panel",
      "pitchBend panel",
      "controller-11 panel",
    ])
    fireEvent.change(screen.getByLabelText("Add MIDI controller"), {
      target: { value: "74" },
    })
    expect(names()).toEqual([
      "tempo panel",
      "pitchBend panel",
      "controller-11 panel",
      "controller-74 panel",
    ])
    fireEvent.click(screen.getByLabelText("CC 74"))
    expect(names()).toEqual([
      "tempo panel",
      "pitchBend panel",
      "controller-11 panel",
    ])
  })
})
