# 📋 Review Chi Tiết Dự Án: Hệ Thống Quản Lý Phòng Trọ

> **Dự án**: `demo-phong-tro-master`
> **Ngày review**: 06/03/2026
> **Phiên bản**: 0.1.0

---

## 1. Tổng Quan Dự Án

Đây là hệ thống quản lý phòng trọ **full-stack** được xây dựng với **Next.js 15 App Router**, **TypeScript**, và **MongoDB**. Hệ thống phục vụ cho chủ nhà trọ quản lý toàn bộ quy trình: từ tòa nhà, phòng, khách thuê, hợp đồng, chỉ số điện nước, hóa đơn, thanh toán, sự cố, đến thông báo.

### Phạm vi chức năng

| Module | Mô tả |
|--------|-------|
| 📊 Dashboard | Thống kê tổng quan, biểu đồ doanh thu, cảnh báo |
| 🏢 Tòa nhà | CRUD tòa nhà, upload ảnh, tiện ích chung |
| 🏠 Phòng | CRUD phòng, lọc trạng thái, lịch sử thuê |
| 👥 Khách thuê | CRUD khách thuê, upload CCCD |
| 📄 Hợp đồng | Tạo/gia hạn/chấm dứt, in hợp đồng |
| ⚡ Chỉ số điện nước | Ghi chỉ số, tự động tính tiêu thụ |
| 🧾 Hóa đơn | Tạo tự động, tính tiền, xuất Excel |
| 💰 Thanh toán | Ghi nhận, upload biên lai |
| 🚨 Sự cố | Báo cáo, phân loại, theo dõi |
| 🔔 Thông báo | Gửi theo phòng/tòa nhà |
| ⚙️ Cài đặt | Quản lý user, cấu hình |

---

## 2. Tech Stack & Dependencies

### Core Stack
| Layer | Công nghệ |
|-------|-----------|
| Framework | **Next.js 15.5.4** (App Router + Turbopack) |
| Language | **TypeScript 5** |
| Database | **MongoDB** (Mongoose 8.19) |
| Auth | **NextAuth 4.24** (JWT + Credentials) |
| UI | **shadcn/ui** (Radix UI primitives) |
| Styling | **Tailwind CSS v4** + `tw-animate-css` |
| Form | **React Hook Form 7** + **Zod 4** |

### Notable Libraries

```
├── @dnd-kit        → Drag & drop (sắp xếp phòng?)
├── @tanstack/react-table → Bảng dữ liệu nâng cao
├── recharts        → Biểu đồ dashboard
├── date-fns        → Xử lý ngày tháng
├── bcryptjs        → Hash mật khẩu
├── jsonwebtoken    → JWT handling
├── nodemailer      → Gửi email
├── jspdf           → Xuất PDF
├── docx            → Xuất Word
├── html2canvas     → Screenshot
├── file-saver      → Download file
├── embla-carousel  → Carousel ảnh
├── sonner          → Toast notifications
├── cmdk            → Command palette
```

> [!NOTE]
> Dự án sử dụng **React 19.1** - phiên bản mới nhất, cần lưu ý compatibility với một số thư viện.

---

## 3. Cấu Trúc Thư Mục

