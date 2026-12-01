import { ValueEventType } from "@signal-app/control-editor"
import { useAtom } from "jotai"
import type { DisplayRange } from "../../../components/inputs/DisplayRange"
import { controlModeKey } from "../entities/ControlMode"
import { controlRangesAtom } from "./controlRangesAtom"
import { useControlPane } from "./useControlPane"
export function useControlRange() {
  const { controlMode: mode } = useControlPane()
  const [ranges, setRanges] = useAtom(controlRangesAtom)
  const key = controlModeKey(mode)
  const defaults =
    mode.type === "velocity"
      ? { min: 1, max: 127 }
      : ValueEventType.getDisplayValueRange(mode)
  const range = ranges[key] ?? defaults
  const rawRange =
    mode.type === "velocity"
      ? range
      : {
          min: ValueEventType.fromDisplayValue(mode, range.min),
          max: ValueEventType.fromDisplayValue(mode, range.max),
        }
  return {
    range,
    rawRange,
    defaults,
    setRange: (value: DisplayRange) =>
      setRanges((previous) => ({ ...previous, [key]: value })),
  }
}
