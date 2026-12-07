# Response API từ lần chạy Postman CLI

Đây là response của lần chạy đã lưu, không phải response giả lập hoặc lần gọi mới.

- Request: `GET http://127.0.0.1:3000/api/products`
- HTTP status: **200 OK**
- Content-Type in trong CLI: `application/json`
- Response time: **33 ms**
- Thời điểm kết thúc (UTC): 2026-12-07T17:48:34.518Z
- Body: 7 phần tử

[Console gốc](console.stdout.txt) · [Body JSON](response.body.json) · [Nguồn và hash](response.capture.json)

CLI hiển thị body thành các dòng có tiền tố. Bản dưới bỏ tiền tố, ghép các đoạn rồi định dạng JSON; dữ liệu được giữ nguyên. CLI không in đầy đủ giá trị của mọi response header nên bản này không tự bổ sung headers.

## Response body

```json
[
  {
    "id": 1,
    "name": "iPhone 15 Pro Max",
    "price": 30000000,
    "description": "Điện thoại cao cấp của Apple",
    "imageUrl": "https://placehold.co/300x300/png?text=iPhone+15",
    "category_id": 1
  },
  {
    "id": 2,
    "name": "Samsung Galaxy S24 Ultra",
    "price": 28000000,
    "description": "Màn hình hiển thị xuất sắc, camera siêu zoom",
    "imageUrl": "https://placehold.co/300x300/png?text=Samsung+S24",
    "category_id": 1
  },
  {
    "id": 3,
    "name": "MacBook Pro M3",
    "price": 45000000,
    "description": "Laptop chuyên nghiệp mạnh mẽ",
    "imageUrl": "https://placehold.co/300x300/png?text=Macbook+Pro",
    "category_id": 2
  },
  {
    "id": 4,
    "name": "Tai nghe AirPods Pro 2",
    "price": 6000000,
    "description": "Chống ồn chủ động xuất sắc",
    "imageUrl": "https://placehold.co/300x300/png?text=AirPods+Pro",
    "category_id": 3
  },
  {
    "id": 5,
    "name": "Bàn phím cơ Keychron Q1",
    "price": 4000000,
    "description": "Gõ cực sướng, thiết kế kim loại",
    "imageUrl": "https://placehold.co/300x300/png?text=Keychron+Q1",
    "category_id": 3
  },
  {
    "id": 6,
    "name": "HW06 C15 target",
    "price": 100000,
    "description": "Isolated HW06 fixture",
    "imageUrl": "",
    "category_id": 1
  },
  {
    "id": 7,
    "name": "HW06 C15 control",
    "price": 100000,
    "description": "Isolated HW06 fixture",
    "imageUrl": "",
    "category_id": 1
  }
]
```
