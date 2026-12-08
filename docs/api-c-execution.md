# API-C — Cách chạy và đọc kết quả thật

Runner: `node tools/run-api-c.mjs --ids C-001,C-029` hoặc bỏ `--ids` để chạy toàn bộ 51 case (45 AI + 6 HUMAN). Backend cô lập khởi động qua `npm run env:start`.

- Collection [Postman v2.1](../postman/API-C.postman_collection.json) có pre-request script chèn/log `X-Student-Id: 23120355` trên mọi request.
- Mỗi case tạo cặp sản phẩm disposable `target` + `control` riêng và tự động dọn dẹp sau khi chạy.
- **Tự phục hồi sau crash SUT:** khi `C-016`, `C-017` hoặc `C-047` làm sập backend gốc `85af3ba` do bug `null.toString()` ở `server.js:162`, runner ghi nhận case đó là `Fail` kèm `serverCrashedDuringCase: true` rồi tự khởi động lại backend cô lập cho case kế tiếp để không làm `Blocked` các case độc lập phía sau.
- Credentials được redact hoàn toàn trước khi xuất ra `evidence/api-c/`. Không sửa SUT gốc.
