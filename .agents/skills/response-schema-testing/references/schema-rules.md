# Response contract semantics

## Version/dialect

Không mặc định OpenAPI 3.0/3.1 có schema semantics giống nhau. OpenAPI 3.0 có `nullable`; 3.1 dựa trên JSON Schema và null theo dialect áp dụng. Đọc version của contract, ghi validator thật. Semantics/compatibility chưa chắc chắn cần xác minh tài liệu chính thức đúng phiên bản trước khi gán oracle chuẩn.

## Phân biệt quan trọng

- `required` quyết định field hiện diện; type/nullability quyết định giá trị. Optional không có nghĩa được phép null.
- Missing, null, empty string/array/object khác nhau. Default/example không mặc định là assertion bằng đúng giá trị đó.
- Properties list không tự đóng object. Cấm extras theo `additionalProperties`/`unevaluatedProperties` và dialect.
- `oneOf`: đúng một nhánh; `anyOf`: ít nhất một; `allOf`: mọi nhánh. Discriminator không thay validation. Constraints mâu thuẫn phải báo.
- Check items cho mọi phần tử phù hợp; array rỗng có thể khiến check không chạy. Nonempty cần minItems hoặc rule có nguồn; chuẩn bị fixture có item để kiểm tra item fields khi có thể.
- `format` có thể là annotation tùy dialect/validator; muốn assert phải có hỗ trợ hoặc check bổ sung, công bố hạn chế.
- Không tự ép ID integer, money integer, key order, array order hoặc precision. Dùng type theo contract/validator.
- Phân biệt schema pointer và response path; JSON Pointer escape `~`/`/` đúng.

## Response variants

Chọn schema theo status/media type đã khai báo; phân biệt exact/range/default, default không là expected status cụ thể. Header names không phân biệt hoa thường; media type parameters xử lý theo contract thay vì chuỗi cứng tùy ý. Empty body không gọi JSON parser vô điều kiện. Error shape có thể khác success.

Body đúng schema vẫn có thể sai số tiền hoặc lộ dữ liệu: thêm assertion nghiệp vụ/security có nguồn, truy vết nhánh liên quan.

## Validator checks

Dùng samples/mutants tổng hợp để kiểm tra missing required, wrong type, forbidden null, enum, extras và ambiguous oneOf nếu xuất checker. Ghi rõ validator checks; mutant bị reject không chứng minh API đã chạy hoặc response thật có lỗi.
