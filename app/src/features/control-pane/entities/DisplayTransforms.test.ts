import { describe, expect, it } from "vitest"
import { TickTransform } from "../../../entities/transform/TickTransform"
import { ControlCoordTransform } from "./ControlCoordTransform"
import { VelocityTransform } from "./VelocityTransform"

describe("controller display zoom", () => {
  it("uses the chosen offset and span for drawing and inverse editing", () => {
    const transform = new ControlCoordTransform(
      new TickTransform(1),
      100,
      204,
      2,
      80,
    )
    expect(transform.getY(100)).toBe(2)
    expect(transform.getY(80)).toBe(202)
    expect(transform.getY(90)).toBe(102)
    expect(transform.getValue(102)).toBe(90)
    expect(transform.getValue(2)).toBe(100)
    expect(transform.getValue(202)).toBe(80)
    expect(transform.getY(127)).toBeLessThan(0)
  })
  it("zooms velocity bars and clamps painting to the displayed interval", () => {
    const transform = new VelocityTransform(200, 80, 100)
    expect(transform.getY(90)).toBe(100)
    expect(transform.getHeight(90)).toBe(100)
    expect(transform.getHeight(40)).toBe(0)
    expect(transform.getVelocity(100)).toBe(90)
    expect(transform.getVelocity(-10)).toBe(100)
    expect(transform.getVelocity(210)).toBe(80)
  })
})
