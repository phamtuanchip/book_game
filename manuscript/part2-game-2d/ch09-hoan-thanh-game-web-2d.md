---
chapter: 9
title: "Hoàn thành game web 2D: Qua sân"
summary: "Ghép điều khiển, thời gian, luật, sprite và phản hồi thành một game chạy offline."
---
# Chương 9. Hoàn thành game web 2D: Qua sân

## Mục tiêu

Mở một game có thể bắt đầu, chơi và hoàn tất chỉ với bàn phím hoặc cảm ứng. Người chơi nhặt đủ ba mảnh, qua cửa, thấy thời gian và nếu trình duyệt cho phép thì giữ kỷ lục qua lượt sau.

## Câu chuyện: chỉ di chuyển chưa đủ

Mai đi được từ trái sang phải; tường hoạt động. Nhưng bạn chơi hỏi “Tôi phải làm gì, lúc nào thì thắng?” Từ demo đến game nhỏ cần luật bắt đầu và kết thúc, mục tiêu đọc được ngay, và phản hồi cho từng bước. Phần hiển thị thông tin trong lúc chơi gọi là **HUD**: đếm mảnh, thời gian và kỷ lục. HUD khác trạng thái game: đổi cách trình bày không được biến một mảnh đã nhặt thành hai.

{{fig:c09-khep-vong-choi}}

## Chuẩn bị và chạy

- Dùng Chrome hoặc Edge. Mở thư mục `code/chapter-09` trong bản repo đã tải về. Cùng thư mục có `index.html`, `game.js`, `view.js` và `robot.svg`; giữ nguyên tên và vị trí. Không cần mạng, thư viện hoặc dữ liệu bên ngoài. Để chạy test cần Node.js hỗ trợ `node:test`.
- Mở `index.html`, nhấn **Bắt đầu**, thử phím mũi tên hoặc WASD. Trên máy có cảm ứng, giữ nút mũi tên trên trang. Nếu không có thiết bị cảm ứng, dùng chế độ giả lập để kiểm tra sơ bộ lớp đầu vào; kết quả giả lập không thay kiểm thử phần cứng thật.
- Nhặt đủ ba mảnh vàng. Cửa chuyển từ đỏ nhạt sang xanh, nhưng màu không phải dấu hiệu duy nhất: số đếm trên HUD cũng tăng. Đi qua cửa mới kết thúc. **Chơi lại** khởi động bản đồ mới, giữ kỷ lục nếu lưu được.
- **Bật âm** là lựa chọn riêng. Thao tác bấm cho phép trình duyệt thử mở ngữ cảnh âm thanh; trò chơi vẫn chạy nếu thiết bị tắt tiếng hoặc không hỗ trợ.
- Nếu mở file trực tiếp mà âm thanh hoặc lưu không hoạt động, thử qua một máy chủ phát file tĩnh ở localhost nếu đã quen thiết lập. Hành vi `localStorage` với `file:` phụ thuộc trình duyệt. Chế độ riêng tư, chính sách lưu hoặc từ chối quyền không phải lý do để chặn game.

## Mỗi file một trách nhiệm

| File | Việc bạn làm | Dấu hiệu kiểm tra |
| --- | --- | --- |
| `game.js` | Đọc bản đồ, xét đi được, nhặt, thắng và chọn tư thế | Không có DOM hay Canvas; test gọi bằng Node |
| `robot.svg` | Ba ô tư thế do bài vẽ | Chỉnh màu thân một lần đổi cả ba tư thế |
| `view.js` | Nối bàn phím/cảm ứng, chạy loop, vẽ, cập nhật HUD và âm | Cùng đầu ra điều khiển dù phím hay chạm |
| `index.html` | Cấu trúc Canvas, nút, trạng thái đọc bằng chữ | Màn hẹp không phải cuộn ngang |
| `game.test.cjs` | Chốt luật, gồm tuyến đi thực qua tường đến cửa | Trình kiểm thử trả mã thành công |

