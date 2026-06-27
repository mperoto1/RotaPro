const MOCK_COORDINATES = [
  { latitude: -22.4947, longitude: -48.5581 },
  { latitude: -22.4918, longitude: -48.5572 },
  { latitude: -22.4974, longitude: -48.5529 },
  { latitude: -22.4899, longitude: -48.5608 },
  { latitude: -22.4933, longitude: -48.5621 },
  { latitude: -22.4981, longitude: -48.5564 },
];

export function getMockCoordinate(index) {
  return MOCK_COORDINATES[index % MOCK_COORDINATES.length];
}