```
src/
├── app/
│   ├── (auth)/            → Route group đăng nhập/đăng ký
│   ├── (dashboard)/       → Route group dashboard (protected)
│   │   ├── layout.tsx     → Dashboard layout (sidebar)
│   │   └── dashboard/
│   │       ├── page.tsx          → Trang chính dashboard
│   │       ├── cai-dat/          → Cài đặt
│   │       ├── ho-so/            → Hồ sơ người dùng
│   │       ├── hoa-don/          → Quản lý hóa đơn
│   │       ├── hop-dong/         → Quản lý hợp đồng
│   │       ├── khach-thue/       → Quản lý khách thuê
│   │       ├── phong/            → Quản lý phòng
│   │       ├── quan-ly-tai-khoan/→ Quản lý tài khoản
│   │       ├── su-co/            → Quản lý sự cố
│   │       ├── thanh-toan/       → Quản lý thanh toán
│   │       ├── thong-bao/        → Thông báo
│   │       ├── toa-nha/          → Quản lý tòa nhà
│   │       └── xem-web/          → Xem website công khai
│   ├── api/               → 21 API route groups
│   ├── hoa-don/            → Public invoice view
│   ├── khach-thue/         → Tenant portal
│   └── xem-phong/          → Public room listing
├── components/
│   ├── app-sidebar.tsx    → Sidebar chính
│   ├── nav-main.tsx       → Navigation menu
│   ├── nav-user.tsx       → User menu
│   └── ui/                → 43 shadcn/ui components
├── hooks/
│   ├── use-cache.ts       → Data caching hook
│   └── use-mobile.ts      → Responsive detection
├── lib/
│   ├── auth.ts            → NextAuth config
│   ├── mongodb.ts         → DB connection
│   ├── status-utils.ts    → Status helper functions
│   └── utils.ts           → Utility (cn function)
├── models/                → 10 Mongoose models
│   ├── NguoiDung.ts       → Người dùng
│   ├── ToaNha.ts          → Tòa nhà
│   ├── Phong.ts           → Phòng
│   ├── KhachThue.ts       → Khách thuê
│   ├── HopDong.ts         → Hợp đồng
│   ├── ChiSoDienNuoc.ts   → Chỉ số điện nước
│   ├── HoaDon.ts          → Hóa đơn
│   ├── ThanhToan.ts       → Thanh toán
│   ├── SuCo.ts            → Sự cố  
│   └── ThongBao.ts        → Thông báo
├── types/
│   ├── index.ts           → Type definitions (268 dòng)
│   └── next-auth.d.ts     → NextAuth type augmentation
└── middleware.ts          → Auth middleware
```

> [!TIP]
> Cấu trúc thư mục theo **feature-based routing** của Next.js 15 App Router rất tốt, dễ navigate và maintain.

---

## 4. Phân Tích Chi Tiết

### 4.1. Database Models

**10 Mongoose models** với mối quan hệ rõ ràng:

```mermaid
erDiagram
    NguoiDung ||--o{ ToaNha : "chuSoHuu"
    ToaNha ||--o{ Phong : "contains"
    Phong ||--o{ HopDong : "has"
    KhachThue }o--o{ HopDong : "participates"
    HopDong ||--o{ HoaDon : "generates"
    HoaDon ||--o{ ThanhToan : "paid_by"
    Phong ||--o{ ChiSoDienNuoc : "records"
    Phong ||--o{ SuCo : "reported_in"
    NguoiDung ||--o{ ThongBao : "sends"
```

**Điểm đáng chú ý trong model `NguoiDung`:**

> [!WARNING]
> Model `NguoiDung` có **dual-language fields** (cả tiếng Việt lẫn tiếng Anh), ví dụ: `ten` ↔ `name`, `matKhau` ↔ `password`, `soDienThoai` ↔ `phone`, etc. Có middleware `pre('save')` để sync giữa hai ngôn ngữ. Điều này tạo ra **data duplication** và **complexity không cần thiết** trong database.

**Model `HoaDon` — thiết kế tốt:**
- Có `pre('save')` middleware tự động tính `conLai`, cập nhật `trangThai`, tính `soDien`/`soNuoc`
- Indexing đúng cách cho các field thường query: `hopDong`, `phong`, `khachThue`, `thang+nam`, `trangThai`, `hanThanhToan`

### 4.2. Authentication & Security

| Thành phần | Chi tiết |
|------------|----------|
| Provider | `CredentialsProvider` (email + password) |
| Password | `bcryptjs` (salt rounds: 12) ✅ |
| Session | JWT strategy, maxAge 30 ngày |
| Middleware | Protect `/dashboard/*` routes |
| Role-based | 3 vai trò: `admin`, `chuNha`, `nhanVien` |

**Vấn đề bảo mật cần lưu ý:**

