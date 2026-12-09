# API-A — kết quả thực thi

Target `PUT /api/users/me`; 42 AI + 6 HUMAN. Source SUT giữ nguyên `85af3ba`. Run đầy đủ: `1796749922638-6accaf75`, 48 case IDs duy nhất, fixture A/B riêng mỗi case.

| Trạng thái | Số case |
|---|---|
| Pass | 19 |
| Fail | 14 |
| Inconclusive | 15 |
| Blocked | 0 |

[HTML index](../evidence/api-a/runs/1796749922638-6accaf75/index.html) liên kết native Newman report và actual response trace của từng case. [Raw summary](../evidence/api-a/runs/1796749922638-6accaf75/summary.json) có scope, counts và assertion totals. Không đếm support requests/assertions thành test cases.

## Findings

- Phone sai vẫn được lưu: [API-A-001](../bugs/API-A-001-phone-validation.md), [GitHub #1](https://github.com/vhthawng/software-testing-hw06/issues/1). Các invalid-phone variants và sequence cases cùng nhóm lỗi validation, không đếm mỗi failure là bug riêng.
- Client đổi được role: [API-A-002](../bugs/API-A-002-role-escalation.md), [GitHub #2](https://github.com/vhthawng/software-testing-hw06/issues/2). Fresh login và GET xác nhận role persisted, tái hiện lại bằng actor mới. Các case kết hợp role/ownership/domain không làm tăng số bug của cùng defect.
- A-011 Fail ở invariant phone persisted vi phạm FR-04; type/coercion review vẫn INCOMPLETE. A-014 Inconclusive: prefix ASCII 0 được giữ, Unicode policy chưa được xác nhận.
- A-024–A-029 Pass phần authentication response denial và no-write. Human verdict A-029 vẫn giữ INCOMPLETE của lần review trước sửa fixture; execution Pass không tự viết lại review lịch sử.
- A-036/037 Pass chỉ về ownership side effects; không chứng minh SEC-05 parameterization. A-038 Inconclusive dù derived email invariant không vi phạm. A-041/042 không có schema oracle nên Inconclusive, không fake Pass.

## Postman / bằng chứng

Collection v2.1, environment variables, pre-request header script, response assertions, sequence order, fixture isolation, fresh token extraction, Newman native HTML và actual JSON traces đã dùng. [Postman CLI thực thi A-003](../evidence/api-a/postman-cli-console.txt): 6 requests, 3 assertions pass, pre-request log có MSSV trên mỗi request. Đây là compatibility rerun riêng, không cộng thêm case vào 48.

Password/token/key đã redacted trong public reports; actor data tổng hợp và raw status/body còn lại được giữ. Native HTML được renderer Newman tạo thật; ảnh UI Postman Desktop Console gốc hiển thị `X-Student-Id: 23120355` theo §11 đã được thu tại [postman-console-x-student-id.png](../evidence/postman-console-x-student-id.png).

Hai mốc CI: [CI report](CI-REPORT.md). Các gap schema/input policy tiếp tục giữ, không suy observed response thành contract đúng. API-B và API-C được hoàn thiện ở các chặng tiếp theo và hợp nhất trong full regression suite 151 cases.
