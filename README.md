# CV ngành Ngân hàng – Phan Nguyễn Thị Nhật Hiền

Template CV chuẩn A4, 1 trang, phong cách ngân hàng (navy + vàng đồng), dựng từ **dữ liệu JSON** để dễ cập nhật và tái sử dụng cho nhiều vị trí/ngân hàng.

Vị trí mục tiêu: **Chuyên viên Cao cấp Quan hệ Khách hàng Ưu tiên** (Senior Priority Banking RM).

## Cấu trúc

```
data/cv.vi.json   ← toàn bộ nội dung CV (chỉ cần sửa file này)
src/style.css     ← giao diện (màu, font, bố cục A4)
src/build.mjs     ← render HTML + xuất PDF bằng Chrome headless
assets/portrait.png
dist/cv-vi.html   ← bản HTML (mở trên trình duyệt)
dist/cv-vi.pdf    ← bản PDF để nộp
```

## Build

Cần Node.js ≥ 18 và Google Chrome (không cần cài thêm package).

```bash
npm run build          # HTML + PDF
npm run build:html     # chỉ HTML
```

Nếu Chrome ở đường dẫn khác: `CHROME_PATH=/path/to/chrome npm run build`.
Không có Chrome: mở `dist/cv-vi.html` → In (Cmd/Ctrl + P) → Lưu PDF, khổ A4, lề "Không".

Muốn thêm bản tiếng Anh: copy `data/cv.vi.json` thành `data/cv.en.json`, dịch nội dung và `labels`, rồi chạy `node src/build.mjs en`.

## Nguyên tắc thiết kế (tóm tắt nghiên cứu)

| Nguyên tắc | Áp dụng trong template |
|---|---|
| Thông tin quan trọng nằm ở 1/3 trên cùng trang | Họ tên, chức danh, tóm tắt và 4 chỉ số chính ngay đầu trang |
| Thành tích phải có số liệu (quy mô danh mục/AUM, xếp hạng, KPI) | Ô "metrics" + in đậm số liệu trong từng gạch đầu dòng |
| Tóm tắt 3–5 dòng: chức danh, số năm KN, chuyên môn, thành tích, định hướng | Mục "Tóm tắt chuyên môn" |
| Thể hiện lộ trình thăng tiến trong cùng một ngân hàng | Timeline 3 vị trí dưới cùng ACB |
| Từ khóa ngành: KHUT, AUM, bán chéo, CASA, TTQT, quản lý gia sản | Mục "Năng lực cốt lõi" + nội dung kinh nghiệm |
| Trình bày tối giản, màu trung tính, dễ đọc; 1–2 trang | 1 trang A4, navy/vàng đồng, font có dấu tiếng Việt chuẩn (Be Vietnam Pro, Noto Serif) |
| Văn bản thật (không phải ảnh) để hệ thống ATS đọc được | Toàn bộ nội dung là text trong PDF |
| Không đưa dữ liệu nhạy cảm lên CV | **Không** có số CCCD, thông tin gia đình, mức lương, chiều cao — các mục này chỉ khai trong form của ngân hàng |

Nguồn tham khảo: TopCV, VietnamWorks HR Insider, CakeCV, Zety, Enhancv, LiveCareer (hướng dẫn CV Relationship Manager / Private Banking).

## Cần bổ sung

- Điểm TOEIC (form chưa ghi điểm) → sửa `certifications` trong `data/cv.vi.json`.
- Chứng chỉ hành nghề nếu có (đại lý bảo hiểm, tư vấn chứng khoán/quỹ…) → rất có giá trị cho vị trí KHUT.

## Lưu ý bảo mật

CV chứa số điện thoại, email, ngày sinh và ảnh chân dung. Nên để repository ở chế độ **Private** trên GitHub.

## Trang web cá nhân (portfolio)

`index.html` — trang một trang (one-page) giới thiệu bản thân, lấy cảm hứng từ hai phong cách: serif thanh lịch (chế độ sáng) và nền tối đậm với số thứ tự/chữ viền lớn (chế độ tối), tông navy + vàng đồng.

- Chuyển ngôn ngữ **VI / EN** và giao diện **sáng / tối** (ghi nhớ lựa chọn trên trình duyệt).
- Các mục: Hero · Chỉ số nổi bật · Giới thiệu · Năng lực cốt lõi · Kinh nghiệm (timeline) · Học vấn & Chứng chỉ · Liên hệ.
- Nút "Tải CV" trỏ tới `dist/cv-vi.pdf`.
- Không cần build: mở trực tiếp `index.html`, hoặc bật **GitHub Pages** (Settings → Pages → Branch `main` / root) để có link dạng `https://tienphan027.github.io/hien-pntn/`.
