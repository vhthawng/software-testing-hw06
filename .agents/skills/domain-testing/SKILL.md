---
name: domain-testing
description: Thiết kế hoặc review test case bằng Domain Testing, Equivalence Partitioning và Boundary Value Analysis cho form, API và quy tắc có ngưỡng. Kết hợp Specification-based và Risk-based Testing cho miền dữ liệu; xuất phân tích, ma trận truy vết và test case có thể thực thi.
---

# Domain Testing

Thiết kế test dựa trên đặc tả và rủi ro miền dữ liệu, ưu tiên độ phủ và khả năng chẩn đoán. Đây là skill thiết kế Domain Testing (EP/BVA), có thể được gọi bởi một test-generator orchestrator; không thay thế các kỹ thuật kiểm thử chuyên biệt. Mặc định dùng tiếng Việt và giữ thuật ngữ tiếng Anh ở lần xuất hiện đầu tiên.

## Căn cứ xác định hành vi đúng

- Spec/SRS và sửa đổi yêu cầu được người dùng xác nhận là nguồn cho expected result. Với EShop HW02, dùng `eshop-sut/README.md`, gồm cả quy tắc chung và yêu cầu liên quan.
- API docs/API contract là nguồn cho quy tắc giao tiếp được mô tả rõ (kiểu, field bắt buộc, status/schema); đồng thời giúp xác định cách gọi; code, DB và UI hỗ trợ thực thi và nhận diện sai lệch. Không lấy validation trong code làm quy tắc đúng, không sửa expected để khớp implementation.
- Spec rõ nhưng code/UI khác: ghi dấu hiệu lỗi và thiết kế test xác nhận. Đây không phải mâu thuẫn yêu cầu cần chờ chọn một bên. Đọc code chưa phải thực thi hoặc bằng chứng bug đã tái hiện.
- Hai nguồn yêu cầu mâu thuẫn: ghi rõ mâu thuẫn và test bị ảnh hưởng. Khi spec không mô tả một quy tắc, coi đó là **spec gap** hoặc ngoài phạm vi nếu thực sự không liên quan; không biến nó thành assumption, lớp hợp lệ/không hợp lệ theo spec hoặc expected result. Có thể thiết kế risk-based probe trong phạm vi để khảo sát gap, nhưng không tự bổ sung quy tắc nghiệp vụ. Chỉ ghi assumption khi người dùng hoặc nhóm thực sự chốt một cách hiểu để tiếp tục.
- Không tự thêm max length, giới hạn giá, độ chính xác, trim hoặc message nguyên văn từ thói quen hay implementation. Phân biệt explicit, suy ra có lập luận và giả định.

## Hai hướng thiết kế (design basis)

- **Specification-based (SPEC):** Trích quy tắc từ SRS, API contract hoặc yêu cầu đã xác nhận; phân hoạch theo predicate, chọn biên có căn cứ và truy vết tới requirement.
- **Risk-based (RISK):** Chủ động tìm rủi ro của miền dữ liệu, kể cả trường hợp spec chưa mô tả (null, Unicode, sai kiểu, cực trị, precision, tương tác…). Chọn test theo khả năng xảy ra và tác động. Risk-based không phải kỹ thuật thay thế EP/BVA và không đồng nghĩa với test thiếu oracle.
- Một test có thể có cả hai nhãn `SPEC` và `RISK` nếu vừa kiểm tra requirement vừa giảm rủi ro. Chỉ tính một test ID; liên kết cả requirement ID và risk ID. Thiết kế SPEC trước để không bỏ sót yêu cầu; sau đó bổ sung/ưu tiên RISK. Không cắt coverage bắt buộc vì điểm rủi ro thấp.
- Tách **căn cứ chọn test** khỏi **căn cứ kết luận đúng/sai**. Risk test có thể có oracle xác định từ yêu cầu, chuẩn giao tiếp thực sự áp dụng hoặc invariant có căn cứ. Nếu thiếu oracle, ghi `OBSERVATION` cho assertion chưa xác định; không tự gán status code, validity hoặc Pass/Fail.
- Đọc [risk-based-testing.md](references/risk-based-testing.md) khi thực hiện nhánh RISK. Mặc định sử dụng cả hai hướng trong phạm vi được giao, trừ khi orchestrator/người dùng yêu cầu khác.

