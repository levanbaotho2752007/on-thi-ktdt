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
};
void Nguoi::nhap() {
    hoTen = nhapChuoiKhacRong("Ho ten: ");
    ngaySinh = nhapChuoiKhacRong("Ngay sinh (dd/mm/yyyy): ");   // TODO [Toàn]: thay bằng nhapNgay()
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
void SinhVien::tinhDiemTB(const float diemSV[], const MonHoc mon[], int soMon) {
    // TODO [Ninh]: trung bình có trọng số tín chỉ: sum(diem*tc) / sum(tc)
}
string SinhVien::xepLoai() const {
    // TODO [Ninh]: chốt ngưỡng với nhóm (đề xuất: >=8 Gioi, >=6.5 Kha, >=5 Trung binh, <5 Yeu)
    return "?";
}
bool soSanhDTB(const SinhVien& a, const SinhVien& b) { return a.dtb < b.dtb; }
bool soSanhTen(const SinhVien& a, const SinhVien& b) { return a.getTen() < b.getTen(); }

// ----------------------------------------------------------------------
// Lớp NguoiLamThem: kế thừa ẢO từ Nguoi      TODO [Lê Công Khang]
// ----------------------------------------------------------------------
class NguoiLamThem : virtual public Nguoi {
protected:
    string congViec, noiLam;
    float luongTheoGio;
public:
    NguoiLamThem() : luongTheoGio(0) {}
    void nhap() override;          // TODO [Khang]: nhập công việc, nơi làm, lương/giờ (>0)
    void hienThi() const override;
};
void NguoiLamThem::nhap() { Nguoi::nhap(); /* TODO [Khang] */ }
void NguoiLamThem::hienThi() const { Nguoi::hienThi(); /* TODO [Khang] */ }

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
void SinhVienVuaHocVuaLam::nhap() { SinhVien::nhap(); /* TODO [Khang]: nhập congViec, noiLam, luong */ }
void SinhVienVuaHocVuaLam::hienThi() const { SinhVien::hienThi(); cout << " | Lam them: " << congViec; }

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
};
int  QuanLySinhVien::timViTriTheoMa(const string& ma) const { for (int i = 0; i < soSV; i++) if (ds[i]->maSV == ma) return i; return -1; }
void QuanLySinhVien::doiCho(int i, int j) { /* TODO [Luân]: swap ds và swap từng cột diem[i][k] <-> diem[j][k] */ }
void QuanLySinhVien::nhapMonHoc()   { cout << "(chua lam - Hieu)\n"; }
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
void QuanLySinhVien::nhapDiem()             { cout << "(chua lam - Hieu)\n"; }
void QuanLySinhVien::hienThiBang() const    { for (int i = 0; i < soSV; i++) { ds[i]->hienThi(); cout << '\n'; } }
void QuanLySinhVien::tinhTatCaDTB()         { for (int i = 0; i < soSV; i++) ds[i]->tinhDiemTB(diem[i], mon, soMon); }
void QuanLySinhVien::timKiem() const        { cout << "(chua lam - Quy)\n"; }
void QuanLySinhVien::capNhat()              { cout << "(chua lam - Quy)\n"; }
void QuanLySinhVien::xoaSV()                { cout << "(chua lam - Quy)\n"; }
void QuanLySinhVien::sapXep()               { cout << "(chua lam - Luan)\n"; }
void QuanLySinhVien::thongKeXepLoai() const { cout << "(chua lam - Huy)\n"; }
void QuanLySinhVien::timMaxMin() const      { cout << "(chua lam - Huy)\n"; }
void QuanLySinhVien::dtbTungMon() const     { cout << "(chua lam - Huy)\n"; }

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
             << "11. Diem TB tung mon\n 0. Thoat\n";
        int chon = nhapSoNguyen("Chon: ", 0, 11);
        if (chon == 0) break;
        if (chon >= 4) ql.tinhTatCaDTB();     // luôn tính lại ĐTB trước khi xem/sắp xếp/thống kê
        switch (chon) {
            case 1: ql.nhapMonHoc(); break;      case 2: ql.themSV(); break;
            case 3: ql.nhapDiem(); break;        case 4: ql.hienThiBang(); break;
            case 5: ql.timKiem(); break;         case 6: ql.capNhat(); break;
            case 7: ql.xoaSV(); break;           case 8: ql.sapXep(); break;
            case 9: ql.thongKeXepLoai(); break;  case 10: ql.timMaxMin(); break;
            case 11: ql.dtbTungMon(); break;
        }
    }
    return 0;
}