> [!CAUTION]
> **Middleware matcher bao gồm `/api/:path*`** nhưng callback `authorized` **chỉ check** `/dashboard` routes. Nghĩa là tất cả API routes đều đi qua middleware nhưng **không bị block** nếu không có token — cần kiểm tra lại logic authorization ở từng API route.

```typescript
// middleware.ts - Line 13-16
authorized: ({ token, req }) => {
  if (req.nextUrl.pathname.startsWith('/dashboard')) {
    return !!token;
  }
  return true; // ⚠️ API routes luôn return true
},
```

### 4.3. API Routes

**21 API endpoint groups** theo pattern RESTful:

| Group | Routes |
|-------|--------|
| `auth` | Register, NextAuth handler |
| `admin` | Admin operations |
| `toa-nha` | CRUD + public endpoint |
| `phong` | CRUD + public endpoint |
| `khach-thue` | CRUD |
| `hop-dong` | CRUD |
| `chi-so-dien-nuoc` | Read/Create |
| `hoa-don` | CRUD + public view |
| `thanh-toan` | CRUD |
| `su-co` | CRUD |
| `thong-bao` | List/Send |
| `auto-invoice` | Tạo hóa đơn tự động |
| `dashboard` | Stats API |
| `notifications` | Notification system |
| `reports` | Báo cáo |
| `seed` | Seed demo data |
| `upload` | File upload |
| `user` | User management |

> [!NOTE]
> Có 3 public API endpoints: `phong-public`, `toa-nha-public`, `hoa-don-public` — cho phép xem mà không cần đăng nhập.

### 4.4. Frontend Components

- **43 shadcn/ui components** trong `ui/` — bộ component library đầy đủ
- **3 custom components**: `app-sidebar.tsx`, `nav-main.tsx`, `nav-user.tsx`
- **2 custom hooks**: `use-cache.ts` (caching), `use-mobile.ts` (responsive)
- Sử dụng **Geist font** (Next.js default) — phù hợp cho giao diện admin

### 4.5. Public-facing Pages

Ngoài dashboard, dự án có 3 trang public:

| Route | Mục đích |
|-------|----------|
| `/` | Landing page (đăng nhập + xem phòng) |
| `/xem-phong` | Danh sách phòng trọ công khai |
| `/khach-thue` | Portal cho khách thuê |
| `/hoa-don` | Xem hóa đơn công khai |

---

## 5. Đánh Giá Tổng Thể

### ✅ Điểm Mạnh

| # | Điểm mạnh | Chi tiết |
|---|-----------|----------|
| 1 | **Kiến trúc rõ ràng** | Feature-based routing, route groups `(auth)/(dashboard)` tách biệt concern |
| 2 | **Type-safe** | TypeScript toàn bộ dự án, type definitions đầy đủ (268 dòng) |
| 3 | **Schema validation** | Mongoose validators chi tiết (min, max, regex, required, enum) |
| 4 | **Business logic trong models** | Pre-save middleware tự động tính toán (HoaDon, NguoiDung) |
| 5 | **Database indexing** | HoaDon có indexes cho các field thường query |
| 6 | **Connection caching** | `mongodb.ts` cache connection qua global variable — tránh connection leak |
| 7 | **Password security** | bcrypt với salt rounds 12, password hash trước khi lưu |
| 8 | **Responsive design** | Mobile-first, custom hook `use-mobile` |
| 9 | **Đa chức năng** | Phủ đầy đủ business domain: từ quản lý tòa nhà → thanh toán → sự cố |
| 10 | **Documentation** | README.md rất chi tiết (470 dòng), hướng dẫn setup step-by-step |
| 11 | **Export đa dạng** | Hỗ trợ xuất PDF (jspdf), Word (docx), Excel |
| 12 | **UI library mạnh** | shadcn/ui + Radix UI + 43 components sẵn có |

### ⚠️ Điểm Cần Cải Thiện

