// These five OSM layers store x/z pairs in metres with one decimal place.
export function forEachCityLine(city, visit) {
  for (const building of city.buildings) building[4].forEach(visit);
  for (const road of city.roads) visit(road[4]);
  for (const area of city.areas) area[1].forEach(visit);
  for (const water of city.waterLines) visit(water[1]);
  for (const rail of city.rails) visit(rail[1]);
}

export function restoreCityCoordinates(city) {
  forEachCityLine(city, points => {
    let x = 0, z = 0;
    for (let i = 0; i < points.length; i += 2) {
      x += points[i];
      z += points[i + 1];
      points[i] = x / 10;
      points[i + 1] = z / 10;
    }
  });
  return city;
}