## Năm mốc tự làm, đừng bắt đầu từ game hoàn chỉnh

Mở [năm mốc thực hành](https://phamtuanchip.github.io/book_game/demos/canvas-2d/). Đổi mốc bằng nút ở đầu trang; phím mũi tên/WASD hoặc nút hướng trên màn hình hoạt động từ mốc 2. Bản này rút gọn sân để nhìn rõ điều gì được thêm. Xem tệp `code/chapter-05-to-09/walkthrough.js` cùng lúc nếu muốn tự nối từ trang trắng.

| Mốc | Kết quả cần thấy | Tạo và sửa một lỗi |
| --- | --- | --- |
| 1. Vẽ hình | Một dáng Mầm-01 đứng ở ô xuất phát. | Đổi URL sprite thành đường dẫn sai; nhìn hình dự phòng, rồi khôi phục đường dẫn và giải thích vì sao 3 ô trong sheet không phải 3 nhân vật. |
| 2. Điều khiển | Giữ hướng làm nhân vật bước sang ô bên cạnh; nhả thì đứng lại. | Đổi dấu của trục Y trong bộ đọc hướng; thử ↑ để phát hiện ngược hướng, sửa trước khi thêm tường. |
| 3. Sân và tường | Dọc giữa sân có tường, nhân vật đứng lại trước tường. | Tạm không xét ký hiệu # trong hàm cập nhật; thử đi thẳng qua, rồi trả điều kiện để phân biệt “vẽ tường” và “chặn di chuyển”. |
| 4. Mảnh sáng và cửa | Cửa báo số còn thiếu, chỉ thắng sau đủ ba mảnh. | Tạm bỏ điều kiện đếm mảnh; thử vào cửa ngay, rồi khôi phục và thử cả thắng lẫn chưa thắng. |
| 5. Phản hồi | Nút âm tùy chọn, HUD số mảnh/thời gian và kỷ lục trong trình duyệt. | Chặn ghi dữ liệu trang rồi chơi lượt chậm hơn; kỷ lục trong phiên không được dài hơn, dù lần mở mới có thể chỉ đọc bản đã lưu trước đó. |

Mỗi mốc dùng chung mô hình lưới và khung vẽ. Bản hoàn chỉnh chương 9 bên dưới thêm bước mô phỏng cố định, hộp chạm và đường đi mượt; đừng lấy tốc độ mỗi ô của bài rút gọn để suy ra tốc độ pixel của bản hoàn chỉnh.

## Ghép bản hoàn chỉnh theo bốn bước

1. **Luật:** `Game.create()` tạo bản đồ mới; `Game.update(state, dx, dy)` thay đổi trạng thái đúng một tick. Nó trả về danh sách sự kiện như `spark` và `win`. Đang ở cửa mà vẫn còn mảnh thì chưa thắng; đã thắng thì tick mới không chạy.
2. **Điều khiển:** phím giữ lưu theo mã phím, chạm giữ theo mã con trỏ. Hai nguồn cùng tạo bốn ý định `up/down/left/right`. Cùng một hướng không nhân đôi vận tốc; hai hướng đối nghịch triệt tiêu. Cả đường chéo được chuẩn hóa để không đi nhanh hơn đường thẳng. Các sự kiện mất con trỏ, mất cửa sổ và đổi tab dọn phím để tránh kẹt.
3. **Nhịp vẽ và phản hồi:** `requestAnimationFrame` cung cấp timestamp. Bộ tích lũy chạy `update` theo bước 1/60 s, rồi duyệt bản đồ để vẽ. Khi Web Audio mở được, một sự kiện phát một tiếng ngắn; âm không đặt trong hàm vẽ. HUD dùng chữ ở DOM, không nhồi tất cả thông tin vào Canvas. Thông báo thắng có vùng trạng thái riêng; không đọc lại từng tick bằng trình đọc màn hình.
4. **Lưu:** ghi một số nguyên dương là số tick kỷ lục. Khi mở lại, đọc và kiểm tra định dạng trước khi dùng. Nếu storage từ chối, phản hồi trong phiên vẫn hoạt động; không dùng storage làm điều kiện qua cửa. Demo không có tài khoản, bảng xếp hạng trực tuyến hoặc thu thập dữ liệu.

```js file=code/chapter-09/view.js
const d = new Set([...keys.values(), ...contacts.values()]);
const events = Game.update(s,
  Number(d.has('right')) - Number(d.has('left')),
  Number(d.has('down')) - Number(d.has('up'))
);
for (const event of events) ping(event);
```

Cửa phát sự kiện **khi vừa vào vùng cửa**, không lặp mỗi tick: thiếu mảnh thì HUD nói rõ còn bao nhiêu, đủ mảnh thì mới tính thắng. Kỷ lục tốt nhất được giữ trong bộ nhớ của lượt mở trang. Đọc/ghi `localStorage` chỉ là cố gắng lưu qua lần mở sau; nếu ghi lỗi, lượt chậm hơn vẫn không thay kỷ lục trong phiên.

## Kiểm tra trước khi gọi là xong

Tại gốc repo:

```bash
node --test code/chapter-09/game.test.cjs
```

Test kiểm tra bản đồ, tường, tốc độ đường chéo, tư thế đứng, kỷ lục và một tuyến đi thật tới đủ mảnh rồi thắng. Test không xác nhận chất lượng âm trên thiết bị, quyền lưu của trình duyệt hoặc kích thước vùng chạm cảm nhận trên màn hình của bạn. Với bản kiểm tra tay: thử nhấn hai nút chạm, nhấc ngón ra ngoài nút, đổi tab trong lúc giữ phím, chạm cửa lúc thiếu mảnh, chơi lại sau khi thắng, tắt âm rồi chơi tiếp. Nên xác nhận thêm rằng trang hiển thị được ở ngang hẹp và có thể thao tác bằng bàn phím.

## Lỗi thường gặp

- Cầm phím từ tab cũ quay lại, nhân vật đi mãi: bỏ quên dọn trạng thái khi mất focus.
- Cửa đã xanh nhưng không thắng: màu chỉ báo đủ mảnh; còn phải tới gần tâm cửa.
- Không nghe thấy âm: thử bấm **Bật âm** trước. Không giải quyết bằng cách phát vô hạn từ loop.
- Không lưu được kỷ lục: thử kiểm tra chính sách lưu theo origin; không lấy kỷ lục của game khác.

## Bài tập

1. Thêm mảnh thứ tư và đo đường đi mới. Chỗ nào cần sửa HUD?
2. Thêm chế độ luyện tập không ghi kỷ lục. Hãy nêu chỗ chặn ghi.
3. Viết một test bảo đảm cửa không mở trận khi người chơi đi tới trước khi nhặt đủ mảnh.

## Lời giải tham khảo

1. Đổi một ô sàn thành `*`; HUD tự đọc `s.total`. Cập nhật test số mảnh và tuyến đi để chứng minh ô mới có thể tiếp cận.
2. Giữ một biến `practice` ở mức phiên chơi và bỏ lời gọi `Game.best(storage(), s.ticks)` khi gặp sự kiện `win` trong chế độ này. Không sửa luật thắng.
3. Tạo bản đồ nhỏ như `['#####','#SG*#','#####']`, đi từ S sang cửa bằng các tick cố định, rồi kiểm tra `s.won === false` khi mảnh vẫn còn. Chỉ sau khi đi tới mảnh và quay lại cửa mới cần kiểm tra thắng.

## Tóm tắt

Game nhỏ này nối các quyết định đã học: vị trí dùng thời gian mô phỏng, sprite chỉ biểu diễn, tile quyết định vật cản, sự kiện tạo phản hồi, HUD và lưu trữ không thay đổi luật.
