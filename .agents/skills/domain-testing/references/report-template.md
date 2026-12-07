# Output phân tích và test case

Tên file là quy ước đề xuất. Thay dữ liệu mẫu bằng dữ liệu thực khi xuất report.

## analysis.md

Dùng mẫu dưới đây khi xuất analysis. Thay nội dung trong dấu `<…>` bằng dữ liệu thực; không để placeholder trong báo cáo hoàn chỉnh.

```markdown
# Analysis: <Tính năng / field>

| | |
|:---|:---|
| **Tính năng / nền tảng** | <màn hình, field; web/API/mobile; build hoặc môi trường> |
| **Người thiết kế / ngày** | <tên>, <ngày tạo>, <ngày cập nhật gần nhất> |
| **Test case chi tiết** | [test-cases.md](test-cases.md) |

## 1. Phạm vi và nguồn

**Tài liệu đã đọc**

| Nguồn | Phiên bản / trạng thái (Draft, Reviewed) | Phần đã đọc | Phần chưa đọc / thiếu |
|:---|:---|:---|:---|
| <SRS, API docs, mockup, bản chạy thật…> | | | |

- **Trong phạm vi:** <biến, đầu ra được phân tích>
- **Ngoài phạm vi:** <nội dung loại ra và lý do>
- **Kỹ thuật áp dụng:** Domain Testing (EP + BVA + Single Fault). <1 đến 2 câu: vì sao phù hợp>. Kỹ thuật bổ sung nên dùng cho phần chưa phủ: <pairwise / state-transition / security…>

## 2. Input, context và quy tắc

| Mã | Biến / context | Loại (input trực tiếp / dữ liệu nền / context) | Kiểu, đơn vị | Ràng buộc explicit | Nguồn | Explicit / Suy ra |
|:---|:---|:---|:---|:---|:---|:---|
| V1 | | | | | <tài liệu + mục> | |

**Nominal (dữ liệu nền hợp lệ):** <giá trị của input/context; mọi test mặc định dùng bộ này, chỉ đổi input đang test>

**Observable outputs / postconditions (không phải input variable):**

| O ID | Kết quả quan sát | Căn cứ spec | Cách kiểm chứng |
|:---|:---|:---|:---|
| O1 | | <tài liệu + mục> | |

## 3. Spec gap, mâu thuẫn và quyết định phương pháp

| Mã | Nội dung | Nguồn | Loại | Trạng thái | TC bị ảnh hưởng |
|:---|:---|:---|:---|:---|:---|
| G1 | | | Spec gap / Mâu thuẫn / Quyết định phương pháp | Chưa rõ / Đã xác nhận | |

Spec gap không được dùng để tạo lớp SPEC valid/invalid hoặc expected chưa có căn cứ. Có thể liên kết Risk ID và thiết kế probe RISK với validity UNKNOWN hoặc oracle độc lập có căn cứ. Quy tắc đã có trong spec không lặp lại ở đây.

*Message quan sát (chỉ ghi để đối chiếu; không phải oracle nếu spec không nêu):*

| Mã | Tình huống | Message | Trạng thái |
|:---|:---|:---|:---|
| M1 | | | Chỉ quan sát |

## 4. Domain Testing: phân vùng tương đương

**Cách chia lớp:** <nêu cách chia theo thuộc tính nào, vì sao; đã cân nhắc Splitting Principle ở đâu>.

**Quan hệ phụ thuộc và Single Fault:** <biến nào phụ thuộc biến nào; cách giữ giá trị khi test (ví dụ Confirm = Password khi test giá trị Password); chỗ nào đành vi phạm lỗi đơn và vì sao>.

Mã lớp dùng cho input/context. Chỉ thêm output class khi spec định nghĩa rõ output domain, ngưỡng hoặc state; postcondition thông thường ghi ở output/oracle và Expected Result.

| Class ID | Input/context hoặc output domain explicit | Điều kiện từ spec | Validity | Đại diện / cách đạt | Nguồn |
|:---|:---|:---|:---|:---|:---|
| C1 | V1 | | Hợp lệ / Không hợp lệ | | |
| C20 | Output domain explicit: <tên> | | | <đầu vào nào đưa output vào lớp này> | |

*Lớp "không đạt tới được" (nếu có) ghi rõ trong bảng và xử lý ở mục 7.*

## 5. Boundary Value Analysis

**Cách xác định biên:** <biên đóng/mở theo toán tử trong quy tắc; biên phụ thuộc tính từ dữ liệu nền nào>.

**Độ mịn:** <±1 / ±0.01 / ±1 ngày…>.

**2-point hay 3-point:** <chọn loại nào và lý do>.

| Boundary ID | Class ID liên quan | Quy tắc / nguồn | Đóng / mở | Độ mịn | On-point | Off-point | Expected (kèm công thức) | Lý do chọn |
|:---|:---|:---|:---|:---|:---|:---|:---|:---|
| B1 | C2, C3 | | | | | | | |

### 5b. Risk-based Domain Testing

**Risk register:** <failure mode cụ thể của miền dữ liệu; dùng quy ước ưu tiên trong risk-based-testing.md hoặc rubric đã được cung cấp>.

| Risk ID | Input/context | Failure mode | Impact | Likelihood | Evidence/rationale | Priority | Requirement / Gap ID | Planned probes / TC IDs | Disposition |
|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|
| R-01 | | | | | | | | | Selected / Deferred / Delegated |

Ghi lý do chọn, hoãn hoặc chuyển kỹ thuật khác. Nếu thiếu dữ liệu về likelihood, ghi UNKNOWN; không tự gán xác suất. Không bỏ nghĩa vụ SPEC vì rủi ro thấp.

| Candidate ID | Risk ID | Input/context | Đặc tính dữ liệu / ngưỡng thăm dò | Đại diện | Validity | Căn cứ chọn |
|:---|:---|:---|:---|:---|:---|:---|
| RP-01 | R-01 | | | | UNKNOWN nếu chưa có căn cứ | |

Dùng lại SPEC class/biên nếu có; không nhân đôi. Candidate partition chưa chứng minh tính tương đương không phải SPEC class; ngưỡng thăm dò không phải biên nghiệp vụ.

**Oracle decisions (theo từng assertion):**

| Oracle ID | Assertion / observation | Type | Nguồn hoặc lập luận độc lập | Điều kiện áp dụng / giới hạn |
|:---|:---|:---|:---|:---|
| OR-01 | | SPEC / STANDARD / INVARIANT / OBSERVATION | | |

OBSERVATION: nêu dữ liệu cần thu thập, không gán expected hoặc verdict Pass/Fail cho phần chưa có oracle. STANDARD phải có điều khoản thực sự áp dụng; INVARIANT phải có căn cứ độc lập.

## 6. Test Matrix

Chữ **đậm** là giá trị khác nominal. Single Fault ưu tiên một điều kiện bị vi phạm; giải thích ngoại lệ. Test hợp lệ có thể gộp nhiều lớp nếu kiểm chứng được từng lớp; probe UNKNOWN không mặc định là test âm.

| TC ID | Design basis (SPEC/RISK/both) | Requirement IDs / nguồn | Risk IDs | Technique | Dữ liệu đầy đủ | Class / Candidate IDs | Boundary / Probe | Validity | Expected / Observation | Oracle IDs / nguồn |
|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|:---|
| TC-XXX-001 | | | | | | | | | | |

## 7. Truy vết và độ phủ

| Requirement / Class / Boundary point | TC IDs | Trạng thái (Đã thiết kế / Chưa phủ / Không đạt tới được) | Lý do |
|:---|:---|:---|:---|
| C1 | | | |
| B1 (on) | | | |

**Thống kê (không đếm đôi):**

| Chỉ số | Số lượng |
|:---|:---|
| Tổng test case duy nhất | N |
| Chỉ Domain | x |
| Chỉ BVA | y |
| Thuộc cả hai | z |
| Chỉ kỹ thuật bổ sung (nếu có) | w |
| Hợp lệ / Không hợp lệ / UNKNOWN | h / i / u |
| SPEC-only / RISK-only / SPEC+RISK | s / r / b |

Kiểm tra: N = x + y + z + w = h + i + u = s + r + b (mỗi nhóm thống kê là một phân hoạch riêng; w = 0 nếu không có kỹ thuật bổ sung). **Mức giảm:** <số tổ hợp đầy đủ có căn cứ> → N test case, hoặc Không định lượng.

**Coverage theo design basis (chỉ mức thiết kế nếu chưa chạy):**

| Chỉ số | Tổng nghĩa vụ trong phạm vi / số risk được chọn | Có test truy vết | Chưa phủ / không đạt tới (ghi lý do) | Coverage thiết kế |
|:---|:---|:---|:---|:---|
| SPEC requirement | | | | |
| SPEC class | | | | |
| SPEC boundary point | | | | |
| RISK được chọn | | | | |

Risk register summary: <tổng risk xác định; selected/deferred/delegated; số selected có test; số selected có oracle đủ căn cứ; số chỉ quan sát; phân theo priority nếu hữu ích>. Mẫu số RISK là số risk được chọn, không phải mọi risk tiềm ẩn; nếu 0 ghi N/A. Không tính RISK-only vào SPEC coverage. Không bỏ nghĩa vụ không đạt tới khỏi mẫu số một cách ngầm định. Phân biệt designed/executed/verified; probe chỉ quan sát chưa chứng minh rủi ro được loại bỏ.

**Thiếu sót đã biết:** <lớp hoặc biên chưa phủ và lý do>.

## 8. Giới hạn và kỹ thuật bổ sung

<Các phần Domain Testing không bắt được: tương tác giữa biến, trình tự/trạng thái, bảo mật sâu… kèm kỹ thuật đề xuất>

## 9. Review và thay đổi

| Phiên bản | Ngày | Thay đổi | Lý do | TC bị ảnh hưởng | Trạng thái review |
|:---|:---|:---|:---|:---|:---|
| v1 | | Bản đầu | | | Chưa review |
```