| # | Vấn đề | Mức độ | Chi tiết |
|---|--------|--------|----------|
| 1 | **Dual-language fields** | 🔴 Cao | Model `NguoiDung` lưu duplicate data (VN + EN). Nên chọn 1 ngôn ngữ cho DB, dùng mapping layer |
| 2 | **API authorization thiếu** | 🔴 Cao | Middleware return `true` cho API routes, cần check auth trong từng route handler |
| 3 | **Không có test** | 🔴 Cao | Không tìm thấy test files nào (unit, integration, e2e) |
| 4 | **Error messages generic** | 🟡 Trung bình | Auth errors return `null` mà không có message cụ thể cho UI |
| 5 | **Session 30 ngày** | 🟡 Trung bình | Quá dài cho hệ thống quản lý tài chính, nên giảm xuống 7 ngày |
| 6 | **Thiếu rate limiting** | 🟡 Trung bình | API routes không có rate limiting, dễ bị brute-force |
| 7 | **`@types` trong dependencies** | 🟢 Nhẹ | `@types/bcryptjs`, `@types/nodemailer` nên ở `devDependencies` |
| 8 | **Landing page đơn giản** | 🟢 Nhẹ | Trang chủ rất cơ bản, thiếu showcase tính năng, ảnh minh họa |
| 9 | **Thiếu `.env.local` validation** | 🟡 Trung bình | Chỉ check `MONGODB_URI` tồn tại, không validate các biến khác |
| 10 | **Không có Docker** | 🟢 Nhẹ | README đề cập Docker nhưng không có `Dockerfile` trong repo |

---

## 6. Thống Kê Code

| Metric | Giá trị |
|--------|---------|
| Tổng số file trong `src/` | ~138 files |
| Mongoose Models | 10 |
| API Route Groups | 21 |
| UI Components (shadcn) | 43 |
| Custom Components | 3 |
| Custom Hooks | 2 |
| Type Definitions | 268 dòng |
| Dashboard Pages | 12 modules |
| Libraries (dependencies) | 36 packages |
| Dev Dependencies | 8 packages |

---

## 7. Đề Xuất Cải Thiện (Theo Ưu Tiên)

### 🔴 Priority 1: Security & Data Integrity

1. **Thêm authorization cho API routes** — mỗi API route cần verify token và check role
2. **Loại bỏ dual-language fields** — chỉ dùng 1 bộ field names, thêm mapping/alias nếu cần
3. **Thêm rate limiting** cho login endpoint (`/api/auth`) và các POST endpoints
4. **Giảm session maxAge** xuống 7 ngày cho bảo mật

### 🟡 Priority 2: Quality & Maintainability

5. **Viết unit tests** cho models (đặc biệt pre-save hooks) và API routes
6. **Validate env variables** khi khởi động app (dùng Zod schema)
7. **Centralized error handling** — tạo error middleware thống nhất cho API
8. **Thêm logging** (Winston/Pino) thay vì `console.error`

### 🟢 Priority 3: UX & DevOps

9. **Cải thiện landing page** — thêm showcase, testimonials, features highlight
10. **Thêm Dockerfile** cho deployment
11. **Di chuyển `@types/*`** sang devDependencies
12. **Thêm CI/CD pipeline** (GitHub Actions) với lint + type-check

---

## 8. Kết Luận

Đây là một dự án **toàn diện và có cấu trúc tốt** cho quản lý phòng trọ. Tech stack hiện đại (Next.js 15 + React 19 + TypeScript), code organization rõ ràng theo feature-based routing, database schema thiết kế đúng với business logic. 

**Điểm đáng lo ngại nhất** là thiếu tests, API authorization chưa đầy đủ, và vấn đề dual-language fields trong model `NguoiDung`. Nếu dự án đang ở giai đoạn demo/MVP thì chất lượng hiện tại là chấp nhận được, nhưng trước khi đưa vào production cần bổ sung các vấn đề ở Priority 1.

> **Đánh giá tổng thể: 7/10** — Tốt cho MVP, cần hardening trước khi production.
