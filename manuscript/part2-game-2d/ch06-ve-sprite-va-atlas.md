---
chapter: 6
title: "Vẽ sprite và đóng gói ảnh tư thế"
summary: "Tự tạo sprite máy nhỏ, cắt atlas và đặt chung một mốc chân."
---
# Chương 6. Vẽ sprite và đóng gói ảnh tư thế

## Mục tiêu

Tạo một ảnh nguồn ba ô và vẽ đúng ô thứ hai lên Canvas. Sau đó lật nhân vật mà không để hình lệch khỏi vị trí luật chơi.

## Câu chuyện: nhân vật đang đi hay đang giật?

Mai vẽ một ảnh đứng, hai ảnh bước. Khi đổi ảnh, thân máy nhảy sang trái dù vận tốc bằng 0. Các hình có chiều rộng khác nhau, còn Mai dùng góc của từng ảnh làm mốc. Ta cần một điểm chung. **Mốc neo (anchor)** là điểm trong ảnh được đặt vào tọa độ của nhân vật, chẳng hạn giữa hai chân. Cắt ảnh để bớt khoảng trong suốt không được làm mất thông tin về mốc này.

## Ảnh nguồn của bài

Một **atlas** là ảnh lớn chứa nhiều ảnh con; khi ảnh con là các tư thế của một hoặc nhiều đối tượng, cách đóng gói này cũng thường gọi sprite sheet. Bài dùng ba ô 24 × 24 nối ngang thành ảnh SVG 72 × 24: đứng, bước trái, bước phải. Hai tư thế bước đổi chân; thân, mắt và vùng ảnh nguồn không đổi. Mọi hình và màu được vẽ riêng cho demo, không trích hình game khác.

{{fig:c06-atlas-va-neo}}

| Giá trị | Chọn trong bài | Nếu thay |
| --- | --- | --- |
| Kích thước ô | 24 × 24 | Cập nhật cả ảnh nguồn lẫn hình chữ nhật nguồn |
| Tư thế đánh số | 0, 1, 2 | Kiểm tra ô tương ứng trước khi viết nhịp |
| Mốc neo | (12, 12) so với góc trái trên của ô | Sửa hình chữ nhật đích; không sửa vận tốc để bù ảnh |
| Hộp chạm | Nửa cạnh 9 px, tâm bằng vị trí luật | Tách khỏi kích thước vẽ để clipping không đổi hitbox |

Bản PNG trong repo là `code/chapter-09/robot.png`, xuất từ chính SVG, ba ô 24 × 24 px và giữ alpha. Dùng PNG này khi qua Unity; khi dùng sprite sheet, một ô là một dáng, không kéo cả tấm vào làm nhân vật.

## Thực hành từ file có sẵn

1. Dùng trình soạn thảo chữ mở `code/chapter-09/robot.svg`. SVG là văn bản mô tả hình. Tìm `width="72"`, `height="24"` và `viewBox="0 0 72 24"`. Các nhóm tiếp theo được dịch 24 và 48 pixel. Không cần cài trình vẽ ảnh.
2. Mở cùng file SVG trong Chrome hoặc Edge để xem ba ô. Đếm khung từ trái sang: 0, 1, 2. Đây là kết quả mong đợi từ mã nguồn, không phải ảnh chụp giao diện một công cụ vẽ.
3. Mở `index.html` của demo chương 9, nhấn **Bắt đầu** và thử hai hướng. Nếu thay màu `#57ead2` trong bản sao, tải lại HTML và kiểm tra thân đổi màu ở cả ba ô. Quay lại bằng cách hoàn tác màu hoặc dùng file mẫu nguyên bản.
4. Khi sửa nhiều hình, vẽ một đường phụ ở mốc chân trên bản làm việc, kiểm tra, rồi bỏ đường trước khi lưu atlas. Giữ một bản gốc chưa cắt nếu cần chỉnh lại độ rộng.

## Nếu dùng Krita: từ lớp vẽ tới PNG

Thay vì viết SVG, bạn có thể dựng mặt vẽ 72 × 24 trong suốt, canh ba tư thế vào ba dải 24 px, giữ cùng mốc ở giữa từng ô rồi xuất PNG. [Tài liệu PNG của Krita](https://docs.krita.org/en/general_concepts/file_formats/file_png.html) xác nhận định dạng giữ alpha, tức mức đục của mỗi điểm ảnh. Ca-rô báo nền trong suốt, không phải phần nền cần đưa vào game.

{{fig:c06-xuat-png}}

Tắt lớp nền đặc nếu có. Sau khi xuất `robot.png`, xem ảnh trên cả nền sáng và tối; vùng ngoài hình không được thành trắng. Trong bản sao của `view.js`, thay đường dẫn `robot.svg` bằng `robot.png` và tải lại. Nếu mất ảnh, kiểm tra kích thước và đường dẫn, hoặc quay lại SVG mẫu để khoanh lỗi. Sơ đồ này dựa trên tài liệu định dạng, chưa xác nhận tên menu hoặc phiên bản Krita bằng giao diện thật. Đường chạy đã kiểm thử dùng SVG đi kèm.

## Đọc đoạn vẽ

```js file=code/chapter-09/view.js
const p = s.player;
c.save();
c.translate(Math.round(p.x), Math.round(p.y));
c.scale(p.face, 1);
c.drawImage(art, Game.pose(p) * 24, 0, 24, 24, -12, -12, 24, 24);
c.restore();
```

Bốn số đầu sau ảnh là hình chữ nhật trên nguồn; bốn số cuối là hình chữ nhật đích. Dịch bút vẽ tới tọa độ nhân vật trước, rồi lật quanh trục dọc tại mốc. Không để phép lật ảnh hưởng tường và HUD; vì vậy luôn phục hồi trạng thái Canvas. Demo còn kiểm tra đã tải ảnh và dùng hình vuông dự phòng nếu chưa tải.

## Góc chuyên sâu

Tạo atlas để giảm số ảnh cần tải và khả năng đổi nguồn khi vẽ; không giả định mọi engine tự tăng tốc. Texture nén, số lượt vẽ, bộ nhớ và nền tảng ảnh hưởng kết quả. Với ảnh điểm ảnh phóng to, thử tắt nội suy trên Canvas và dùng zoom nguyên; nếu HTML co giãn toàn bộ Canvas ở tỷ lệ lẻ, bạn vẫn có thể thấy làm mịn từ bước trình bày CSS.

## Lỗi thường gặp

- Chọn ô 2 với hoành độ 24; nếu đếm từ 0 thì phải là 48.
- Dùng tọa độ ảnh đã cắt như tọa độ vật; nhân vật nhảy khi đổi hình.
- Quên `restore()`; mọi hình vẽ tiếp theo đều bị lật.

## Bài tập

1. Thêm ô tư thế nhặt vật thứ tư. Tọa độ trái của ô là bao nhiêu, ảnh nguồn rộng bao nhiêu?
2. Vì sao giảm hitbox để hết rung không sửa được mốc ảnh?

## Lời giải tham khảo

1. Ô số 3 bắt đầu x = 72, chiều rộng mới là 96. Cần quyết định khi nào `pose` trả về 3, không thêm hình rồi hy vọng tự chạy.
2. Vật đang được luật đặt ở đúng điểm; chỉ phần nhìn lệch do ảnh. Sửa mốc đích hoặc dữ liệu anchor, không làm nhân vật đi được qua khe khác.

## Tóm tắt

Vẽ nhân vật từ ảnh nguồn và đặt nó bằng mốc ổn định. Ảnh, tư thế, vị trí và hộp va chạm là bốn dữ liệu riêng.
