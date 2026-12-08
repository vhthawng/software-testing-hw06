# Response Schema — analysis_only

API §2.2 chỉ mô tả request example; không định nghĩa success/error HTTP status, media type, body fields, required/optional/nullability cho PUT. GET §2.1 cũng chưa có schema.

Giữ hai nghĩa vụ success/error variant ở UNKNOWN, G-RESPONSE mở. Hai case chỉ thu status/headers/body, không assert PUT=200, response.message, JSON body bắt buộc hoặc error=400/401/403. Không lấy shape từ API login hay response quan sát ở endpoint khác làm schema profile.

Case nghiệp vụ có thể kiểm chứng qua read-back có fixture/adapter, nhưng không vì vậy tuyên bố full response shape matches spec. Contract chính thức còn thiếu là spec gap, chưa phải bug SUT. Không xuất validator làm yếu schema cho pass.
