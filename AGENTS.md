<!-- postman-cli:installation:start -->
Postman CLI is installed on this device, and can be used for API Engineering work.
<!-- postman-cli:installation:end -->

## AI audit liên tục

Khi làm việc trong chat đã liên kết với `audit-evidence/sync-manifest.json`, áp dụng `.agents/skills/ai-audit-log/SKILL.md` ở mỗi lượt. Dùng Python thật để chạy `.agents/skills/ai-audit-log/scripts/sync_audit.py --project . --start-watch` đầu lượt, xác minh watcher sống sau khi tool trả về; sync thêm một lần trước final và để watcher thu final từ source log.

Giữ nguyên phạm vi `selection`, các lượt đã loại, verdict/lý do/bản sửa của sinh viên và template gốc. Không tự chuyển sang chat khác khi thread ID không khớp. Artifact mới cần hàng riêng và mapping rõ; không coi mọi prompt là một artifact. Nếu watcher không chạy được, dùng fallback sync đầu/cuối và thông báo giới hạn theo skill.
