// Kiểm thử nhanh các hàm tính bằng đúng các bài đã giải trong buổi học. Chạy: node test.js
const c = require('./calc.js');
const near = (a, b, tol = 0.05) => Math.abs(a - b) <= tol;
const assert = (ok, msg) => { if (!ok) throw new Error('SAI: ' + msg); };

assert(c.ohm(12, null, 4).I === 3, 'Ôm 12V/4Ω');
assert(c.colorCode(2, 2, 10) === 220, 'đỏ đỏ nâu');
assert(near(c.rectifier('bridge', 10, 50, 1, 0).Vpo, 12.7), 'cầu 10V đỉnh');
assert(near(c.rectifier('half', 12, 50, 1, 0).Vdc, 5.2), 'nửa kỳ 12V DC');
assert(near(c.rectifier('bridge', 6, 50, 1, 0).Vdc, 4.5), 'cầu 6V DC');
assert(near(c.rectifier('bridge', 9, 50, 1000, 1e6).Vdc, 11.3), 'cầu 9V có tụ lớn');
const r = c.rectifier('bridge', 12, 50, 1, 1000);
assert(near(r.Vr, 0.16, 0.01), 'gợn cầu 1000µF');
assert(near(c.rectifier('half', 10.7 / Math.SQRT2, 50, 1, 100).Vr, 2), 'gợn nửa kỳ 2V');
assert(near(c.zener(15, 10, 0.25, 1).Iz, 10), 'Zener 10mA');
const z = c.zener(12, 6, 0.2, 0.1);
assert(!z.on && near(z.Vout, 4), 'Zener tắt 4V');
assert(near(c.zener(10, 5, 0.1, 0.05).Vout, 3.33), 'Zener tắt 3,3V');
assert(near(c.bjt(3, 230, 200, 10, 2).VCE, 6), 'BJT 6V');
assert(c.bjt(5, 10, 100, 10, 1).region === 'bão hòa', 'BJT bão hòa');
const b = c.bjt(5, 100, 100, 12, 2);
assert(b.region === 'khuếch đại' && near(b.VCE, 3.4), 'BJT 3,4V');
assert(near(c.jfet(10, -4, -2), 2.5), 'JFET 2,5mA');
assert(near(c.jfet(8, -4, -1), 4.5), 'JFET 4,5mA');
assert(c.emosfet(0.5, 2, 1.5) === 0, 'MOSFET tắt');
console.log('Tất cả bài kiểm thử đều đúng ✓');
