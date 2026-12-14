/** Runway designator to its heading in degrees: "21" -> 210, "03L" -> 30. */
export const getRunwayHeading = (designator: string) => Number.parseInt(designator, 10) * 10
