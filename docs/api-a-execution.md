# API-A — Cách chạy và đọc kết quả thật

Runner: `node tools/run-api-a.mjs --ids A-003,A-004` hoặc bỏ `--ids` để chạy toàn bộ 48 case hiện có. Backend cô lập phải sẵn sàng: `npm run env:start` sau khi prepare/install theo Giai đoạn 1.

Collection [Postman v2.1](../postman/API-A.postman_collection.json) được xuất với variables. Runner bind actor/token/baseline theo từng folder; không chạy cả collection bằng một environment chia sẻ rồi coi đó là cùng isolation. Có thể chạy riêng folder trên Postman CLI/Desktop sau khi chuẩn bị environment private tương ứng.

Mỗi case dùng A/B mới qua register/login thật; tất cả setup lẫn requests Newman có MSSV header. Actor của case role-injection không tái dùng ở case sau. Allowed control → GET kiểm chứng → restore baseline → attempt → GET hậu kiểm. Đây là cách triển khai isolation thay cho reset server sau mỗi case, giữ cùng SUT gốc. Cleanup dữ liệu disposable bằng reset runtime sau khi hoàn tất batch, không sửa source hay dùng role injection làm cleanup.

Newman thực thi collection, kiểm tra field values bằng adapter GET quan sát được. Các JSON field paths là binding thực thi, không được biến thành schema oracle. Các response thiếu oracle giữ Inconclusive; phần assertion có nguồn bị vi phạm vẫn có thể Fail. Lỗi fixture là Blocked. Human verdict vẫn độc lập với execution status.

Mỗi run có native reporter HTML từng case, pre-request console log MSSV, JSON trace từ actual Newman executions và HTML index. Trace bao gồm cả fixture calls; password/JWT/key được redacted trước khi xuất public. Native HTML được reporter tạo trong `.local`, redacted rồi copy public. Không gọi các JSON đã redacted là byte-for-byte packet capture.

CI tăng dần: run xanh đầu chỉ có A-003/A-004; run thứ hai thêm A-002 để có đúng một case fail thật. Run nhiều case về sau được ghi scope riêng. Không coi CI xanh hai case là full-suite pass.

Workflow dùng Node 24, recursive submodules, backend copy và upload report dù fail. Tham khảo chính thức: [checkout](https://github.com/actions/checkout), [setup-node](https://github.com/actions/setup-node), [upload-artifact](https://github.com/actions/upload-artifact). Các action versions đã đối chiếu README upstream khi cấu hình.