### Cách điền analysis

- Spec/SRS và API contract là nguồn cho expected theo phạm vi áp dụng; code/UI/API implementation hỗ trợ thực thi, nhận diện rủi ro và đối chiếu, không làm oracle cho chính nó. Oracle STANDARD/INVARIANT cần căn cứ độc lập. Ghi rõ nguồn ưu tiên tại mục 1.
- Nội dung explicit nằm ở mục 2 và được dùng làm oracle. `Spec gap` là phần chưa được mô tả, không phải giả định ngầm và không được biến thành SPEC class/expected chưa có căn cứ; có thể thiết kế RISK probe. `Mâu thuẫn` ở mục 3 chỉ dành cho mâu thuẫn giữa các nguồn yêu cầu.
- Message không được spec quy định chỉ là dữ liệu quan sát; không dùng khác câu chữ để đánh Fail nếu spec không bắt buộc nguyên văn.
- Splitting Principle: tách lớp khi có điều kiện/con đường xử lý theo yêu cầu khác nhau; nêu căn cứ chia lớp. Đối chiếu cách gọi/áp dụng trong bài giảng nếu có, không suy ra đặc tả từ các nhánh code.
- Khi dùng 3-point, bổ sung cột `Điểm thứ ba` hoặc dòng ghi điểm còn lại, expected và truy vết riêng. Không chỉ liệt kê on/off rồi tuyên bố đã phủ 3-point.
- Single Fault xét điều kiện bị vi phạm, không chỉ số ô khác nominal; biến phụ thuộc có thể phải đổi đồng thời và phải giải thích. Test hợp lệ được gộp khi từng kết quả quan sát được.
- Nếu có test kỹ thuật bổ sung, thêm nhãn Technique và dòng `Chỉ kỹ thuật bổ sung` vào thống kê, điều chỉnh đẳng thức tổng. Validity chưa rõ phải thống kê riêng, không ép vào hợp lệ/không hợp lệ.
- Mức giảm chỉ tính khi có cơ sở và tập tổ hợp hữu hạn được mô tả rõ; nếu không, ghi `Không định lượng`, không bịa số tổ hợp hoặc tuyên bố tối thiểu.
- Tên người thiết kế, ngày, trạng thái nguồn và review phải có căn cứ; chưa biết ghi chưa cung cấp, không tự điền sinh viên đã review.

