import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import NguoiDung from '@/models/NguoiDung';
import ToaNha from '@/models/ToaNha';
import Phong from '@/models/Phong';
import KhachThue from '@/models/KhachThue';
import HopDong from '@/models/HopDong';
import ChiSoDienNuoc from '@/models/ChiSoDienNuoc';
import HoaDon from '@/models/HoaDon';
import ThanhToan from '@/models/ThanhToan';
import SuCo from '@/models/SuCo';
import ThongBao from '@/models/ThongBao';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    // Clear ALL existing data
    await Promise.all([
      NguoiDung.deleteMany({}),
      ToaNha.deleteMany({}),
      Phong.deleteMany({}),
      KhachThue.deleteMany({}),
      HopDong.deleteMany({}),
      ChiSoDienNuoc.deleteMany({}),
      HoaDon.deleteMany({}),
      ThanhToan.deleteMany({}),
      SuCo.deleteMany({}),
      ThongBao.deleteMany({}),
    ]);

    // ============================================
    // 1. TẠO NGƯỜI DÙNG
    // ============================================
    const admin = new NguoiDung({
      ten: 'Nguyễn Văn Admin',
      email: 'admin@example.com',
      matKhau: 'admin123',
      soDienThoai: '0326132124',
      vaiTro: 'admin',
      trangThai: 'hoatDong',
      name: 'Nguyễn Văn Admin',
      password: 'admin123',
      phone: '0326132124',
      role: 'admin',
      isActive: true,
    });
    await admin.save();

    const nhanVien1 = new NguoiDung({
      ten: 'Trần Thị Nhân Viên',
      email: 'nhanvien@example.com',
      matKhau: 'admin123',
      soDienThoai: '0987654321',
      vaiTro: 'nhanVien',
      trangThai: 'hoatDong',
      name: 'Trần Thị Nhân Viên',
      password: 'admin123',
      phone: '0987654321',
      role: 'nhanVien',
      isActive: true,
    });
    await nhanVien1.save();

    // ============================================
    // 2. TẠO TÒA NHÀ
    // ============================================
    const toaNha1 = await ToaNha.create({
      tenToaNha: 'Tòa nhà Sunrise',
      diaChi: {
        soNha: '123',
        duong: 'Nguyễn Văn Linh',
        phuong: 'Phường Tân Thuận Đông',
        quan: 'Quận 7',
        thanhPho: 'TP. Hồ Chí Minh',
      },
      moTa: 'Tòa nhà 5 tầng, gần trung tâm quận 7, tiện ích đầy đủ.',
      chuSoHuu: admin._id,
      tongSoPhong: 10,
      tienNghiChung: ['wifi', 'camera', 'baoVe', 'giuXe', 'thangMay'],
    });

    const toaNha2 = await ToaNha.create({
      tenToaNha: 'Tòa nhà Green House',
      diaChi: {
        soNha: '456',
        duong: 'Lê Văn Việt',
        phuong: 'Phường Tăng Nhơn Phú A',
        quan: 'Quận 9',
        thanhPho: 'TP. Hồ Chí Minh',
      },
      moTa: 'Tòa nhà 3 tầng, khu vực yên tĩnh, gần khu công nghệ cao.',
      chuSoHuu: admin._id,
      tongSoPhong: 8,
      tienNghiChung: ['wifi', 'camera', 'giuXe', 'sanPhoi'],
    });

    const toaNha3 = await ToaNha.create({
      tenToaNha: 'Tòa nhà Blue Sky',
      diaChi: {
        soNha: '789',
        duong: 'Phạm Văn Đồng',
        phuong: 'Phường Linh Đông',
        quan: 'Thủ Đức',
        thanhPho: 'TP. Hồ Chí Minh',
      },
      moTa: 'Tòa nhà 4 tầng, gần Đại học Quốc gia, phù hợp sinh viên.',
      chuSoHuu: admin._id,
      tongSoPhong: 6,
      tienNghiChung: ['wifi', 'camera', 'giuXe'],
    });

    // ============================================
    // 3. TẠO PHÒNG
    // ============================================
    const phongData = [
      // Tòa nhà Sunrise - 10 phòng
      { maPhong: 'SR101', toaNha: toaNha1._id, tang: 1, dienTich: 25, giaThue: 3500000, tienCoc: 3500000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong', 'tuquanao'], trangThai: 'dangThue', soNguoiToiDa: 2 },
      { maPhong: 'SR102', toaNha: toaNha1._id, tang: 1, dienTich: 30, giaThue: 4000000, tienCoc: 4000000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong', 'tuquanao', 'tulanh'], trangThai: 'dangThue', soNguoiToiDa: 2 },
      { maPhong: 'SR201', toaNha: toaNha1._id, tang: 2, dienTich: 25, giaThue: 3500000, tienCoc: 3500000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong'], trangThai: 'dangThue', soNguoiToiDa: 2 },
      { maPhong: 'SR202', toaNha: toaNha1._id, tang: 2, dienTich: 20, giaThue: 3000000, tienCoc: 3000000, tienNghi: ['nonglanh', 'wifi', 'giuong'], trangThai: 'trong', soNguoiToiDa: 1 },
      { maPhong: 'SR301', toaNha: toaNha1._id, tang: 3, dienTich: 35, giaThue: 5000000, tienCoc: 5000000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong', 'tuquanao', 'tulanh', 'maygiat'], trangThai: 'dangThue', soNguoiToiDa: 3 },
      { maPhong: 'SR302', toaNha: toaNha1._id, tang: 3, dienTich: 25, giaThue: 3500000, tienCoc: 3500000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong'], trangThai: 'trong', soNguoiToiDa: 2 },
      { maPhong: 'SR401', toaNha: toaNha1._id, tang: 4, dienTich: 30, giaThue: 4000000, tienCoc: 4000000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong', 'tuquanao'], trangThai: 'daDat', soNguoiToiDa: 2 },
      { maPhong: 'SR402', toaNha: toaNha1._id, tang: 4, dienTich: 20, giaThue: 3000000, tienCoc: 3000000, tienNghi: ['nonglanh', 'wifi', 'giuong'], trangThai: 'trong', soNguoiToiDa: 1 },
      { maPhong: 'SR501', toaNha: toaNha1._id, tang: 5, dienTich: 40, giaThue: 6000000, tienCoc: 6000000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong', 'tuquanao', 'tulanh', 'maygiat', 'bep'], trangThai: 'dangThue', soNguoiToiDa: 4 },
      { maPhong: 'SR502', toaNha: toaNha1._id, tang: 5, dienTich: 25, giaThue: 3800000, tienCoc: 3800000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong'], trangThai: 'baoTri', soNguoiToiDa: 2 },

      // Tòa nhà Green House - 8 phòng
      { maPhong: 'GH101', toaNha: toaNha2._id, tang: 1, dienTich: 22, giaThue: 2800000, tienCoc: 2800000, tienNghi: ['nonglanh', 'wifi', 'giuong'], trangThai: 'dangThue', soNguoiToiDa: 2 },
      { maPhong: 'GH102', toaNha: toaNha2._id, tang: 1, dienTich: 28, giaThue: 3200000, tienCoc: 3200000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong', 'tuquanao'], trangThai: 'dangThue', soNguoiToiDa: 2 },
      { maPhong: 'GH201', toaNha: toaNha2._id, tang: 2, dienTich: 22, giaThue: 2800000, tienCoc: 2800000, tienNghi: ['nonglanh', 'wifi', 'giuong'], trangThai: 'trong', soNguoiToiDa: 2 },
      { maPhong: 'GH202', toaNha: toaNha2._id, tang: 2, dienTich: 28, giaThue: 3200000, tienCoc: 3200000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong', 'tuquanao'], trangThai: 'dangThue', soNguoiToiDa: 2 },
      { maPhong: 'GH301', toaNha: toaNha2._id, tang: 3, dienTich: 22, giaThue: 2800000, tienCoc: 2800000, tienNghi: ['nonglanh', 'wifi', 'giuong'], trangThai: 'trong', soNguoiToiDa: 2 },
      { maPhong: 'GH302', toaNha: toaNha2._id, tang: 3, dienTich: 35, giaThue: 4500000, tienCoc: 4500000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong', 'tuquanao', 'tulanh', 'maygiat'], trangThai: 'dangThue', soNguoiToiDa: 3 },
      { maPhong: 'GH103', toaNha: toaNha2._id, tang: 1, dienTich: 18, giaThue: 2500000, tienCoc: 2500000, tienNghi: ['nonglanh', 'wifi'], trangThai: 'trong', soNguoiToiDa: 1 },
      { maPhong: 'GH203', toaNha: toaNha2._id, tang: 2, dienTich: 18, giaThue: 2500000, tienCoc: 2500000, tienNghi: ['nonglanh', 'wifi'], trangThai: 'daDat', soNguoiToiDa: 1 },

      // Tòa nhà Blue Sky - 6 phòng
      { maPhong: 'BS101', toaNha: toaNha3._id, tang: 1, dienTich: 20, giaThue: 2200000, tienCoc: 2200000, tienNghi: ['nonglanh', 'wifi', 'giuong'], trangThai: 'dangThue', soNguoiToiDa: 2 },
      { maPhong: 'BS102', toaNha: toaNha3._id, tang: 1, dienTich: 20, giaThue: 2200000, tienCoc: 2200000, tienNghi: ['nonglanh', 'wifi', 'giuong'], trangThai: 'dangThue', soNguoiToiDa: 2 },
      { maPhong: 'BS201', toaNha: toaNha3._id, tang: 2, dienTich: 25, giaThue: 2800000, tienCoc: 2800000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong', 'tuquanao'], trangThai: 'dangThue', soNguoiToiDa: 2 },
      { maPhong: 'BS202', toaNha: toaNha3._id, tang: 2, dienTich: 20, giaThue: 2200000, tienCoc: 2200000, tienNghi: ['nonglanh', 'wifi', 'giuong'], trangThai: 'trong', soNguoiToiDa: 2 },
      { maPhong: 'BS301', toaNha: toaNha3._id, tang: 3, dienTich: 30, giaThue: 3500000, tienCoc: 3500000, tienNghi: ['dieuhoa', 'nonglanh', 'wifi', 'giuong', 'tuquanao', 'tulanh'], trangThai: 'trong', soNguoiToiDa: 3 },
      { maPhong: 'BS302', toaNha: toaNha3._id, tang: 3, dienTich: 20, giaThue: 2200000, tienCoc: 2200000, tienNghi: ['nonglanh', 'wifi', 'giuong'], trangThai: 'baoTri', soNguoiToiDa: 2 },
    ];

    const phongs = await Phong.insertMany(phongData);

    // Helper to find phong by maPhong
    const findPhong = (ma: string) => phongs.find(p => p.maPhong === ma)!;

    // ============================================
    // 4. TẠO KHÁCH THUÊ
    // ============================================
    const khachThueData = [
      { hoTen: 'Lê Văn Hùng', soDienThoai: '0901234567', email: 'hung.le@gmail.com', cccd: '079201012345', ngaySinh: new Date('1995-03-15'), gioiTinh: 'nam', queQuan: 'Hà Nội', ngheNghiep: 'Kỹ sư phần mềm', trangThai: 'dangThue' },
      { hoTen: 'Phạm Thị Mai', soDienThoai: '0912345678', email: 'mai.pham@gmail.com', cccd: '079302023456', ngaySinh: new Date('1998-07-22'), gioiTinh: 'nu', queQuan: 'Đà Nẵng', ngheNghiep: 'Nhân viên văn phòng', trangThai: 'dangThue' },
      { hoTen: 'Nguyễn Đức Anh', soDienThoai: '0923456789', email: 'anh.nguyen@gmail.com', cccd: '079203034567', ngaySinh: new Date('1997-11-08'), gioiTinh: 'nam', queQuan: 'Nghệ An', ngheNghiep: 'Sinh viên', trangThai: 'dangThue' },
      { hoTen: 'Trần Minh Tuấn', soDienThoai: '0934567890', email: 'tuan.tran@gmail.com', cccd: '079204045678', ngaySinh: new Date('1993-01-20'), gioiTinh: 'nam', queQuan: 'Huế', ngheNghiep: 'Kinh doanh', trangThai: 'dangThue' },
      { hoTen: 'Võ Thị Lan', soDienThoai: '0945678901', email: 'lan.vo@gmail.com', cccd: '079305056789', ngaySinh: new Date('1996-05-30'), gioiTinh: 'nu', queQuan: 'Bình Dương', ngheNghiep: 'Giáo viên', trangThai: 'dangThue' },
      { hoTen: 'Hoàng Văn Nam', soDienThoai: '0956789012', email: 'nam.hoang@gmail.com', cccd: '079206067890', ngaySinh: new Date('1999-09-12'), gioiTinh: 'nam', queQuan: 'Quảng Nam', ngheNghiep: 'Sinh viên', trangThai: 'dangThue' },
      { hoTen: 'Đặng Thị Hoa', soDienThoai: '0967890123', email: 'hoa.dang@gmail.com', cccd: '079307078901', ngaySinh: new Date('1994-12-05'), gioiTinh: 'nu', queQuan: 'Cần Thơ', ngheNghiep: 'Kế toán', trangThai: 'dangThue' },
      { hoTen: 'Bùi Quang Hải', soDienThoai: '0978901234', email: 'hai.bui@gmail.com', cccd: '079208089012', ngaySinh: new Date('2000-02-18'), gioiTinh: 'nam', queQuan: 'Hải Phòng', ngheNghiep: 'Sinh viên', trangThai: 'dangThue' },
      { hoTen: 'Lý Thị Ngọc', soDienThoai: '0989012345', email: 'ngoc.ly@gmail.com', cccd: '079309090123', ngaySinh: new Date('1997-06-25'), gioiTinh: 'nu', queQuan: 'Long An', ngheNghiep: 'Y tá', trangThai: 'dangThue' },
      { hoTen: 'Phan Văn Đức', soDienThoai: '0990123456', email: 'duc.phan@gmail.com', cccd: '079210101234', ngaySinh: new Date('1996-08-10'), gioiTinh: 'nam', queQuan: 'Bình Định', ngheNghiep: 'Kỹ thuật viên', trangThai: 'dangThue' },
      { hoTen: 'Mai Văn Tài', soDienThoai: '0911223344', email: 'tai.mai@gmail.com', cccd: '079211112345', ngaySinh: new Date('1992-04-14'), gioiTinh: 'nam', queQuan: 'Thanh Hóa', ngheNghiep: 'Lái xe', trangThai: 'dangThue' },
      { hoTen: 'Ngô Thị Thảo', soDienThoai: '0922334455', email: 'thao.ngo@gmail.com', cccd: '079312123456', ngaySinh: new Date('1998-10-28'), gioiTinh: 'nu', queQuan: 'Đồng Nai', ngheNghiep: 'Nhân viên bán hàng', trangThai: 'dangThue' },
      { hoTen: 'Cao Minh Phúc', soDienThoai: '0933445566', email: 'phuc.cao@gmail.com', cccd: '079213134567', ngaySinh: new Date('2001-01-05'), gioiTinh: 'nam', queQuan: 'Khánh Hòa', ngheNghiep: 'Sinh viên', trangThai: 'chuaThue' },
      { hoTen: 'Dương Thị Yến', soDienThoai: '0944556677', email: 'yen.duong@gmail.com', cccd: '079314145678', ngaySinh: new Date('1995-07-19'), gioiTinh: 'nu', queQuan: 'Tiền Giang', ngheNghiep: 'Thiết kế đồ họa', trangThai: 'daTraPhong' },
    ];

    const khachThues = await KhachThue.insertMany(khachThueData);

    // ============================================
    // 5. TẠO HỢP ĐỒNG
    // ============================================
    const now = new Date();
    const hopDongData = [
      // Tòa Sunrise
      { maHopDong: 'HD-SR101-001', phong: findPhong('SR101')._id, khachThueId: [khachThues[0]._id], nguoiDaiDien: khachThues[0]._id, ngayBatDau: new Date('2025-01-01'), ngayKetThuc: new Date('2026-01-01'), giaThue: 3500000, tienCoc: 3500000, chuKyThanhToan: 'thang', ngayThanhToan: 5, dieuKhoan: 'Thanh toán trước ngày 5 hàng tháng. Không nuôi thú cưng.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 1000, chiSoNuocBanDau: 50, phiDichVu: [{ ten: 'Phí quản lý', gia: 100000 }, { ten: 'Phí rác', gia: 50000 }], trangThai: 'hoatDong' },
      { maHopDong: 'HD-SR102-001', phong: findPhong('SR102')._id, khachThueId: [khachThues[1]._id], nguoiDaiDien: khachThues[1]._id, ngayBatDau: new Date('2025-02-01'), ngayKetThuc: new Date('2026-02-01'), giaThue: 4000000, tienCoc: 4000000, chuKyThanhToan: 'thang', ngayThanhToan: 5, dieuKhoan: 'Thanh toán trước ngày 5 hàng tháng.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 500, chiSoNuocBanDau: 30, phiDichVu: [{ ten: 'Phí quản lý', gia: 100000 }, { ten: 'Phí rác', gia: 50000 }], trangThai: 'hoatDong' },
      { maHopDong: 'HD-SR201-001', phong: findPhong('SR201')._id, khachThueId: [khachThues[2]._id], nguoiDaiDien: khachThues[2]._id, ngayBatDau: new Date('2025-03-01'), ngayKetThuc: new Date('2026-03-01'), giaThue: 3500000, tienCoc: 3500000, chuKyThanhToan: 'thang', ngayThanhToan: 5, dieuKhoan: 'Thanh toán trước ngày 5 hàng tháng.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 800, chiSoNuocBanDau: 40, phiDichVu: [{ ten: 'Phí quản lý', gia: 100000 }], trangThai: 'hoatDong' },
      { maHopDong: 'HD-SR301-001', phong: findPhong('SR301')._id, khachThueId: [khachThues[3]._id, khachThues[4]._id], nguoiDaiDien: khachThues[3]._id, ngayBatDau: new Date('2025-01-15'), ngayKetThuc: new Date('2026-01-15'), giaThue: 5000000, tienCoc: 5000000, chuKyThanhToan: 'thang', ngayThanhToan: 15, dieuKhoan: 'Thanh toán trước ngày 15 hàng tháng. Tối đa 3 người.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 200, chiSoNuocBanDau: 10, phiDichVu: [{ ten: 'Phí quản lý', gia: 150000 }, { ten: 'Phí rác', gia: 50000 }, { ten: 'Phí internet', gia: 100000 }], trangThai: 'hoatDong' },
      { maHopDong: 'HD-SR501-001', phong: findPhong('SR501')._id, khachThueId: [khachThues[5]._id, khachThues[6]._id], nguoiDaiDien: khachThues[5]._id, ngayBatDau: new Date('2025-04-01'), ngayKetThuc: new Date('2026-04-01'), giaThue: 6000000, tienCoc: 6000000, chuKyThanhToan: 'thang', ngayThanhToan: 1, dieuKhoan: 'Thanh toán đầu tháng. Phòng VIP, bao gồm nội thất đầy đủ.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 0, chiSoNuocBanDau: 0, phiDichVu: [{ ten: 'Phí quản lý', gia: 200000 }, { ten: 'Phí rác', gia: 50000 }, { ten: 'Phí internet', gia: 100000 }], trangThai: 'hoatDong' },

      // Tòa Green House
      { maHopDong: 'HD-GH101-001', phong: findPhong('GH101')._id, khachThueId: [khachThues[7]._id], nguoiDaiDien: khachThues[7]._id, ngayBatDau: new Date('2025-05-01'), ngayKetThuc: new Date('2026-05-01'), giaThue: 2800000, tienCoc: 2800000, chuKyThanhToan: 'thang', ngayThanhToan: 1, dieuKhoan: 'Thanh toán đầu tháng.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 100, chiSoNuocBanDau: 5, phiDichVu: [{ ten: 'Phí quản lý', gia: 80000 }], trangThai: 'hoatDong' },
      { maHopDong: 'HD-GH102-001', phong: findPhong('GH102')._id, khachThueId: [khachThues[8]._id], nguoiDaiDien: khachThues[8]._id, ngayBatDau: new Date('2025-03-15'), ngayKetThuc: new Date('2026-03-15'), giaThue: 3200000, tienCoc: 3200000, chuKyThanhToan: 'thang', ngayThanhToan: 15, dieuKhoan: 'Thanh toán trước ngày 15.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 300, chiSoNuocBanDau: 20, phiDichVu: [{ ten: 'Phí quản lý', gia: 80000 }, { ten: 'Phí rác', gia: 30000 }], trangThai: 'hoatDong' },
      { maHopDong: 'HD-GH202-001', phong: findPhong('GH202')._id, khachThueId: [khachThues[9]._id], nguoiDaiDien: khachThues[9]._id, ngayBatDau: new Date('2025-06-01'), ngayKetThuc: new Date('2026-06-01'), giaThue: 3200000, tienCoc: 3200000, chuKyThanhToan: 'thang', ngayThanhToan: 1, dieuKhoan: 'Thanh toán đầu tháng.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 150, chiSoNuocBanDau: 8, phiDichVu: [{ ten: 'Phí quản lý', gia: 80000 }], trangThai: 'hoatDong' },
      { maHopDong: 'HD-GH302-001', phong: findPhong('GH302')._id, khachThueId: [khachThues[10]._id], nguoiDaiDien: khachThues[10]._id, ngayBatDau: new Date('2025-02-01'), ngayKetThuc: new Date('2026-02-01'), giaThue: 4500000, tienCoc: 4500000, chuKyThanhToan: 'thang', ngayThanhToan: 1, dieuKhoan: 'Thanh toán đầu tháng. Phòng rộng, có máy giặt riêng.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 50, chiSoNuocBanDau: 3, phiDichVu: [{ ten: 'Phí quản lý', gia: 100000 }, { ten: 'Phí rác', gia: 30000 }], trangThai: 'hoatDong' },

      // Tòa Blue Sky
      { maHopDong: 'HD-BS101-001', phong: findPhong('BS101')._id, khachThueId: [khachThues[11]._id], nguoiDaiDien: khachThues[11]._id, ngayBatDau: new Date('2025-04-01'), ngayKetThuc: new Date('2026-04-01'), giaThue: 2200000, tienCoc: 2200000, chuKyThanhToan: 'thang', ngayThanhToan: 5, dieuKhoan: 'Thanh toán trước ngày 5.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 400, chiSoNuocBanDau: 25, phiDichVu: [{ ten: 'Phí quản lý', gia: 70000 }], trangThai: 'hoatDong' },
      { maHopDong: 'HD-BS102-001', phong: findPhong('BS102')._id, khachThueId: [khachThues[2]._id], nguoiDaiDien: khachThues[2]._id, ngayBatDau: new Date('2024-06-01'), ngayKetThuc: new Date('2025-06-01'), giaThue: 2200000, tienCoc: 2200000, chuKyThanhToan: 'thang', ngayThanhToan: 5, dieuKhoan: 'Thanh toán trước ngày 5.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 200, chiSoNuocBanDau: 10, phiDichVu: [{ ten: 'Phí quản lý', gia: 70000 }], trangThai: 'hetHan' },
      { maHopDong: 'HD-BS201-001', phong: findPhong('BS201')._id, khachThueId: [khachThues[5]._id], nguoiDaiDien: khachThues[5]._id, ngayBatDau: new Date('2025-07-01'), ngayKetThuc: new Date('2026-07-01'), giaThue: 2800000, tienCoc: 2800000, chuKyThanhToan: 'thang', ngayThanhToan: 1, dieuKhoan: 'Thanh toán đầu tháng.', giaDien: 3500, giaNuoc: 25000, chiSoDienBanDau: 0, chiSoNuocBanDau: 0, phiDichVu: [{ ten: 'Phí quản lý', gia: 70000 }], trangThai: 'hoatDong' },
    ];

    const hopDongs = await HopDong.insertMany(hopDongData);

    // ============================================
    // 6. TẠO CHỈ SỐ ĐIỆN NƯỚC (3 tháng gần nhất)
    // ============================================
    const chiSoData: any[] = [];
    const activeHopDongs = hopDongs.filter(hd => hd.trangThai === 'hoatDong');

    // Tháng 1, 2, 3/2026
    const months = [
      { thang: 1, nam: 2026 },
      { thang: 2, nam: 2026 },
      { thang: 3, nam: 2026 },
    ];

    for (const hd of activeHopDongs) {
      let dienCu = hd.chiSoDienBanDau;
      let nuocCu = hd.chiSoNuocBanDau;

      for (const m of months) {
        const dienMoi = dienCu + Math.floor(80 + Math.random() * 120); // 80-200 kWh/tháng
        const nuocMoi = nuocCu + Math.floor(3 + Math.random() * 8); // 3-10 m³/tháng

        chiSoData.push({
          phong: hd.phong,
          thang: m.thang,
          nam: m.nam,
          chiSoDienCu: dienCu,
          chiSoDienMoi: dienMoi,
          soDienTieuThu: dienMoi - dienCu,
          chiSoNuocCu: nuocCu,
          chiSoNuocMoi: nuocMoi,
          soNuocTieuThu: nuocMoi - nuocCu,
          nguoiGhi: admin._id,
          ngayGhi: new Date(m.nam, m.thang - 1, 28),
        });

        dienCu = dienMoi;
        nuocCu = nuocMoi;
      }
    }

    const chiSos = await ChiSoDienNuoc.insertMany(chiSoData);

    // ============================================
    // 7. TẠO HÓA ĐƠN (3 tháng gần nhất)
    // ============================================
    const hoaDonData: any[] = [];
    let hoaDonCounter = 1;

    for (const hd of activeHopDongs) {
      const phiDichVuTong = (hd.phiDichVu || []).reduce((sum: number, p: any) => sum + p.gia, 0);
      const khachThueNguoiDaiDien = hd.nguoiDaiDien;

      for (let i = 0; i < months.length; i++) {
        const m = months[i];
        const chiSo = chiSoData.find(
          (cs: any) => cs.phong.toString() === hd.phong.toString() && cs.thang === m.thang && cs.nam === m.nam
        );

        if (!chiSo) continue;

        const tienDien = chiSo.soDienTieuThu * hd.giaDien;
        const tienNuoc = chiSo.soNuocTieuThu * hd.giaNuoc;
        const tongTien = hd.giaThue + tienDien + tienNuoc + phiDichVuTong;

        // Tháng 1 và 2 đã thanh toán, tháng 3 chưa
        const isPaid = i < 2;
        const isPartial = i === 2 && Math.random() > 0.7;

        const daThanhToan = isPaid ? tongTien : isPartial ? Math.floor(tongTien * 0.5) : 0;
        const trangThai = isPaid
          ? 'daThanhToan'
          : isPartial
            ? 'daThanhToanMotPhan'
            : m.thang <= now.getMonth() ? 'quaHan' : 'chuaThanhToan';

        const maHD = `HD${String(m.nam).slice(2)}${String(m.thang).padStart(2, '0')}-${String(hoaDonCounter++).padStart(4, '0')}`;

        hoaDonData.push({
          maHoaDon: maHD,
          hopDong: hd._id,
          phong: hd.phong,
          khachThue: khachThueNguoiDaiDien,
          thang: m.thang,
          nam: m.nam,
          tienPhong: hd.giaThue,
          tienDien,
          soDien: chiSo.soDienTieuThu,
          chiSoDienBanDau: chiSo.chiSoDienCu,
          chiSoDienCuoiKy: chiSo.chiSoDienMoi,
          tienNuoc,
          soNuoc: chiSo.soNuocTieuThu,
          chiSoNuocBanDau: chiSo.chiSoNuocCu,
          chiSoNuocCuoiKy: chiSo.chiSoNuocMoi,
          phiDichVu: hd.phiDichVu,
          tongTien,
          daThanhToan,
          conLai: tongTien - daThanhToan,
          trangThai,
          hanThanhToan: new Date(m.nam, m.thang - 1, hd.ngayThanhToan),
        });
      }
    }

    const hoaDons = await HoaDon.insertMany(hoaDonData);

    // ============================================
    // 8. TẠO THANH TOÁN (cho hóa đơn đã thanh toán)
    // ============================================
    const thanhToanData: any[] = [];

    for (const hd of hoaDons) {
      if (hd.daThanhToan > 0) {
        thanhToanData.push({
          hoaDon: hd._id,
          soTien: hd.daThanhToan,
          phuongThuc: ['tienMat', 'chuyenKhoan', 'viDienTu'][Math.floor(Math.random() * 3)],
          ngayThanhToan: new Date(hd.hanThanhToan.getTime() - Math.floor(Math.random() * 5) * 86400000),
          nguoiNhan: admin._id,
          ghiChu: `Thanh toán hóa đơn ${hd.maHoaDon}`,
        });
      }
    }

    // Fix: add thongTinChuyenKhoan for chuyenKhoan payments
    for (const tt of thanhToanData) {
      if (tt.phuongThuc === 'chuyenKhoan') {
        tt.thongTinChuyenKhoan = {
          nganHang: ['Vietcombank', 'Techcombank', 'BIDV', 'MB Bank'][Math.floor(Math.random() * 4)],
          soGiaoDich: `GD${Date.now()}${Math.floor(Math.random() * 1000)}`,
        };
      }
    }

    await ThanhToan.insertMany(thanhToanData);

    // ============================================
    // 9. TẠO SỰ CỐ
    // ============================================
    const suCoData = [
      {
        phong: findPhong('SR101')._id,
        khachThue: khachThues[0]._id,
        tieuDe: 'Vòi nước bồn rửa bị rỉ',
        moTa: 'Vòi nước ở bồn rửa mặt bị rỉ nước liên tục, đã vặn chặt nhưng không hết.',
        loaiSuCo: 'dienNuoc',
        mucDoUuTien: 'trungBinh',
        trangThai: 'daXong',
        nguoiXuLy: nhanVien1._id,
        ghiChuXuLy: 'Đã thay vòi nước mới.',
        ngayBaoCao: new Date('2026-01-15'),
        ngayXuLy: new Date('2026-01-16'),
        ngayHoanThanh: new Date('2026-01-17'),
      },
      {
        phong: findPhong('SR301')._id,
        khachThue: khachThues[3]._id,
        tieuDe: 'Điều hòa không lạnh',
        moTa: 'Điều hòa bật lên nhưng không lạnh, chỉ có gió thường. Đã thử tắt mở lại nhiều lần.',
        loaiSuCo: 'noiThat',
        mucDoUuTien: 'cao',
        trangThai: 'dangXuLy',
        nguoiXuLy: nhanVien1._id,
        ngayBaoCao: new Date('2026-03-01'),
        ngayXuLy: new Date('2026-03-02'),
      },
      {
        phong: findPhong('GH102')._id,
        khachThue: khachThues[8]._id,
        tieuDe: 'Cửa phòng bị kẹt',
        moTa: 'Cửa phòng khó đóng mở, phải dùng lực mạnh mới mở được. Bản lề có vẻ bị lệch.',
        loaiSuCo: 'noiThat',
        mucDoUuTien: 'trungBinh',
        trangThai: 'moi',
        ngayBaoCao: new Date('2026-03-05'),
      },
      {
        phong: findPhong('BS101')._id,
        khachThue: khachThues[11]._id,
        tieuDe: 'Ổ điện bị cháy',
        moTa: 'Ổ điện gần giường bị cháy đen, có mùi khét. Đã ngắt cầu dao khu vực đó.',
        loaiSuCo: 'dienNuoc',
        mucDoUuTien: 'khancap',
        trangThai: 'dangXuLy',
        nguoiXuLy: nhanVien1._id,
        ngayBaoCao: new Date('2026-03-07'),
        ngayXuLy: new Date('2026-03-07'),
      },
      {
        phong: findPhong('SR501')._id,
        khachThue: khachThues[5]._id,
        tieuDe: 'Tường bị ẩm mốc',
        moTa: 'Góc tường phía cửa sổ bị ẩm mốc, có vết đen lan rộng khoảng 50cm.',
        loaiSuCo: 'khac',
        mucDoUuTien: 'thap',
        trangThai: 'moi',
        ngayBaoCao: new Date('2026-03-08'),
      },
    ];

    await SuCo.insertMany(suCoData);

    // ============================================
    // 10. TẠO THÔNG BÁO
    // ============================================
    const allKhachThueIds = khachThues.filter(k => k.trangThai === 'dangThue').map(k => k._id);

    const thongBaoData = [
      {
        tieuDe: 'Thông báo tăng giá điện từ tháng 4/2026',
        noiDung: 'Kính gửi quý khách thuê, do giá điện đầu vào tăng, từ tháng 4/2026 giá điện sẽ được điều chỉnh từ 3,500đ/kWh lên 4,000đ/kWh. Xin cảm ơn sự thông cảm của quý khách.',
        loai: 'chung',
        nguoiGui: admin._id,
        nguoiNhan: allKhachThueIds,
        ngayGui: new Date('2026-03-01'),
      },
      {
        tieuDe: 'Lịch bảo trì hệ thống nước ngày 15/03',
        noiDung: 'Hệ thống nước sẽ được bảo trì vào ngày 15/03/2026 từ 8:00 đến 12:00. Trong thời gian này nước sẽ bị ngắt tạm thời. Quý khách vui lòng trữ nước trước.',
        loai: 'chung',
        nguoiGui: admin._id,
        nguoiNhan: allKhachThueIds,
        ngayGui: new Date('2026-03-10'),
      },
      {
        tieuDe: 'Nhắc nhở thanh toán hóa đơn tháng 3',
        noiDung: 'Kính nhắc quý khách thuê thanh toán hóa đơn tháng 3/2026 đúng hạn. Vui lòng kiểm tra hóa đơn và thanh toán trước ngày đến hạn.',
        loai: 'hoaDon',
        nguoiGui: admin._id,
        nguoiNhan: allKhachThueIds,
        ngayGui: new Date('2026-03-05'),
      },
    ];

    await ThongBao.insertMany(thongBaoData);

    // ============================================
    // TRẢ VỀ KẾT QUẢ
    // ============================================
    return NextResponse.json({
      success: true,
      message: 'Seed data đã được tạo thành công!',
      data: {
        nguoiDung: 2,
        toaNha: 3,
        phong: phongs.length,
        khachThue: khachThues.length,
        hopDong: hopDongs.length,
        chiSoDienNuoc: chiSos.length,
        hoaDon: hoaDons.length,
        thanhToan: thanhToanData.length,
        suCo: suCoData.length,
        thongBao: thongBaoData.length,
        taiKhoan: {
          admin: 'admin@example.com / admin123',
          nhanVien: 'nhanvien@example.com / admin123',
        },
      },
    });
  } catch (error) {
    console.error('Error seeding data:', error);
    return NextResponse.json(
      { message: 'Internal server error', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
