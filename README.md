# Soạn thảo Biên bản Làm việc, Biên bản Họp và Biên bản Bàn giao Chuẩn Thể thức Nhà nước

> **Nhóm chuyên môn:** Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính | **Kho độc lập:** `vbc-official/vn-soan-bien-ban-hanh-chinh-phap-ly` | **Giấy phép:** MIT

Soạn thảo Biên bản họp, biên bản làm việc với cơ quan quản lý, biên bản kiểm tra, bàn giao tài sản/hồ sơ chuẩn kỹ thuật A4 Nghị định 30/2020/NĐ-CP có giá trị chứng cứ pháp lý.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Soạn thảo Biên bản Làm việc, Biên bản Họp và Biên bản Bàn giao Chuẩn Thể thức Nhà nước** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 3 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 2 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Tổ chức cuộc họp HĐTV/ĐHĐCĐ, làm việc với đoàn kiểm tra/thuế/Sở Công Thương hoặc bàn giao tài liệu, tài sản.
- Cần mẫu biên bản chặt chẽ phần thành phần tham dự, diễn biến ý kiến, kết luận và chữ ký xác nhận.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `vn-soan-bien-ban-hanh-chinh-phap-ly` để thực hiện: Soạn thảo Biên bản Làm việc, Biên bản Họp và Biên bản Bàn giao Chuẩn Thể thức Nhà nước."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Soạn thảo Biên bản Làm việc, Biên bản Họp và Biên bản Bàn giao Chuẩn Thể thức Nhà nước."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Soạn thảo Biên bản Làm việc, Biên bản Họp và Biên bản Bàn giao Chuẩn Thể thức Nhà nước."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghị định 30/2020/NĐ-CP (Mẫu biên bản tại Phụ lục I và Phụ lục III).
- Bộ luật Tố tụng Dân sự 2015 và Luật Doanh nghiệp 2020 về giá trị chứng cứ của biên bản.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Loại biên bản** | Biên bản họp, Biên bản làm việc, Biên bản bàn giao hoặc Biên bản vi phạm/kiểm tra. |
| **Thời gian và địa điểm** | Giờ bắt đầu, giờ kết thúc, ngày tháng năm và địa chỉ cụ thể. |
| **Thành phần tham dự** | Họ tên, chức vụ, đơn vị công tác của chủ tọa, thư ký và các bên liên quan. |
| **Nội dung & Kết luận** | Các nội dung trao đổi, ý kiến bảo lưu (nếu có) và quyết nghị/kết luận cuối cùng. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Loại biên bản": "<Biên bản họp, Biên bản làm việc, Biên bản bàn gi>",
  "Thời gian và địa điểm": "<Giờ bắt đầu, giờ kết thúc, ngày tháng năm và địa>",
  "Thành phần tham dự": "<Họ tên, chức vụ, đơn vị công tác của chủ tọa, th>",
  "Nội dung & Kết luận": "<Các nội dung trao đổi, ý kiến bảo lưu (nếu có) v>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Thiết lập thể thức đầu trang và thông tin định danh
  - Áp dụng khổ A4, lề chuẩn NĐ 30/2020, Times New Roman cỡ 13-14, chữ đen, đánh số trang canh giữa lề trên ẩn trang 1.
  - Ghi rõ Quốc hiệu, Tiêu ngữ, Tên cơ quan/tổ chức, Tên loại 'BIÊN BẢN' (in hoa đậm) và trích yếu nội dung.

### Bước 2: Ghi nhận trung thực diễn biến và ý kiến các bên
  - Ghi chính xác giờ khai mạc, thành phần có mặt/vắng mặt, nội dung từng vấn đề thảo luận và ý kiến phát biểu.
  - Nếu là biên bản bàn giao, lập bảng liệt kê rõ số lượng, tình trạng thực tế, hồ sơ kèm theo.

### Bước 3: Hoàn thiện kết luận, giờ kết thúc và chữ ký
  - Ghi rõ giờ kết thúc, số bản lập có giá trị pháp lý như nhau và chữ ký giáp lai nếu biên bản có nhiều trang.
  - Bố trí khối chữ ký của Chủ tọa và Thư ký (hoặc đại diện các bên) cân đối, không để rớt dòng sang trang trống.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Biên bản nhiều trang bắt buộc đánh số trang từ trang 2 ở lề trên và ký nháy/đóng dấu giáp lai giữa các trang.
- Mọi sửa chữa trực tiếp trên biên bản giấy phải có chữ ký xác nhận của các bên ngay bên lề.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Thiếu giờ kết thúc cuộc họp hoặc thiếu số lượng bản gốc được lập.
- [!] Không ghi ý kiến bảo lưu của thành viên không đồng ý.

### Checklist đầu ra bắt buộc
- [ ] Biên bản hoàn chỉnh chuẩn thể thức NĐ 30/2020/NĐ-CP
- [ ] Đầy đủ thời gian bắt đầu/kết thúc, thành phần, kết luận và chữ ký xác nhận

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/vn-soan-bien-ban-hanh-chinh-phap-ly.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\vn-soan-bien-ban-hanh-chinh-phap-ly` (Windows) hoặc `~/.gemini/config/plugins/vn-soan-bien-ban-hanh-chinh-phap-ly` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/vn-soan-bien-ban-hanh-chinh-phap-ly/` vào `.agents/skills/vn-soan-bien-ban-hanh-chinh-phap-ly` hoặc `.claude/skills/vn-soan-bien-ban-hanh-chinh-phap-ly`.

### Cấu trúc tệp trong Repository
```text
vn-soan-bien-ban-hanh-chinh-phap-ly/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/vn-soan-bien-ban-hanh-chinh-phap-ly/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
