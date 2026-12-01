import { fireEvent, render, screen } from "@testing-library/react"
import { createStore, Provider } from "jotai"
import { describe, expect, it } from "vitest"
import {
  ControlPaneScope,
  createControlPaneScope,
  useControlPane,
} from "./useControlPane"

import { useControlRange } from "./useControlRange"

function Probe({ name }: { name: string }) {
  const {
    controlMode,
    selectedEventIds,
    setSelectedEventIds,
    controlPencilMode,
    setControlPencilMode,
  } = useControlPane()
  const { range, setRange } = useControlRange()
  return (
    <div>
      <output data-testid={name}>
        {JSON.stringify({
          controlMode,
          selectedEventIds,
          controlPencilMode,
          range,
        })}
      </output>
      <button
        type="button"
        onClick={() => {
          setSelectedEventIds([42])
          setControlPencilMode("curve")
          setRange({ min: 80, max: 100 })
        }}
      >
        Edit {name}
      </button>
    </div>
  )
}
describe("stacked panel state", () => {
  it("keeps a panel's selected events and drawing tool independent of its neighbours", () => {
    const store = createStore()
    render(
      <Provider store={store}>
        <ControlPaneScope
          scope={createControlPaneScope(store)}
          mode={{ type: "controller", controllerType: 7 }}
        >
          <Probe name="volume" />
        </ControlPaneScope>
        <ControlPaneScope
          scope={createControlPaneScope(store)}
          mode={{ type: "pitchBend" }}
        >
          <Probe name="pitch" />
        </ControlPaneScope>
      </Provider>,
    )
    const before = screen.getByTestId("pitch").textContent
    fireEvent.click(screen.getByText("Edit volume"))
    expect(screen.getByTestId("pitch").textContent).toBe(before)
    expect(screen.getByTestId("volume")).toHaveTextContent(
      '"selectedEventIds":[42]',
    )
    expect(screen.getByTestId("volume")).toHaveTextContent(
      '"controlPencilMode":"curve"',
    )
    expect(screen.getByTestId("volume")).toHaveTextContent(
      '"range":{"min":80,"max":100}',
    )
    expect(screen.getByTestId("pitch")).toHaveTextContent('"type":"pitchBend"')
  })
})
