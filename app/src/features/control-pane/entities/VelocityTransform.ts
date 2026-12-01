export class VelocityTransform {
  constructor(
    private readonly height: number,
    readonly minValue = 0,
    readonly maxValue = 127,
  ) {}

  get maxHeight(): number {
    return this.height
  }

  getHeight(velocity: number): number {
    return (
      Math.max(
        0,
        (velocity - this.minValue) / (this.maxValue - this.minValue),
      ) * this.height
    )
  }

  getY(velocity: number): number {
    return this.height - this.getHeight(velocity)
  }

  getVelocity(y: number): number {
    return Math.max(
      1,
      Math.round(
        this.minValue +
          Math.max(0, Math.min(1, 1 - y / Math.max(1, this.height))) *
            (this.maxValue - this.minValue),
      ),
    )
  }
}