## test-cases.md

Thông tin đầu file: feature, nền tảng/môi trường, nguồn yêu cầu, ngày tạo/cập nhật thực tế và link analysis.md.

Bảng tổng hợp:

| TC ID | Title | Design basis | Requirement IDs | Risk IDs | Technique | Dữ liệu chính | Expected / Observation | Status | Bug |
|---|---|---|---|---|---|---|---|---|---|

Mỗi test có card:

| Trường | Nội dung cần điền |
|---|---|
| ID / Title | TC-<FEATURE>-001; tên rõ điều kiện |
| Design basis | SPEC / RISK / SPEC+RISK |
| Requirement / Purpose | Quy tắc, nguồn và mục tiêu; — nếu RISK-only không có requirement |
| Risk IDs | Risk ID và failure mode; — nếu không áp dụng |
| Technique | Domain Testing / BVA / cả hai / kỹ thuật bổ sung |
| Domain / Boundary | Class/Candidate ID, Boundary ID hoặc Probe và điểm nếu có; link analysis |
| Validity | Hợp lệ / Không hợp lệ / UNKNOWN theo căn cứ |
| Preconditions / Setup | Tài khoản/quyền, trạng thái, dữ liệu nền để chạy độc lập |
| Test data | Giá trị cụ thể và các biến liên quan |
| Steps | Bước đánh số; API có method/path/payload/trạng thái xác thực |
| Expected Result / Observation | Mỗi assertion ghi expected có căn cứ hoặc nội dung cần quan sát nếu chưa có oracle |
| Oracle | Oracle ID/type/source cho từng assertion; SPEC / STANDARD / INVARIANT / OBSERVATION |
| Actual Result | Chưa thực thi, hoặc quan sát thực tế |
| Status | Not Run / Pass / Fail / Blocked / Skipped / Inconclusive; nếu mọi assertion chỉ quan sát, sau khi chạy là Inconclusive |
| Evidence | Link ảnh/log/video thực tế nếu đã thu thập; chưa có để — |
| Bug ID / Issue URL | Chưa có để — |
| Cleanup | Khôi phục dữ liệu/trạng thái nếu cần |