## Cách làm và output

Lưu phân tích và ma trận nháp vào workspace để review, không chỉ giữ trong chat. Tiếp nhận sửa đổi, giữ ID ổn định và ghi thay đổi. Không buộc xác nhận nhiều lần nếu đã được giao xuất report; ghi rõ phần chưa được review.

Đọc [report-template.md](references/report-template.md) khi tạo/cập nhật output nếu file có sẵn. Nếu thiếu, dùng cấu trúc tối thiểu ở Bước 7 và ghi rõ chưa có template gốc. Mặc định mỗi feature có `analysis.md` và `test-cases.md` trong thư mục được chọn hoặc `features/<feature-id>/`. Có thể gộp nhưng phải giữ đủ phân tích từng bước, truy vết và card. Trả link file thực tế trong workspace.

## Quy trình

### 0. Đọc nguồn, xác định phạm vi

Đọc spec tính năng, yêu cầu chung, phân quyền và các tham chiếu liên quan. Ghi nguồn đã đọc/chưa có, phiên bản nếu biết và ưu tiên nguồn. Nếu có bài giảng, dùng đúng thuật ngữ/quy trình; nếu chưa có thì ghi chưa đối chiếu, không tuyên bố phù hợp hoàn toàn. Không bịa mã yêu cầu. Xác định phạm vi, ngân sách test và các dữ liệu/fixture được phép sử dụng; không thực thi probe phá hoại hoặc gây tải ngoài phạm vi cho phép.

### 1. Trích xuất input, context và quy tắc

Lập bảng **biến đầu vào** và **context** dùng để chọn miền: kiểu, đơn vị, ràng buộc, nguồn (tài liệu + mã/mục). Đầu vào gồm field người dùng, payload được spec mô tả và điều kiện phiên/quyền khi chúng là yêu cầu. Không biến persistence, response, snapshot, message hoặc “dữ liệu trước/sau” thành input variable.

Ghi riêng các **observable output/postcondition** như kết quả thành công, trạng thái lưu, trường không đổi hoặc hành vi bị chặn. Chúng là oracle của test; chỉ mô hình hóa chúng thành output domain khi spec nêu rõ các lớp, ngưỡng hoặc trạng thái đầu ra. Phân biệt UI và API; thuộc tính HTML không áp dụng nguyên văn cho Mobile React Native.

### 2. Spec gap, mâu thuẫn và quyết định phương pháp

Bảng: `Mã | Nội dung | Nguồn | Loại | Trạng thái | TC bị ảnh hưởng`. Loại gồm `Spec gap`, `Mâu thuẫn yêu cầu` và `Quyết định phương pháp`; không gọi một quy tắc bị bỏ trống là assumption. Với spec gap, không tạo expected chưa có căn cứ; ghi liên kết risk ID nếu có probe phù hợp. Không chặn phần độc lập; ghi phần không thể kết luận cho đến khi được chốt. Chỉ dùng `Đã xác nhận` sau khi người dùng/nhóm xác nhận. Giữ mã/lịch sử khi cập nhật; tiếp tục phần độc lập.

### 3. Phân vùng input/context

Với SPEC, chỉ lập equivalence class cho input/context có predicate hoặc danh sách giá trị từ đặc tả; mỗi lớp có ID, điều kiện, valid/invalid, đại diện và nguồn. Với RISK, lập nhóm dữ liệu ứng viên (`candidate partition`, ID `RP-*`) theo đặc tính quan sát được và risk ID; không tuyên bố các thành viên có cùng hành vi hoặc gán valid/invalid nếu chưa có căn cứ. Dùng `UNKNOWN` cho validity chưa xác định. Nếu có quy tắc đã biết, dùng lại class SPEC thay vì nhân đôi. Các giá trị rỗng/null/trim/max/Unicode thiếu quy tắc có thể là probe RISK, không phải class hợp lệ/không hợp lệ theo SPEC. Đọc [domain-types.md](references/domain-types.md) khi cần, nhưng không áp dụng máy móc các lớp mẫu.

### 3b. Phân tích rủi ro miền dữ liệu

