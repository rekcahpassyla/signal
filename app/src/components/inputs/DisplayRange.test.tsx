import { fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { describe, expect, it, vi } from "vitest"
import { DisplayRangeEditor } from "./DisplayRange"

function Editor() {
  const [range, setRange] = useState({ min: 110, max: 130 })
  return (
    <>
      <DisplayRangeEditor
        value={range}
        onChange={setRange}
        defaults={{ min: 0, max: 320 }}
        limits={{ min: 0, max: 60000000 }}
        unit="BPM"
        step={0.1}
      />
      <output data-testid="range">
        {range.min}:{range.max}
      </output>
    </>
  )
}
describe("display range", () => {
  it("applies both bounds together, supports another passage, and resets", () => {
    render(<Editor />)
    fireEvent.change(screen.getByLabelText("Range minimum"), {
      target: { value: "50" },
    })
    fireEvent.change(screen.getByLabelText("Range maximum"), {
      target: { value: "70" },
    })
    expect(screen.getByTestId("range")).toHaveTextContent("110:130")
    fireEvent.click(screen.getByText("Apply"))
    expect(screen.getByTestId("range")).toHaveTextContent("50:70")
    fireEvent.change(screen.getByLabelText("Range minimum"), {
      target: { value: "110.5" },
    })
    expect(screen.getByText("Apply")).toBeDisabled()
    fireEvent.change(screen.getByLabelText("Range maximum"), {
      target: { value: "130.5" },
    })
    fireEvent.click(screen.getByText("Apply"))
    expect(screen.getByTestId("range")).toHaveTextContent("110.5:130.5")
    fireEvent.click(screen.getByText("Reset"))
    expect(screen.getByTestId("range")).toHaveTextContent("0:320")
  })
  it("rejects empty, inverted, equal, and out-of-domain bounds", () => {
    const onChange = vi.fn()
    render(
      <DisplayRangeEditor
        value={{ min: 80, max: 100 }}
        onChange={onChange}
        defaults={{ min: 0, max: 127 }}
        limits={{ min: 0, max: 127 }}
      />,
    )
    for (const [min, max] of [
      ["", "100"],
      ["101", "100"],
      ["100", "100"],
      ["-1", "100"],
      ["80", "128"],
    ]) {
      fireEvent.change(screen.getByLabelText("Range minimum"), {
        target: { value: min },
      })
      fireEvent.change(screen.getByLabelText("Range maximum"), {
        target: { value: max },
      })
      expect(screen.getByText("Apply")).toBeDisabled()
      fireEvent.submit(screen.getByRole("form"))
    }
    expect(onChange).not.toHaveBeenCalled()
  })
})
