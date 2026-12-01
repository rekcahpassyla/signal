import styled from "@emotion/styled"
import { Toolbar } from "@signal-app/ui"
import type { FC } from "react"
import { DisplayRangeEditor } from "../../../../components/inputs/DisplayRange"
import { AutoScrollButton } from "../../../../components/Toolbar/AutoScrollButton"
import { QuantizeSelector } from "../../../../components/Toolbar/QuantizeSelector/QuantizeSelector"
import { Localized } from "../../../../localize/useLocalization"
import { defaultTempoRange, useTempoRange } from "../../hooks/useTempoTransform"
import { TempoGraphToolSelector } from "./TempoGraphToolSelector"

const Title = styled.span`
  font-weight: bold;
  margin-right: 2em;
  font-size: 1rem;
  margin-left: 0.5rem;
`

const FlexibleSpacer = styled.div`
  flex-grow: 1;
`

export const TempoGraphToolbar: FC = () => {
  const [range, setRange] = useTempoRange()
  return (
    <>
      <Toolbar>
        <Title>
          <Localized name="tempo" />
        </Title>

        <FlexibleSpacer />

        <TempoGraphToolSelector />

        <QuantizeSelector />

        <AutoScrollButton />
      </Toolbar>
      <DisplayRangeEditor
        value={range}
        onChange={setRange}
        defaults={defaultTempoRange}
        limits={{ min: 0, max: 60000000 }}
        unit="BPM"
        step={0.1}
      />
    </>
  )
}
