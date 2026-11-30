import styled from "@emotion/styled"
import useComponentSize from "@rehooks/component-size"
import { type FC, useCallback, useEffect, useRef } from "react"
import { Layout } from "../../../Constants"
import {
  BAR_WIDTH,
  HorizontalScrollBar,
} from "../../../components/inputs/ScrollBar"
import { useTickScroll } from "../../../hooks/useTickScroll"
import { Ruler } from "../../ruler"
import { useTempoTransform } from "../hooks/useTempoTransform"
import { TempoGraphCanvas } from "./canvas/TempoGraphCanvas"
import { TempoGraphAxis } from "./TempoGraphAxis"

const Wrapper = styled.div`
  position: relative;
  flex-grow: 1;
  background: var(--color-background);
  color: var(--color-text-secondary);
`

const AXIS_WIDTH = 64

const StyledRuler = styled(Ruler)`
  position: absolute;
  left: ${AXIS_WIDTH}px;
  top: 0;
  background: var(--color-background);
  border-bottom: 1px solid var(--color-divider);
  box-sizing: border-box;
`

const StyledGraphCanvas = styled(TempoGraphCanvas)`
  position: absolute;
  top: ${Layout.rulerHeight}px;
  left: ${AXIS_WIDTH}px;
  background-color: var(--color-editor-background);
`

export const TempoGraph: FC<{ axisWidth?: number; embedded?: boolean }> = ({
  axisWidth = AXIS_WIDTH,
  embedded = false,
}) => {
  const { transform, setCanvasHeight } = useTempoTransform()
  const {
    contentWidth,
    scrollLeft: _scrollLeft,
    setCanvasWidth,
    setScrollLeftInPixels,
    setAutoScroll,
  } = useTickScroll()

  const ref = useRef(null)
  const size = useComponentSize(ref)

  const setScrollLeft = useCallback(
    (x: number) => {
      setScrollLeftInPixels(x)
      setAutoScroll(false)
    },
    [setScrollLeftInPixels, setAutoScroll],
  )

  const scrollLeft = Math.floor(_scrollLeft)

  const containerWidth = size.width
  const containerHeight = size.height

  const contentHeight = Math.max(
    0,
    containerHeight - Layout.rulerHeight - (embedded ? 0 : BAR_WIDTH),
  )

  useEffect(() => {
    if (!embedded) {
      setCanvasWidth(containerWidth)
    }
    setCanvasHeight(contentHeight)
  }, [containerWidth, contentHeight, setCanvasWidth, setCanvasHeight, embedded])

  return (
    <Wrapper ref={ref}>
      <StyledRuler style={{ left: axisWidth }} />
      <StyledGraphCanvas
        style={{ left: axisWidth }}
        width={containerWidth}
        height={contentHeight}
      />
      <TempoGraphAxis
        width={axisWidth}
        offset={Layout.rulerHeight}
        transform={transform}
      />
      {!embedded && (
        <HorizontalScrollBar
          scrollOffset={scrollLeft}
          contentLength={contentWidth}
          onScroll={setScrollLeft}
        />
      )}
    </Wrapper>
  )
}
