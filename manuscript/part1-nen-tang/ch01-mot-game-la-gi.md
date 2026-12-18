---
chapter: 1
title: "Một game là gì?"
summary: "Biến một hình vuông biết chạy thành một trò có luật, mục tiêu và phản hồi."
---
# Chương 1. Một game là gì?

## Mục tiêu

Sau chương này, bạn viết được bản thiết kế một trang cho một game nhỏ, mô tả được vòng chơi cốt lõi và phân biệt thứ **game biết** với thứ **người chơi nhìn thấy**. Bạn chỉ cần biết biến, hàm và điều kiện; chưa cần vẽ giỏi hay cài engine.

## Ba cách gọi một game

- **Theo hình thức hoặc nền tảng:** trò chơi bàn (board game); game web; game cài trên điện thoại, máy tính hoặc console.
- **Theo cách dựng:** 2D; 2.5D (ví dụ sprite 2D trong sân 3D); 3D.
- **Theo cách chơi:** hành động, đối kháng, bắn súng, đi cảnh, phiêu lưu, nhập vai, giải đố, chiến thuật, chiến lược, mô phỏng, xây dựng và quản lý, đua xe, thể thao, sinh tồn, nhịp điệu, thẻ bài.

Ví dụ: một game có thể vừa chạy trên web, vừa dựng 2D, vừa thuộc thể loại đối kháng.
## Nhìn trước: một màn chơi được ghép từ gì?

Tưởng tượng một màn game điện thoại phím bấm: nền là sân gạch, ở giữa có nhân vật chạy, góc trên có điểm. Tạm dừng và chụp **toàn bộ hình mà game vừa vẽ tại thời điểm đó**. Đó là cách hình dung một **khung hình của game** (frame). Ở khung kế tiếp, nền có thể giữ nguyên, nhân vật tiến thêm một chút và điểm chưa đổi.

- **Pixel** là một điểm ảnh. Ví dụ một ô ảnh 16 × 16 có 256 điểm ảnh; không phải điểm nào cũng cần có màu nhìn thấy. Vùng trong suốt cho phép thấy sân phía sau nhân vật.
- **Sprite** là hình 2D hoặc đối tượng hình ảnh 2D mà game vẽ riêng trong cảnh, chẳng hạn nhân vật, đồng xu hoặc viên đạn. Hãy tưởng tượng một miếng hình dán đặt trên tấm nền. Một sprite có thể chỉ có một ảnh hoặc có nhiều tư thế để tạo chuyển động.
- **Khung hình của hoạt ảnh sprite** là một ảnh tư thế của riêng đối tượng: chân trái trước, hai chân giữa, rồi chân phải trước. Chỉ đây mới là “ảnh chụp một tư thế”. Nó không phải ảnh chụp cả màn game.
- **Sprite sheet** gom nhiều ảnh nhỏ vào một tệp, giống một tờ tem. Game chọn ô cần vẽ; trong cùng một khung màn hình, nó có thể lấy một ô cho nhân vật chính và một ô khác cho đối thủ. Không bắt buộc mỗi lần màn hình vẽ lại phải đổi tư thế.

{{fig:frame-va-sprite}}

Một bài J2ME thời điện thoại phím bấm có thể bắt đầu bằng việc vẽ nền, chọn một ô ảnh nhân vật và đặt nó lên màn hình. Ta lấy lại cách học đó, nhưng bài thực hành đầu chỉ dùng Canvas trên web. Các API J2ME cụ thể sẽ xuất hiện sau khi đã hiểu màn hình được tạo ra thế nào.

## Ba câu hỏi khác nhau: chạy ở đâu, nhìn ra sao, chơi thế nào?

| Nấc học | Chạy ở đâu? | Game nhìn và chơi thế nào? |
| --- | --- | --- |
| Game web 2D đơn giản | Mở bằng trình duyệt, chưa cài engine. | Hình phẳng, đi theo hai trục; học vẽ, nút bấm và vòng chơi. |
| Game 2D dạng ứng dụng | Đóng gói để cài trên máy tính hoặc điện thoại; có thể dùng chính game web trong WebView. | Vẫn có thể là game 2D cũ; học thêm đóng gói, điều khiển chạm, lưu và kiểm thử trên thiết bị. |
| Game 2.5D | Có thể là web hoặc ứng dụng. | Ví dụ lấy sân và camera 3D để tạo chiều sâu nhưng võ sĩ vẫn đánh trên một mặt phẳng. |
| Game 3D | Có thể là web hoặc ứng dụng. | Ví dụ dựng nhân vật và sân thành mô hình có chiều sâu; camera có thể quan sát từ nhiều góc. Tự do di chuyển tới đâu vẫn do luật chơi quyết định. |

Đây là **thứ tự học**, không phải bốn loại loại trừ nhau. Game 2D có thể chạy trong engine; game 3D cũng có thể chạy trên web. Cài thành app không tự biến game thành 3D. Chương 2 vẫn dùng đúng sân phẳng ở nấc đầu.