## Quy tắc

- ID duy nhất, ổn định xuyên matrix/summary/card; feature key ví dụ A04, B08, C15, D-REGISTER. Đây là mã test nội bộ, không phải mã yêu cầu.
- Card đủ dữ liệu thực thi độc lập. Chuỗi dài có công thức tạo và độ dài; ký tự khó nhập có mã Unicode/cách tạo.
- Chỉ bắt buộc nguyên văn message, HTTP status, vị trí lỗi, redirect hoặc persistence khi có quy định hay suy luận đã ghi rõ. Message đề xuất không làm oracle kết luận fail vì ứng dụng dùng câu khác.
- Phần chưa rõ ghi `Spec gap`; chỉ dùng invariant có nguồn/lập luận độc lập và điều kiện áp dụng rõ. Probe RISK có thể khảo sát gap nhưng không tự đặt expected. Không ép một response duy nhất khi spec chưa quy định. Ví dụ checkout chưa quy định reject/ignore client total thì không ép response duy nhất, nhưng số tiền lưu phải do backend tính đúng từ giỏ.
- Không đưa token phiên thật vào tài liệu công khai. Expected và actual luôn tách; đọc code không đủ đánh Pass/Fail. Test âm bị từ chối đúng vẫn Pass.
- Bảng tổng hợp/card/matrix khớp ID, số lượng, trạng thái. Không đếm đôi test thuộc cả Domain và BVA.

- Với test có cả assertion xác định và OBSERVATION, ghi verdict từng assertion; nếu assertion xác định bị vi phạm thì Fail, không suy rộng sang phần chưa có oracle. Nếu tất cả assertion xác định đạt nhưng còn observation, ghi rõ phạm vi Pass và phần chưa kết luận.
- Test SPEC+RISK có một ID duy nhất; không dùng risk probe để tăng SPEC coverage khi không có nghĩa vụ và assertion truy vết tương ứng. Human evaluation, execution và bug reporting nằm ngoài phạm vi thiết kế của Skill; khi chưa chạy, giữ Not Run và không tạo evidence.