Dùng hướng dẫn `risk-based-testing.md`: xác định failure mode, tác động, khả năng xảy ra, nguồn/tín hiệu, độ ưu tiên, nhóm dữ liệu ứng viên và phép quan sát. Ghi risk register; chọn rủi ro liên quan phạm vi, ưu tiên rủi ro cao và ghi lý do hoãn. Dùng nominal hợp lệ làm nền, biến đổi một thuộc tính khi có thể. Chuyển rủi ro cần state transition, decision table, security hoặc schema testing chuyên sâu cho orchestrator; không tuyên bố đã bao phủ các kỹ thuật đó.

### 4. Oracle và output domain

Ghi observable output/postcondition trong expected: ví dụ “cập nhật được lưu”, “email vẫn giữ nguyên” hoặc “hồ sơ khác không bị thay đổi”, nếu đó là hệ quả trực tiếp của yêu cầu. Chỉ chia output thành class khi spec định nghĩa các output khác nhau, ngưỡng hoặc state machine. Nếu spec chỉ yêu cầu một invariant, không tạo output class giả và không đưa invariant vào bảng input.

Truy ngược input để đạt output class chỉ khi class đó tồn tại trong spec. Tính expected bằng công thức cụ thể; không dùng kết quả SUT làm oracle cho chính nó. Đầu ra bị cấm được kiểm tra bằng invariant không xảy ra, không gọi là class đã đạt tới.

Với từng assertion, ghi loại oracle `SPEC` (explicit/derived/confirmed), `STANDARD` (chuẩn thực sự áp dụng, có điều khoản), `INVARIANT` (có nguồn/lập luận độc lập), hoặc `OBSERVATION` (chưa đủ oracle). Ghi nguồn và mức độ xác định. Nếu chỉ biết một phần expected, kiểm tra phần có căn cứ, phần còn lại chỉ quan sát. Không dùng code/SUT response làm oracle cho chính nó. Chuẩn hoặc invariant ngoài requirement không tự trở thành requirement coverage; xem `risk-based-testing.md`.

### 5. Boundary Value Analysis

Đọc [boundary-rules.md](references/boundary-rules.md). Mỗi biên có ID, nguồn, biến/quan hệ, giá trị đóng/mở, độ mịn, on/off-point và lựa chọn 2-point/3-point. Ưu tiên bài giảng/người dùng; nếu thiếu, nêu quy ước và lý do, không coi mặc định của skill là yêu cầu môn học. Enum không thứ tự không có biên số. Với RISK, phân biệt biên kỹ thuật có tài liệu áp dụng và giá trị thăm dò quanh ngưỡng nghi ngờ; ngưỡng chưa xác nhận không được gọi là biên nghiệp vụ, không tính vào BVA coverage theo SPEC.

Biên phụ thuộc: chọn dữ liệu nền, tính biên cụ thể rồi chọn điểm. Ghi cách đếm độ dài khi Unicode gây khác biệt. Không tự coi giá là số nguyên hoặc bước nhỏ nhất là 1 đồng. Với checkout, tổng tiền đúng phải tính từ giỏ hàng; không suy ra mọi client total dương đều hợp lệ hay tự đặt max total.

### 6. Ma trận và độ phủ

- Bắt đầu nominal hợp lệ. Test âm ưu tiên một điều kiện sai (Single Fault Assumption), còn lại hợp lệ; giải thích ngoại lệ do quan hệ phụ thuộc.
- Có thể gộp lớp hợp lệ khi từng kết quả quan sát được. Nhiều biên độc lập nên đổi từng biến quanh nominal; nếu gộp phải giải thích.
- Loại trùng nhưng không hy sinh độ phủ; không khẳng định bộ test tối thiểu toàn cục khi chưa chứng minh.
- Test bổ sung về trạng thái, quyền, persistence hoặc tương tác ghi đúng kỹ thuật; không gắn BVA khi không có biên.
- Giữ đúng phạm vi feature và nền tảng người dùng chọn. Không nhân đôi toàn bộ test Web sang API (hoặc ngược lại) chỉ vì API tồn tại; thêm API/security test riêng khi yêu cầu, mục tiêu kiểm thử hoặc người dùng yêu cầu cần nó.
- Không tạo input field SPEC từ code-only payload (`id`, `user_id`, field nội bộ…) nếu spec/API contract không mô tả field đó. Với RISK, có thể chọn probe thêm field ngoài contract tại API đã xác định nếu có rủi ro liên quan (ví dụ ghi đè thuộc tính ngoài quyền); ghi rõ field là dữ liệu thăm dò, không phải parameter hợp lệ, và chuyển kiểm thử chuyên sâu cho security module. Không tự suy ra expected từ code.
- Matrix: `TC ID | Design basis (SPEC/RISK/both) | Requirement IDs | Risk IDs | Technique | Dữ liệu đầy đủ | Class/Candidate IDs | Boundary/Probe | Validity | Expected/Observation | Oracle type/source`. Với test có nhiều assertion, giữ oracle riêng từng assertion.
- Truy vết yêu cầu/lớp/điểm biên tới TC; chỉ gán lớp thật sự được kiểm tra. Ghi phần chưa phủ/không đạt tới được và lý do. Test thuộc cả Domain và BVA chỉ tính một lần.
- Báo cáo riêng độ phủ requirement, SPEC class, SPEC boundary point và rủi ro được chọn. Mẫu số phải xác định trước; công bố cả rủi ro hoãn và điều kiện chưa phủ/không đạt tới. Test RISK-only không tự tăng SPEC coverage. Phân biệt `designed`, `executed` và `verified`; probe chỉ quan sát có thể được thiết kế/chạy nhưng không chứng minh đã giảm rủi ro. Không tuyên bố độ phủ toàn bộ rủi ro hoặc toàn miền chỉ từ danh sách ứng viên.

