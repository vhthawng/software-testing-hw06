# API-B — Cách chạy và đọc kết quả thật

Runner: `node tools/run-api-b.mjs --ids B-001,B-035` hoặc bỏ `--ids` để chạy toàn bộ 52 case hiện có (46 AI + 6 HUMAN). Backend cô lập phải sẵn sàng: `npm run env:start` sau khi prepare/install theo Giai đoạn 1.

Collection [Postman v2.1](../postman/API-B.postman_collection.json) được xuất với variables và pre-request script chèn/log header `X-Student-Id: 23120355` trên mọi request. Runner khởi tạo cặp actor A/B disposable mới cho từng case, lấy sản phẩm thực từ `GET /api/products` và lấy JWT Admin cô lập cho các bước chuyển trạng thái FR-10.

- Riêng `B-049` (concurrency HUMAN extension): bắn song song 2 request `POST /api/checkout` bằng `Promise.all` rồi dùng Newman kiểm tra số đơn phát sinh và trạng thái giỏ hàng, bảo đảm xuất đầy đủ HTML report và JSON trace.
- Response paths chỉ là adapter đọc dữ liệu quan sát được, không biến thành schema oracle. Các case chỉ có `OBSERVATION` hoặc còn gap giữ `Inconclusive` (trừ khi vi phạm bất biến SPEC/FR-08 như `B-009`–`B-012`, `B-019`, `B-034`, `B-049` thì báo `Fail` đúng bất biến bị vi phạm).
- Credentials (JWT/password/secret) đều được redact trước khi xuất ra `evidence/api-b/`. Không sửa SUT gốc `85af3ba`.
