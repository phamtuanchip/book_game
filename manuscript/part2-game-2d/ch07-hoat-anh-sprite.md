---
chapter: 7
title: "Hoạt ảnh sprite và trạng thái"
summary: "Điều khiển thứ tự tư thế theo thời gian mô phỏng, không theo số lần vẽ."
---
# Chương 7. Hoạt ảnh sprite và trạng thái

## Mục tiêu

Làm nhân vật đứng yên khi không di chuyển, bước qua lại ở 8 tư thế/giây khi đi, và ngừng bước khi bị tường giữ dù nút vẫn đang nhấn.

## Câu chuyện: chân chạy nhưng người đứng yên

Mai giữ nút về phía tường. Nếu hoạt ảnh đọc từ nút, chân chạy mãi. Nếu hoạt ảnh đọc từ vị trí sau khi xét tường, chân dừng. Một chuyển động có thể gây va chạm trước khi thành dịch chuyển: **ý định đi** và **kết quả đi** là hai dữ liệu riêng. Bài này chọn kết quả vì đó là phản hồi dễ hiểu. Một game khác có thể chủ ý thêm tư thế đẩy tường.

## Đặt tên cho vòng lặp ảnh

**Clip hoạt ảnh** là một dãy tư thế và nhịp chuyển giữa chúng. **Trạng thái** trả lời đang dùng dãy nào; **thời gian trong trạng thái** trả lời đang ở tư thế nào. Ba ô ảnh ở chương 6 chia làm hai dãy: đứng là `[0]`; đi là `[1, 2]`. Ảnh động không tạo luật di chuyển: người chơi vẫn đi theo các bước cố định được mô tả ở chương 2.

{{fig:c07-nhip-buoc}}

```js file=code/chapter-09/game.js
p.moving = p.x !== oldX || p.y !== oldY;
p.walk = p.moving ? p.walk + STEP : 0;
const pose = p => p.moving ? 1 + Math.floor((p.walk + 1e-9) * 8) % 2 : 0;
```

`walk` tính bằng giây. Nhân 8 chuyển nó thành số lần đổi tư thế; lấy phần nguyên rồi lấy dư 2 để luân phiên. Số cộng rất nhỏ giúp kiểm soát sai số gần ranh giới; không cộng thêm thời gian có nghĩa vào mô phỏng.

| Thời gian kể từ lúc đi | Ô đúng theo công thức |
| --- | --- |
| 0,00 s | 1 |
| 0,10 s | 1 |
| 0,125 s | 2 |
| 0,25 s | 1 |
| Vừa thả nút hoặc không dịch được | 0 |

Không nên nhầm 8 tư thế mỗi giây với tốc độ vẽ 60 FPS: một tư thế được dùng lại ở nhiều lần vẽ liên tiếp, mỗi lần có thể ở một vị trí mới.

## Thực hành

Mở demo chương 9, nhấn **Bắt đầu**. Dùng một hướng để thấy hai chân đổi phiên; đẩy sang phải cho đến tường, vẫn giữ nút và xem nhân vật đứng lại. Đổi `8` thành `4` trong bản sao của `Game.pose`, tải lại và so sánh. Đây là thử nghiệm quan sát, không phải yêu cầu người đọc đếm nhịp bằng mắt. Để kiểm tra máy móc, chạy `node --test code/chapter-09/game.test.cjs` tại thư mục repo. Test kiểm tra dịch chuyển chuẩn hóa và chuyển về tư thế 0, không đo FPS thật của máy.

## Khi hoạt ảnh liên quan đến luật

Với đòn đánh, ta có thể chia thời gian thành chuẩn bị, có hiệu lực, hồi phục. Luật dùng số tick của đòn để bật và tắt hộp tấn công; phần vẽ chọn tư thế sao cho khớp với số tick đó. Không gây sát thương từ `draw()`: nếu một khung vẽ lại nhiều lần, sẽ vô tình gây sát thương nhiều lần. Với dãy không lặp, giới hạn chỉ số ở phần tử cuối thay vì lấy dư.

### Mở rộng: nhảy và trúng đòn

Nếu thêm nhảy và trúng đòn, trước hết phải có dữ liệu luật: đang ở đất hay trên không, còn bao nhiêu tick choáng. Đặt thứ tự nhất quán, chẳng hạn: choáng, rồi trên không, rồi đi, cuối cùng đứng. Thêm tư thế co chân khi nhảy và tư thế lùi khi trúng đòn, mỗi tư thế dùng mốc tọa độ đã thống nhất. Qua sân chưa có nút nhảy hay cơ chế trúng đòn; đây là hướng mở rộng, không phải chức năng có sẵn.

## Lỗi thường gặp

- Cộng thời gian clip trong `draw()`, khiến clip nhanh chậm theo máy.
- Không đặt lại thời gian khi chuyển từ đi sang đứng rồi đi; lần đầu tiếp tục giữa một bước chưa hoàn thành.
- Dùng nét ảnh sáng lên để quyết định nhân vật đã đánh trúng.

## Bài tập

1. Với dãy `[1, 2]` ở 4 lần đổi mỗi giây, ô nào xuất hiện tại 0,3 s?
2. Viết biểu thức chọn một trong ba ảnh không lặp, mỗi ảnh dài 0,1 s.

## Lời giải tham khảo

1. `floor(0,3 × 4) = 1`, chọn phần tử thứ hai, ô số 2.
2. Nếu `t` là số giây không âm, dùng `frames[Math.min(frames.length - 1, Math.floor(t / 0.1))]`. Sau 0,3 s vẫn giữ ô cuối; chuyển trạng thái là quyết định riêng.

## Tóm tắt

Đổi tư thế theo thời gian mô phỏng và trạng thái. Không để số lần vẽ thay đổi bước chân hay quyết định va chạm.
