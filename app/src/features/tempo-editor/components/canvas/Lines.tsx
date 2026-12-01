import { useTheme } from "@emotion/react"
import { Rectangles } from "@ryohey/webgl-react"
import type { Rect } from "@signal-app/geometry"
import Color from "color"
import type { FC } from "react"
import { colorToVec4 } from "../../../../gl/color"
import { rangeTicks } from "../../../../helpers/rangeTicks"
import { useTempoTransform } from "../../hooks/useTempoTransform"

export const Lines: FC<{ width: number; zIndex: number }> = ({
  width,
  zIndex,
}) => {
  const { transform } = useTempoTransform()
  const theme = useTheme()

  const hline = (y: number): Rect => ({
    x: 0,
    y,
    width,
    height: 1,
  })

  const rects = rangeTicks(transform.minBPM, transform.maxBPM, transform.height)
    .map((i) => transform.getY(i))
    .map(hline)
  const color = colorToVec4(Color(theme.dividerColor))

  return <Rectangles rects={rects} color={color} zIndex={zIndex} />
}
