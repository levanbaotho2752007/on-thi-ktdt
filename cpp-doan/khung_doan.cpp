// ======================================================================
//  ĐỒ ÁN C++ - NHÓM 1 - ĐỀ TÀI 1: QUẢN LÝ SINH VIÊN VÀ KẾT QUẢ HỌC TẬP
//  FILE KHUNG (bản đề xuất để cả nhóm thống nhất trước khi code)
//  - Đã chốt sẵn TÊN LỚP, TÊN HÀM, KIỂU DỮ LIỆU để 9 người code song song
//    mà ghép lại không vỡ.
//  - Chỗ nào ghi "TODO [tên]" là phần của người đó. Sửa thân hàm thoải mái,
//    nhưng ĐỔI TÊN HÀM / THAM SỐ thì báo cả nhóm trước.
//  - Biên dịch: g++ -std=c++17 khung_doan.cpp -o doan
// ======================================================================
#include <iostream>
#include <iomanip>
#include <string>
#include <sstream>   // stringstream: tách ngày dd/mm/yyyy
#include <cstdio>    // snprintf: chuẩn hóa chuỗi ngày
using namespace std;

const int MAX_SV  = 100;  // yêu cầu m): tối đa 100 sinh viên
const int MAX_MON = 10;   // yêu cầu m): tối đa 10 môn

