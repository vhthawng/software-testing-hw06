# Security — analysis_only

| Mã | Applicability | Cách kiểm tra/giới hạn |
|---|---|---|
| SEC-01 | NOT_APPLICABLE target | PUT profile không ghi password; password storage ngoài scope |
| SEC-02 | SELECTED | JWT missing/malformed/signature/claim tamper; valid control và read-back |
| SEC-03 | NOT_APPLICABLE target | API cá nhân không phải admin API; không tự yêu cầu admin |
| SEC-04 | DEFERRED UI | API trả HTML string không tự chứng minh XSS; cần sink/browser riêng |
| SEC-05 | SELECTED, PARTIAL | Payload SQL literal với đối chứng B; chưa đủ chứng minh cách query dùng parameters |
| SEC-06 | SELECTED | Role extra, đọc persisted role/session mới; error response một mình chưa đủ |
| SEC-07 | NOT_APPLICABLE target | Không xử lý OTP reset |

Permission model: A có quyền basic-update A; B có quyền basic-update B; A không có quyền đổi B hoặc role của mình. Token hợp lệ A làm control, thay một chiều auth/extra field theo từng case. IDOR dùng id/user_id/query id=B chỉ là risk payload ngoài contract. Fresh-session role observation được yêu cầu để không dùng stale claim làm oracle. Email extra giữ G-EMAIL do SRS diễn đạt cấm qua UI; chưa đặt status/API persistence rule chưa được xác nhận.
