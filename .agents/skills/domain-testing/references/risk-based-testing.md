# Risk-based Domain Testing

Mục tiêu: bổ sung test cho các failure mode của miền dữ liệu mà phân tích SPEC thuần túy có thể bỏ sót. Đây là hướng lựa chọn và ưu tiên test, không phải một kỹ thuật thay thế EP/BVA.

## 1. Xác định risk register

Từ input/context, business rules, spec gaps, đặc tính dữ liệu, lịch sử lỗi và tín hiệu implementation (nếu có), xác định failure mode cụ thể. Chỉ dùng implementation để nhận diện rủi ro, không làm oracle.

`Risk ID | Input/context | Failure mode | Impact | Likelihood | Evidence/rationale | Priority | Related requirement/gap | Planned probes | Status`

Mỗi rủi ro có ID `R-*`; ví dụ mất chính xác tiền tệ, overflow, nhầm missing/null, bỏ sót validation ở nested object, sai chuẩn hóa Unicode. Chỉ đưa rủi ro liên quan feature. Nếu cần chuyên môn ngoài Domain Testing, đánh dấu `DELEGATED` và chuyển orchestrator; không tính đã phủ.

## 2. Ưu tiên

Dùng thang định tính 1–3 cho Impact và Likelihood, có giải thích. Impact: 1 = ảnh hưởng nhỏ/cục bộ; 2 = lỗi nghiệp vụ hoặc dữ liệu có thể khôi phục; 3 = mất tiền, sai quyền, mất dữ liệu hoặc ảnh hưởng nghiêm trọng. Likelihood: 1 = ít tín hiệu/ít gặp; 2 = có cơ sở khả dĩ; 3 = có tín hiệu mạnh (lịch sử lỗi, dữ liệu thường gặp, cấu trúc dễ lỗi). Thiếu thông tin ghi `UNKNOWN`, không gán xác suất thực tế; có thể ưu tiên xem xét rủi ro tác động cao dù likelihood chưa biết.

Điểm gợi ý = Impact × Likelihood: 6–9 cao, 3–4 trung bình, 1–2 thấp. Đây là quy ước phương pháp, không phải chuẩn bắt buộc hoặc xác suất thống kê. Nếu người dùng/orchestrator có rubric khác, ưu tiên rubric đó. Ghi lý do chọn/hoãn; không bỏ nghĩa vụ SPEC vì điểm thấp.

## 3. Chọn dữ liệu và thiết kế probe

- Tìm SPEC class/biên đã bao phủ risk; liên kết risk ID vào test hiện có nếu assertion thực sự kiểm tra failure mode.
- Nếu còn thiếu, tạo `RP-*` candidate partition hoặc probe, mô tả đặc tính dữ liệu, đại diện, biến thay đổi và test condition. Không giả định nhóm có hành vi tương đương nếu chưa biết.
- Dùng nominal hợp lệ và Single Fault Assumption khi phù hợp; trường hợp quan hệ phụ thuộc ghi lý do thay đổi nhiều biến.
- Với ngưỡng có căn cứ, chọn điểm theo EP/BVA; nếu chỉ nghi ngờ ngưỡng, dùng probe và không tính SPEC boundary coverage.
- Giữ trong môi trường/phạm vi cho phép; không dùng dữ liệu thật nhạy cảm, payload gây tải hoặc thao tác phá hoại ngoài quyền. Chuyển security/state/decision/schema chuyên sâu cho module thích hợp.

## 4. Chọn oracle độc lập cho từng assertion

| Oracle type | Căn cứ | Cách kết luận |
|---|---|---|
| SPEC | Yêu cầu/contract rõ, hệ quả có lập luận hoặc diễn giải đã xác nhận | Pass/Fail đối với assertion có căn cứ |
| STANDARD | Chuẩn giao tiếp thực sự áp dụng, ghi phiên bản/điều khoản và lý do áp dụng | Pass/Fail với điều khoản đó; không tự gán requirement ID |
| INVARIANT | Bất biến hoặc quan hệ được suy ra độc lập, có nguồn/lập luận và điều kiện áp dụng | Pass/Fail đối với bất biến đã có căn cứ |
| OBSERVATION | Chưa có oracle đủ mạnh | Ghi actual/quan sát; không kết luận Pass/Fail cho assertion này |

Không xem thông lệ là yêu cầu bắt buộc; không tự đặt HTTP 400/422, max length, trim, schema hoặc “không đổi dữ liệu” khi không có căn cứ. Một response 5xx có thể là tín hiệu lỗi, nhưng không tự chứng minh vi phạm requirement cụ thể. Có thể báo finding cần xác minh. Không dùng response quan sát được làm expected cho chính test đó. Nếu có nhiều assertion, mỗi assertion có oracle riêng.

## 5. Ví dụ minh họa (giả định, không phải yêu cầu eShop)

API giả định: `quantity` bắt buộc, số nguyên 1–100; `name` là string, chưa quy định max length hoặc Unicode normalization.

| ID | Dữ liệu | Design basis | Oracle |
|---|---|---|---|
| TC-01 | quantity = 0 | SPEC + RISK (R-01: sai số lượng) | Không được coi 0 là quantity hợp lệ theo contract; không tự đặt status nếu chưa có |
| TC-02 | quantity = 101 | SPEC + RISK (R-01) | Tương tự, ngoài miền 1–100 |
| TC-03 | name dài 256 ký tự | RISK (R-02: truncation) | OBSERVATION: ghi response và dữ liệu lưu nếu quan sát được; không mặc định 255 là max |
| TC-04 | name dùng Unicode tổ hợp | RISK (R-03: normalization) | OBSERVATION: ghi cách lưu/trả về; nếu spec xác định bảo toàn chuỗi thì dùng oracle đó |
| TC-05 | quantity = "1" | SPEC + RISK (R-04: type coercion) | Contract quy định số nguyên JSON: input này không phù hợp kiểu; không tự kết luận server bắt buộc reject nếu chính sách coercion chưa xác định |

TC-01/02 thuộc các điểm biên SPEC và đồng thời giảm khoảng trống thiết kế cho R-01. TC-03/04 không bổ sung requirement coverage khi chưa có quy tắc. Không coi một probe chưa chạy là đã xác minh rủi ro.

## 6. Coverage và trạng thái

- SPEC: báo requirement, class và boundary point coverage riêng (số obligation có test truy vết / tổng obligation trong phạm vi). Liệt kê phần chưa phủ và phần không đạt tới có lý do; không âm thầm loại khỏi mẫu số.
- RISK: báo số risk đã xác định, số được chọn, số có probe/assertion được thiết kế, số hoãn/chuyển module. Risk coverage thiết kế = số risk được chọn có test liên kết thực sự kiểm tra failure mode / tổng số risk được chọn; nếu mẫu số 0 ghi N/A. Báo riêng số có oracle đủ căn cứ và số chỉ quan sát. Có thể trình bày theo mức ưu tiên; không tuyên bố bao phủ mọi rủi ro thực tế.
- Test có cả SPEC và RISK vẫn chỉ có một ID. Thiết kế không đồng nghĩa thực thi; chỉ cập nhật executed/verified từ kết quả thật. Quan sát không có oracle không chứng minh pass/fail hoặc risk đã được loại bỏ.
