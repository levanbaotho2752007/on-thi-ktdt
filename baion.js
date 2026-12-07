// ===== Ngân hàng bài ôn: sơ đồ mạch + lời giải từng bước =====
// Mỗi bài chỉ khai báo dạng (type), số liệu (p) và đại lượng cần tìm (ask).
// Lời giải và đáp số do các hàm giải bên dưới tự sinh từ calc.js → số trong lời giải luôn khớp đáp án.
// Đơn vị nội bộ: V, kΩ, mA, µF, Hz (mA × kΩ = V).

// Định dạng số kiểu Việt Nam (dấu phẩy thập phân)
const fm = (x, d = 2) => Number.isFinite(x) ? (+x.toFixed(d)).toLocaleString('vi-VN', { maximumFractionDigits: d }) : '—';
// Ghi điện trở kΩ cho đẹp: < 1kΩ thì đổi ra Ω
const fr = k => k < 1 ? fm(k * 1000, 1) + 'Ω' : fm(k, 2) + 'kΩ';

// ---------- Vẽ sơ đồ ----------
// seg(): vẽ một linh kiện nằm giữa đoạn dây từ (x1,y1) đến (x2,y2), tự xoay theo hướng đoạn dây.
// kind: 'R' điện trở, 'D' diode (anode ở đầu 1), 'Z' Zener, 'C' tụ, 'B' pin (cực + ở đầu 1), 'AC' nguồn xoay chiều
function seg(x1, y1, x2, y2, kind, label, lx = 0, ly = 0) {
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const sym = {
    R: '<path d="M-20 0l4-8 8 16 8-16 8 16 8-16 4 8" fill="none"/>',
    D: '<path d="M-10-10V10L10 0Z" fill="currentColor"/><path d="M10-10V10"/>',
    Z: '<path d="M-10-10V10L10 0Z" fill="currentColor"/><path d="M14-12 10-10V10L6 12" fill="none"/>',
    C: '<path d="M-4-13V13M4-13V13"/>',
    B: '<path d="M-3-15V15M4-8V8" stroke-width="3"/><text x="-12" y="-14" font-size="13" stroke="none" fill="currentColor">+</text>',
    AC: '<circle r="14" fill="var(--bg)"/><path d="M-8 0q4-9 8 0t8 0" fill="none"/>',
  }[kind];
  const gap = kind === 'C' ? 4 : kind === 'B' ? 3 : 0; // tụ và pin cần hở dây ở giữa
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`
    + `<g transform="translate(${cx} ${cy}) rotate(${a})"><rect x="${kind === 'R' ? -21 : -gap - 1}" y="-3" width="${kind === 'R' ? 42 : gap * 2 + 2}" height="6" fill="var(--bg)" stroke="none"/>${sym}</g>`
    + (label ? `<text x="${cx + lx}" y="${cy + ly}" class="lb">${label}</text>` : '');
}
const wire = pts => `<polyline points="${pts}" fill="none"/>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="currentColor"/>`;
const svg = (body, h = 220) => `<svg viewBox="0 0 400 ${h}" class="sch" role="img" stroke="currentColor" stroke-width="2">${body}</svg>`;

// Ký hiệu BJT NPN, tâm (x,y): B bên trái, C trên, E dưới (mũi tên chĩa ra)
const npn = (x, y) => `<circle cx="${x + 2}" cy="${y}" r="26" fill="none"/><path d="M${x - 8} ${y - 14}V${y + 14}" stroke-width="3"/>`
  + `<path d="M${x - 8} ${y - 6}L${x + 10} ${y - 18}V${y - 40}M${x - 8} ${y + 6}L${x + 10} ${y + 18}V${y + 40}" fill="none"/>`
  + `<path d="M${x + 10} ${y + 18}l-10-1 5-7z" fill="currentColor"/>`
  + `<text x="${x + 16}" y="${y - 22}" class="lb">C</text><text x="${x + 16}" y="${y + 30}" class="lb">E</text><text x="${x - 24}" y="${y - 6}" class="lb">B</text>`;

// Ký hiệu FET kênh N, tâm (x,y). mos=true: E-MOSFET (kênh đứt nét, cổng cách điện)
const fet = (x, y, mos) => (mos
  ? `<path d="M${x - 14} ${y - 16}V${y + 16}M${x - 6} ${y - 18}v8M${x - 6} ${y - 4}v8M${x - 6} ${y + 10}v8" stroke-width="3"/><path d="M${x - 6} ${y - 14}H${x + 12}V${y - 40}M${x - 6} ${y + 14}H${x + 12}V${y + 40}M${x - 6} ${y}H${x + 12}V${y + 14}" fill="none"/><path d="M${x - 6} ${y}l8-4v8z" fill="currentColor"/><path d="M${x - 40} ${y + 14}H${x - 14}" />`
  : `<path d="M${x - 6} ${y - 18}V${y + 18}" stroke-width="3"/><path d="M${x - 6} ${y - 12}H${x + 12}V${y - 40}M${x - 6} ${y + 12}H${x + 12}V${y + 40}M${x - 40} ${y + 12}H${x - 6}" fill="none"/><path d="M${x - 6} ${y + 12}l-9-4v8z" fill="currentColor"/>`)
  + `<text x="${x + 18}" y="${y - 24}" class="lb">D</text><text x="${x + 18}" y="${y + 34}" class="lb">S</text><text x="${x - 44}" y="${y + 4}" class="lb">G</text>`;

const DIAG = {
  // Pin – điện trở mắc thành vòng kín
  ohm: p => svg(seg(60, 50, 60, 160, 'B', p.V != null ? fm(p.V) + 'V' : 'V = ?', -50, 4)
    + wire('60,50 300,50') + seg(300, 50, 300, 160, 'R', p.R != null ? 'R = ' + fr(p.R) : 'R = ?', 14, 4) + wire('300,160 60,160')
    + `<text x="150" y="40" class="lb">I ${p.I != null ? '= ' + fm(p.I) + 'mA' : '= ?'} →</text>`, 200),
  // Điện trở 4 vạch màu
  color: p => { const C = ['#000', '#7b3f00', '#e00', '#f80', '#fd0', '#0a0', '#06f', '#80f', '#888', '#fff'];
    const m = p.mul >= 1 ? C[Math.round(Math.log10(p.mul))] : p.mul === 0.1 ? '#c9a227' : '#bbb';
    return svg(`<line x1="40" y1="70" x2="360" y2="70"/><rect x="120" y="40" width="160" height="60" rx="26" fill="#e8d3a8" stroke="#8a6d3b"/>`
      + [C[p.d1], C[p.d2], m].map((c, i) => `<rect x="${150 + i * 28}" y="41" width="14" height="58" fill="${c}" stroke="none"/>`).join('')
      + `<rect x="248" y="41" width="10" height="58" fill="#c9a227" stroke="none"/><text x="140" y="130" class="lb">vạch 1 · 2 · 3 (nhân) · 4 (sai số)</text>`, 150); },
  // Pin – diode – điện trở nối tiếp
  diode: p => svg((p.rev ? seg(60, 160, 60, 50, 'B', fm(p.V) + 'V', -50, 4) : seg(60, 50, 60, 160, 'B', fm(p.V) + 'V', -50, 4))
    + seg(60, 50, 180, 50, 'D', 'Si', -8, -18)
    + wire('180,50 300,50') + seg(300, 50, 300, 160, 'R', 'R = ' + fr(p.R), 14, 4) + wire('300,160 60,160')
    + (p.rev ? `<text x="70" y="28" class="lb">pin cắm ngược: + ở dưới</text>` : ''), 200),
  // Chỉnh lưu: nguồn AC → (1 diode | khối cầu) → tụ (nếu có) // tải
  rect: p => { const C = p.C > 0;
    const mid = p.type === 'half'
      ? seg(60, 40, 170, 40, 'D', 'D (Si)', -20, -16) + wire('60,180 330,180')
      : `<rect x="100" y="60" width="90" height="100" rx="6" fill="var(--panel)"/><path d="M145 75l30 35-30 35-30-35z" fill="none" stroke-width="1.5"/>`
        + `<text x="112" y="175" class="lb" stroke="none">cầu 4 diode</text>` + wire('60,40 80,40 80,85 100,85') + wire('60,180 80,180 80,135 100,135')
        + wire('190,85 210,85 210,40') + wire('190,135 210,135 210,180 330,180') + `<text x="194" y="80" class="lb">+</text><text x="194" y="150" class="lb">−</text>`;
    return svg(seg(60, 180, 60, 40, 'AC', fm(p.Vrms) + 'V~ ' + fm(p.f, 0) + 'Hz', -50, 95)
      + (p.type === 'half' ? wire('170,40 330,40') : wire('210,40 330,40'))
      + (C ? seg(260, 40, 260, 180, 'C', 'C = ' + fm(p.C, 0) + 'µF', -86, 4) + dot(260, 40) + dot(260, 180) : '')
      + seg(330, 40, 330, 180, 'R', 'R = ' + fr(p.R), -62, -45) + mid, 210); },
  // Ổn áp Zener: Vin – Rs – (Zener // RL)
  zener: p => svg(seg(50, 40, 50, 180, 'B', fm(p.Vin) + 'V', -44, 4)
    + seg(50, 40, 190, 40, 'R', 'Rs = ' + fr(p.Rs), -30, -16) + wire('190,40 330,40')
    + seg(210, 180, 210, 40, 'Z', 'Vz = ' + fm(p.Vz) + 'V', 16, 4) + dot(210, 40) + dot(210, 180)
    + seg(330, 40, 330, 180, 'R', 'RL = ' + fr(p.RL), -86, -22) + wire('50,180 330,180'), 210),
  // BJT phân cực cố định: VBB – RB – B; VCC – RC – C; E xuống mass
  bjt: p => svg(seg(40, 110, 40, 200, 'B', fm(p.VBB) + 'V', -36, 4) + seg(40, 110, 168, 110, 'R', 'RB = ' + fr(p.RB), -36, -16)
    + wire('168,110 182,110') + npn(190, 110) + seg(200, 20, 200, 70, 'R', 'RC = ' + fr(p.RC), 14, 0)
    + wire('200,20 350,20') + seg(350, 20, 350, 200, 'B', fm(p.VCC) + 'V', -58, 4) + wire('200,150 200,200') + wire('40,200 350,200')
    + `<text x="230" y="120" class="lb">β = ${fm(p.beta, 0)}</text>`, 220),
  // FET: chỉ ghi thông số cạnh ký hiệu
  fet: p => svg(fet(180, 100, p.mos) + wire(p.mos ? '80,114 140,114' : '80,112 140,112')
    + `<text x="230" y="70" class="lb">${p.mos ? 'k = ' + fm(p.k) + ' mA/V²' : 'IDSS = ' + fm(p.IDSS) + ' mA'}</text>`
    + `<text x="230" y="100" class="lb">${p.mos ? 'VT = ' + fm(p.VT) + ' V' : 'VP = ' + fm(p.VP) + ' V'}</text>`
    + `<text x="230" y="130" class="lb">VGS = ${fm(p.VGS)} V</text><text x="20" y="108" class="lb">${p.mos ? 'E-MOSFET' : 'JFET'}</text>`, 200),
};

// ---------- Hàm giải: trả về dữ kiện, công thức, các bước, đáp số ----------
// given: [ký hiệu, giá trị, ý nghĩa]
const SOLVE = {
  ohm(p) {
    const r = ohm(p.V ?? null, p.I ?? null, p.R ?? null);
    const given = [];
    if (p.V != null) given.push(['V', fm(p.V) + ' V', 'điện áp của pin (nguồn đẩy dòng đi)']);
    if (p.I != null) given.push(['I', fm(p.I) + ' mA', 'dòng điện chạy trong mạch']);
    if (p.R != null) given.push(['R', fr(p.R), 'điện trở (cái van hẹp cản dòng)']);
    const s = p.V == null ? { f: 'V = I × R', st: [`V = ${fm(p.I)} mA × ${fm(p.R)} kΩ = ${fm(r.V)} V (mA × kΩ ra thẳng V)`], a: r.V, u: 'V' }
      : p.I == null ? { f: 'I = V / R', st: [`I = ${fm(p.V)} V / ${fm(p.R)} kΩ = ${fm(r.I, 3)} mA (V / kΩ ra thẳng mA)`], a: r.I, u: 'mA' }
      : { f: 'R = V / I', st: [`R = ${fm(p.V)} V / ${fm(p.I)} mA = ${fm(r.R, 3)} kΩ`], a: r.R, u: 'kΩ' };
    return { given, formula: ['Định luật Ôm: ' + s.f], steps: s.st, ans: s.a, unit: s.u };
  },
  color(p) {
    const names = ['Đen', 'Nâu', 'Đỏ', 'Cam', 'Vàng', 'Lục', 'Lam', 'Tím', 'Xám', 'Trắng'];
    const mn = p.mul >= 1 ? names[Math.round(Math.log10(p.mul))] : p.mul === 0.1 ? 'Vàng kim' : 'Bạc';
    const ohms = colorCode(p.d1, p.d2, p.mul), inK = p.unit !== 'Ω';
    return { given: [['Vạch 1', names[p.d1], 'chữ số thứ nhất = ' + p.d1], ['Vạch 2', names[p.d2], 'chữ số thứ hai = ' + p.d2], ['Vạch 3', mn, 'hệ số nhân × ' + p.mul.toLocaleString('vi-VN')], ['Vạch 4', 'Vàng kim', 'sai số ±5% (không ảnh hưởng giá trị)']],
      formula: ['R = (số1 số2) × hệ số nhân'],
      steps: [`Ghép 2 chữ số: ${p.d1}${p.d2}`, `Nhân hệ số: ${p.d1}${p.d2} × ${p.mul.toLocaleString('vi-VN')} = ${fm(ohms)} Ω`].concat(inK ? [`Đổi ra kΩ: ${fm(ohms)} Ω / 1000 = ${fm(ohms / 1000, 3)} kΩ`] : []),
      ans: inK ? ohms / 1000 : ohms, unit: inK ? 'kΩ' : 'Ω' };
  },
  diode(p) {
    const given = [['V', fm(p.V) + ' V', 'điện áp pin'], ['R', fr(p.R), 'điện trở hạn dòng'], ['V_D', '0,7 V', 'sụt áp diode silicon khi dẫn (không cho trong đề, phải tự nhớ)']];
    if (p.rev) return { given, formula: ['Phân cực ngược (V anode < V cathode) → diode hở mạch, I = 0'],
      steps: ['Pin cắm ngược nên anode nối cực âm, cathode nối cực dương', 'Diode phân cực ngược → van đóng → không có dòng', 'I = 0 mA'], ans: 0, unit: 'mA' };
    const I = (p.V - 0.7) / p.R;
    return { given, formula: ['Diode dẫn ghim 0,7V → điện trở chỉ còn nhận V − 0,7', 'I = (V − 0,7) / R'],
      steps: [`Kiểm tra: anode nối cực + → phân cực thuận → diode dẫn`, `Áp trên R: ${fm(p.V)} − 0,7 = ${fm(p.V - 0.7)} V`, `I = ${fm(p.V - 0.7)} V / ${fm(p.R)} kΩ = ${fm(I, 3)} mA`], ans: I, unit: 'mA' };
  },
  rect(p) {
    const r = rectifier(p.type, p.Vrms, p.f, p.R, p.C), br = p.type === 'bridge', d = br ? '1,4' : '0,7';
    const given = [['V_rms', fm(p.Vrms) + ' V', 'điện áp hiệu dụng ghi trên biến áp (CHƯA phải đỉnh)'], ['f', fm(p.f, 0) + ' Hz', 'tần số điện lưới'],
      ['Kiểu', br ? 'cầu (4 diode)' : 'nửa kỳ (1 diode)', br ? 'mỗi nửa chu kỳ có 2 diode dẫn nối tiếp → mất 1,4V' : 'chỉ nửa dương đi qua → mất 0,7V'], ['R', fr(p.R), 'điện trở tải']];
    if (p.C) given.push(['C', fm(p.C, 0) + ' µF', 'tụ lọc song song tải = ' + fm(p.C, 0) + ' × 10⁻⁶ F']);
    const formula = ['V_p = V_rms × √2', `V_p(ra) = V_p − ${d}`];
    const steps = [`Đổi rms ra đỉnh: V_p = ${fm(p.Vrms)} × 1,414 = ${fm(r.Vp)} V`, `Trừ sụt áp diode: V_p(ra) = ${fm(r.Vp)} − ${d} = ${fm(r.Vpo)} V`];
    const res = { Vp: [r.Vp, 'V'], Vpo: [r.Vpo, 'V'], fr: [r.fr, 'Hz'], Vr: [r.Vr, 'V'], Vdc: [r.Vdc, 'V'] };
    if (p.ask === 'Vp') steps.length = 1, formula.length = 1;
    if (p.ask === 'fr') { formula.splice(0, 2, br ? 'Cầu: f_ra = 2f' : 'Nửa kỳ: f_ra = f'); steps.splice(0, 2, br ? `Cầu lật nửa âm lên → mỗi chu kỳ có 2 bướu → f_ra = 2 × ${fm(p.f, 0)} = ${r.fr} Hz` : `Nửa kỳ: mỗi chu kỳ 1 bướu → f_ra = ${r.fr} Hz`); }
    if (p.ask === 'Vdc' || p.ask === 'Vr') {
      if (p.C) {
        formula.push(`f_r = ${br ? '2f (cầu)' : 'f (nửa kỳ)'}`, 'V_r = V_p(ra) / (f_r × R × C)', 'V_DC = V_p(ra) − V_r / 2');
        steps.push(`Tần số gợn: f_r = ${r.fr} Hz`, `Đổi đơn vị: R = ${fm(p.R * 1000, 0)} Ω, C = ${fm(p.C, 0)}×10⁻⁶ F`,
          `V_r = ${fm(r.Vpo)} / (${r.fr} × ${fm(p.R * 1000, 0)} × ${fm(p.C, 0)}×10⁻⁶) = ${fm(r.Vpo)} / ${fm(r.fr * p.R * 1000 * p.C * 1e-6, 3)} = ${fm(r.Vr, 3)} V`);
        if (p.ask === 'Vdc') steps.push(`V_DC = ${fm(r.Vpo)} − ${fm(r.Vr, 3)}/2 = ${fm(r.Vdc)} V (có tụ nên gần bằng đỉnh)`);
      } else {
        formula.push(br ? 'Không tụ: V_DC = 2 V_p(ra) / π' : 'Không tụ: V_DC = V_p(ra) / π');
        steps.push(`V_DC = ${br ? '2 × ' : ''}${fm(r.Vpo)} / π = ${fm(r.Vdc)} V`);
      }
    }
    return { given, formula, steps, ans: res[p.ask][0], unit: res[p.ask][1] };
  },
  zener(p) {
    const r = zener(p.Vin, p.Vz, p.Rs, p.RL);
    const given = [['V_in', fm(p.Vin) + ' V', 'điện áp vào (chưa ổn định)'], ['V_Z', fm(p.Vz) + ' V', 'điện áp Zener: mức nó ghim lại khi dẫn ngược'],
      ['R_s', fr(p.Rs), 'điện trở hạn dòng mắc nối tiếp'], ['R_L', fr(p.RL), 'điện trở tải, song song với Zener']];
    const formula = ['I_s = (V_in − V_Z) / R_s', 'I_L = V_Z / R_L', 'I_Z = I_s − I_L'];
    const steps = [`Giả sử Zener dẫn → áp tải = V_Z = ${fm(p.Vz)} V`, `I_s = (${fm(p.Vin)} − ${fm(p.Vz)}) / ${fm(p.Rs)} kΩ = ${fm(r.Is, 3)} mA`, `I_L = ${fm(p.Vz)} / ${fm(p.RL)} kΩ = ${fm(r.IL, 3)} mA`, `I_Z = ${fm(r.Is, 3)} − ${fm(r.IL, 3)} = ${fm(r.Iz, 3)} mA`];
    if (r.on) steps.push(`I_Z > 0 → giả sử đúng, Zener dẫn, V_ra = ${fm(p.Vz)} V`);
    else { formula.push('I_Z ≤ 0 → Zener tắt: V_ra = V_in × R_L / (R_s + R_L)'); steps.push(`I_Z ≤ 0 là vô lý → Zener TẮT, bỏ Zener ra khỏi mạch`, `Chia áp: V_ra = ${fm(p.Vin)} × ${fm(p.RL)} / (${fm(p.Rs)} + ${fm(p.RL)}) = ${fm(r.Vout)} V (< V_Z, khớp)`); }
    if (p.ask === 'Pz') { formula.push('P_Z = V_Z × I_Z'); steps.push(`P_Z = ${fm(p.Vz)} V × ${fm(r.Iz, 3)} mA = ${fm(r.Pz)} mW`); }
    const res = { Iz: [r.Iz, 'mA'], Is: [r.Is, 'mA'], Vout: [r.Vout, 'V'], Pz: [r.Pz, 'mW'] };
    return { given, formula, steps, ans: res[p.ask][0], unit: res[p.ask][1] };
  },
  bjt(p) {
    const r = bjt(p.VBB, p.RB, p.beta, p.VCC, p.RC);
    const given = [['V_BB', fm(p.VBB) + ' V', 'nguồn phân cực cho chân B'], ['R_B', fr(p.RB), 'điện trở hạn dòng chân B'], ['β', fm(p.beta, 0), 'hệ số khuếch đại dòng (I_C = β·I_B)'],
      ['V_CC', fm(p.VCC) + ' V', 'nguồn cấp cho chân C'], ['R_C', fr(p.RC), 'điện trở tải ở chân C'], ['V_BE', '0,7 V', 'mối nối B–E như diode Si (tự nhớ)']];
    const formula = ['I_B = (V_BB − 0,7) / R_B', 'I_C = min(β·I_B, V_CC / R_C)  (“muốn” và “trần”)', 'V_CE = V_CC − I_C × R_C'];
    let steps;
    if (r.region === 'tắt') steps = [`V_BB = ${fm(p.VBB)} V ≤ 0,7 V → mối nối B–E không dẫn → I_B = 0`, 'I_C = 0 → transistor TẮT', `V_CE = ${fm(p.VCC)} − 0 = ${fm(p.VCC)} V`];
    else steps = [`I_B = (${fm(p.VBB)} − 0,7) / ${fm(p.RB)} kΩ = ${fm(r.IB, 4)} mA = ${fm(r.IB * 1000)} µA`,
      `“Muốn” = β·I_B = ${fm(p.beta, 0)} × ${fm(r.IB, 4)} = ${fm(r.want, 3)} mA`, `“Trần” = (${fm(p.VCC)} − 0,2) / ${fm(p.RC)} kΩ = ${fm(r.sat, 3)} mA`,
      r.region === 'khuếch đại' ? `${fm(r.want, 3)} < ${fm(r.sat, 3)} → chưa chạm trần → vùng KHUẾCH ĐẠI, I_C = ${fm(r.IC, 3)} mA` : `${fm(r.want, 3)} ≥ ${fm(r.sat, 3)} → chạm trần → BÃO HÒA, I_C = ${fm(r.IC, 3)} mA`,
      r.region === 'khuếch đại' ? `V_CE = ${fm(p.VCC)} − ${fm(r.IC, 3)} × ${fm(p.RC)} = ${fm(r.VCE)} V` : `Bão hòa → V_CE ≈ 0,2 V (tính máy móc sẽ ra số âm: ${fm(p.VCC - r.want * p.RC)} V, vô lý)`];
    const res = { IB: [r.IB * 1000, 'µA'], IC: [r.IC, 'mA'], VCE: [r.VCE, 'V'] };
    return { given, formula, steps, ans: res[p.ask][0], unit: res[p.ask][1] };
  },
  fet(p) {
    if (p.mos) {
      const I = emosfet(p.k, p.VT, p.VGS);
      return { given: [['k', fm(p.k) + ' mA/V²', 'hằng số của MOSFET'], ['V_T', fm(p.VT) + ' V', 'điện áp ngưỡng: V_GS phải vượt mức này mới dẫn'], ['V_GS', fm(p.VGS) + ' V', 'điện áp cổng – nguồn (tay vặn)']],
        formula: ['V_GS ≤ V_T → I_D = 0', 'V_GS > V_T → I_D = k(V_GS − V_T)²'],
        steps: p.VGS <= p.VT ? [`So ngưỡng: ${fm(p.VGS)} ≤ ${fm(p.VT)} → chưa vượt ngưỡng → MOSFET TẮT`, 'I_D = 0 mA (bẫy: bấm (1,5 − 2)² vẫn ra số dương!)']
          : [`So ngưỡng: ${fm(p.VGS)} > ${fm(p.VT)} → dẫn`, `I_D = ${fm(p.k)} × (${fm(p.VGS)} − ${fm(p.VT)})² = ${fm(p.k)} × ${fm((p.VGS - p.VT) ** 2)} = ${fm(I, 3)} mA`], ans: I, unit: 'mA' };
    }
    const I = jfet(p.IDSS, p.VP, p.VGS), t = p.VGS / p.VP;
    return { given: [['I_DSS', fm(p.IDSS) + ' mA', 'dòng lớn nhất, khi V_GS = 0'], ['V_P', fm(p.VP) + ' V', 'điện áp thắt (âm): V_GS bằng mức này thì khóa hẳn'], ['V_GS', fm(p.VGS) + ' V', 'điện áp cổng – nguồn (âm để bóp dòng)']],
      formula: ['Shockley: I_D = I_DSS (1 − V_GS/V_P)²', 'V_GS ≤ V_P → I_D = 0'],
      steps: p.VGS <= p.VP ? [`${fm(p.VGS)} ≤ ${fm(p.VP)} → đã vượt điện áp thắt → kênh khóa hẳn`, 'I_D = 0 mA']
        : [`V_GS / V_P = (${fm(p.VGS)}) / (${fm(p.VP)}) = ${fm(t, 3)} (âm chia âm ra dương)`, `1 − ${fm(t, 3)} = ${fm(1 - t, 3)}, bình phương = ${fm((1 - t) ** 2, 4)}`, `I_D = ${fm(p.IDSS)} × ${fm((1 - t) ** 2, 4)} = ${fm(I, 3)} mA`], ans: I, unit: 'mA' };
  },
};

// ---------- Ngân hàng bài: [chủ đề, đề bài, dạng, số liệu (kèm ask nếu cần)] ----------
const BANK = [
  ['Ôm', 'Pin 9V nối điện trở 3kΩ. Tính dòng điện I.', 'ohm', { V: 9, R: 3 }],
  ['Ôm', 'Dòng 2mA chạy qua điện trở 4,7kΩ. Tính điện áp hai đầu điện trở.', 'ohm', { I: 2, R: 4.7 }],
  ['Ôm', 'Pin 12V cho dòng 0,5mA chạy qua điện trở. Tính R.', 'ohm', { V: 12, I: 0.5 }],
  ['Vạch màu', 'Điện trở vạch vàng – tím – đỏ – vàng kim. Giá trị bao nhiêu kΩ?', 'color', { d1: 4, d2: 7, mul: 100 }],
  ['Vạch màu', 'Điện trở vạch nâu – đen – cam – vàng kim. Giá trị bao nhiêu kΩ?', 'color', { d1: 1, d2: 0, mul: 1000 }],
  ['Vạch màu', 'Điện trở vạch cam – cam – nâu – vàng kim. Giá trị bao nhiêu Ω?', 'color', { d1: 3, d2: 3, mul: 10, unit: 'Ω' }],
  ['Diode', 'Pin 5V nối tiếp diode silicon (phân cực thuận) và R = 1kΩ. Tính dòng qua mạch.', 'diode', { V: 5, R: 1 }],
  ['Diode', 'Pin 12V nối tiếp diode silicon (phân cực thuận) và R = 2,2kΩ. Tính dòng qua mạch.', 'diode', { V: 12, R: 2.2 }],
  ['Diode', 'Pin 9V nối tiếp diode silicon và R = 1kΩ, nhưng pin bị cắm ngược (anode về cực âm). Tính dòng.', 'diode', { V: 9, R: 1, rev: true }],
  ['Chỉnh lưu', 'Biến áp 24V AC 50Hz, chỉnh lưu nửa kỳ, tải 1kΩ. Tính điện áp ĐỈNH trên tải.', 'rect', { type: 'half', Vrms: 24, f: 50, R: 1, C: 0, ask: 'Vpo' }],
  ['Chỉnh lưu', 'Biến áp 10V AC 50Hz, chỉnh lưu cầu, tải 1kΩ. Tính điện áp ĐỈNH trên tải.', 'rect', { type: 'bridge', Vrms: 10, f: 50, R: 1, C: 0, ask: 'Vpo' }],
  ['Chỉnh lưu', 'Biến áp 15V AC 50Hz, chỉnh lưu nửa kỳ, không tụ, tải 1kΩ. Tính V_DC.', 'rect', { type: 'half', Vrms: 15, f: 50, R: 1, C: 0, ask: 'Vdc' }],
  ['Chỉnh lưu', 'Biến áp 15V AC 50Hz, chỉnh lưu cầu, không tụ, tải 1kΩ. Tính V_DC.', 'rect', { type: 'bridge', Vrms: 15, f: 50, R: 1, C: 0, ask: 'Vdc' }],
  ['Chỉnh lưu', 'Biến áp 12V AC 50Hz, chỉnh lưu nửa kỳ, không tụ, tải 1kΩ. Tính V_DC.', 'rect', { type: 'half', Vrms: 12, f: 50, R: 1, C: 0, ask: 'Vdc' }],
  ['Chỉnh lưu', 'Lưới 50Hz qua chỉnh lưu cầu. Tần số của điện áp ra trên tải là bao nhiêu?', 'rect', { type: 'bridge', Vrms: 6, f: 50, R: 1, C: 0, ask: 'fr' }],
  ['Tụ lọc', 'Cầu, 12V AC 50Hz, R = 500Ω, C = 470µF. Tính biên độ gợn V_r(pp).', 'rect', { type: 'bridge', Vrms: 12, f: 50, R: 0.5, C: 470, ask: 'Vr' }],
  ['Tụ lọc', 'Nửa kỳ, 12V AC 50Hz, R = 500Ω, C = 470µF. Tính V_DC trên tải.', 'rect', { type: 'half', Vrms: 12, f: 50, R: 0.5, C: 470, ask: 'Vdc' }],
  ['Tụ lọc', 'Cầu, 9V AC 50Hz, R = 1kΩ, C = 10000µF (tụ rất lớn). Tính V_DC trên tải.', 'rect', { type: 'bridge', Vrms: 9, f: 50, R: 1, C: 10000, ask: 'Vdc' }],
  ['Tụ lọc', 'Cầu, 18V AC 50Hz, R = 2kΩ, C = 220µF. Tính biên độ gợn V_r(pp).', 'rect', { type: 'bridge', Vrms: 18, f: 50, R: 2, C: 220, ask: 'Vr' }],
  ['Tụ lọc', 'Nửa kỳ, 10V AC 50Hz, R = 1kΩ, C = 100µF. Tính biên độ gợn V_r(pp).', 'rect', { type: 'half', Vrms: 10, f: 50, R: 1, C: 100, ask: 'Vr' }],
  ['Zener', 'V_in = 20V, V_Z = 12V, R_s = 200Ω, R_L = 1kΩ. Tính dòng qua Zener I_Z.', 'zener', { Vin: 20, Vz: 12, Rs: 0.2, RL: 1, ask: 'Iz' }],
  ['Zener', 'V_in = 15V, V_Z = 10V, R_s = 250Ω, R_L = 1kΩ. Tính I_Z.', 'zener', { Vin: 15, Vz: 10, Rs: 0.25, RL: 1, ask: 'Iz' }],
  ['Zener', 'V_in = 12V, V_Z = 5V, R_s = 100Ω, R_L = 500Ω. Tính công suất tiêu tán trên Zener P_Z.', 'zener', { Vin: 12, Vz: 5, Rs: 0.1, RL: 0.5, ask: 'Pz' }],
  ['Zener', 'V_in = 9V, V_Z = 5,1V, R_s = 1kΩ, R_L = 1kΩ. Tính điện áp trên tải.', 'zener', { Vin: 9, Vz: 5.1, Rs: 1, RL: 1, ask: 'Vout' }],
  ['Zener', 'V_in = 12V, V_Z = 6V, R_s = 200Ω, R_L = 100Ω. Tính điện áp trên tải.', 'zener', { Vin: 12, Vz: 6, Rs: 0.2, RL: 0.1, ask: 'Vout' }],
  ['BJT', 'V_BB = 2,7V, R_B = 100kΩ, β = 150, V_CC = 15V, R_C = 3kΩ. Tính I_B (µA).', 'bjt', { VBB: 2.7, RB: 100, beta: 150, VCC: 15, RC: 3, ask: 'IB' }],
  ['BJT', 'V_BB = 2,7V, R_B = 100kΩ, β = 150, V_CC = 15V, R_C = 3kΩ. Tính V_CE.', 'bjt', { VBB: 2.7, RB: 100, beta: 150, VCC: 15, RC: 3, ask: 'VCE' }],
  ['BJT', 'V_BB = 3V, R_B = 230kΩ, β = 200, V_CC = 10V, R_C = 2kΩ. Tính V_CE.', 'bjt', { VBB: 3, RB: 230, beta: 200, VCC: 10, RC: 2, ask: 'VCE' }],
  ['BJT', 'V_BB = 5V, R_B = 20kΩ, β = 100, V_CC = 12V, R_C = 1kΩ. Tính I_C.', 'bjt', { VBB: 5, RB: 20, beta: 100, VCC: 12, RC: 1, ask: 'IC' }],
  ['BJT', 'V_BB = 5V, R_B = 100kΩ, β = 100, V_CC = 12V, R_C = 2kΩ. Tính V_CE.', 'bjt', { VBB: 5, RB: 100, beta: 100, VCC: 12, RC: 2, ask: 'VCE' }],
  ['BJT', 'V_BB = 0,5V, R_B = 10kΩ, β = 100, V_CC = 12V, R_C = 1kΩ. Tính V_CE.', 'bjt', { VBB: 0.5, RB: 10, beta: 100, VCC: 12, RC: 1, ask: 'VCE' }],
  ['FET', 'JFET kênh N: I_DSS = 12mA, V_P = −6V, V_GS = −3V. Tính I_D.', 'fet', { IDSS: 12, VP: -6, VGS: -3 }],
  ['FET', 'JFET kênh N: I_DSS = 8mA, V_P = −4V, V_GS = −1V. Tính I_D.', 'fet', { IDSS: 8, VP: -4, VGS: -1 }],
  ['FET', 'JFET kênh N: I_DSS = 10mA, V_P = −4V, V_GS = −5V. Tính I_D.', 'fet', { IDSS: 10, VP: -4, VGS: -5 }],
  ['FET', 'E-MOSFET kênh N: k = 0,4mA/V², V_T = 2V, V_GS = 5V. Tính I_D.', 'fet', { mos: true, k: 0.4, VT: 2, VGS: 5 }],
  ['FET', 'E-MOSFET kênh N: k = 0,5mA/V², V_T = 2V, V_GS = 1,5V. Tính I_D.', 'fet', { mos: true, k: 0.5, VT: 2, VGS: 1.5 }],
];

// Dựng sẵn danh sách bài đã giải
const PROBLEMS = BANK.map(([topic, text, type, p]) => ({ topic, text, type, p, diagram: DIAG[type](p), ...SOLVE[type](p) }));

if (typeof module !== 'undefined') module.exports = { PROBLEMS };
