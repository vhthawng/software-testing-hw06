# Phụ lục C — Kết quả kiểm tra do AI thực hiện

Các khối sau trích từ tool outputs thật trong phiên tạo skill. Đây không phải kết quả sinh viên tự chạy hoặc bằng chứng chạy API. Validator kiểm tra cấu trúc skill; kiểm tra liên kết không chứng minh nội dung kỹ thuật đúng hoặc workflow chạy end-to-end.

## Validator năm skill

Thời gian: 17:03:59 07/12/2026 (UTC+07:00). Exit code: 0.

``````text
decision-table-testing
Skill is valid!
state-transition-testing
Skill is valid!
security-testing
Skill is valid!
response-schema-testing
Skill is valid!
api-test-generator
Skill is valid!

``````

## Validator và liên kết

Thời gian: 17:05:04 07/12/2026 (UTC+07:00). Exit code: 0.

``````text
decision-table-testing: Skill is valid!
state-transition-testing: Skill is valid!
security-testing: Skill is valid!
response-schema-testing: Skill is valid!
api-test-generator: Skill is valid!
Markdown files checked: 12
Broken links/validation errors: 0

?? .agents/
?? eshop-sut/
?? resources/
?? test-diagram.excalidraw
?? test-diagram.png
?? tmp/

``````

## Kiểm tra cuối sau chỉnh sửa

Thời gian: 17:10:57 07/12/2026 (UTC+07:00). Exit code: 0.

``````text
Skills: 5 Markdown files: 12 Errors: 0

?? .agents/
?? eshop-sut/
?? resources/
?? test-diagram.excalidraw
?? test-diagram.png

``````

## Giới hạn kiểm tra hành vi

Một lượt review độc lập đã đọc instructions và một đặc tả giả lập. Lượt này không sinh được suite đầy đủ; vì vậy tính nhất quán export/end-to-end chưa được kiểm chứng. AI đã bổ sung quy tắc về requirement nhiều mệnh đề và field optional sau review. Đây là thay đổi do AI thực hiện, không phải bản sinh viên tự sửa.

Tại thời điểm các tool outputs phía trên được thu thập, chưa có review của SV. Cập nhật sau đó: [SV đã review và chấp nhận năm skill](student-review.md), ghi nhận VALID cho A05–A09. Chưa có kết quả SV tự chạy workflow, Postman/Newman hoặc API; các tool outputs lịch sử được giữ nguyên.