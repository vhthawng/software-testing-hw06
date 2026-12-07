# Decision table construction and reduction

## Cơ sở phương pháp

Tổng hợp bài giảng **Decision Table Testing**, slide 3-8: Identify Causes and Effects; Create Decision Table; Reduce Decision Table; Transform each column into a Test Case. Slide 9-14 minh họa điều kiện nhiều giá trị. Quy tắc bổ sung bên dưới làm rõ truy vết, oracle và kiểm chứng rút gọn; ví dụ bài giảng không là nghiệp vụ của SUT.

## Ký hiệu và tổ hợp

- Boolean dùng `T/F`; điều kiện nhiều giá trị dùng các nhóm có predicate rõ.
- Effect `X` là xảy ra. Ô trống chỉ nghĩa là không xảy ra khi nguồn xác định điều đó; thiếu thông tin ghi `UNKNOWN`.
- `-` là don't-care đã chứng minh, không phải unknown hoặc false.
- Tổ hợp vi phạm quan hệ logic của model có thể bất khả thi. Request có dữ liệu sai nhưng gửi được tới API vẫn là negative test khả thi, không tự loại là impossible.
- Cùng tổ hợp có actions mâu thuẫn là conflict trừ khi nguồn định nghĩa precedence hoặc cho phép nhiều actions.

Với n Boolean độc lập có 2^n tổ hợp; miền nhiều giá trị dùng tích kích thước các miền trước constraints. Model lớn có thể chia bảng con hoặc dùng chiến lược chọn lọc có lý do, công bố phần bị hoãn.

## Rút gọn

Chỉ gộp các cột khác nhau ở điều kiện không ảnh hưởng mọi output và side effect cần kiểm tra. Xét mọi biến thể khả thi của điều kiện bị thay bằng `-`; lưu mapping và action vector. Cùng HTTP status chưa đủ chứng minh tương đương nếu dữ liệu lưu/quyền/số tiền khác nhau.

Ví dụ: `C1=T,C2=F` và `C1=T,C2=T` cùng action A và cùng side effects theo yêu cầu có thể thành `C1=T,C2=-`. Một biến thể chưa có quy tắc thì chưa được gộp.

Chọn data cụ thể thay cho `-`. Một reduced rule là một nghĩa vụ coverage; mapping không tự chứng minh mọi tổ hợp đã được test, MC/DC hay BVA.

## Oracle

Mỗi assertion có `SPEC` (explicit/derived/confirmed), `STANDARD` (điều khoản áp dụng), `INVARIANT` (lập luận độc lập) hoặc `OBSERVATION`. RISK là căn cứ chọn test, không tự là oracle. Expected tính từ công thức và dữ liệu độc lập với response SUT.
