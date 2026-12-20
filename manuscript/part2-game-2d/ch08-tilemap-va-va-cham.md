---
chapter: 8
title: "Tilemap và va chạm với tường"
summary: "Đọc một bản đồ ký tự, đổi pixel sang ô và chặn riêng hai trục."
---
# Chương 8. Tilemap và va chạm với tường

## Mục tiêu

Đọc một sân từ mảng ký tự, biến tọa độ hợp lệ thành vị trí theo pixel, và chặn nhân vật chuyển sang ô tường mà vẫn cho trượt dọc tường.

## Bắt đầu bằng lưới

Mai cần một mê cung nhỏ nhưng chưa cần trình biên tập bản đồ. Dùng một ký tự cho mỗi ô: `#` tường, `.` sàn, `S` điểm xuất phát, `*` vật nhặt, `G` cửa. Tất cả hàng phải dài bằng nhau, và phải có đúng một điểm xuất phát và một cửa. Ký tự `*` chứa vị trí ban đầu; khi nhặt, vật bị xóa khỏi danh sách trạng thái, còn bản đồ gốc không đổi. **Tilemap** ở đây là lưới dữ liệu; đồ họa tường có thể đổi mà bản đồ vẫn chơi được.

{{fig:c08-hop-va-o}}

## Tọa độ ô và tọa độ thế giới

Với ô 32 px, điểm x = 67 nằm ở cột `floor(67 / 32) = 2`. Tâm ô cột 2 là `(2 + 0,5) × 32 = 80`. Trục y tính tương tự; gốc Canvas ở trái trên, y tăng xuống. Thử lưới 12 cột, 8 hàng: vùng chơi có kích thước 384 × 256 px. Một canvas có thể được phóng CSS, nhưng mỗi ô trong mô phỏng vẫn rộng 32 px.

## Hộp chạm phải nhìn hơn một ô

Nếu chỉ xét ô ở tâm, nhân vật có thể lấn nửa người vào tường. Dùng hộp chữ nhật song song với các trục, thường gọi là AABB. Trong demo hộp vuông có nửa cạnh 9 px. Mở rộng từ điểm tâm theo x và y, rồi duyệt các ô có thể bị hộp chạm. Chọn quy ước **đụng đúng cạnh không phải chồng lấn**: mép trái/trên được tính còn mép phải/dưới không tính, tức chứa đầu gần và không chứa đầu xa.

```js file=code/chapter-09/game.js
const left = Math.floor((x - R) / TILE);
const right = Math.floor((x + R - .001) / TILE);
const top = Math.floor((y - R) / TILE);
const bottom = Math.floor((y + R - .001) / TILE);
for (let row = top; row <= bottom; row++)
  for (let col = left; col <= right; col++)
    if (wall(s, col, row)) return true;
```

Giá trị 0,001 là khoảng bù biên nhỏ phù hợp kích thước pixel của demo, không phải hằng số áp dụng cho mọi mô phỏng. Ngoài bản đồ được coi là đặc. Nếu x bị chặn nhưng y không, ta vẫn đi theo y; đó là cách trượt dọc bề mặt. Với góc hẹp, thứ tự x rồi y có thể tạo thiên hướng; ở tốc độ cao có thể xuyên tường nếu chỉ kiểm tra đích. Trong bài, mỗi tick đi tối đa 2,4 px, ít hơn độ dày một ô tường. Leo dốc, vật thể chuyển động nhanh và nền tảng di động đòi hỏi kỹ thuật khác như chia bước hoặc quét hộp theo đường đi.

## Vùng kích hoạt và camera

**Vùng kích hoạt (trigger)** báo đã bước vào hay tới gần một nơi, nhưng không phải vật cản. Tường trả lời “có đi qua không”; mảnh sáng trả lời “đã đủ gần để nhặt chưa”; cửa trả lời “đã tới nơi và đủ mảnh chưa”. Trong demo, hai câu sau dùng khoảng cách tâm < 16 px, không dùng phép xét hộp với tường.

**Camera** là cửa sổ nhìn thế giới. Nếu bản đồ rộng hơn màn, dịch camera theo nhân vật và giới hạn ở biên; vẽ tại `xMàn = xThếGiới - xCamera`, y xử lý tương tự. Nhân vật x = 180, camera x = 64 thì hình hiện ở x = 116 nhưng xét va chạm vẫn dùng x = 180. HUD dùng tọa độ màn hình nên không trượt. Trong bài này mọi ô vừa Canvas, nên không cần đổi camera.

{{fig:c08-camera}}

## Thực hành với sân

1. Mở `code/chapter-09/game.js`, tìm `MAP`. Chép nó ra bản thử trước khi sửa.
2. Đổi một dấu `.` gần đường đi thành `#`. Không thay đổi số ký tự trong hàng.
3. Mở `index.html`, đi về ô vừa bị chặn. Thử giữ hai hướng theo đường chéo: nếu một trục còn trống, nhân vật vẫn đi dọc tường.
4. Chạy `node --test code/chapter-09/game.test.cjs` trên bản gốc; đường thử tích hợp trong test dựa trên hình dạng bản đồ ban đầu. Nếu sửa bản đồ, cập nhật tuyến kiểm thử có chủ ý.

## Lỗi thường gặp

- Dùng `round` thay vì `floor`: chuyển ô sớm ở giữa ô.
- Trộn tọa độ CSS với tọa độ thế giới: va chạm lệch khi đổi cỡ canvas.
- Chặn chỉ người, không chặn phím; đây là hành vi đúng. Luật từ chối vị trí mới, nhưng trạng thái phím vẫn đúng.

## Bài tập

1. Điểm x = 64 thuộc cột nào, và nếu đó là mép phải **không gồm** của hộp thì hộp kết thúc ở cột nào?
2. Với tốc độ 3.600 px/s và 60 tick/s, vì sao kiểm tra vị trí đích có thể không đủ?

## Lời giải tham khảo

1. Tọa độ điểm 64 thuộc cột 2; hộp kết thúc ngay trước 64 nên ô cuối là cột 1.
2. Một tick đi 60 px. Cho tường chiếm X từ 96 đến 128, nhân vật rộng 18 px, và tâm ở (85, 48). Cần vượt ít nhất 9 + 32 + 9 = 50 px để cả hộp qua khỏi tường. Tâm nhảy thẳng tới (145, 48) trông hợp lệ ở điểm cuối; tại (115, 48), hộp lại chạm tường. Ca Node trong chương 9 kiểm cả ba vị trí. Chia chuyển động thành bước nhỏ hơn hoặc dùng phép kiểm va chạm suốt đường đi.

## Tóm tắt

Lưới giúp đọc được dữ liệu. Hộp va chạm giúp không xuyên cạnh. Thử riêng x và y giúp trượt thay vì khóa cả hai hướng.
