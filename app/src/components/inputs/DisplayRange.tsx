import styled from "@emotion/styled"
import { useEffect, useState } from "react"

export type DisplayRange = { min: number; max: number }
const Form = styled.form`
  display: flex; align-items: center; gap: 0.35rem;
  box-sizing: border-box; height: 32px; flex-shrink: 0;
  padding: 0 0.5rem; font-size: 0.75rem;
  border-bottom: 1px solid var(--color-divider);
  input { width: 4.5rem; min-width: 0; }
  input, button { background: var(--color-background); color: var(--color-text);
    border: 1px solid var(--color-divider); border-radius: 3px; font: inherit; }
  button { cursor: pointer; }
`
export function DisplayRangeEditor({
  value,
  onChange,
  defaults,
  limits,
  unit = "",
  step = 1,
}: {
  value: DisplayRange
  onChange: (range: DisplayRange) => void
  defaults: DisplayRange
  limits: DisplayRange
  unit?: string
  step?: number
}) {
  const [min, setMin] = useState(String(value.min))
  const [max, setMax] = useState(String(value.max))
  useEffect(() => {
    setMin(String(value.min))
    setMax(String(value.max))
  }, [value.min, value.max])
  const valid =
    min.trim() !== "" &&
    max.trim() !== "" &&
    Number.isFinite(Number(min)) &&
    Number.isFinite(Number(max)) &&
    Number(min) >= limits.min &&
    Number(max) <= limits.max &&
    Number(min) < Number(max)
  return (
    <Form
      aria-label="Display range"
      title="Zoom the vertical display without changing MIDI values"
      onKeyDown={(e) => e.stopPropagation()}
      onSubmit={(e) => {
        e.preventDefault()
        if (valid) {
          onChange({ min: Number(min), max: Number(max) })
        }
      }}
    >
      <span>Range</span>
      <input
        aria-label="Range minimum"
        type="number"
        min={limits.min}
        max={limits.max}
        step={step}
        required
        value={min}
        onChange={(e) => setMin(e.target.value)}
      />
      <span>to</span>
      <input
        aria-label="Range maximum"
        type="number"
        min={limits.min}
        max={limits.max}
        step={step}
        required
        value={max}
        onChange={(e) => setMax(e.target.value)}
      />
      {unit && <span>{unit}</span>}
      <button type="submit" disabled={!valid}>
        Apply
      </button>
      <button
        type="button"
        onClick={() => {
          setMin(String(defaults.min))
          setMax(String(defaults.max))
          onChange(defaults)
        }}
      >
        Reset
      </button>
    </Form>
  )
}
