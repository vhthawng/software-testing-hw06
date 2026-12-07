---
name: decision-table-testing
description: Thiết kế hoặc review test bằng Decision Table Testing cho quy tắc kết hợp nhiều điều kiện; lập bảng nguyên bản, rút gọn có truy vết và tạo test cho từng luật khả thi.
---

# Decision Table Testing

Phân tích tổ hợp điều kiện và hành động để tạo test có oracle rõ ràng. Dùng khi kết quả phụ thuộc nhiều điều kiện đồng thời; chuyển phân tích lịch sử sang State Transition Testing. Mặc định viết tiếng Việt.

## Nguồn và đầu vào

Nhận scope, yêu cầu nghiệp vụ, API contract và dữ liệu nền. SRS xác định nghiệp vụ; contract xác định cách gọi và quy tắc giao tiếp được mô tả rõ. Implementation giúp tìm cách thực thi hoặc dấu hiệu sai lệch, không làm oracle cho chính nó.

Đọc [method.md](references/method.md) khi lập hoặc review bảng. Ghi spec gaps và mâu thuẫn giữa nguồn yêu cầu; không tự đặt độ ưu tiên luật, status hoặc message. Assertion chưa có oracle giữ `OBSERVATION`; tiếp tục phần độc lập.

## Quy trình

1. **Identify Causes and Effects.** Gán ID cho cause/condition và effect/action; ghi predicate, miền giá trị, nguồn và phép quan sát. Xác định quan hệ loại trừ, kéo theo, phụ thuộc và độ ưu tiên có nguồn. Không biến output thành input; điều kiện có thể nhiều giá trị.
2. **Create Decision Table.** Mỗi cột tổ hợp có ID ổn định, feasibility `FEASIBLE/INFEASIBLE/UNKNOWN` và căn cứ. Ghi đầy đủ action vector và công thức expected; nhiều actions có thể đồng thời xảy ra. Luật chồng lấn thiếu cách giải quyết là gap.
3. **Reduce Decision Table.** Chỉ gộp cột tương đương trên mọi kết quả cần kiểm tra. Chứng minh điều kiện bỏ đi không ảnh hưởng kết quả; giữ mapping reduced rule về toàn bộ cột gốc. Không xóa dấu vết các tổ hợp bất khả thi.
4. **Generate Candidates.** Mỗi reduced rule khả thi có ít nhất một bộ data cụ thể thỏa mọi điều kiện. Ghi setup, request/steps, assertions từng action, cleanup. Điểm biên truy vết sang Domain/BVA; một đại diện của dấu don't-care không chứng minh đã test mọi giá trị.
5. **Review.** Kiểm tra thiếu/chồng lấn tổ hợp, feasibility, equivalence sau rút gọn và coverage luật. Thiếu ngân sách thì giữ nghĩa vụ chưa phủ cùng lý do, không gọi tập chọn lọc là đầy đủ.

## Output

Standalone: lưu `analysis.md` và `test-cases.md` ở thư mục được chọn. Analysis chứa scope/sources, causes/effects, constraints, original table, reduced table/mapping, gaps, oracles và coverage.

- Cause/effect: `ID | Predicate/action | Values | Source | Observable check`.
- Rule: `Rule ID | Conditions | Feasibility + reason | Effects | Oracle/source`.
- Reduction: `Reduced rule ID | Original IDs | Don't-care conditions | Equivalence rationale`.
- Coverage: `Rule ID | Candidate/TC IDs | Designed/Uncovered/Unreachable | Reason`.

Test card gồm ID/title, basis `SPEC/RISK/SPEC+RISK`, requirement/risk IDs, technique, rule IDs, preconditions, data/request, steps, expected/observation và oracle/source từng assertion, cleanup, actual/status/evidence/bug. Chưa chạy: status `Not Run`, chưa có actual/evidence. Oracle types: `SPEC/STANDARD/INVARIANT/OBSERVATION`, có nguồn hoặc lập luận độc lập.

Coverage tách reduced rules có test khỏi original rules được đại diện qua mapping; không gọi mapping là đã chạy mọi tổ hợp. Mẫu số rỗng ghi `N/A`.

Khi orchestrator gọi, đọc contract được truyền; trả model, candidates, obligations, sources và gaps, không tạo bộ test cuối trùng lặp. Giữ ID ổn định khi sửa. Human evaluation, execution và bug reporting nằm ngoài phạm vi thiết kế.
