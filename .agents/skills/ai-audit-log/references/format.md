# Audit storage formats

## External evidence

Manifest có `format: external-evidence-v1`, `thread_id`, `timezone_offset_minutes` (ví dụ 420 cho UTC+07:00), `paths`, `selection`, `turn_artifacts` và `state` do máy quản lý.

`paths` gồm `report`, `transcript`, `appendix`, `attachments`, là đường dẫn tương đối trong project; không dùng chung file cho report/transcript/appendix/manifest.

`selection.start_source_ordinal` là số record 1-based trong source JSONL gốc. `selection.excluded_turn_ids` là các turn đã chủ động loại. Ghi lý do phạm vi trong manifest/báo cáo, không sửa hoặc giả vờ source log không có các lượt đó.

`turn_artifacts` map source turn IDs sang mảng Artifact IDs đã có trong bảng. Một turn có thể map nhiều IDs; turn chưa mapping vẫn nằm trong log. IDs của message dùng ordinal nguồn ổn định, không lệ thuộc số artifact. Link bảng artifact cũ tiếp tục dẫn đến snapshot/output cũ, không bị thay bởi link commentary mới.

Report có ba vùng máy quản lý, mỗi vùng đúng một cặp markers:

```html
<!-- BEGIN AUDIT STATUS -->
<!-- END AUDIT STATUS -->
<!-- BEGIN AUDIT SUMMARY -->
<!-- END AUDIT SUMMARY -->
<!-- BEGIN AUDIT LIVE LOG -->
<!-- END AUDIT LIVE LOG -->
```

STATUS chứa số verdict, SUMMARY chứa bảng số lượng/tỉ lệ, LIVE LOG chứa liên kết transcript và counts. Đặt markers bên ngoài phần sinh viên tự viết. Ngoài ba vùng này không được script thay đổi.

Bảng artifact có thể dùng năm cột với `A01 — ...` trong Output, hoặc sáu cột có Artifact ID riêng. Verdict chỉ tính VALID/INVALID/INCOMPLETE sau bỏ Markdown; các giá trị khác là pending. Tỷ lệ verdict lấy mẫu số artifact đã đánh giá, pending lấy tổng artifact; không dùng số message làm mẫu số.

Transcript JSONL là nguồn dữ liệu cho appendix được render lại; không chỉnh tay appendix do máy quản lý. Các phụ lục/snapshot lịch sử khác độc lập và được giữ nguyên. Manifest lưu hashes của output; journal/backups cạnh manifest phục vụ phục hồi.

## Khởi tạo từ báo cáo trích chọn

1. Backup report và cấu hình cũ. Xác định session ID, mốc bắt đầu, excluded turns từ source gốc và ủy quyền trong chat.
2. Giữ file bằng chứng cũ, verdict và Artifact IDs. Tạo manifest external với mapping tới IDs hiện tại; đặt ba markers vào phần thống kê do máy quản lý.
3. Sync để tạo JSONL và live appendix mới. Đối chiếu text/ảnh, hashes và lượt loại trừ, thử sync lần hai phải không nhân đôi.
4. Thử sửa verdict trong workspace cô lập rồi sync, kiểm tra lý do/bản sửa không đổi. Kiểm tra wrong-thread, prefix mismatch và ghi dang dở không gây mất dữ liệu.
5. Chỉ bật watcher sau khi sync đúng; xác minh sống sau tool trả về. Không coi việc khởi tạo log mới là thay thế hoặc xóa lịch sử nguồn.

## Legacy inline

`ai-audit/manifest.json` không có external format dùng adapter cũ trong legacy_format.py: báo cáo `ai-audit.md`, transcript `ai-audit/conversation.jsonl`, appendix inline và marker nguyên văn cũ. Adapter này giữ bố cục cũ; muốn dùng paths/selection/Artifact mapping mới thì chuyển sang external evidence theo các bước trên.
