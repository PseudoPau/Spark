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
// x/y are the center of a material; w is its desk-relative width, r its paper rotation.
const poses = [
  {
    map: [74, 32, 32, 9],
    chair: [75, 76, 30, -12],
    frame: [21, 82, 30, 5],
    quote: [45, 75, 23, -9],
  },
  {
    map: [70, 42, 46, -9],
    chair: [24, 77, 25, 14],
    frame: [79, 83, 23, 8],
    quote: [39, 76, 24, -4],
  },
  {
    map: [81, 60, 30, 12],
    chair: [29, 79, 25, -16],
    frame: [60, 37, 42, -7],
    quote: [43, 74, 23, 6],
  },
  {
    map: [67, 51, 53, 8],
    chair: [14, 83, 20, -9],
    frame: [80, 84, 21, -8],
    quote: [37, 77, 22, -10],
  },
  {
    map: [81, 28, 25, 12],
    chair: [68, 75, 35, -10],
    frame: [26, 72, 38, 6],
    quote: [55, 65, 24, -8],
  },
  {
    map: [79, 72, 30, -14],
    chair: [20, 78, 29, -5],
    frame: [79, 30, 24, 12],
    quote: [57, 58, 31, 6],
  },
  {
    map: [79, 61, 34, 13],
    chair: [28, 81, 30, -12],
    frame: [73, 25, 22, 5],
    quote: [54, 60, 32, -8],
  },
  {
    map: [78, 35, 34, -12],
    chair: [68, 80, 27, 11],
    frame: [26, 81, 30, -8],
    quote: [48, 65, 26, 9],
  },
];
export function poseFor(chapterIndex, composition = 0) {
  const base =
    poses[((chapterIndex % poses.length) + poses.length) % poses.length];
  return Object.fromEntries(
    Object.entries(base).map(([id, p], i) => {
      const [x, y, w, r] = p;
      if (composition % 3 === 1)
        return [id, [20 + i * 20, 66 + (i % 2) * 9, w * 0.8, (i - 1.5) * 8]];
      if (composition % 3 === 2)
        return [id, [x * 0.65 + 18, y * 0.7 + 15, w * 0.88, r * -1]];
      return [id, [...p]];
    }),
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
