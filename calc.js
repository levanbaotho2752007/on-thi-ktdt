// ===== Các hàm tính toán của web tổng ôn KT Điện tử =====
// Quy ước đơn vị: điện áp V, điện trở kΩ, dòng mA (vì mA × kΩ = V), tụ µF, tần số Hz.
// File này dùng chung cho trang web (index.html) và file kiểm thử (test.js).

const VD = 0.7;    // sụt áp diode silicon khi dẫn
const VCE_SAT = 0.2; // V_CE khi BJT bão hòa

// Định luật Ôm: truyền 2 trong 3 đại lượng (cái còn lại để null), trả về đủ 3.
// V (V), I (mA), R (kΩ)
function ohm(V, I, R) {
  if (V == null) V = I * R;
  else if (I == null) I = V / R;
  else if (R == null) R = V / I;
  return { V, I, R };
}

// Đọc điện trở 4 vạch: d1, d2 là chữ số (0–9), mul là hệ số nhân (vd 10, 0.1)
function colorCode(d1, d2, mul) {
  return (d1 * 10 + d2) * mul; // đơn vị Ω
}

// Chỉnh lưu (+ tụ lọc tùy chọn)
// type: 'half' (nửa kỳ, 1 diode) hoặc 'bridge' (cầu, 2 diode dẫn nối tiếp)
// Vrms: điện áp hiệu dụng biến áp; f: tần số lưới; R (kΩ), C (µF, 0 = không có tụ)
function rectifier(type, Vrms, f, R, C) {
  const Vp = Vrms * Math.SQRT2;                         // rms → đỉnh
  const drop = type === 'bridge' ? 2 * VD : VD;         // cầu mất 1,4V, nửa kỳ mất 0,7V
  const Vpo = Math.max(Vp - drop, 0);                   // đỉnh trên tải
  const fr = type === 'bridge' ? 2 * f : f;             // tần số gợn: cầu gấp đôi
  if (!C) {
    // Không tụ: lấy trung bình của các bướu
    const Vdc = type === 'bridge' ? 2 * Vpo / Math.PI : Vpo / Math.PI;
    return { Vp, Vpo, fr, Vr: null, Vdc };
  }
  // Có tụ: Vr = Vpo / (fr·R·C), đổi R kΩ→Ω (×1e3), C µF→F (×1e-6)
  const Vr = Vpo / (fr * R * 1e3 * C * 1e-6);
  const Vdc = Vpo - Vr / 2;
  return { Vp, Vpo, fr, Vr, Vdc };
}

// Ổn áp Zener: Rs, RL theo kΩ → dòng ra mA
function zener(Vin, Vz, Rs, RL) {
  const Is = (Vin - Vz) / Rs;   // dòng qua Rs
  const IL = Vz / RL;           // dòng qua tải
  const Iz = Is - IL;           // phần dư tràn qua Zener
  if (Iz > 0) return { on: true, Is, IL, Iz, Vout: Vz, Pz: Vz * Iz }; // Pz: mW
  // Zener tắt → bỏ Zener ra, Rs và RL thành cầu phân áp
  const Vout = Vin * RL / (Rs + RL);
  return { on: false, Is, IL, Iz, Vout, Pz: 0 };
}

// BJT phân cực cơ bản: RB, RC theo kΩ → dòng mA
function bjt(VBB, RB, beta, VCC, RC) {
  if (VBB <= VD) return { region: 'tắt', IB: 0, want: 0, sat: VCC / RC, IC: 0, VCE: VCC };
  const IB = (VBB - VD) / RB;              // mA
  const want = beta * IB;                  // "muốn"
  const sat = (VCC - VCE_SAT) / RC;        // "trần"
  if (want < sat) return { region: 'khuếch đại', IB, want, sat, IC: want, VCE: VCC - want * RC };
  return { region: 'bão hòa', IB, want, sat, IC: sat, VCE: VCE_SAT };
}

// JFET kênh N (Shockley): IDSS mA, VP âm
function jfet(IDSS, VP, VGS) {
  if (VGS <= VP) return 0;                 // thắt hoàn toàn
  return IDSS * (1 - VGS / VP) ** 2;
}

// E-MOSFET kênh N: k (mA/V²), VT ngưỡng
function emosfet(k, VT, VGS) {
  return VGS <= VT ? 0 : k * (VGS - VT) ** 2;
}

// Mạch khuếch đại CE cầu phân áp
// R1, R2, RC, RE, RL theo kΩ. Trả về điểm Q (DC) và các thông số AC.
function ampCE(VCC, R1, R2, RC, RE, beta, RL, bypass) {
  const VB = VCC * R2 / (R1 + R2);
  const IE = (VB - VD) / RE;              // mA
  const IC = IE;                           // xấp xỉ
  const VCE = VCC - IC * (RC + RE);
  const re = 0.025 / (IC / 1000);         // IC mA → A, re Ω; hoặc 25/IC khi IC tính mA, re ra Ω → đổi kΩ
  const re_kOhm = 25 / IC / 1000;         // re tính kΩ cho đồng bộ đơn vị
  const RCp = RL > 0 ? (RC * RL) / (RC + RL) : RC;  // RC ‖ RL
  let Av;
  if (bypass) {
    Av = -RCp / re_kOhm;                  // có bypass
  } else {
    Av = -RCp / (re_kOhm + RE);           // không bypass
  }
  const Zin_base = beta * (bypass ? re_kOhm : re_kOhm + RE);
  const R12 = (R1 * R2) / (R1 + R2);
  const Zin = (R12 * Zin_base) / (R12 + Zin_base);
  const Zout = RC;
  return { VB, IE, IC, VCE, re: re, Av, Zin, Zout, RCp };
}

// Op-Amp đảo, không đảo, cộng
// R1, Rf, R2 theo kΩ. Vin, V2 theo V.
function opamp(type, R1, Rf, Vin, R2, V2) {
  if (type === 'inv') {
    const Av = -Rf / R1;
    return { Av, Vout: Av * Vin };
  } else if (type === 'non') {
    const Av = 1 + Rf / R1;
    return { Av, Vout: Av * Vin };
  } else {
    // summing: Vout = -Rf * (V1/R1 + V2/R2)
    const Vout = -Rf * (Vin / R1 + V2 / R2);
    return { Av: null, Vout };
  }
}

if (typeof module !== 'undefined') module.exports = { ohm, colorCode, rectifier, zener, bjt, jfet, emosfet, ampCE, opamp };