## Câu chuyện: hình vuông chạy được, sao vẫn chưa vui?

Mai làm một hình vuông dịch trái phải khi bấm phím. Chạy rất mượt, nhưng người chơi hỏi: “Rồi làm gì nữa?” Cô đặt một chướng ngại giữa đường, thêm vạch đích và cho phép thử lại ngay nếu chạm vật cản. Chỉ ba thay đổi, nhưng người chơi bắt đầu thử đường khác thay vì nhìn hình vuông chạy qua lại. Thứ tạo nên trò chơi ở đây không phải hình vẽ đẹp mà là **lựa chọn có hậu quả**.

## Kiến thức: năm câu hỏi trước khi code

| Câu hỏi | Trong game “Qua sân” |
| --- | --- |
| Người chơi muốn gì? | Đưa nhân vật từ bên trái màn hình tới vạch đích. |
| Họ làm được gì? | Đi trái/phải và dừng để canh thời điểm. |
| Luật nào tạo ra thử thách? | Chạm chướng ngại thì mất lượt; chạm đích khi chưa thua thì thắng. |
| Họ biết chuyện gì vừa xảy ra bằng cách nào? | Nhân vật dừng, HUD hiện trạng thái và giải thích lý do. |
| Có thể chơi lại ngay không? | Bấm Chơi lại, trở về vạch xuất phát. |

**Vòng chơi cốt lõi** là chuỗi quan sát → quyết định → hành động → nhận phản hồi, lặp tới khi thắng hoặc thua. Nó là nhịp từ phía người chơi. **Game loop** ở chương sau là vòng kỹ thuật của chương trình; nó vẫn chạy ngay cả khi người chơi đứng yên. Đừng dùng hai từ như thể chúng chỉ cùng một thứ.

{{fig:vong-choi}}

### Giữ luật tách khỏi hình vẽ

- **Input:** phím phải đang được giữ hay không? Đây là tín hiệu, chưa phải quyết định được phép đi.
- **Trạng thái:** nhân vật ở đâu, còn lượt không, trận đang chơi hay đã kết thúc? Đây là dữ liệu.
- **Luật:** nếu trạng thái là đang chơi, áp dụng đầu vào rồi giải quyết va chạm. Nếu đồng thời chạm đích và chướng ngại, bản ví dụ này ưu tiên xử lý va chạm trước.
- **Trình bày:** Canvas vẽ vị trí và chữ thắng/thua. Đổi màu hoặc thay hình vuông bằng sprite không được đổi kết quả trận.

## Ví dụ: chơi bằng giấy trước

Kẻ một hàng 8 ô, đặt đồng xu ở ô 1, chướng ngại ở ô 4, đích ở ô 8. Mỗi lượt dịch đồng xu một ô hoặc đứng yên, và cho chướng ngại luân phiên chiếm ô 4 hoặc ô 5 mỗi lượt. Cập nhật cả hai, rồi mới xét có chung ô hay không. Tự thử chạy thẳng một lần và thử chờ một lượt. Nếu không có đường để né với cách đặt ô hiện tại, hãy thêm hàng thứ hai hoặc chỗ né. Mục đích là nhìn ra luật nào làm game có lựa chọn, không phải cố làm prototype giấy trông như bản phát hành.

## Góc chuyên sâu: đổi một biến mỗi lần

Muốn giảm độ khó, thử giảm tốc vật cản trước. Đừng đồng thời tăng máu, giãn đường và giảm tốc, vì sau đó bạn không biết thay đổi nào tạo hiệu quả. Ghi ai thử, họ hiểu luật lúc nào, họ thua vì quyết định gì và lỗi nào đến từ điều khiển. Không xem vài lượt thử là kết luận thống kê.

## Lỗi thường gặp

- **Chỉ ghi “game phải vui”:** đổi thành hành vi quan sát được, như người chơi hiểu vì sao thua và biết họ có thể thử cách khác.
- **Vào dự án là tìm asset trước:** dùng hình khối để kiểm luật; thêm art khi vòng chơi đã đọc được.
- **Vẽ chữ thắng rồi mới tính thắng:** xác định kết quả trong trạng thái trước, để UI chỉ hiển thị nó.

## Bài tập và lời giải tham khảo

Thêm checkpoint giữa đường. Viết rõ khi thua bắt đầu ở đâu và nút Chơi mới có giữ checkpoint không. **Một đáp án:** chỉ mở checkpoint khi người chơi chạm cột; thua thì quay về checkpoint gần nhất, Chơi mới thì xóa checkpoint. Ca kiểm: thua trước cột, thua sau cột, chơi mới sau khi đã mở cột.

## Tóm tắt

Game nhỏ cần mục tiêu, lựa chọn, luật, phản hồi và cách thử lại. Bạn đã có bản thiết kế đủ cụ thể để viết vòng lặp và kiểm thử mà không cần engine.
