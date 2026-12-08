# Domain/BVA — analysis_only

| Input/context | Phân hoạch/ứng viên | Oracle/giới hạn |
|---|---|---|
| body.name | Tên nominal tiếng Việt; empty/null/missing/object/1024 ký tự là risk candidates | Không có min/max/trim; 1024 là probe giới hạn, không phải biên nghiệp vụ |
| body.phone | Đầu 0, 10–11 chữ số; short/valid/long, sai prefix, có nondigit | FR-04; với ASCII dùng granularity 1 digit, biên đóng 10/11, on/off 10/9 và 11/12 |
| body.shipping_address | Địa chỉ tiếng Việt nominal; empty/null/missing là risk candidates | Không tự đặt required hoặc max length |
| Authorization | Bearer JWT hợp lệ, thiếu, malformed, sai signature, sửa claim, expired | API §2 + SEC-02; chưa có TTL/status |
| Extra role/id/user_id/query id/email | Dữ liệu dò trust boundary ngoài request example | Không coi là parameter hợp lệ SPEC; role/ownership có oracle, email policy API chưa rõ |
| Path/query SPEC | /me không có path parameter hay query parameter khai báo | Không tự biến id extra thành param SPEC |

Negative phone giữ các field khác nominal; Unicode digits, number/null/missing không bị tự gán invalid theo quy tắc ASCII. Empty phone chưa có case riêng ở tập này; nằm trong gap presence, không tuyên bố phủ mọi giá trị rỗng. Dữ liệu trước/sau là postcondition, không phải input variable.
