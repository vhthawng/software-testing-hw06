---
name: security-testing
description: Thiết kế hoặc review security test API từ yêu cầu, trust boundaries và rủi ro; tạo permission matrix, test candidates và oracle, không tự thực thi tấn công hoặc sửa hệ thống.
---

# API Security Test Design

Thiết kế test xác thực, phân quyền, ownership/tenant, field protection và trust boundaries có scope và phép kiểm chứng rõ. Mặc định viết tiếng Việt.

## Đầu vào và căn cứ

Nhận endpoints/contracts, security requirements, actors/roles, ownership model, credential lifecycle và fixture/environment scope. SRS/contract là nguồn hành vi; taxonomy/checklist là nguồn chọn risk, không tự thành requirement. Khi viện dẫn chuẩn làm oracle, xác minh phiên bản/điều khoản từ nguồn chính thức.

Đọc [analysis-guide.md](references/analysis-guide.md) để chọn checks. Thiếu policy ghi gap; không mặc định mọi endpoint private hoặc mọi user có cùng quyền.

## Quy trình

1. **Map boundaries.** Liệt kê assets, actors, protected operations, client-controlled data và quyết định quyền. Permission matrix: `Actor | Operation | Owner/tenant | Field scope | Allow/Deny/Unknown | Source`.
2. **Requirements and risks.** Tách requirement explicit khỏi risk hypothesis. Risk có ID, failure mode, impact, likelihood hoặc `UNKNOWN`, priority/rationale và chọn/hoãn. Không gán xác suất giả hoặc mặc định mọi risk critical.
3. **Candidates.** Bắt đầu request đối chứng hợp lệ; đổi một chiều actor/token/ownership/field khi có thể. Test vừa kiểm tra quyền vừa state guard được truy vết cả hai, không nhân bản máy móc.
4. **Oracle.** Kiểm tra response và dữ liệu/side effects theo yêu cầu. Mỗi assertion có `SPEC/STANDARD/INVARIANT/OBSERVATION`, nguồn và giới hạn. Một HTTP error hay chuỗi được phản chiếu chưa chứng minh có/không có lỗ hổng.
5. **Review.** Kiểm tra fixture nhiều actors/resources, cách lấy credentials, reset/cleanup và tác động. Thiết kế payload tối thiểu chứng minh mục tiêu; dùng biến credential và dữ liệu tổng hợp, không xuất session secret thật.

Gaps không thành expected suy đoán; giữ câu hỏi mở và tiếp tục phần độc lập. Risk-only không tự tăng requirement coverage. Oracle STANDARD cần điều khoản áp dụng; INVARIANT cần lập luận độc lập, không lấy implementation làm oracle.

## Output

Standalone: `analysis.md` chứa scope/sources, trust/permission model, risk register, gaps/oracles, candidates và coverage; `test-cases.md` chứa summary/cards. Card gồm ID/title, basis `SPEC/RISK/SPEC+RISK`, requirement/risk IDs, technique, security-check IDs, actors/ownership/preconditions, data/request, steps, expected/observation và oracle/source từng assertion, cleanup, actual/status/evidence/bug.

Check table: `ID | Actor/token | Operation/resource/field | Variation | Expected/Observation | Oracle/source | Requirement/Risk IDs`. Coverage dùng tập requirements và selected risks/checks, công bố deferred/delegated; không tuyên bố exhaustive security từ checklist.

Khi orchestrator gọi, đọc contract được truyền; trả models, risks, obligations, candidates, gaps và sources. Chưa chạy giữ `Not Run`; không tạo evidence hay kết luận exploit đã tái hiện. Skill thiết kế không tự gọi request, gây tải, thay đổi tài khoản hoặc publish issue.
