// Lộ trình 80/20 từng môn: GĐ1 = 8 tiếng cốt lõi (phải hiểu), GĐ2 = ôn + luyện đề. Sinh cùng lúc với các ca trong lich.js.
const LT80 = {
 "KTĐT": {
  "y": "Thi vấn đáp: thầy hỏi hiểu bài (vì sao, dùng làm gì) nhiều hơn bắt tính. 20% cốt lõi = nguyên lý + bảng so sánh + vài công thức chính, nói được bằng lời trong 30–60 giây.",
  "tu": "2026-12-12",
  "xong": "2026-12-14",
  "gd1": [
   {
    "tg": 60,
    "nd": "Ôn nhanh Ch1–2: R, C, L, diode, chỉnh lưu, tụ lọc, Zener, BJT, FET",
    "core": "Cầu chia áp là nền của mọi mạch sau. Diode = van 1 chiều. BJT điều khiển bằng dòng I_B, FET điều khiển bằng áp V_GS. Sửa dứt 2 lỗi cũ: có tụ lọc thì V_dc ≈ V_m; Zener tắt thì mạch thành chia áp",
    "cach": "Đọc bản tổng ôn Ch1–2 trên web, nói miệng mỗi phần 30 giây. Không giải lại bài",
    "ck": "Khác nhau giữa BJT và FET? · Khi nào Zener tắt và lúc đó mạch thành gì?"
   },
   {
    "tg": 90,
    "nd": "Ch3: khái niệm khuếch đại + mạch E chung (CE)",
    "core": "Khuếch đại = tín hiệu nhỏ điều khiển nguồn DC lớn. A_v, A_i, Z_i, Z_o nghĩa là gì; lý tưởng Z_i → ∞, Z_o → 0. CE: A_v lớn, đảo pha 180°",
    "cach": "Mục 8 trên web. Tập vẽ mạch CE và chỉ từng linh kiện làm gì. Dành 60% phiên cho CE",
    "ck": "Tại sao CE đảo pha? · Vì sao mạch khuếch đại áp cần Z_i lớn, Z_o nhỏ?"
   },
   {
    "tg": 60,
    "nd": "Ch3: B chung (CB), C chung (CC, lặp emitter)",
    "core": "CB: A_v lớn, cùng pha, Z_i rất thấp. CC: A_v ≈ 1, Z_i rất cao, Z_o rất thấp → tầng đệm. Biết khi nào dùng kiểu nào",
    "cach": "Học bảng so sánh CE/CB/CC trên web, CC quan trọng hơn CB. Lướt công thức chi tiết",
    "ck": "CC có A_v ≈ 1 thì nó khuếch đại cái gì, dùng làm gì?"
   },
   {
    "tg": 90,
    "nd": "Ch3: Op-Amp lý tưởng, mạch đảo và không đảo",
    "core": "Op-Amp lý tưởng: Z_i = ∞, Z_o = 0, A = ∞. Hai quy tắc vàng: V+ = V−, dòng vào = 0. Từ 2 quy tắc tự suy A_v = −R_f/R_1 (đảo) và 1 + R_f/R_1 (không đảo)",
    "cach": "Mục 9 trên web. Không học thuộc công thức: tự suy từ 2 quy tắc. Mạch cộng/trừ chỉ lướt",
    "ck": "Dùng 2 quy tắc vàng, tự suy công thức mạch đảo cho thầy xem"
   },
   {
    "tg": 60,
    "nd": "Ch4: hệ đếm, cổng logic, đại số Boole",
    "core": "AND, OR, NOT, NAND, NOR, XOR: ký hiệu + bảng chân trị. De Morgan. NAND, NOR là cổng vạn năng",
    "cach": "Đọc bảng chân trị từng cổng, rút gọn 2–3 biểu thức ngắn",
    "ck": "Bảng chân trị NAND 2 ngõ vào? · Tạo NOT, AND, OR chỉ bằng NAND"
   },
   {
    "tg": 60,
    "nd": "Ch4: mạch tổ hợp (MUX, decoder, cộng bán phần/toàn phần)",
    "core": "Tổ hợp: ngõ ra chỉ phụ thuộc ngõ vào hiện tại, không nhớ. Hiểu MUX, decoder, half/full adder là gì, dùng khi nào",
    "cach": "Tập trung MUX và full adder (hay hỏi nhất). Decoder đọc nguyên lý. Bỏ encoder, comparator",
    "ck": "Full adder khác half adder chỗ nào? Vẽ bảng chân trị full adder"
   },
   {
    "tg": 60,
    "nd": "Ch4: flip-flop SR, D, JK, T + mạch tuần tự",
    "core": "Tuần tự: ngõ ra phụ thuộc vào + trạng thái trước (có nhớ). Flip-flop = ô nhớ 1 bit. D: Q⁺ = D. JK: J = K = 1 thì lật",
    "cach": "D và JK là chính, SR đọc lướt (S = R = 1 cấm)",
    "ck": "D flip-flop chạy sao khi có xung clock? · Tổ hợp khác tuần tự ở đâu?"
   }
  ],
  "gd2": [
   {
    "nd": "Thi thử vấn đáp Ch1→4 (tui hỏi như thầy, ní trả lời bằng lời)",
    "cach": "Mỗi câu 30–60 giây, ghi âm nghe lại, câu ấp úng viết lại dàn ý 3 ý",
    "khi": "15–16/12"
   },
   {
    "nd": "Op-Amp cộng, trừ, vi phân, tích phân",
    "cach": "Vẫn dùng 2 quy tắc vàng để suy",
    "khi": "Khi chắc đảo + không đảo"
   },
   {
    "nd": "Bìa Karnaugh 3–4 biến",
    "cach": "Gom ô 1 theo nhóm 1, 2, 4, 8",
    "khi": "Sau phiên 5"
   },
   {
    "nd": "Khuếch đại FET (CS, CD, CG)",
    "cach": "Giống CE/CC/CB nhưng dùng FET, ít hỏi",
    "khi": "Nếu dư giờ"
   },
   {
    "nd": "Bộ đếm, thanh ghi",
    "cach": "Ứng dụng flip-flop",
    "khi": "Nếu dư giờ"
   },
   {
    "nd": "Phân tích AC chi tiết, hồi tiếp, dao động",
    "cach": "Tính nặng, vấn đáp hiếm hỏi sâu",
    "khi": "Bỏ nếu không kịp"
   }
  ]
 },
 "KTCT": {
  "y": "Trắc nghiệm ĐƯỢC MANG TÀI LIỆU: không cần thuộc, cần HIỂU khung 6 chương để biết câu hỏi nằm ở đâu, tự bấm được bài tính chương 3, và có sổ tra cứu tra 1 câu dưới 30 giây.",
  "tu": "2026-12-14",
  "xong": "2026-12-17",
  "gd1": [
   {
    "tg": 60,
    "nd": "Ch1: đối tượng, phương pháp, chức năng + làm quen giáo trình",
    "core": "Đối tượng: quan hệ sản xuất và trao đổi (trong liên hệ với LLSX, KTTT). Phương pháp chính: trừu tượng hóa khoa học. 4 chức năng: nhận thức, thực tiễn, tư tưởng, phương pháp luận",
    "cach": "Đọc mục lục giáo trình, dán giấy nhớ màu đầu mỗi chương. Bắt đầu sổ tra cứu: từ khóa → trang",
    "ck": "Phương pháp nghiên cứu đặc trưng của KTCT là gì?"
   },
   {
    "tg": 90,
    "nd": "Ch2: hàng hóa, tiền tệ",
    "core": "2 điều kiện ra đời SX hàng hóa (phân công lao động XH, tách biệt kinh tế). 2 thuộc tính: giá trị sử dụng, giá trị. Tính 2 mặt của lao động (cụ thể, trừu tượng). Lượng giá trị: NSLĐ tăng → giá trị 1 đơn vị giảm; cường độ tăng → không đổi. 5 chức năng tiền",
    "cach": "Đây là chương nền: đọc kỹ. Ghi vào sổ mọi danh sách có số (2 điều kiện, 5 chức năng…)",
    "ck": "NSLĐ tăng gấp đôi thì giá trị 1 sản phẩm thay đổi sao? Tăng cường độ thì sao?"
   },
   {
    "tg": 60,
    "nd": "Ch2: thị trường, các quy luật, vai trò các chủ thể",
    "core": "Quy luật giá trị (SX và trao đổi theo hao phí LĐ XH cần thiết), cung cầu, cạnh tranh, lưu thông tiền tệ. Chủ thể: người SX, người tiêu dùng, trung gian, nhà nước",
    "cach": "Đọc lướt phần ví dụ, ghi tác động của quy luật giá trị vào sổ",
    "ck": "Quy luật giá trị có những tác động gì?"
   },
   {
    "tg": 60,
    "nd": "Ch3: nguồn gốc giá trị thặng dư",
    "core": "T – H – T′, T′ = T + m. Hàng hóa sức lao động (2 điều kiện, 2 thuộc tính, giá trị sử dụng tạo ra giá trị mới lớn hơn). c bất biến, v khả biến. m′ = m/v·100%, M = m′·V",
    "cach": "Phần tính toán PHẢI tự bấm: làm 3 bài m′, M ngay trong phiên. Chép trang công thức vào sổ",
    "ck": "c = 200, v = 50, m = 100 → m′? (200%)"
   },
   {
    "tg": 60,
    "nd": "Ch3: sản xuất m tuyệt đối/tương đối, tích lũy, lợi nhuận",
    "core": "Tuyệt đối: kéo dài ngày lao động. Tương đối: rút ngắn TG LĐ tất yếu nhờ tăng NSLĐ XH. Siêu ngạch. Tích lũy = tư bản hóa m. k = c + v, p′ = m/(c + v). Lợi nhuận bình quân, lợi tức, địa tô",
    "cach": "Làm 3 bài p′ và tích lũy. Đọc lướt địa tô chênh lệch",
    "ck": "c = 800, v = 200, m′ = 100% → p′? (20%)"
   },
   {
    "tg": 60,
    "nd": "Ch4: cạnh tranh và độc quyền",
    "core": "Nguyên nhân hình thành độc quyền. 5 đặc điểm (Lênin): tổ chức độc quyền, tư bản tài chính, xuất khẩu tư bản, phân chia thế giới về kinh tế, về lãnh thổ. Độc quyền nhà nước",
    "cach": "Ghi 5 đặc điểm vào sổ, lướt lịch sử",
    "ck": "Xuất khẩu tư bản khác xuất khẩu hàng hóa chỗ nào?"
   },
   {
    "tg": 90,
    "nd": "Ch5 + Ch6 theo từ khóa, chốt sổ tra cứu",
    "core": "Ch5: KT thị trường định hướng XHCN (khái niệm, tính tất yếu, đặc trưng), quan hệ lợi ích kinh tế, vai trò nhà nước. Ch6: CNH – HĐH, CMCN 4.0, hội nhập kinh tế quốc tế",
    "cach": "Hai chương này nhiều chữ, ít logic: KHÔNG đọc kỹ, chỉ lập từ khóa → trang. Cuối phiên tự đặt 10 câu, tra mỗi câu ≤ 30 giây",
    "ck": "Tra trong 30 giây: đặc trưng của KTTT định hướng XHCN ở Việt Nam nằm trang nào?"
   }
  ],
  "gd2": [
   {
    "nd": "Đề trắc nghiệm thử mở tài liệu, bấm giờ",
    "cach": "Lượt 1 làm câu biết chắc, lượt 2 mới tra; câu tra quá lâu → bổ sung sổ",
    "khi": "Sáng 18/12"
   },
   {
    "nd": "Bài tính chương 3 nâng cao (chu chuyển tư bản, địa tô)",
    "cach": "Chỉ làm nếu đề thử có dạng này",
    "khi": "Nếu dư giờ"
   },
   {
    "nd": "Đọc kỹ ví dụ, lịch sử trong Ch5–6",
    "cach": "Tài liệu mang vào được, không cần đọc trước",
    "khi": "Không cần"
   }
  ]
 },
 "Toán KT": {
  "y": "Trắc nghiệm 40 câu / 80 phút, KHÔNG tài liệu: phải thuộc bảng và nhanh tay. Z + Laplace chiếm ~42% đề, hàm phức (đã xong Ngày 1) là nền cho thặng dư.",
  "tu": "2026-12-19",
  "xong": "2026-12-22",
  "gd1": [
   {
    "tg": 60,
    "nd": "Ôn hàm phức Ngày 1 + làm lại 8 câu đề 104 (1, 4, 18, 20, 28, 31, 37, 39)",
    "core": "Dạng đại số, lượng giác, mũ; căn phức; hàm giải tích (Cauchy–Riemann)",
    "cach": "Làm không xem lời giải, sai câu nào ôn đúng mục đó trên web",
    "ck": "8/8 câu đúng"
   },
   {
    "tg": 90,
    "nd": "Tích phân phức: định lý Cauchy, công thức tích phân Cauchy",
    "core": "Hàm giải tích trong miền → tích phân vòng = 0. ∮ f(z)/(z−a) dz = 2πi·f(a) khi a nằm trong đường cong",
    "cach": "Luôn hỏi trước: điểm bất thường có nằm TRONG đường cong không. Làm 4 bài",
    "ck": "∮ e^z/(z−1) dz trên |z| = 2? (2πi·e)"
   },
   {
    "tg": 90,
    "nd": "Chuỗi Taylor/Laurent, điểm bất thường, thặng dư",
    "core": "Bỏ được, cực cấp n, cốt yếu. Cực đơn: Res = lim (z−a)·f(z). ∮ f dz = 2πi·Σ Res bên trong",
    "cach": "Laurent chỉ cần dạng dùng 1/(1−z) = Σzⁿ. Làm 5 bài thặng dư",
    "ck": "Res(1/(z² + 1), i)? (1/(2i))"
   },
   {
    "tg": 60,
    "nd": "Laplace thuận: bảng + tính chất",
    "core": "1 → 1/s · tⁿ → n!/sⁿ⁺¹ · e^(at) → 1/(s−a) · sin ωt → ω/(s²+ω²) · cos ωt → s/(s²+ω²) · dịch e^(at)f(t) → F(s−a) · f′ → sF − f(0)",
    "cach": "Thuộc bảng bằng cách viết lại từ trí nhớ 2 lần. Làm 6 câu",
    "ck": "L{e^(2t)·sin 3t}? (3/((s−2)² + 9))"
   },
   {
    "tg": 60,
    "nd": "Laplace ngược + giải PTVP",
    "core": "Tách phân thức tối giản → tra bảng ngược. PTVP: Laplace 2 vế → giải Y(s) → biến đổi ngược",
    "cach": "Làm 3 bài ngược + 2 PTVP. Trắc nghiệm: thử thế đáp án vào cũng được",
    "ck": "L⁻¹{1/(s(s+1))}? (1 − e^(−t))"
   },
   {
    "tg": 60,
    "nd": "Biến đổi Z thuận: bảng + tính chất",
    "core": "δ[n] → 1 · u[n] → z/(z−1) · aⁿu[n] → z/(z−a) · n·u[n] → z/(z−1)² · x[n−k] → z^(−k)X(z)",
    "cach": "So song song với bảng Laplace (e^(at) ↔ aⁿ) để nhớ nhanh. Làm 6 câu",
    "ck": "Z{2ⁿu[n]}? (z/(z−2))"
   },
   {
    "tg": 60,
    "nd": "Z ngược + phương trình sai phân",
    "core": "Tách X(z)/z thành phân thức → nhân lại z → tra bảng. Giải PT sai phân bằng Z",
    "cach": "Làm 3 bài ngược + 2 bài sai phân",
    "ck": "Z⁻¹{z/(z−0,5)}? (0,5ⁿ·u[n])"
   }
  ],
  "gd2": [
   {
    "nd": "Đề thử 40 câu / 80 phút (3 đề)",
    "cach": "2 phút/câu, quá 3 phút bỏ qua, vòng 2 quay lại. Mục tiêu ≥ 37/40",
    "khi": "24, 26, 27/12"
   },
   {
    "nd": "Chữa đề + sổ lỗi theo dạng",
    "cach": "Mỗi câu sai làm lại 1 câu cùng dạng",
    "khi": "Ngay sau mỗi đề"
   },
   {
    "nd": "Viết lại 2 bảng Laplace, Z từ trí nhớ",
    "cach": "Đúng 100% mới thôi",
    "khi": "28–29/12"
   },
   {
    "nd": "Cực cấp cao, Laurent nhiều vành khăn",
    "cach": "Dạng khó, ít câu",
    "khi": "Nếu dư giờ"
   }
  ]
 },
 "MATLAB": {
  "y": "Thi thực hành 60 phút, 10 đề cùng khung a–e. 20% cốt lõi = cái khung a–e gõ được từ trang trắng không nhìn code. Ken quen Python nên chỉ cần quen cú pháp + bẫy.",
  "tu": "2026-12-19",
  "xong": "2026-12-23",
  "gd1": [
   {
    "tg": 60,
    "nd": "Phần a + b từ trang trắng (đề 05)",
    "core": "a) t = 0:dt:T; x, v, a bằng exp() và .* · b) [m, i] = max(x), thời điểm t(i), fprintf có đơn vị",
    "cach": "Gõ trên máy, không nhìn code đề 03. Dò lỗi cũ: exp(), dấu chấm, -0.2",
    "ck": "Viết lại dòng x = 5e^(−0,2t)·sin3t đúng cú pháp"
   },
   {
    "tg": 60,
    "nd": "Phần c: figure, subplot, nhãn đồ thị",
    "core": "subplot(3,1,k) = tờ giấy chia 3 ô dọc, chỉ vào ô k. Mỗi ô đủ title, xlabel, ylabel, grid on (thiếu là mất điểm)",
    "cach": "Gõ c cho đề 05, rồi đổi sang 2 ô ngang (1,2,k)",
    "ck": "subplot(3,1,2) là ô nào? (ô giữa)"
   },
   {
    "tg": 60,
    "nd": "Phần d: đếm / tìm theo điều kiện",
    "core": "idx = abs(v) > 4; n = sum(idx); · find() trả vị trí · cách 2: for + if + biến đếm",
    "cach": "Gõ cả 2 cách, so đáp số. Đề 03: 203 / 601 mẫu",
    "ck": "sum(v > 4) khác find(v > 4) chỗ nào? (đếm vs vị trí)"
   },
   {
    "tg": 60,
    "nd": "Hàm, for, if, bẫy hay dính",
    "core": "function y = f(x) ... end · for k = 1:length(t) · if ... elseif ... end · i bị ghi đè khi gọi max rồi min",
    "cach": "Viết lại phần d bằng hàm riêng; đọc mục bẫy MATLAB trên web",
    "ck": "[xmax, i] = max(x) rồi [xmin, i] = min(x) thì in t(i) ra gì? (thời điểm của min)"
   },
   {
    "tg": 90,
    "nd": "Phần e: App Designer, dựng giao diện",
    "core": "Kéo Edit Field (Numeric), Button, UIAxes. Mỗi thành phần có tên app.TenThanhPhan",
    "cach": "Dựng giao diện trước, chưa code. Đặt tên rõ: app.TEditField, app.VeButton",
    "ck": "Đọc giá trị ô nhập T thế nào? (app.TEditField.Value)"
   },
   {
    "tg": 90,
    "nd": "Phần e: callback, vẽ lên UIAxes",
    "core": "ButtonPushed callback: đọc Value → tính t, x → plot(app.UIAxes, t, x) → title(app.UIAxes, ...)",
    "cach": "Làm phần e đề 01 trọn vẹn, chạy thử với 2 bộ số",
    "ck": "Quên app.UIAxes trong plot thì chuyện gì xảy ra? (vẽ ra cửa sổ figure riêng)"
   },
   {
    "tg": 60,
    "nd": "Ráp trọn đề 01 a–e từ trang trắng",
    "core": "Một file .m cho a–d + một app cho e, lưu file liên tục",
    "cach": "Bấm giờ 60 phút như thi thật",
    "ck": "Xong a–e trong 60 phút"
   }
  ],
  "gd2": [
   {
    "nd": "Đề 06 → 10, mỗi đề 60 phút bấm giờ",
    "cach": "Lưu file liên tục, chữa lỗi ngay sau đề",
    "khi": "24–28/12"
   },
   {
    "nd": "Simulink: Step, Gain, Integrator, Transfer Fcn, Scope",
    "cach": "Chỉ học nếu đề có phần Simulink",
    "khi": "28/12 nếu cần"
   },
   {
    "nd": "Gõ lại khung a–e 1 lần trước thi",
    "cach": "Không học mới",
    "khi": "29/12"
   }
  ]
 },
 "C++": {
  "y": "Đồ án nhóm 1 (Quản lý sinh viên) + vấn đáp TỪNG NGƯỜI, thầy hỏi ai cũng phải nắm hết. Ken mạnh lập trình → 8h cốt lõi dồn vào hiểu toàn bộ khung đồ án và lý thuyết OOP thầy hay hỏi, không học lại cú pháp.",
  "tu": "2027-01-02",
  "xong": "2027-01-05",
  "gd1": [
   {
    "tg": 60,
    "nd": "OOP nền qua lớp Nguoi, SinhVien",
    "core": "class, public/private/protected, constructor, virtual + override (đa hình), gọi Nguoi::nhap() trong lớp con",
    "cach": "Đọc khung_doan.cpp phần lớp Nguoi, SinhVien; nói lại bằng lời từng dòng",
    "ck": "Thiếu virtual thì gọi qua con trỏ Nguoi* chạy hàm của ai? (lớp cha)"
   },
   {
    "tg": 60,
    "nd": "Phần của Ken: SinhVien::nhap/hienThi + themSV",
    "core": "Nhập mã SV, lớp, ngành; chống trùng mã; giới hạn 100 SV; cin.ignore trước getline",
    "cach": "Code xong, test với mã trùng và khi đủ 100 SV",
    "ck": "Vì sao phải cin.ignore() trước getline? (còn ký tự xuống dòng trong bộ đệm)"
   },
   {
    "tg": 90,
    "nd": "Đọc hiểu toàn khung QuanLySinhVien",
    "core": "Mảng ds + diem[100][10], doiCho đổi cả hàng điểm, xoaSV dồn mảng, sapXep, tìm kiếm, thống kê: hàm nào gọi hàm nào",
    "cach": "Đọc phần của 8 bạn còn lại, mỗi hàm tóm 1 câu. Thầy hỏi phần người khác nên đây là phiên quan trọng nhất",
    "ck": "Xóa SV thứ i thì mảng diem phải làm gì? (dồn hàng i+1.. lên)"
   },
   {
    "tg": 60,
    "nd": "Đa kế thừa, kế thừa ảo (SinhVienVuaHocVuaLam)",
    "core": "Vấn đề kim cương: thiếu virtual thì có 2 bản Nguoi. Kế thừa ảo → lớp cuối tự gọi constructor của Nguoi",
    "cach": "Vẽ sơ đồ 4 lớp trên giấy, chỉ chỗ virtual",
    "ck": "Bỏ virtual ở SinhVien, NguoiLamThem thì hoTen bị gì? (2 bản, gọi bị mơ hồ)"
   },
   {
    "tg": 60,
    "nd": "Hàm bạn, lớp bạn, nạp chồng toán tử",
    "core": "friend class QuanLySinhVien truy cập private · friend ostream& operator<<(ostream&, const SinhVien&)",
    "cach": "Viết thử operator<< cho SinhVien",
    "ck": "Hàm bạn có phải hàm thành viên không? (không, không có this)"
   },
   {
    "tg": 60,
    "nd": "Tham chiếu, con trỏ, const, bảng setw",
    "core": "Truyền tham trị vs tham chiếu vs con trỏ · hàm const không sửa đối tượng · setw, left, setprecision kẻ bảng",
    "cach": "Giải thích từng chữ const trong khung",
    "ck": "void hienThi() const nghĩa là gì?"
   },
   {
    "tg": 90,
    "nd": "Soạn + nói thử 15 câu vấn đáp",
    "core": "Mỗi câu: định nghĩa → chỉ chỗ trong code nhóm → vì sao dùng",
    "cach": "Dùng 15 câu ở tab C++ trên web (#cpp-vandap), nói to, câu nào ấp úng ghi lại",
    "ck": "Giải thích luồng chạy từ menu tới themSV"
   }
  ],
  "gd2": [
   {
    "nd": "Chạy thử toàn đồ án, giải thích chéo phần người khác",
    "cach": "Họp nhóm, mỗi người giải thích 1 phần không phải của mình",
    "khi": "06/01"
   },
   {
    "nd": "Thi thử vấn đáp cả nhóm",
    "cach": "Hỏi vặn nhau: sửa 1 dòng thì chạy ra sao",
    "khi": "07/01"
   },
   {
    "nd": "Template, STL, ngoại lệ",
    "cach": "Ngoài đồ án, chỉ đọc nếu thầy có nhắc",
    "khi": "Nếu dư giờ"
   }
  ]
 },
 "Triết": {
  "y": "Trắc nghiệm, có ngân hàng 511 câu + 106 câu của thầy. 20% cốt lõi = vấn đề cơ bản của triết học, vật chất – ý thức, phép biện chứng (2 nguyên lý, 3 quy luật, 6 cặp phạm trù) và chủ nghĩa duy vật lịch sử. Hiểu khung rồi luyện câu mới nhanh.",
  "tu": "2027-01-03",
  "xong": "2027-01-09",
  "gd1": [
   {
    "tg": 90,
    "nd": "Ch1: triết học và vấn đề cơ bản của triết học",
    "core": "Vấn đề cơ bản có 2 mặt: bản thể luận (vật chất hay ý thức có trước), nhận thức luận (có nhận thức được thế giới không). CNDV vs CNDT; 3 hình thức CNDV (chất phác, siêu hình, biện chứng); khả tri vs bất khả tri",
    "cach": "Học sơ đồ phân nhánh, làm câu chương 1 trong 106 câu trên web",
    "ck": "Trả lời mặt thứ hai của vấn đề cơ bản thế nào thì là khả tri?"
   },
   {
    "tg": 90,
    "nd": "Ch2: vật chất, ý thức, quan hệ giữa chúng",
    "core": "Định nghĩa vật chất của Lênin (thực tại khách quan, đem lại cho con người trong cảm giác, tồn tại không lệ thuộc cảm giác). Vận động 5 hình thức. Ý thức: nguồn gốc tự nhiên + xã hội, bản chất. Vật chất quyết định ý thức, ý thức tác động trở lại",
    "cach": "Thuộc nguyên văn định nghĩa Lênin (hay ra câu bắt từ khóa)",
    "ck": "Nguồn gốc xã hội của ý thức gồm những gì? (lao động, ngôn ngữ)"
   },
   {
    "tg": 60,
    "nd": "Phép biện chứng: 2 nguyên lý",
    "core": "Mối liên hệ phổ biến → quan điểm toàn diện, lịch sử – cụ thể. Sự phát triển → quan điểm phát triển",
    "cach": "Mỗi nguyên lý: nội dung → ý nghĩa phương pháp luận",
    "ck": "Nguyên lý nào dẫn tới quan điểm toàn diện?"
   },
   {
    "tg": 60,
    "nd": "3 quy luật cơ bản",
    "core": "Lượng – chất (độ, điểm nút, bước nhảy) = cách thức. Mâu thuẫn = nguồn gốc, động lực. Phủ định của phủ định = khuynh hướng (xoáy ốc)",
    "cach": "Bảng 3 cột: quy luật → chỉ ra cái gì của sự phát triển",
    "ck": "Quy luật nào chỉ ra NGUỒN GỐC của sự phát triển? (mâu thuẫn)"
   },
   {
    "tg": 60,
    "nd": "6 cặp phạm trù + lý luận nhận thức",
    "core": "Riêng – chung, nguyên nhân – kết quả, tất nhiên – ngẫu nhiên, nội dung – hình thức, bản chất – hiện tượng, khả năng – hiện thực. Thực tiễn: cơ sở, động lực, mục đích, tiêu chuẩn của chân lý",
    "cach": "Mỗi cặp 1 ví dụ đời thường. Làm câu ngân hàng phần này",
    "ck": "Tiêu chuẩn của chân lý là gì? (thực tiễn)"
   },
   {
    "tg": 60,
    "nd": "Ch3: LLSX – QHSX, CSHT – KTTT, hình thái KT–XH",
    "core": "QHSX phải phù hợp trình độ LLSX (LLSX quyết định). CSHT quyết định KTTT, KTTT tác động trở lại. 5 hình thái KT–XH",
    "cach": "Sơ đồ 2 tầng: CSHT dưới, KTTT trên",
    "ck": "Trong LLSX yếu tố nào quyết định? (người lao động)"
   },
   {
    "tg": 60,
    "nd": "Giai cấp, dân tộc, nhà nước, cách mạng XH, ý thức XH, con người",
    "core": "Định nghĩa giai cấp của Lênin. Nhà nước: nguồn gốc, bản chất, chức năng. Tồn tại XH quyết định ý thức XH. Bản chất con người = tổng hòa các quan hệ XH",
    "cach": "Từ khóa + câu ngân hàng, lướt phần lịch sử",
    "ck": "Bản chất con người là gì?"
   }
  ],
  "gd2": [
   {
    "nd": "Ngân hàng 511 câu vòng 1",
    "cach": "Làm hết, đánh dấu câu sai",
    "khi": "09–10/01"
   },
   {
    "nd": "106 câu của thầy (tab Triết trên web)",
    "cach": "Không nhìn đáp án, mục tiêu ≥ 96/106",
    "khi": "11/01"
   },
   {
    "nd": "Vòng 2, vòng 3: chỉ câu sai",
    "cach": "Làm tới khi đúng hết",
    "khi": "11–13/01"
   },
   {
    "nd": "Đề thử bấm giờ",
    "cach": "Mục tiêu ≥ 9",
    "khi": "12–13/01"
   },
   {
    "nd": "Câu chưa chắc (BT2-10, ÔT 4, 13, 15, 22, 52)",
    "cach": "Hỏi thầy hoặc bạn",
    "khi": "Trước 14/01"
   }
  ]
 }
};
