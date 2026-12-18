---
chapter: 4
title: "Chơi được trước khi đẹp"
summary: "Dựng một trò né chướng ngại bằng Canvas, từ Bắt đầu đến thắng, thua và chơi lại."
---
# Chương 4. Chơi được trước khi đẹp

## Mục tiêu

Bạn sẽ mở một bản game chạy được bằng ba file, chơi trọn vòng rồi dùng test để trả lời câu hỏi “vì sao lại thắng hay thua?”. Không cần engine, server, tài khoản, ảnh hoặc âm thanh bên ngoài.

## Qua sân: Trạm đèn

Bạn điều khiển một ô vuông xanh. Đi sang phải, tránh các khối đỏ có vạch trắng, nhặt ba pin vàng rồi tới cửa thoát. Không chạm khối đỏ và đừng để đồng hồ 24 giây về 0. Cửa đổi trạng thái và hiện chữ MỞ khi đủ pin. Trận có ba khối cản chuyển động để bạn thử đổi đường ở hai trục; nếu đang tự làm từ số không, chỉ cần một khối cản và một cửa đã đủ chứng minh vòng chơi. Bản mẫu không có nhảy hay trọng lực.

Một mẫu vẽ đẹp nhưng không có cách thắng hay chơi lại chưa chứng minh được trò chơi. Ngược lại, một ô vuông đã có thể trả lời ba câu hỏi: Mình cần làm gì? Mình sai ở đâu? Mình có thể thử lại ra sao?

{{fig:c04-state-flow}}

### Chốt luật trước khi viết

| Tình huống | Luật của bản mẫu |
| --- | --- |
| Chưa bấm Bắt đầu | Đồng hồ và mô phỏng đứng yên |
| Chạm pin | Nhận pin một lần, pin biến mất |
| Thiếu pin mà tới cửa | Cửa khóa, tiếp tục chơi |
| Đủ pin và tới cửa | Thắng |
| Chạm khối đỏ | Thua ngay |
| Hết giờ mà chưa thắng | Thua, hiện lý do |
| Bấm Chơi lại hoặc R sau kết quả | Khởi tạo lại vị trí, pin, vật cản và đồng hồ |

Trong một bước, ta dịch nhân vật rồi kiểm chạm khối đỏ, nhặt pin, kiểm cửa, cuối cùng mới xét hết giờ. Vì vậy chạm nguy hiểm và cửa cùng bước thì thua; đủ điều kiện thoát trong chính bước đồng hồ về 0 thì thắng. Trò khác có thể chọn quy tắc khác, nhưng phải nói rõ trước khi kiểm thử.

## Mở và chơi

1. Lấy cả thư mục `code/chapter-04/`. Giữ ba file `index.html`, `game.js` và `play.js` cạnh nhau, sau đó mở `index.html` bằng trình duyệt có Canvas 2D. Hai file script cổ điển được nạp tương đối; không có yêu cầu mở một máy chủ.
2. Bấm **Bắt đầu**. Dùng WASD, các phím mũi tên hoặc các nút hướng dưới sân. Thử chạy chéo và nhìn đồng hồ đứng tại góc sân dù bản đồ cuộn.
3. Tới cửa khi thiếu pin, rồi tìm đủ ba pin. Một tuyến gợi ý: từ pin đầu lách xuống vùng có pin thứ hai, đi ngang vùng thấp tới pin thứ ba, vòng dưới khối đỏ gần cửa rồi đi lên.
4. Chủ động thử một lần chạm khối đỏ và một lần đứng yên tới khi hết giờ; xem hai thông báo thua khác nhau. Sau kết quả, bấm **Chơi lại** hoặc R.

## Tách trang, luật và trình điều khiển

- `index.html`: trang chứa Canvas, hướng dẫn, bộ đếm và nút. Có nhãn cho nút và thông báo kết quả bằng chữ. Sân chưa phải game có thể chơi đầy đủ bằng trình đọc màn hình: điều hướng và né chướng ngại vẫn dựa vào hình.
- `game.js`: luật, dữ liệu và các phép tính camera. Cùng một file được dùng bởi trình duyệt và Node.
- `play.js`: nhận phím và thao tác chạm; đưa trạng thái đầu vào vào các bước mô phỏng; chuyển thế giới sang Canvas; cập nhật chữ trong HUD. Thả, hủy thao tác chạm hoặc mất focus sẽ không giữ phím kẹt. Khi tab bị ẩn, mẫu ngừng chạy bước mô phỏng.

{{code:chapter-04/game.js}}

Mỗi vật ở ví dụ dùng một hình chữ nhật thẳng trục: x và y là góc trên trái, w và h là kích thước. Hai hình chồng lên nhau khi chúng giao nhau trên cả hai trục. Các dấu nhỏ hơn/lớn hơn nghiêm ngặt trong `overlap` cho phép hai cạnh chỉ vừa chạm mà không tính là chồng. Kiểm tra này nhìn vị trí tại cuối bước, không tính đường quét liên tục; vật quá nhanh có thể nhảy qua một vật mỏng giữa hai bước. Chương về va chạm sẽ quay lại vấn đề đó.

Trong frame, `createClock()` nhận mili giây, chuyển sang giây và chạy các bước 1/60 giây. Hình được vẽ từ trạng thái sau cập nhật. Bộ đếm viết ở HTML; chữ “CỬA THOÁT” nằm trong thế giới nên cuộn cùng cửa. Đây là hai loại chữ vào hai nơi khác nhau, không phải hai kiểu font.

## Chứng minh trước khi thêm hình đẹp

Ở thư mục gốc, chạy:

~~~bash
node --test code/chapter-04/game.test.cjs
~~~

Các ca kiểm phép đổi tọa độ, giới hạn camera, chuẩn hóa đường chéo, quãng đường sau một giây ở 30/60/120 FPS, khóa cửa, nhặt một lần, thắng/thua và tạo ván mới. Một ca còn điều khiển ô vuông bằng các hướng qua từng bước để tới cửa thật, không gán thẳng nó qua các chướng ngại. CLI không đảm bảo Canvas vẽ đúng hoặc nút chạm hoạt động trên mọi máy. Dùng các bước ở mục “Mở và chơi” để tự kiểm phần nhìn và điều khiển.

## Bài tập và lời giải tham khảo

1. **Làm bản tối thiểu:** giữ một pin và một khối cản. Trong `game.js` giữ lại một phần tử của mảng pin và của hàm `hazards`. Trong `play.js` thay mẫu số cứng `/3` và câu hướng dẫn bằng `s.batteries.length`, cập nhật hướng dẫn HTML; sửa test tuyến đường phù hợp. Điều kiện mở cửa đã dùng số pin thực tế.
2. **Cho cửa phát tín hiệu:** khi đủ pin, vẫn giữ chữ MỞ, thêm hai vạch sáng hai bên cửa. Chỉ thêm lệnh vẽ vào `play.js` để không vô tình thay luật thắng.
3. **Sửa một ca kiểm thiếu:** đổi quy tắc để hết giờ luôn thua, kể cả cùng bước thoát. Chuyển kiểm hết giờ lên trước kiểm cửa, rồi đặt nhân vật ở cửa, đủ pin, ngay trước bước hết giờ trong một test mới. Test đó phải trả về `lost`; đổi thứ tự luật lại phải làm test đỏ.

## Tóm tắt

Chốt luật đủ nhỏ để chạy, cho người chơi thấy kết quả và thử lại, rồi mới đầu tư sprite. Khi đổi cách vẽ mà test luật không đổi, biết mình đã tách đúng hai việc.
