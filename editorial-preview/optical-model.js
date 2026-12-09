// Fixed ten-sector content selection, independent of page layout.
export const normalize = (angle) => ((angle % 360) + 360) % 360;
export function sectorAtAngle(angle, count) {
  return (
    ((Math.round((-normalize(angle) / 360) * count) % count) + count) % count
  );
}
export function rotationForSector(current, index, count, turns = 0) {
  const target = normalize((-index / count) * 360);
  let delta = normalize(target - normalize(current));
  if (!turns && delta > 180) delta -= 360;
  return current + delta + 360 * turns;
}
