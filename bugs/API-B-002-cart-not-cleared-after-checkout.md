# API-B-002 — POST /api/checkout does not clear shopping cart after successful checkout (and allows duplicate concurrent orders)

Severity: High (order/cart integrity). Status: reproduced on original SUT `85af3ba`. Source: FR-08 ("Sau thanh toán thành công, giỏ hàng được xóa"). Representative case: `B-001`.

## Tái hiện thật

1. Đăng nhập actor A độc lập, thêm sản phẩm P1 (`qty = 1`, `cartTotal = 30,000,000`) vào giỏ qua `POST /api/cart`. Mọi request gửi `X-Student-Id: 23120355`.
2. Gọi `POST /api/checkout` với `total_amount = 30000000` và địa chỉ hợp lệ.
3. Gọi `GET /api/orders/my-orders` xác nhận đơn hàng được tạo ở trạng thái `pending`.
4. Gọi `GET /api/cart` kiểm tra giỏ hàng của A sau checkout (và ở `B-049` gửi 2 request checkout đồng thời trên cùng giỏ hàng).

Expected: Sau khi thanh toán thành công, `GET /api/cart` phải trả về mảng rỗng `[]` (0 sản phẩm); ở `B-049` không được tạo 2 đơn hàng từ cùng 1 giỏ hàng ban đầu.

Actual: `POST /api/checkout` trả HTTP 200 và tạo đơn thành công, nhưng `GET /api/cart` vẫn giữ nguyên `1` sản phẩm (`B-001`, `B-002`), `2` sản phẩm (`B-003`), tích lũy thành `2` dòng sau 2 lượt checkout (`B-033`). Ở case HUMAN `B-049`, 2 request checkout song song tạo ra **2 đơn hàng trùng lặp** từ cùng 1 giỏ hàng và giỏ vẫn còn 1 item.

## Bằng chứng

- [Actual request/response trace (B-001)](../evidence/api-b/runs/1796764056746-6168fe43/B-001.json), credentials redacted.
- [Native Newman HTML (B-001)](../evidence/api-b/runs/1796764056746-6168fe43/B-001.html).
- [Full 52-case run summary](../evidence/api-b/runs/1796764056746-6168fe43/summary.json).
- Related failed cases: `B-001, B-002, B-003, B-033, B-047, B-049` (nhóm cùng root cause, không cộng dồn số bug).

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/4

## Screenshot bằng chứng (Newman Failed Tests)

![Actual B-001 Newman Failed Tests report](../evidence/api-b/runs/1796764056746-6168fe43/B-001-report.png)
