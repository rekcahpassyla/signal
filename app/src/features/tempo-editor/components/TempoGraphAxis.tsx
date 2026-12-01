import styled from "@emotion/styled"
import { Positioned } from "@signal-app/ui"
import range from "lodash/range"
import type { FC } from "react"
import type { TempoCoordTransform } from "../entities/TempoCoordTransform"

const Container = styled(Positioned)`
  height: 100%;
  background: var(--color-background);
  pointer-events: none;
  border-right: 1px solid var(--color-divider);
  box-shadow: 0px 0px 5px 0 rgba(0, 0, 0, 0.1);
`

const Values = styled.div`
  position: relative;

  & > div {
    position: absolute;
    text-align: right;
    width: 100%;
    padding-right: 1em;
    box-sizing: border-box;
    font-size: 90%;
    margin-top: -0.5em;
  }
`

interface TempoGraphAxisProps {
  width: number
  transform: TempoCoordTransform
  offset: number
}

export const TempoGraphAxis: FC<TempoGraphAxisProps> = ({
  width,
  transform,
  offset,
}) => {
  // Keep labels readable when several automation lanes share the screen.
  const step = Math.max(
    30,
    Math.ceil((transform.maxBPM * 18) / Math.max(1, transform.height) / 30) *
      30,
  )
  return (
    <Container width={width} top={offset}>
      <Values>
        {range(step, transform.maxBPM, step).map((t) => {
          const top = Math.round(transform.getY(t))
          return (
            <Positioned top={top} key={t}>
              {t}
            </Positioned>
          )
        })}
      </Values>
    </Container>
  )
}
