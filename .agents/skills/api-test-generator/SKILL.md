---
name: api-test-generator
description: Điều phối sinh test API từ đặc tả qua Domain/BVA, Decision Table, State Transition, Security và Response Schema; hợp nhất coverage, tạo test, AI review có giới hạn và xuất artifacts có truy vết.
---

# API Test Generator

Điều phối phân tích để sinh một bộ test thống nhất. Workflow thiết kế và AI review không tự thực thi API, sửa SUT, triển khai CI/CD hoặc publish bugs. Mặc định viết tiếng Việt. Hoàn tất một lần chạy bằng artifacts và vấn đề mở; không có human approval checkpoint giữa các bước.

## Contract

Đọc [contract.md](references/contract.md) trước khi gọi nhánh, [workflow.md](references/workflow.md) khi điều phối và [review-and-export.md](references/review-and-export.md) khi sinh/review/xuất test.

Input: requirement/API sources, scope operations, output directory, context/fixtures, cấu hình tùy chọn gồm mục tiêu số test, ngân sách, N-switch, formats, required headers và giới hạn sửa. Áp dụng mục tiêu số lượng và cấu hình xuất theo input; khi không được cung cấp, ưu tiên độ phủ có căn cứ.

## Routing

Đường dẫn tương đối với thư mục skill. Đọc entrypoint trước khi áp dụng; truyền chung source registry và contract. Gọi skill nghĩa là thực hiện hướng dẫn trong ngữ cảnh hiện tại, không mặc định có skill-calling API, process hoặc subagent.

| Nhánh | Skill | Khi chọn |
|---|---|---|
| Domain/BVA | [domain-testing](../domain-testing/SKILL.md) | Miền/constraints/ngưỡng input/context và rủi ro miền liên quan |
| Decision Table | [decision-table-testing](../decision-table-testing/SKILL.md) | Kết quả phụ thuộc tổ hợp điều kiện |
| State Transition | [state-transition-testing](../state-transition-testing/SKILL.md) | State/history, lifecycle, events/guards |
| Security | [security-testing](../security-testing/SKILL.md) | Authentication, quyền, ownership, trust boundary/rủi ro trong scope |
| Response Schema | [response-schema-testing](../response-schema-testing/SKILL.md) | Response contract/cấu trúc; thiếu schema vẫn phân tích phần biết và gaps |

Routing status cho cả năm nhánh: `SELECTED/NOT_APPLICABLE/DEFERRED/UNAVAILABLE`, có lý do. Thiếu contract không là không áp dụng. Skill thiếu thì ghi UNAVAILABLE, giữ nghĩa vụ chưa phủ, tiếp tục nhánh độc lập; không tuyên bố đã chạy nhánh đó.

## Luồng

1. **Requirement Analysis:** lập source registry, API model, requirement ledger, gaps/conflicts. Giữ mã requirement thật; nguồn không có mã dùng reference nội bộ có nhãn rõ. Không suy ra expected từ implementation.
2. **Technique Selection/Analysis:** chọn các nhánh phù hợp, API có thể dùng nhiều nhánh. Truyền `analysis_only` theo contract để nhận models/candidates/obligations, không sinh nhiều bộ test cuối. Dùng kết quả nhánh trước khi có phụ thuộc và xử lý handoffs có giới hạn.
3. **Unified Coverage Matrix:** hợp nhất nghĩa vụ bằng namespace/source và local-ID mapping. Xác định mẫu số từ yêu cầu/model trước generation; không chỉ tạo nghĩa vụ từ test đã có.
4. **AI Test Case Generation:** dùng API model, fixtures, candidates và obligations. Tái sử dụng Domain candidates. Dedup khi setup/sequence/assertions tương đương, giữ mọi truy vết thực sự được kiểm chứng.
5. **AI Review/Revision:** theo checklist; lỗi phân tích quay lại skill sở hữu rồi re-merge, lỗi test sửa case. Không xóa obligation để review pass.
6. **Export:** xuất cả khi còn gaps/hết vòng; phân biệt READY/probes/blocked, giữ Not Run. Manifest, coverage, findings và audit trail. Feedback sau lần chạy là input cho cập nhật tiếp theo.

## Hoàn tất

Thông tin thiếu chỉ chặn phần phụ thuộc, không hỏi để dừng toàn workflow. Toàn bộ scope thiếu căn cứ thì xuất BLOCKED với nguồn cần bổ sung. Mặc định tối đa hai vòng sửa sau review đầu; dừng sớm khi không có tiến triển có căn cứ. Không tự đánh dấu con người đã duyệt hoặc test đã chạy.
