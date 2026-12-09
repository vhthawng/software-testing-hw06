# API-C-002 — PUT /api/products/:id stores NULL for missing/null price and crashes Node.js backend on GET /api/products/:id (even ID)

Severity: Critical (denial of service / unhandled server crash). Status: reproduced on original SUT `85af3ba`. Source: FR-15 ("Giá: bắt buộc, phải là số dương (> 0)"). Representative case: `C-016`.

## Tái hiện thật

1. Tạo sản phẩm disposable `target` (ID chẵn) bằng Admin JWT. Mọi request có `X-Student-Id: 23120355`.
2. Gọi `PUT /api/products/{target.id}` với body **thiếu trường `price`** (`C-016`), **`price: null`** (`C-017`), hoặc **body rỗng `{}`** (case HUMAN `C-047`).
3. Gọi `GET /api/products/{target.id}` ngay sau đó.

Expected: `PUT /api/products/:id` phải từ chối thiếu/`null` `price` bằng lỗi `4xx`, giữ nguyên `target` baseline và tuyệt đối không làm sập tiến trình server.

Actual: `PUT` trả HTTP 200 và lưu `price = NULL` vào SQLite. Khi gọi `GET /api/products/{target.id}` cho ID chẵn, backend gọi `row.price.toString()` trên `null` gây ngoại lệ chưa bắt `TypeError: Cannot read properties of null (reading 'toString')` tại `server.js:162`, làm **sập toàn bộ tiến trình Node.js** (`ECONNRESET` / `ECONNREFUSED`).

## Bằng chứng

- [Actual request/response trace (C-016)](../evidence/api-c/runs/1796765725143-60ee21fb/C-016.json), credentials redacted.
- [Native Newman HTML (C-016)](../evidence/api-c/runs/1796765725143-60ee21fb/C-016.html).
- [Full 51-case run summary](../evidence/api-c/runs/1796765725143-60ee21fb/summary.json).
- Related failed cases: `C-016, C-017, C-047`.

GitHub Issue: https://github.com/vhthawng/software-testing-hw06/issues/11

## Screenshot bằng chứng (Newman Failed Tests)

![Actual C-016 Newman Failed Tests report](../evidence/api-c/runs/1796765725143-60ee21fb/C-016-report.png)
