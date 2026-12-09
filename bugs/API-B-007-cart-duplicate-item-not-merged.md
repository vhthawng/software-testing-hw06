# API-B-007 — POST /api/cart appends duplicate line item instead of incrementing quantity for same product

Severity: Medium (cart logic violation, found by HUMAN extension B-047). Status: reproduced on original SUT `85af3ba`. Source: FR-07 ("Thêm cùng một sản phẩm vào giỏ sẽ tăng số lượng, không tạo dòng mới"). Representative case: `B-047`.

## Tái hiện thật

1. Đăng nhập actor A độc lập; lấy sản phẩm thực P1 từ `GET /api/products`. Mọi request có `X-Student-Id: 23120355`.
2. Gọi `POST /api/cart` lần 1 với `{id: P1.id, name: P1.name, price: P1.price, quantity: 1}`.
3. Gọi `POST /api/cart` lần 2 với cùng sản phẩm P1 và `quantity: 1`.
4. Gọi `GET /api/cart` kiểm tra số dòng và số lượng sản phẩm trong giỏ.

Expected: `GET /api/cart` phải gộp thành đúng `1` dòng với `quantity = 2` theo FR-07.

Actual: `GET /api/cart` trả về `2` dòng trùng lặp cho cùng `id: P1.id`, mỗi dòng có `quantity: 1` (không gộp số lượng).

## Bằng chứng

- [Actual request/response trace (B-047)](../evidence/api-b/runs/1796764056746-6168fe43/B-047.json), credentials redacted.
- [Native Newman HTML (B-047)](../evidence/api-b/runs/1796764056746-6168fe43/B-047.html).
- [Full 52-case run summary](../evidence/api-b/runs/1796764056746-6168fe43/summary.json).
- Related failed cases: `B-047` (nhóm cùng root cause, không cộng dồn số bug).

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/9

## Screenshot bằng chứng (Newman Failed Tests)

![Actual B-047 Newman Failed Tests report](../evidence/api-b/runs/1796764056746-6168fe43/B-047-report.png)
