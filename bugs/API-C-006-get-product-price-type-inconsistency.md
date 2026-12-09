# API-C-006 — GET /api/products/:id returns price as string for even product IDs and number for odd product IDs

Severity: Medium (API response type inconsistency). Status: reproduced on original SUT `85af3ba`. Source: API Specification §3.2 & response type consistency invariant (C-044). Representative case: `C-044`.

## Tái hiện thật

1. Tạo 2 sản phẩm có ID lẻ và ID chẵn, cập nhật cả hai cùng `price: 150000` (số) qua `PUT /api/products/:id`. Mọi request có `X-Student-Id: 23120355`.
2. Gọi `GET /api/products/{oddId}` và `GET /api/products/{evenId}`.
3. So sánh `typeof price` giữa hai phản hồi.

Expected: Cùng một endpoint `GET /api/products/:id` phải trả về cùng kiểu dữ liệu JSON cho trường `price` bất kể ID chẵn hay lẻ.

Actual: Sản phẩm ID lẻ trả `"price": 150000` (`number`), trong khi sản phẩm ID chẵn trả `"price": "150000"` (`string`). Assertion `C-044-AS2` fail (`expected 'string' to deeply equal 'number'`).

## Bằng chứng

- [Actual request/response trace (C-044)](../evidence/api-c/runs/1796765725143-60ee21fb/C-044.json), credentials redacted.
- [Native Newman HTML (C-044)](../evidence/api-c/runs/1796765725143-60ee21fb/C-044.html).
- [Full 51-case run summary](../evidence/api-c/runs/1796765725143-60ee21fb/summary.json).
- Related failed cases: `C-044`.

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/15

## Screenshot bằng chứng (Newman Failed Tests)

![Actual C-044 Newman Failed Tests report](../evidence/api-c/runs/1796765725143-60ee21fb/C-044-report.png)
