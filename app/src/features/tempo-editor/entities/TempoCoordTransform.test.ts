import { describe, expect, it } from "vitest"
import { TickTransform } from "../../../entities/transform/TickTransform"
import { rangeTicks } from "../../../helpers/rangeTicks"
import { TempoCoordTransform } from "./TempoCoordTransform"

describe("tempo display zoom", () => {
  it.each([
    [110, 130],
    [50, 70],
  ])("maps %s–%s BPM to the full drawing area without changing time", (min, max) => {
    const transform = new TempoCoordTransform(
      new TickTransform(2),
      200,
      max,
      min,
    )
    expect(transform.getY(max)).toBe(0)
    expect(transform.getY(min)).toBe(200)
    expect(transform.getY((min + max) / 2)).toBe(100)
    expect(transform.getBPM(100)).toBe((min + max) / 2)
    expect(transform.getBPM(transform.getY(min + 0.25))).toBeCloseTo(min + 0.25)
    expect(transform.getDeltaBPM(10)).toBe(-1)
    expect(transform.getY(max + 10)).toBeLessThan(0)
    expect(transform.fromPosition({ x: 960, y: 100 })).toEqual({
      tick: 480,
      bpm: (min + max) / 2,
    })
    const labels = rangeTicks(min, max, 200)
    expect(labels.length).toBeGreaterThan(2)
    expect(labels.every((value) => value >= min && value <= max)).toBe(true)
  })
})
