// Content composition, not a physics simulation. Positions are proportions of one authored desk.
export const MATERIALS = {
  map: {
    name: "事件坐标原作",
    copy: "家、航班、毕业与公共历史，在同一组坐标里相遇。",
    chapter: "chapter-04",
    credit: "原稿配图",
  },
  chair: {
    name: "一把椅子的尺度",
    copy: "身体、材料、结构与制造，压缩在一个可以坐下的对象里。",
    chapter: "chapter-05",
    credit: "原创编辑示意 · Spark 002",
  },
  frame: {
    name: "绘图参与思考",
    copy: "位置、比例与边界，使模糊的想法变成可以调整的关系。",
    chapter: "chapter-05",
    credit: "原创编辑示意",
  },
  quote: {
    name: "一小段困惑",
    copy: "“我想让一件作品容得下一小段困惑。十分钟也好。”",
    chapter: "chapter-07",
    credit: "作者旧稿摘录 · Spark 010",
    href: "https://github.com/PseudoPau/Spark/blob/e1e98c9a48d72a69a618127729c24247a286c5eb/writings/graybox/07-strangeness-and-address.md#L3",
  },
};
// Fixed observation positions. Comparison uses four separated columns, never an overlapping pile.
export function poseFor(chapterIndex, composition = 0, compact = false) {
  const widths = { map: 40, chair: 56, frame: 52, quote: 32 };
  return Object.fromEntries(
    Object.entries(widths).map(([id, width], i) => [
      id,
      composition % 2 === 1
        ? compact
          ? [i % 2 ? 74 : 27, i < 2 ? 29 : 73, id === "map" ? 36 : 38, 0]
          : [14 + i * 24, 50, id === "map" ? 21 : 22, 0]
        : [50, 50, width, 0],
    ]),
  );
}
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
export function boundedPose(x, y, w, r) {
  return [Math.max(8, Math.min(92, x)), Math.max(18, Math.min(86, y)), w, r];
}
