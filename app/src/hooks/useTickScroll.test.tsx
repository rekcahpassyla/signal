import { act, renderHook } from "@testing-library/react"
import { createStore, Provider } from "jotai"
import type { ReactNode } from "react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import {
  createTickScrollScope,
  TickScrollProvider,
  useTickScroll,
} from "./useTickScroll"

const player = vi.hoisted(() => ({ isPlaying: false, position: 0 }))
vi.mock("./usePlayer", () => ({ usePlayer: () => player }))
vi.mock("./useSong", () => ({ useSong: () => ({ endOfSong: 50000 }) }))
beforeEach(() => {
  player.isPlaying = false
  player.position = 0
})
function setup() {
  const store = createTickScrollScope(createStore())
  return renderHook(
    () => {
      const { autoScroll, scrollLeftTicks, setCanvasWidth, setAutoScroll } =
        useTickScroll()
      return { autoScroll, scrollLeftTicks, setCanvasWidth, setAutoScroll }
    },
    {
      wrapper: ({ children }: { children: ReactNode }) => (
        <Provider store={store}>
          <TickScrollProvider scope={store} minScaleX={0.15} maxScaleX={15}>
            {children}
          </TickScrollProvider>
        </Provider>
      ),
    },
  )
}
describe("playback following", () => {
  it("re-enables follow on play after manual scrolling, and follows a looping playhead", () => {
    const { result, rerender } = setup()
    act(() => {
      result.current.setCanvasWidth(1000)
      result.current.setAutoScroll(false)
    })
    player.isPlaying = true
    player.position = 8000
    rerender()
    expect(result.current.autoScroll).toBe(true)
    expect(result.current.scrollLeftTicks).toBe(8000)
    player.position = 16000
    rerender()
    expect(result.current.scrollLeftTicks).toBe(16000)
    player.position = 0
    rerender()
    expect(result.current.scrollLeftTicks).toBe(0)
  })
  it("allows temporary manual inspection but follows again on the next play", () => {
    const { result, rerender } = setup()
    act(() => result.current.setCanvasWidth(1000))
    player.isPlaying = true
    rerender()
    act(() => result.current.setAutoScroll(false))
    player.position = 8000
    rerender()
    expect(result.current.scrollLeftTicks).toBe(0)
    player.isPlaying = false
    rerender()
    player.isPlaying = true
    rerender()
    expect(result.current.scrollLeftTicks).toBe(8000)
  })
})
