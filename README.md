# TônLink — UI demo (CMS + Web App)

UI tĩnh cho hệ thống quét mã cuộn tôn: **CMS** cho Tôn Hòa Phát và **Web App** cho đại lý.
Dữ liệu là mẫu (`src/lib/mock.ts`), không có backend.

- Next.js 16 (App Router) · Ant Design 6 · Tailwind CSS 4
- Font: Be Vietnam Pro · Tone xanh gradient

## Chạy

```bash
npm install
npm run dev
```

| Đường dẫn | Nội dung |
| --- | --- |
| `/` | Chuyển thẳng vào CMS. Công tắc CMS ⇄ Web App ở góc phải header |
| `/cms` | CMS quản trị (tổng quan, đại lý, chương trình, báo cáo…) |
| `/app` | Web App đại lý (khung điện thoại trên desktop, full màn trên mobile) |
| `/app/register` | Luồng đăng ký & kết nối nhà cung cấp |
| `/app/nv` | Web mobile cho NV kinh doanh |

## Cấu trúc

```
public/images/      # ảnh demo (tin tức, banner chương trình)
src/
  app/            # routes: /cms/*, /app/*
  components/     # cms/, mobile/, shared
  lib/            # mock data, format, theme
```
