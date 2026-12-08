# API-A-001 — PUT profile lưu phone sai định dạng

Severity: Medium (data integrity). Status: reproduced on original SUT `85af3ba`. Source: FR-04, phone phải bắt đầu 0 và dài 10–11 chữ số. Case human-VALID: A-002.

## Tái hiện thật

1. Tạo user A/B riêng, login A với JWT hợp lệ. Mọi request có `X-Student-Id: 23120355`.
2. Xác minh allowed control lưu phone hợp lệ; restore baseline A có phone `0900000000` và GET kiểm tra.
3. PUT `/api/users/me` với name/address nominal và phone `099999999` (9 chữ số).
4. GET `/api/users/me` bằng token A để kiểm tra dữ liệu persisted.

Expected: phone sai không được chấp nhận lưu; không tự đặt exact response status vì API contract chưa quy định.

Actual: PUT trả HTTP 200 `{"message":"Profile updated"}`; GET trả phone `099999999`. Assertion A-002-AS1 fail. Hai case control A-003/A-004 cùng run đều pass. Không sửa SUT hoặc đổi expected để pass.

## Bằng chứng

- [Actual request/response trace](../evidence/api-a/runs/1796749499791-b1bb8112/A-002.json), credentials redacted.
- [Native Newman HTML](../evidence/api-a/runs/1796749499791-b1bb8112/A-002.html).
- [Summary: 2 pass, 1 fail](../evidence/api-a/runs/1796749499791-b1bb8112/summary.json).
- Screenshot dưới đây được chụp bằng Chrome từ native HTML report thực tế, không dựng ảnh. Đây không phải screenshot UI Postman Console.

![Actual Newman A-002 report](../evidence/api-a/runs/1796749499791-b1bb8112/A-002-report.png)

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/1
