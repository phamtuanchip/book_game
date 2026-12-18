---
chapter: 1
title: "Một game là gì?"
summary: "Biến một hình vuông biết chạy thành một trò có luật, mục tiêu và phản hồi."
---
# Chương 1. Một game là gì?

## Mục tiêu

Sau chương này, bạn viết được bản thiết kế một trang cho một game nhỏ, mô tả được vòng chơi cốt lõi và phân biệt thứ **game biết** với thứ **người chơi nhìn thấy**. Bạn chỉ cần biết biến, hàm và điều kiện; chưa cần vẽ giỏi hay cài engine.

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
