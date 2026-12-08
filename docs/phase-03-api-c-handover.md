# API-C (`PUT /api/products/:id`) — Sau Human Audit và Human Extension

Đã ghi nhận đầy đủ human audit cho 44 case AI gốc: **27 VALID, 0 INVALID, 17 INCOMPLETE** (tách `C-024` thành `C-024` + `C-024B` theo đề xuất SV = 45 case AI). Đã tích hợp **6 case HUMAN `C-045`–`C-050`**. Tổng **51 case duy nhất** (tất cả `Not Run`), chưa gọi HTTP và chưa commit.

## Đã áp dụng

- Giữ nguyên nguyên văn verdict/lý do trong [student-feedback.json](../api-tests/API-C/student-feedback.json), giữ `origin = AI` và **không tự nâng `INCOMPLETE` sang `VALID`**.
- Áp dụng toàn bộ đề xuất sửa kỹ thuật: `C-010` (oracle 255 ký tự Unicode), `C-015` (bỏ "nhỏ nhất" + oracle giá dương 0.01), `C-019` (kiểm tra lưu số 150000 nếu chấp nhận), tách `C-024` (`description=""`) & `C-024B` (`imageUrl=""`), `C-025` (3 trường bắt buộc), `C-027`–`C-028` (kiểm tra không tồn tại trước test & không phát sinh sản phẩm mới), `C-035` (toàn vẹn `target.id`), `C-040` (GET sau cả hai lần PUT), `C-041` (xác minh DELETE trước khi PUT), `C-044` (assertion nhất quán `typeof(price)` và giá trị số 150000 giữa ID chẵn/lẻ).
- Tích hợp 6 case HUMAN (`C-045`–`C-050`, đều `READY` với căn cứ FR-12/FR-15) và tính lại coverage matrix: tập AI ban đầu thực tế chỉ đạt **33/39** (84.62%) nghĩa vụ khả thi.
- `tools/validate-generator-design.mjs` đối chiếu bản trước/sau đạt **0 lỗi**.
