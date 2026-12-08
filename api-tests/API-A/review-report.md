# AI review — API-A

Initial snapshot được lưu trước AI self-review. Review đầu phát hiện các security candidates cần allowed control rõ và role check phải tránh stale JWT. Lượt sửa đã bổ sung control và fresh-session recipe; lịch sử từng case được giữ. Review tiếp theo kiểm tra khả năng phân biệt baseline và attempt, sửa control/restore/read-back để tránh unauthorized writes không quan sát được.

Tất cả chưa chạy, human verdict trống. Không có bug/exploit hoặc Pass/Fail đã xác nhận.

Các phần chưa giải quyết từ nguồn hiện có: G-RESPONSE, G-PRESENCE, G-LENGTH, G-PHONE, G-ERROR, G-EMAIL, G-JWT và G-SQL. Không lặp vô ích, không tự đặt status/shape, không loại nghĩa vụ để tăng coverage. Readiness là đánh giá thiết kế và vẫn phụ thuộc fixture/adapter khi thực thi.

Số case đạt mục tiêu nhưng chưa có 35 case sẵn sàng assertion nghiệp vụ; không gộp 16 probe và case expired blocked vào số READY. Response-schema target UNASSESSABLE; SEC-05 chưa chứng minh implementation parameterization. Không gọi overall COMPLETE, giữ PARTIAL. Kết quả máy kiểm tra cấu trúc không thay human audit từng case.

## Sau human audit và extension

SV gán 25 VALID/0 INVALID/17 INCOMPLETE và tự đề xuất 6 case A-043–048. AI giữ nguyên verdict/lý do, sửa A-014 prefix ASCII 0, chuẩn bị fixture A-029 offline. A-029 không tự nâng VALID. Case HUMAN được tích hợp đúng nguồn, không tính vào 42 AI. A-047 cho phép reject hoặc normalize hợp lệ nếu không lưu trailing-space; A-048 giữ conditional expected. Các gap validation/response schema vẫn mở. Chưa chạy HTTP.

## Review lần hai

Review lần hai đã áp dụng partial invariants, auth-denial response assertions và hai HUMAN scenario mới. Exact status/schema và Unicode policy vẫn gaps; bản cũ/superseded được archive.
