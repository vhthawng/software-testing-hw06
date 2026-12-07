---
name: ai-audit-log
description: Ghi nguyên văn chat Codex vào nhật ký AI liên tục, đồng bộ bằng chứng theo phạm vi đã chọn và cập nhật thống kê audit mà giữ nguyên verdict, lý do và bản sửa của sinh viên.
---

# Ghi AI Audit liên tục

Áp dụng khi project đã cho phép lưu chat. Chỉ đọc chat được chọn; dùng source log làm căn cứ, không tạo trước câu trả lời final. Workflow hỗ trợ báo cáo artifact với phụ lục tách riêng và format inline cũ.

## Cấu hình

Đọc manifest trước khi sync. Format `external-evidence-v1` dùng `audit-evidence/sync-manifest.json` mặc định; có thể chọn manifest khác bằng `--manifest`. Các đường dẫn report, transcript JSONL, appendix và attachments do `paths` cấu hình, nằm trong project. Format inline cũ tiếp tục dùng `ai-audit/manifest.json` với đường dẫn cũ.

Đọc [format.md](references/format.md) khi khởi tạo hoặc chuyển format. Không tự đổi template hoặc ghi đè phụ lục lịch sử. Dùng `thread_id` thật từ session metadata, không suy đoán từ project. Nếu chưa có manifest/markers, chuẩn bị mapping từ báo cáo hiện có trước khi bật watcher.

Khi sửa script, chạy `python scripts/test_sync_audit.py`: kiểm tra sync lặp, giữ review, phạm vi loại trừ, ảnh, prefix/thread, phục hồi journal và watcher thu final trong môi trường tạm.

## Mỗi lượt

1. Đầu lượt, chạy `scripts/sync_audit.py --project <root> --start-watch` bằng Python thật. Script tìm source theo thread ID trong `$CODEX_HOME/sessions`, hoặc dùng `--source`. Kiểm tra watch-status.json cạnh manifest và PID còn sống **sau khi lệnh trả về**, trong cùng ngữ cảnh quyền đã chạy. Không coi PID trả về là bằng chứng watcher sống.
2. Làm yêu cầu chính. Watcher chạy ẩn cho turn hiện tại, tối đa 30 phút mặc định; không tạo lại mỗi tool call. Nếu quá 25 phút, kiểm tra timeout và khởi động lại khi cần. Chỉ đồng bộ các message/ảnh thực sự đã xuất hiện trong log.
3. Trước final, chạy `scripts/sync_audit.py --project <root>` lần cuối và giữ watcher sống để thu final sau khi gửi. Turn kết thúc, bị ngắt hoặc bị thay thế thì watcher sync cuối rồi thoát. Đọc watcher.log/watch-status.json khi lỗi; không khẳng định đã lưu final chưa có trong source.
4. Nếu Windows sandbox dừng child khi tool trả về, khởi động lại bằng cơ chế phê duyệt quyền thực thi mở rộng rồi xác minh PID. Nếu không chạy được, fallback sync đầu/cuối lượt và bù final ở lượt tiếp theo; báo giới hạn ngắn gọn. Không yêu cầu lại ủy quyền ghi log đã có.

## Bất biến

- Giữ nguyên nội dung, lỗi gõ, xuống dòng và phản hồi sai trong message. Chỉ xuất user/assistant commentary/final và skill context đính kèm dưới dạng dữ liệu trích dẫn; không xuất reasoning, system/developer, tool arguments/results hoặc environment scaffolding.
- `selection` xác định mốc bắt đầu và turn IDs bị loại. Không đưa lại lượt đã loại, không mở rộng phạm vi ngầm. JSONL đã lưu phải là prefix chính xác của nguồn **sau selection**; sai prefix/thread thì dừng.
- Message, turn và artifact có IDs riêng. `turn_artifacts` hỗ trợ một prompt tạo nhiều artifacts; không tự đổi Artifact ID hoặc gán mỗi prompt là một artifact. Message chưa mapping vẫn được lưu với nhãn chưa ánh xạ.
- Khi có artifact mới, agent thêm hàng chờ SV đánh giá theo format bảng hiện có và cập nhật mapping; watcher không tự chấm hoặc tạo artifact từ mọi cuộc trao đổi. Khi SV sửa verdict, thống kê được tính lại kể cả không có message mới. Hỗ trợ verdict có Markdown như `**VALID**`.
- Giữ nguyên verdict, lý do, bản SV sửa, thông tin cá nhân và chữ ký. Chỉ sửa vùng có managed markers; không tự xác nhận review hoặc ký. Không sửa template gốc.
- Sync lặp không nhân đôi; ảnh dùng content hash và liên kết đúng với vị trí appendix. Không tải remote images để thay bản gốc. Unsupported block phải báo, không bỏ âm thầm.
- Backup theo hash trước cập nhật. Ghi atomic, manifest sau cùng; journal cho phép phục hồi lần ghi dang dở. Khi thấy chỉnh sửa đồng thời hoặc xung đột journal, dừng để đối chiếu, không ép ghi đè. Không tự xóa journal để vượt lỗi.

Đây là workflow agent với watcher hữu hạn, không là hook ứng dụng hay dịch vụ vĩnh viễn. Để áp dụng các lượt sau, project AGENTS.md cần yêu cầu chạy skill mỗi lượt. Giữ source registry/mapping và bản review lịch sử khi chuyển format.
