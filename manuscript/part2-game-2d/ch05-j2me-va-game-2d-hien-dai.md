---
chapter: 5
title: "Từ game điện thoại phím bấm tới 2D hiện đại"
summary: "Dùng một hệ API mobile lịch sử để nhìn lại khung hình, lớp, ô và camera."
---
# Chương 5. Từ game điện thoại phím bấm tới 2D hiện đại

## Mục tiêu

Bạn sẽ lấy ví dụ một nhân vật đi từ trái sang phải, chỉ ra bốn việc cần có để vẽ nó lên một màn hình nhỏ, rồi giải thích Java ME đã gom các việc ấy thành API như thế nào. Không cần cài bộ công cụ cũ để học được mô hình này.

## Câu chuyện: cả sân rộng hơn màn hình

Mai muốn làm sân có hàng rào, cây và nhân vật. Nếu vẽ tất cả vào một tấm và mỗi lần quay mặt lại làm một tấm mới, cùng một số hình bị chép đi chép lại. Mai thử tách chúng: vài hình bụi cỏ dùng nhiều lần, bốn tư thế nhân vật, và một khung cửa sổ chỉ cho thấy phần sân đang nhìn. Đây chính là những đối tượng cần đặt tên: **tile** là hình một ô lặp được; **sprite** là hình đối tượng có thể đặt, đổi tư thế hoặc lật; **lớp** là cách nhóm các phần hình trong thứ tự vẽ; **camera** hay vùng nhìn quyết định phần thế giới hiện lên màn hình.

## J2ME là gì, và không phải là gì?

Java 2 Micro Edition (J2ME; sau này thường gọi Java ME) là họ công nghệ Java cho các thiết bị tài nguyên hạn chế. Trong nhánh điện thoại thường được nhắc tới, **CLDC** là cấu hình nền cung cấp tập khả năng Java phù hợp thiết bị nhỏ; **MIDP** là hồ sơ bổ sung những khả năng ứng dụng như vòng đời MIDlet và giao diện. Không đồng nhất cả họ Java ME với riêng CLDC/MIDP. [Đặc tả MIDP 2.0, JSR 118](https://jcp.org/aboutJava/communityprocess/final/jsr118/) là mốc lịch sử của API dưới đây. Công nghệ sprite có trước J2ME; Java ME cung cấp một cách đóng gói khái niệm đã có, không phát minh sprite.

{{fig:c05-j2me-lop-nen}}

## Đọc khái niệm trước khi đọc tên lớp

| Việc phải làm | Trong MIDP 2.0 | Trong ví dụ Canvas của sách |
| --- | --- | --- |
| Biết nút đang được giữ, vẽ và đẩy hình ra màn | `GameCanvas`: `getKeyStates()`, `getGraphics()`, `flushGraphics()` | Giữ trạng thái phím; Canvas 2D; trình duyệt trình bày khung khi tới lịch |
| Vẽ nhân vật ở vị trí nhất định | `Sprite`: chọn frame, đặt vị trí, có phép lật/xoay | Tách ô từ atlas bằng `drawImage`; `save/translate/scale/restore` để lật |
| Dựng nền từ ô | `TiledLayer`: lưới ô sử dụng một ảnh nguồn | Mảng ký tự; mỗi ký tự xác định hình và quy tắc riêng |
| Chọn lớp thấy được và vùng nhìn | `LayerManager`: vẽ lớp theo thứ tự, lọc bằng vùng nhìn | Tự duyệt danh sách lớp và trừ tọa độ camera |

[API gói trò chơi MIDP 2.0 của Oracle](https://docs.oracle.com/javame/config/cldc/ref-impl/midp2.0/jsr118/javax/microedition/lcdui/game/package-summary.html) mô tả cả `Layer` (lớp trừu tượng chứa kích thước, vị trí và khả năng hiện/ẩn). Trong `TiledLayer`, chỉ số 0 biểu thị ô trống, còn tile tĩnh bắt đầu từ 1; đó là quy ước API, không phải quy tắc mọi tilemap hiện đại.

### Một lượt cập nhật

Đọc phím rồi quyết định vị trí; sau đó chọn tư thế dựa trên trạng thái và vẽ các lớp. Đổi frame của `Sprite` không tự di chuyển nhân vật. `GameCanvas.getKeyStates()` trả về cờ ghép bit, ví dụ kiểm tra hướng trái bằng toán tử AND bit; tài liệu quy định phím đã được nhấn kể từ lần đọc trước cũng có thể xuất hiện trong giá trị trả về, nên không suy ra từ nó hết mọi chi tiết thời điểm nhả phím. Đừng đồng nhất kết quả với đối tượng sự kiện của DOM.

### Giữ gì, bỏ gì khi chuyển sang web?

Giữ mô hình đối tượng và dữ liệu nhỏ; bỏ giả định thiết bị nào cũng có cụm phím, tốc độ vẽ và khả năng âm thanh giống nhau. Nếu một nền tảng không cấp giây đồng hồ theo mẫu đã dùng, tạo một lớp đổi đơn vị thay vì nhúng đơn vị vào luật. Canvas web không hứa gọi vẽ đều; chương 2 đã tách nhịp mỏng của thời gian mô phỏng khỏi lịch vẽ.

## Ví dụ đọc có thể kiểm tra

Theo thứ tự, mở tài liệu chính thức [GameCanvas](https://docs.oracle.com/javame/config/cldc/ref-impl/midp2.0/jsr118/javax/microedition/lcdui/game/GameCanvas.html) và tìm ba hàm ở bảng, sau đó mở [Sprite](https://docs.oracle.com/javame/config/cldc/ref-impl/midp2.0/jsr118/javax/microedition/lcdui/game/Sprite.html) và đối chiếu `setFrame` với chức năng đặt vị trí. Cuối cùng mở bản web ở chương 9, giữ phím sang phải, rồi thả phím: bạn cần nhìn ra vị trí và tư thế là hai giá trị khác nhau. Đây là hướng dẫn đọc nguồn và chạy demo web, không phải một bản MIDlet được xây hay kiểm thử trên giả lập.

## Lỗi thường gặp

- Gọi mọi điện thoại có trò Java là cùng một cấu hình thiết bị; tài nguyên và hỗ trợ từng máy vẫn có thể khác.
- Nhầm cờ phím với ký tự bàn phím; trò chơi cần ý định di chuyển, lớp thiết bị chuyển phím thật thành ý định ấy.
- Đổi thứ tự lớp và tưởng đã sửa luật va chạm; thứ tự vẽ chỉ giải quyết phần nhìn.

## Bài tập

1. Cho một lớp nền, nhân vật và màn hiển thị điểm; giả sử đổi camera. Lớp nào động theo camera?
2. Từ ba thao tác “xét va chạm tường”, “đổi tư thế” và “đẩy khung hình ra màn”, thao tác nào quyết định vị trí?

## Lời giải tham khảo

1. Nền và nhân vật nếu dùng tọa độ thế giới; điểm số dùng tọa độ màn, nên đứng yên. Một nền xa có thể dịch chậm hơn nếu ta chủ động thêm hiệu ứng nhiều lớp.
2. Xét va chạm và áp dụng luật di chuyển quyết định vị trí. Hai thao tác còn lại biểu diễn quyết định đó.

## Tóm tắt

Học từ J2ME không phải học thuộc tên lớp. Học cách tách phím, luật, hình đối tượng, nền, vùng nhìn và lịch vẽ.
