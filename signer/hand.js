// 手勢骨架：frames 的每一格是 [手腕x, 手腕y, 20 個關節的 x,y…]，手腕以肩寬為單位，關節以手掌大小為單位。
export const BONES = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
const mix = (a, b, t) => a + (b - a) * t;
/** t 為 0–1，回傳這一刻的 21 個點（單位：肩寬，原點在兩肩中間）。 */
export function pose(frames, t, palm = .34) {
  const x = Math.min(.9999, Math.max(0, t)) * (frames.length - 1), a = frames[x | 0], b = frames[Math.min(frames.length - 1, (x | 0) + 1)], k = x % 1, v = i => mix(a[i], b[i], k);
  const points = [[v(0), v(1)]];
  for (let i = 0; i < 20; i++) points.push([v(0) + v(2 + i * 2) * palm, v(1) + v(3 + i * 2) * palm]);
  return points;
}
export function drawHand(c, points, { bone, joint, width, bones = 1 }) {
  c.lineCap = c.lineJoin = 'round'; c.lineWidth = width; c.strokeStyle = bone; c.globalAlpha = bones;
  for (const [a, b] of BONES) { c.beginPath(); c.moveTo(...points[a]); c.lineTo(...points[b]); c.stroke(); }
  c.globalAlpha = 1; c.fillStyle = joint;
  for (const [n, p] of points.entries()) { c.beginPath(); c.arc(p[0], p[1], width * (n ? 1.05 : 1.6), 0, 7); c.fill(); }
}
/** 頭和肩膀的線稿，x、y 是兩肩中間，u 是肩寬。 */
export function drawBody(c, x, y, u, color, width, fill) {
  c.lineWidth = width; c.strokeStyle = color; c.lineCap = c.lineJoin = 'round';
  c.beginPath(); c.moveTo(x - u * .72, y + u * 1.1); c.bezierCurveTo(x - u * .72, y + u * .2, x - u * .5, y + u * .02, x - u * .17, y - u * .05); c.lineTo(x - u * .13, y - u * .2); c.lineTo(x + u * .13, y - u * .2); c.lineTo(x + u * .17, y - u * .05); c.bezierCurveTo(x + u * .5, y + u * .02, x + u * .72, y + u * .2, x + u * .72, y + u * 1.1);
  if (fill) { c.fillStyle = fill; c.fill(); } c.stroke();
  c.beginPath(); c.ellipse(x, y - u * .5, u * .25, u * .32, 0, 0, 7); if (fill) c.fill(); c.stroke();
}
/** 肩膀到手腕的手臂；手肘沒有錄到，用示意的弧線帶過。 */
export function drawArm(c, wrist, x, y, u, color, width) {
  const side = wrist[0] < 0 ? -1 : 1; c.lineWidth = width; c.strokeStyle = color; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + side * u * .56, y + u * .2);
  c.quadraticCurveTo(x + u * (wrist[0] * .75 + side * .32), y + u * (Math.max(wrist[1], -.2) + .75), x + wrist[0] * u, y + wrist[1] * u); c.stroke();
}
/** 整個人比手勢。hands 是一或兩隻手的 frames。 */
export function drawPerson(c, hands, t, x, y, u, colors) {
  drawBody(c, x, y, u, colors.body, u * .018, colors.fill);
  for (const frames of hands) drawArm(c, pose(frames, t)[0], x, y, u, colors.body, u * .018);
  for (const frames of hands) drawHand(c, pose(frames, t).map(p => [x + p[0] * u, y + p[1] * u]), { bone: colors.bone, joint: colors.joint, width: u * .021 });
}