// ----------------------------------------------------------------------
// Hàm nhập có kiểm tra dữ liệu (dùng chung cho cả nhóm)
// TODO [Toàn Nguyễn]: thêm nhapNgay() kiểm tra ngày sinh hợp lệ (năm nhuận...)
// ----------------------------------------------------------------------
int nhapSoNguyen(const string& loiNhac, int min, int max) {
    int x;
    while (true) {
        cout << loiNhac;
        if (cin >> x && x >= min && x <= max) { cin.ignore(1000, '\n'); return x; }
        cout << "  -> Khong hop le, nhap so tu " << min << " den " << max << "!\n";
        cin.clear(); cin.ignore(1000, '\n');   // xóa trạng thái lỗi khi gõ chữ
    }
}
float nhapDiem(const string& loiNhac) {        // điểm 0..10
    float x;
    while (true) {
        cout << loiNhac;
        if (cin >> x && x >= 0 && x <= 10) { cin.ignore(1000, '\n'); return x; }
        cout << "  -> Diem phai tu 0 den 10!\n";
        cin.clear(); cin.ignore(1000, '\n');
    }
}
string nhapChuoiKhacRong(const string& loiNhac) {
    string s;
    do { cout << loiNhac; getline(cin, s); } while (s.empty());
    return s;
}
// Nhập số thực dương (>0) - dùng cho lương/giờ, số giờ làm   [khung chung]
float nhapSoThucDuong(const string& loiNhac) {
    float x;
    while (true) {
        cout << loiNhac;
        if (cin >> x && x > 0) { cin.ignore(1000, '\n'); return x; }
        cout << "  -> Phai la so duong!\n";
        cin.clear(); cin.ignore(1000, '\n');
    }
}
// Đổi chuỗi về chữ thường để tìm kiếm không phân biệt hoa/thường   [Nguyễn Đình Quý]
string toLowerStr(string s) {
    for (size_t i = 0; i < s.size(); i++) s[i] = tolower((unsigned char)s[i]);
    return s;
}
// Nhập ngày sinh dd/mm/yyyy có kiểm tra (kể cả năm nhuận)   [Toàn Nguyễn - PHẦN NÀY CLAUDE LÀM GIÙM, Toàn xem lại/thay nếu muốn]
string nhapNgay(const string& loiNhac) {
    while (true) {
        cout << loiNhac;
        string s; getline(cin, s);
        int d = 0, m = 0, y = 0; char c1 = 0, c2 = 0;          // tách dd/mm/yyyy
        stringstream ss(s);
        if (ss >> d >> c1 >> m >> c2 >> y && c1 == '/' && c2 == '/' && !(ss >> c1)) {
            bool nhuan = (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);
            int ngayTrongThang[] = {31, nhuan ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
            if (y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= ngayTrongThang[m - 1]) {
                // chuẩn hóa về dd/mm/yyyy (ví dụ 1/1/2005 -> 01/01/2005)
                char buf[11];
                snprintf(buf, sizeof(buf), "%02d/%02d/%04d", d, m, y);
                return string(buf);
            }
        }
        cout << "  -> Ngay khong hop le! Nhap dang dd/mm/yyyy (vd 29/02/2004).\n";
    }
}

// ----------------------------------------------------------------------
// struct môn học (yêu cầu l)        TODO [Nguyễn Ngọc Hiếu]
// ----------------------------------------------------------------------
struct MonHoc {
    string maMon;
    string tenMon;
    int soTinChi;
};

// ----------------------------------------------------------------------
// Lớp Nguoi - lớp cơ sở (yêu cầu k)   TODO [Nguyễn Đăng Khôi]
// ----------------------------------------------------------------------
class Nguoi {
protected:
    string hoTen, ngaySinh, gioiTinh;
public:
    Nguoi(string ht = "", string ns = "", string gt = "") : hoTen(ht), ngaySinh(ns), gioiTinh(gt) {}
    virtual ~Nguoi() {}                       // hàm hủy ảo: xóa qua con trỏ lớp cha không rò bộ nhớ
    virtual void nhap();                      // nhập họ tên, ngày sinh, giới tính
    virtual void hienThi() const;             // ĐA HÌNH: lớp con override
    string getHoTen() const { return hoTen; }
    string getTen() const;                    // lấy TÊN (chữ cuối) để sắp xếp theo tên
    // setter để Quý sửa thông tin (KHÔNG cho sửa mã SV)   [Nguyễn Đình Quý cần]
    void setHoTen(const string& ht)   { hoTen = ht; }
    void setNgaySinh(const string& ns){ ngaySinh = ns; }
    void setGioiTinh(const string& gt){ gioiTinh = gt; }
};
void Nguoi::nhap() {
    hoTen = nhapChuoiKhacRong("Ho ten: ");
    ngaySinh = nhapNgay("Ngay sinh (dd/mm/yyyy): ");   // [Toàn] đã có kiểm tra ngày hợp lệ
    gioiTinh = nhapSoNguyen("Gioi tinh (1 = Nam, 0 = Nu): ", 0, 1) ? "Nam" : "Nu";
}
void Nguoi::hienThi() const {
    cout << left << setw(25) << hoTen << setw(12) << ngaySinh << setw(5) << gioiTinh;
}
string Nguoi::getTen() const {
    size_t p = hoTen.find_last_of(' ');
    return p == string::npos ? hoTen : hoTen.substr(p + 1);
}

// ----------------------------------------------------------------------
// Lớp SinhVien: kế thừa ẢO từ Nguoi (yêu cầu k, l)   TODO [Ken (Thọ)] phần a
// virtual public: để SinhVienVuaHocVuaLam chỉ có MỘT bản Nguoi (tránh "kim cương")
// ----------------------------------------------------------------------
class SinhVien : virtual public Nguoi {
protected:
    string maSV, lop, nganh;
    float dtb;                                // điểm trung bình, tính bởi tinhDiemTB()
public:
    SinhVien() : dtb(0) {}
    void nhap() override;                     // a) nhập mã SV, lớp, ngành (+ gọi Nguoi::nhap)
    void hienThi() const override;
    void tinhDiemTB(const float diemSV[], const MonHoc mon[], int soMon);   // d) TODO [Lê Sỹ Hải Ninh]
    string xepLoai() const;                                                // d) TODO [Lê Sỹ Hải Ninh]
    virtual string loai() const { return "SV"; }                           // để thống kê/hiển thị loại SV
    string getMaSV() const { return maSV; }
    float getDTB() const { return dtb; }
    // HÀM BẠN so sánh điểm (yêu cầu l)   TODO [Nguyễn Thành Luân]
    friend bool soSanhDTB(const SinhVien& a, const SinhVien& b);   // true nếu a.dtb < b.dtb
    friend bool soSanhTen(const SinhVien& a, const SinhVien& b);   // true nếu tên a < tên b
    friend class QuanLySinhVien;
};
void SinhVien::nhap() {
    Nguoi::nhap();
    maSV  = nhapChuoiKhacRong("Ma SV: ");     // kiểm tra TRÙNG mã làm ở QuanLySinhVien::themSV
    lop   = nhapChuoiKhacRong("Lop: ");
    nganh = nhapChuoiKhacRong("Nganh: ");
}
void SinhVien::hienThi() const {
    cout << left << setw(12) << maSV;
    Nguoi::hienThi();
    cout << setw(12) << lop << setw(6) << fixed << setprecision(2) << dtb << setw(11) << xepLoai();
}
// --- Phần Lê Sỹ Hải Ninh (ý d): trung bình có trọng số tín chỉ ---
void SinhVien::tinhDiemTB(const float diemSV[], const MonHoc mon[], int soMon) {
    if (soMon <= 0) { dtb = 0.0f; return; }        // chưa có môn -> tránh chia 0
    float tongDiem = 0.0f; int tongTinChi = 0;
    for (int j = 0; j < soMon; j++) {
        tongDiem   += diemSV[j] * mon[j].soTinChi;
        tongTinChi += mon[j].soTinChi;
    }
    dtb = (tongTinChi > 0) ? (tongDiem / tongTinChi) : 0.0f;   // bảo vệ chia 0
}
string SinhVien::xepLoai() const {
    if (dtb >= 8.0f) return "Gioi";
    if (dtb >= 6.5f) return "Kha";
    if (dtb >= 5.0f) return "Trung binh";
    return "Yeu";
}
bool soSanhDTB(const SinhVien& a, const SinhVien& b) { return a.dtb < b.dtb; }
bool soSanhTen(const SinhVien& a, const SinhVien& b) { return a.getTen() < b.getTen(); }

// ----------------------------------------------------------------------
// Lớp NguoiLamThem: kế thừa ẢO từ Nguoi      TODO [Lê Công Khang]
// ----------------------------------------------------------------------
class NguoiLamThem : virtual public Nguoi {
protected:
    string congViec, noiLam;
    float soGioLam;        // Khang: số giờ làm
    float luongTheoGio;    // Khang: tiền công mỗi giờ
public:
    NguoiLamThem() : soGioLam(0), luongTheoGio(0) {}
    void nhap() override;
    void hienThi() const override;
    double tinhThuNhap() const { return (double)soGioLam * luongTheoGio; }  // Khang: thu nhập
    // set trực tiếp để nạp dữ liệu mẫu không cần gõ tay   [Toàn cần]
    void setLamThem(const string& cv, const string& nl, float gio, float luong) {
        congViec = cv; noiLam = nl; soGioLam = gio; luongTheoGio = luong;
    }
};
void NguoiLamThem::nhap() {
    Nguoi::nhap();
    congViec     = nhapChuoiKhacRong("Cong viec lam them: ");
    noiLam       = nhapChuoiKhacRong("Noi lam: ");
    soGioLam     = nhapSoThucDuong("So gio lam: ");
    luongTheoGio = nhapSoThucDuong("Tien cong moi gio (VND): ");
}
void NguoiLamThem::hienThi() const {
    Nguoi::hienThi();
    cout << setw(15) << congViec << fixed << setprecision(0) << tinhThuNhap() << " VND";
}

// ----------------------------------------------------------------------
// Lớp SinhVienVuaHocVuaLam: ĐA KẾ THỪA       TODO [Lê Công Khang]
// Lưu ý vấn đáp: vì kế thừa ảo nên lớp cuối cùng phải tự gọi constructor của Nguoi,
// và nhap() KHÔNG được gọi Nguoi::nhap() 2 lần (gọi SinhVien::nhap rồi chỉ nhập phần làm thêm).
// ----------------------------------------------------------------------
class SinhVienVuaHocVuaLam : public SinhVien, public NguoiLamThem {
public:
    SinhVienVuaHocVuaLam() : Nguoi() {}
    void nhap() override;
    void hienThi() const override;
    string loai() const override { return "SV-VHVL"; }
};
// --- Phần Lê Công Khang: nhập/hiển thị cho SV vừa học vừa làm ---
void SinhVienVuaHocVuaLam::nhap() {
    SinhVien::nhap();          // gọi Nguoi::nhap() 1 LẦN qua đây (kế thừa ảo), rồi nhập phần làm thêm
    congViec     = nhapChuoiKhacRong("Cong viec lam them: ");
    noiLam       = nhapChuoiKhacRong("Noi lam: ");
    soGioLam     = nhapSoThucDuong("So gio lam: ");
    luongTheoGio = nhapSoThucDuong("Tien cong moi gio (VND): ");
}
void SinhVienVuaHocVuaLam::hienThi() const {
    SinhVien::hienThi();
    cout << " | Lam them: " << congViec
         << " (" << fixed << setprecision(0) << tinhThuNhap() << " VND)";
}

// ----------------------------------------------------------------------
// Lớp QuanLySinhVien (yêu cầu k, l)            TODO [Nguyễn Đăng Khôi] khung + menu
// diem[i][j] = điểm của sinh viên thứ i (cùng chỉ số với ds[i]) ở môn thứ j
// QUY TẮC VÀNG: mọi thao tác đổi chỗ / xóa ds[i] PHẢI đổi chỗ / xóa luôn hàng diem[i]
// ----------------------------------------------------------------------
class QuanLySinhVien {
private:
    SinhVien* ds[MAX_SV];          // con trỏ lớp cha -> chứa được cả SinhVienVuaHocVuaLam (đa hình)
    float diem[MAX_SV][MAX_MON];   // mảng 2 chiều theo đề
    MonHoc mon[MAX_MON];
    int soSV, soMon;
    int timViTriTheoMa(const string& ma) const;   // trả -1 nếu không có. TODO [Nguyễn Đình Quý]
    void doiCho(int i, int j);                    // đổi ds[i]<->ds[j] VÀ hàng diem. TODO [Luân]
public:
    QuanLySinhVien() : soSV(0), soMon(0) {}
    ~QuanLySinhVien() { for (int i = 0; i < soSV; i++) delete ds[i]; }
    void nhapMonHoc();          // nhập danh sách môn (<=10)        TODO [Hiếu]
    void themSV();              // a) nhập DSSV, chống trùng mã, <=100   TODO [Ken]
    void nhapDiem();            // b) nhập điểm từng SV                  TODO [Hiếu]
    void hienThiBang() const;   // c) bảng có kẻ cột (setw)              TODO [Ninh]
    void tinhTatCaDTB();        // d) gọi tinhDiemTB cho mọi SV          TODO [Ninh]
    void timKiem() const;       // e) theo mã hoặc họ tên                TODO [Quý]
    void capNhat();             // f) sửa thông tin, sửa điểm            TODO [Quý]
    void xoaSV();               // f) xóa SV (dồn mảng + dồn hàng diem)  TODO [Quý]
    void sapXep();              // g) theo tên / ĐTB, tăng / giảm        TODO [Luân]
    void thongKeXepLoai() const;// h) đếm Giỏi/Khá/TB/Yếu                TODO [Trịnh Huy]
    void timMaxMin() const;     // i) SV ĐTB cao nhất, thấp nhất          TODO [Trịnh Huy]
    void dtbTungMon() const;    // j) ĐTB từng môn cả lớp                 TODO [Trịnh Huy]
    void napDuLieuMau();        // m) nạp 4 môn + 6 SV mẫu để chạy thử    TODO [Toàn Nguyễn]
};
int  QuanLySinhVien::timViTriTheoMa(const string& ma) const { for (int i = 0; i < soSV; i++) if (ds[i]->maSV == ma) return i; return -1; }
// --- Phần Nguyễn Thành Luân: đổi chỗ ds[i]<->ds[j] VÀ đổi cả hàng điểm (QUY TẮC VÀNG) ---
// [PHẦN NÀY CLAUDE LÀM GIÙM, Luân xem lại/thay nếu muốn]
void QuanLySinhVien::doiCho(int i, int j) {
    SinhVien* tmp = ds[i]; ds[i] = ds[j]; ds[j] = tmp;       // đổi con trỏ SV
    for (int k = 0; k < MAX_MON; k++) {                      // đổi luôn hàng điểm cho khớp
        float t = diem[i][k]; diem[i][k] = diem[j][k]; diem[j][k] = t;
    }
}
// --- Phần Nguyễn Ngọc Hiếu: nhập danh sách môn học (<=10), kiểm tra tín chỉ > 0 ---
void QuanLySinhVien::nhapMonHoc() {
    soMon = nhapSoNguyen("Nhap so luong mon hoc: ", 1, MAX_MON);
    for (int j = 0; j < soMon; j++) {
        cout << "\n--- Mon hoc thu " << j + 1 << " ---\n";
        mon[j].maMon    = nhapChuoiKhacRong("Ma mon: ");
        mon[j].tenMon   = nhapChuoiKhacRong("Ten mon: ");
        mon[j].soTinChi = nhapSoNguyen("So tin chi (>0): ", 1, 100);
    }
    cout << "=> Da nhap " << soMon << " mon hoc!\n";
}
void QuanLySinhVien::themSV() {
    if (soSV >= MAX_SV) { cout << "Da du 100 sinh vien!\n"; return; }
    int kieu = nhapSoNguyen("1 = SV thuong, 2 = SV vua hoc vua lam: ", 1, 2);
    SinhVien* sv = (kieu == 1) ? new SinhVien : new SinhVienVuaHocVuaLam;
    sv->nhap();                         // đa hình: tự gọi đúng nhap() của lớp con
    if (timViTriTheoMa(sv->getMaSV()) != -1) {
        cout << "Ma SV \"" << sv->getMaSV() << "\" da ton tai! Khong them.\n";
        delete sv;
        return;
    }
    for (int j = 0; j < MAX_MON; j++) diem[soSV][j] = 0;
    ds[soSV++] = sv;
}
// --- Phần Nguyễn Ngọc Hiếu (ý b): nhập điểm từng SV từng môn, kiểm tra 0..10 ---
void QuanLySinhVien::nhapDiem() {
    if (soSV == 0)  { cout << "Chua co sinh vien! Them SV truoc.\n"; return; }
    if (soMon == 0) { cout << "Chua co mon hoc! Nhap mon hoc truoc.\n"; return; }
    for (int i = 0; i < soSV; i++) {
        cout << "\nSinh vien [" << ds[i]->getMaSV() << " - " << ds[i]->getHoTen() << "]:\n";
        for (int j = 0; j < soMon; j++)
            diem[i][j] = ::nhapDiem("  Diem mon " + mon[j].tenMon + " (0-10): ");  // ::nhapDiem = hàm helper, tránh trùng tên với phương thức
    }
    cout << "=> Hoan tat nhap diem!\n";
}
// --- Phần Lê Sỹ Hải Ninh (ý c): bảng có kẻ cột + tiêu đề ---
void QuanLySinhVien::hienThiBang() const {
    if (soSV == 0) { cout << "Danh sach sinh vien dang trong!\n"; return; }
    cout << "\n" << string(96, '=') << "\n";
    cout << left << setw(5) << "STT" << setw(12) << "Ma SV" << setw(25) << "Ho va Ten"
         << setw(12) << "Ngay sinh" << setw(5) << "GT" << setw(12) << "Lop"
         << setw(6) << "DTB" << setw(11) << "Xep loai" << "Ghi chu\n";
    cout << string(96, '-') << "\n";
    for (int i = 0; i < soSV; i++) {
        cout << left << setw(5) << (i + 1);
        ds[i]->hienThi();          // đa hình: SinhVien hoặc SinhVienVuaHocVuaLam
        cout << "\n";
    }
    cout << string(96, '=') << "\n";
}
void QuanLySinhVien::tinhTatCaDTB()         { for (int i = 0; i < soSV; i++) ds[i]->tinhDiemTB(diem[i], mon, soMon); }
// --- Phần Nguyễn Đình Quý (ý e): tìm kiếm theo mã (chính xác) hoặc tên (gần đúng) ---
void QuanLySinhVien::timKiem() const {
    if (soSV == 0) { cout << "Danh sach rong!\n"; return; }
    int chon = nhapSoNguyen("1 = tim theo Ma SV, 2 = tim theo Ten: ", 1, 2);
    if (chon == 1) {
        string ma = nhapChuoiKhacRong("Nhap Ma SV: ");
        int idx = timViTriTheoMa(ma);
        if (idx == -1) { cout << "Khong tim thay ma: " << ma << "\n"; return; }
        ds[idx]->hienThi(); cout << '\n';
    } else {
        string tu = toLowerStr(nhapChuoiKhacRong("Nhap ten/tu khoa: "));
        bool thay = false;
        for (int i = 0; i < soSV; i++)
            if (toLowerStr(ds[i]->getHoTen()).find(tu) != string::npos) {
                ds[i]->hienThi(); cout << '\n'; thay = true;
            }
        if (!thay) cout << "Khong tim thay ten chua: " << tu << "\n";
    }
}
// --- Phần Nguyễn Đình Quý (ý f): cập nhật thông tin + sửa điểm ---
void QuanLySinhVien::capNhat() {
    if (soSV == 0) { cout << "Danh sach rong!\n"; return; }
    string ma = nhapChuoiKhacRong("Nhap Ma SV can sua: ");
    int idx = timViTriTheoMa(ma);
    if (idx == -1) { cout << "Khong tim thay ma: " << ma << "\n"; return; }
    cout << "Hien tai: "; ds[idx]->hienThi(); cout << '\n';
    int chon = nhapSoNguyen("1 = sua thong tin, 2 = sua diem: ", 1, 2);
    if (chon == 1) {
        // KHÔNG cho sửa mã SV
        ds[idx]->setHoTen(nhapChuoiKhacRong("Ho ten moi: "));
        ds[idx]->setNgaySinh(nhapChuoiKhacRong("Ngay sinh moi (dd/mm/yyyy): "));
        ds[idx]->setGioiTinh(nhapSoNguyen("Gioi tinh (1=Nam,0=Nu): ", 0, 1) ? "Nam" : "Nu");
        cout << "=> Da cap nhat thong tin!\n";
    } else {
        if (soMon == 0) { cout << "Chua co mon hoc!\n"; return; }
        for (int j = 0; j < soMon; j++)
            cout << "  " << j + 1 << ". " << mon[j].tenMon << ": " << diem[idx][j] << '\n';
        int m = nhapSoNguyen("Chon mon can sua: ", 1, soMon) - 1;
        diem[idx][m] = ::nhapDiem("Diem moi (0-10): ");
        cout << "=> Da sua diem! (DTB se tinh lai khi xem bang)\n";
    }
}
// --- Phần Nguyễn Đình Quý (ý f): xóa SV, dồn mảng ds VÀ dồn hàng điểm song song ---
void QuanLySinhVien::xoaSV() {
    if (soSV == 0) { cout << "Danh sach rong!\n"; return; }
    string ma = nhapChuoiKhacRong("Nhap Ma SV can xoa: ");
    int idx = timViTriTheoMa(ma);
    if (idx == -1) { cout << "Khong tim thay ma: " << ma << "\n"; return; }
    int xn = nhapSoNguyen("Chac chan xoa? (1 = co, 0 = khong): ", 0, 1);
    if (!xn) { cout << "=> Da huy xoa.\n"; return; }
    delete ds[idx];                                   // giải phóng bộ nhớ SV bị xóa
    for (int i = idx; i < soSV - 1; i++) {            // dồn ds và dồn luôn hàng diem (QUY TẮC VÀNG)
        ds[i] = ds[i + 1];
        for (int j = 0; j < MAX_MON; j++) diem[i][j] = diem[i + 1][j];
    }
    ds[soSV - 1] = nullptr;
    soSV--;
    cout << "=> Da xoa SV va diem lien quan!\n";
}
// --- Phần Nguyễn Thành Luân (ý g): sắp xếp theo tên / ĐTB tăng / ĐTB giảm (chọn - selection sort) ---
// Dùng HÀM BẠN soSanhTen, soSanhDTB; đổi chỗ bằng doiCho (đổi cả hàng điểm).
// [PHẦN NÀY CLAUDE LÀM GIÙM, Luân xem lại/thay nếu muốn]
void QuanLySinhVien::sapXep() {
    if (soSV == 0) { cout << "Danh sach rong!\n"; return; }
    int kieu = nhapSoNguyen("1 = theo Ten (A-Z), 2 = DTB tang, 3 = DTB giam: ", 1, 3);
    for (int i = 0; i < soSV - 1; i++) {
        int chon = i;                                  // vị trí phần tử nhỏ nhất (đứng trước nhất)
        for (int j = i + 1; j < soSV; j++) {
            bool jDungTruoc;
            if      (kieu == 1) jDungTruoc = soSanhTen(*ds[j], *ds[chon]);   // tên j < tên chon
            else if (kieu == 2) jDungTruoc = soSanhDTB(*ds[j], *ds[chon]);   // dtb j < dtb chon (tăng)
            else                jDungTruoc = soSanhDTB(*ds[chon], *ds[j]);   // dtb j > dtb chon (giảm)
            if (jDungTruoc) chon = j;
        }
        if (chon != i) doiCho(i, chon);
    }
    cout << "=> Da sap xep!\n";
}
// --- Phần Trịnh Huy (ý h): thống kê số SV theo xếp loại + phần trăm ---
void QuanLySinhVien::thongKeXepLoai() const {
    if (soSV == 0) { cout << "Danh sach rong!\n"; return; }
    int gioi = 0, kha = 0, tb = 0, yeu = 0;
    for (int i = 0; i < soSV; i++) {
        string xl = ds[i]->xepLoai();
        if      (xl == "Gioi")       gioi++;
        else if (xl == "Kha")        kha++;
        else if (xl == "Trung binh") tb++;
        else                          yeu++;
    }
    string ten[] = {"Gioi", "Kha", "Trung binh", "Yeu"};
    int    dem[] = {gioi, kha, tb, yeu};
    cout << "\nTHONG KE XEP LOAI (tong " << soSV << " SV)\n";
    for (int k = 0; k < 4; k++)
        cout << "  " << left << setw(12) << ten[k] << ": " << right << setw(3) << dem[k]
             << " SV (" << fixed << setprecision(1) << 100.0f * dem[k] / soSV << "%)\n";
    cout << left;
}
// --- Phần Trịnh Huy (ý i): SV có ĐTB cao nhất / thấp nhất (in hết nếu bằng điểm) ---
void QuanLySinhVien::timMaxMin() const {
    if (soSV == 0) { cout << "Danh sach rong!\n"; return; }
    float dMax = ds[0]->getDTB(), dMin = ds[0]->getDTB();
    for (int i = 1; i < soSV; i++) {
        if (ds[i]->getDTB() > dMax) dMax = ds[i]->getDTB();
        if (ds[i]->getDTB() < dMin) dMin = ds[i]->getDTB();
    }
    cout << "\nSV co DTB CAO NHAT (" << fixed << setprecision(2) << dMax << "):\n";
    for (int i = 0; i < soSV; i++) if (ds[i]->getDTB() == dMax) { ds[i]->hienThi(); cout << '\n'; }
    cout << "SV co DTB THAP NHAT (" << fixed << setprecision(2) << dMin << "):\n";
    for (int i = 0; i < soSV; i++) if (ds[i]->getDTB() == dMin) { ds[i]->hienThi(); cout << '\n'; }
}
// --- Phần Trịnh Huy (ý j): ĐTB / cao nhất / thấp nhất của từng môn (duyệt theo CỘT) ---
void QuanLySinhVien::dtbTungMon() const {
    if (soSV == 0)  { cout << "Danh sach rong!\n"; return; }
    if (soMon == 0) { cout << "Chua co mon hoc.\n"; return; }
    cout << "\n" << left << setw(8) << "Ma mon" << setw(25) << "Ten mon"
         << setw(8) << "DTB" << setw(10) << "Cao nhat" << "Thap nhat\n";
    for (int j = 0; j < soMon; j++) {
        float tong = 0, cao = diem[0][j], thap = diem[0][j];
        for (int i = 0; i < soSV; i++) {
            tong += diem[i][j];
            if (diem[i][j] > cao)  cao  = diem[i][j];
            if (diem[i][j] < thap) thap = diem[i][j];
        }
        cout << left << setw(8) << mon[j].maMon << setw(25) << mon[j].tenMon
             << fixed << setprecision(2) << setw(8) << tong / soSV
             << setw(10) << cao << thap << "\n";
    }
}
// --- Phần Toàn Nguyễn (ý m): nạp 4 môn + 6 SV mẫu để chạy thử/demo ---
// (QuanLySinhVien là bạn của SinhVien nên set thẳng được maSV/lop/nganh)
// [PHẦN NÀY CLAUDE LÀM GIÙM, Toàn xem lại/thay nếu muốn; dữ liệu khớp bảng trong HUONG_DAN.md]
void QuanLySinhVien::napDuLieuMau() {
    if (soSV > 0 || soMon > 0) { cout << "Chi nap khi chua co mon hoc va sinh vien!\n"; return; }
    // 4 môn: {mã, tên, tín chỉ}
    MonHoc m[] = {{"TCC","Toan cao cap",3},{"LTCPP","Lap trinh C++",4},
                  {"TA","Tieng Anh",2},{"VL","Vat ly dai cuong",3}};
    for (int j = 0; j < 4; j++) mon[soMon++] = m[j];
    // 6 SV (SV004, SV005 vừa học vừa làm) + bảng điểm 6x4
    struct { const char* ma; const char* ht; const char* ns; const char* gt;
             bool lamThem; } sv[] = {
        {"SV001","Nguyen Van An","12/03/2005","Nam",false},
        {"SV002","Tran Thi Binh","05/07/2005","Nu", false},
        {"SV003","Le Hoang Cuong","21/11/2004","Nam",false},
        {"SV004","Pham Thi Dung","30/01/2005","Nu", true},
        {"SV005","Hoang Minh Em","15/09/2005","Nam",true},
        {"SV006","Vo Thi Giang","29/02/2004","Nu", false}};
    float bang[6][4] = {{8.5f,9.0f,8.0f,8.0f},{7.0f,6.5f,8.0f,7.0f},{5.5f,6.0f,5.0f,5.0f},
                        {4.0f,3.5f,5.0f,4.0f},{9.0f,9.5f,8.5f,9.0f},{6.5f,7.0f,7.5f,6.0f}};
    for (int i = 0; i < 6; i++) {
        SinhVien* p = sv[i].lamThem ? (SinhVien*)new SinhVienVuaHocVuaLam : new SinhVien;
        p->setHoTen(sv[i].ht); p->setNgaySinh(sv[i].ns); p->setGioiTinh(sv[i].gt);
        p->maSV = sv[i].ma; p->lop = "CNTT2"; p->nganh = "Cong nghe thong tin";  // friend access
        if (sv[i].lamThem)
            ((SinhVienVuaHocVuaLam*)p)->setLamThem("Lam them", "TP HCM", 20, 25000);
        for (int j = 0; j < 4; j++) diem[soSV][j] = bang[i][j];
        ds[soSV++] = p;
    }
    cout << "=> Da nap 4 mon hoc va 6 sinh vien mau.\n";
}

// ----------------------------------------------------------------------
// MENU                                          TODO [Nguyễn Đăng Khôi]
// ----------------------------------------------------------------------
int main() {
    QuanLySinhVien ql;
    while (true) {
        cout << "\n===== QUAN LY SINH VIEN - NHOM 1 =====\n"
             << " 1. Nhap danh sach mon hoc\n 2. Them sinh vien\n 3. Nhap diem\n"
             << " 4. Hien thi bang\n 5. Tim kiem\n 6. Cap nhat / sua diem\n 7. Xoa sinh vien\n"
             << " 8. Sap xep\n 9. Thong ke xep loai\n10. SV diem cao nhat / thap nhat\n"
             << "11. Diem TB tung mon\n12. Nap du lieu mau (test)\n 0. Thoat\n";
        int chon = nhapSoNguyen("Chon: ", 0, 12);
        if (chon == 0) break;
        if (chon >= 4 && chon != 12) ql.tinhTatCaDTB();   // tính lại ĐTB trước khi xem/sắp xếp/thống kê
        switch (chon) {
            case 1: ql.nhapMonHoc(); break;      case 2: ql.themSV(); break;
            case 3: ql.nhapDiem(); break;        case 4: ql.hienThiBang(); break;
            case 5: ql.timKiem(); break;         case 6: ql.capNhat(); break;
            case 7: ql.xoaSV(); break;           case 8: ql.sapXep(); break;
            case 9: ql.thongKeXepLoai(); break;  case 10: ql.timMaxMin(); break;
            case 11: ql.dtbTungMon(); break;     case 12: ql.napDuLieuMau(); break;
        }
    }
    return 0;
}
