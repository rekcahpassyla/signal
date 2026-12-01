import { ValueEventType } from "@signal-app/control-editor"
import type { Size } from "@signal-app/geometry"
import React, { type FC, useMemo } from "react"
import { useControlRange } from "../../hooks/useControlRange"
import LineGraphControl from "../LineGraph/LineGraph"

export type ValueEventGraphProps = Size & {
  type: ValueEventType
  axisWidth: number
}

const labelFormatterForType =
  (type: ValueEventType) =>
  (v: number): string =>
    ValueEventType.toDisplayValue(type, v).toString()

export const ValueEventGraph: FC<ValueEventGraphProps> = React.memo(
  ({ width, height, type, axisWidth }) => {
    const {
      rawRange: { min, max },
    } = useControlRange()
    const axis = [
      ...new Set(
        Array.from({ length: 5 }, (_, i) =>
          Math.round(min + ((max - min) * i) / 4),
        ),
      ),
    ]
    const labelFormatter = useMemo(() => labelFormatterForType(type), [type])

    return (
      <LineGraphControl
        width={width}
        height={height}
        maxValue={max}
        minValue={min}
        axis={axis}
        axisWidth={axisWidth}
        axisLabelFormatter={labelFormatter}
      />
    )
  },
)
