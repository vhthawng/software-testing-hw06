# Selecting API security checks

Chọn theo attack surface/yêu cầu, ghi lý do khi không áp dụng. Hướng dẫn này không phải tuyên bố tuân thủ một chuẩn cụ thể.

| Nhóm | Biến thể | Căn cứ kết luận |
|---|---|---|
| Authentication | Thiếu, malformed, invalid signature, expired/revoked nếu được hỗ trợ | Endpoint policy và credential lifecycle; không tự chọn 401/403 |
| Function authorization | Anonymous, role thấp/cao, gọi operation trực tiếp | Permission policy |
| Object/tenant authorization | Chính chủ, actor khác cùng role, khác tenant, object không tồn tại | Ownership policy và fixture nhiều owners/tenants |
| Field authorization | Extra protected fields, nested objects, role/owner attributes | Field policy; ngoài contract là probe, không thành input hợp lệ |
| Injection | Ký tự cú pháp của interpreter liên quan | Phép quan sát việc vượt trust boundary; lỗi chung không đủ chứng minh |
| Sensitive data | Secret/password/token trong response/error/log được phép quan sát | Security requirements; không yêu cầu truy cập nguồn chưa được cấp |
| Recovery/session | Token/OTP sai đối tượng, reuse, expired, logout/revocation | Policy có nguồn; thiếu thời hạn/độ dài là gap |
| Business integrity | Giá/owner/quyền do client gửi, replay tác vụ có tác động | Authority/formula/idempotency có căn cứ; kiểm tra side effects |
| Resource consumption | Payload lớn, tần suất, concurrency | Thiết kế có giới hạn; không tự tạo tải để hoàn thành checklist |
| Browser boundary | CORS, cookies/CSRF, rendering dữ liệu không tin cậy | Chỉ áp dụng khi kiến trúc có browser/cookie/sink liên quan; API trả HTML string không tự là XSS |

## Đối chứng

Chuẩn bị actor A/B và resources tương ứng; role cao hơn nếu cần. Giữ payload/resource, thay actor để kiểm tra quyền; đổi resource với cùng actor trong test riêng. User ID client gửi không mặc định là authenticated identity.

Token hợp lệ của role thấp kiểm tra authorization; token hỏng kiểm tra authentication. Request bị chặn vì body sai chưa chứng minh permission check hoạt động.

## Risk/oracle

Risk register: `ID | Asset/boundary | Failure mode | Impact | Likelihood | Rationale/source | Priority | Selected/Deferred/Delegated | Check IDs`. Likelihood không biết ghi UNKNOWN. Risk là căn cứ chọn test, không đồng nghĩa expected thiếu oracle. Có thể kết luận assertion có căn cứ và giữ phần khác chỉ quan sát. Không đổi expected để khớp implementation hoặc báo proof of exploit chỉ từ code/payload.
