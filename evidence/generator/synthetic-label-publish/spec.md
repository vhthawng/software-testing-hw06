# Synthetic Label Publish — v1

Nguồn giả lập do AI soạn để kiểm tra generator, không phải yêu cầu HW06/EShop. Không có server; mọi case Not Run.

- R1: POST /labels/{id}/publish nhận title là chuỗi dài 1–4 ký tự ASCII, ngoài khoảng trả 400 và giữ trạng thái. Fixture mỗi case độc lập.
- R2: Với title hợp lệ và state DRAFT: non-owner nhận 403 bất kể approved; owner chưa approved nhận 409; owner đã approved nhận 200 và state PUBLISHED. Các lần từ chối không đổi state.
- R3: Owner đã approved gọi publish trên PUBLISHED nhận 409, vẫn PUBLISHED. GET đọc state để quan sát; setup tạo DRAFT được phép trong fixture giả lập.
- R4: Success 200 application/json: id là string bắt buộc, state bắt buộc bằng PUBLISHED. note optional; nếu có phải là string không null. Không có đặc tả cách tạo note; fixture note chưa có. Không cấm field thừa.
- R5: Ngoài các quy tắc này, hành vi title=null chưa xác định: chỉ quan sát, không đặt status expected.