### 7. Xuất và review

Lưu giải thích từng bước vào analysis, bảng tổng hợp/card vào test-cases; liên kết hai chiều. Phân biệt phần Domain và BVA dù dùng chung test. Giữ expected tách actual; chỉ ghi thực thi khi có kết quả thật, ghi nguồn nếu do người dùng cung cấp.

Output tối thiểu nếu thiếu template: `analysis.md` chứa phạm vi/nguồn, input/context, rules, gaps, class/boundary tables, risk register, oracle decisions, coverage matrix và coverage summary; `test-cases.md` chứa ID, design basis, requirement/risk IDs, technique, preconditions, data/request, steps, assertions (oracle/source hoặc observation), cleanup nếu cần, actual và execution status `Not Run`. Assertion chỉ quan sát không có verdict Pass/Fail; nếu mọi assertion chỉ quan sát, verdict là `Inconclusive` sau khi chạy, không phải `Fail`. Nếu có assertion xác định bị vi phạm thì báo fail cho assertion đó; không suy rộng sang phần chưa có oracle.

Khi được orchestrator gọi, trả cả dữ liệu có cấu trúc (classes, boundaries, risks, conditions/test candidates, oracle sources, gaps, coverage obligations) theo contract do orchestrator cung cấp; không tự sinh thêm bộ test trùng lặp. Mặc định lưu output nháp; human evaluation, execution và bug reporting nằm ngoài trách nhiệm của skill.

## Checklist

- Quy tắc có nguồn, spec làm oracle; giả định không biến thành yêu cầu.
- Bảng input/context không chứa postcondition, snapshot, response hoặc message; các mục đó nằm trong oracle/expected.
- Mọi SPEC class có predicate hoặc danh sách giá trị từ spec; RISK candidate có risk ID, rationale và validity UNKNOWN khi thiếu căn cứ; spec gap không bị biến thành requirement hay expected.
- Test chỉ thuộc nền tảng/API được chọn; không nhân đôi Web/API tự động.
- Phân tích Domain/BVA được lưu file và giải thích cách chọn lớp/điểm.
- Lớp đạt tới được và điểm biên trong phạm vi có test hoặc ghi rõ thiếu sót.
- Expected tính đúng, on/off-point đúng phía, độ mịn có căn cứ.
- Matrix, summary, card, truy vết khớp ID/số lượng; link hoạt động.
- Chưa chạy giữ Not Run; không tự tạo actual, bằng chứng hoặc Pass/Fail.
- RISK có priority, oracle/observation, truy vết; không dùng chuẩn không áp dụng hoặc giả định chưa chốt để kết luận bug.
- SPEC coverage và risk coverage tách riêng; test có cả hai nhãn không bị đếm hai lần.

## Giới hạn

EP/BVA không bảo đảm phát hiện mọi lỗi trong lớp, tương tác hoặc trình tự. Nêu kỹ thuật bổ sung phù hợp, không dùng giới hạn này để bỏ qua yêu cầu chức năng trong phạm vi.
