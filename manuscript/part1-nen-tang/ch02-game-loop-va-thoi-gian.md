---
chapter: 2
title: "Game loop và thời gian"
summary: "Tách input, mô phỏng và vẽ; đo tốc độ ở 30, 60 và 120 FPS."
---
# Chương 2. Game loop và thời gian

## Mục tiêu

Bạn sẽ chạy một demo điều khiển bằng phím, phân biệt số lần **vẽ** với số lần **cập nhật luật**, rồi chứng minh bằng test rằng tốc độ mô phỏng không tăng theo FPS.

## Trước hết: khung hình, FPS và nhịp đổi tư thế

Chương 1 gọi **khung hình (frame)** là một lần game tạo hình của cả cảnh. **FPS** là số khung hình mỗi giây: 60 FPS nghĩa là game tạo khoảng 60 khung trong một giây ở ví dụ này. FPS không tự nói nhân vật đi nhanh bao nhiêu, và cũng không phải số ảnh tư thế trong sprite sheet.

Ví dụ: nhân vật có bốn tư thế chạy, đổi tư thế 10 lần mỗi giây, còn game vẽ 60 khung mỗi giây. Trung bình một tư thế xuất hiện trong sáu khung của cả màn. Trong sáu khung đó, **cùng một tư thế** vẫn có thể được vẽ ở sáu vị trí khác nhau. Vì vậy hãy hỏi riêng: mỗi giây game vẽ bao nhiêu lần, hình nhân vật đổi tư thế bao nhiêu lần và nhân vật đi bao xa. Ba con số không cần bằng nhau.

## Câu chuyện: sao máy nhanh chạy nhanh hơn?

Mai đi 2 pixel mỗi lần vẽ. Trên máy vẽ 30 lần mỗi giây, nhân vật đi 60 pixel; trên máy vẽ 120 lần, nhân vật đi 240 pixel. Người chơi không được lợi thế chỉ vì màn hình nhanh hơn. Vấn đề là “2 pixel mỗi khung” trộn luật chơi với lịch vẽ.

## Kiến thức: ba việc khác nhau

1. **Input:** đọc phím hoặc mẫu đầu vào hiện tại.
2. **Update:** áp dụng luật trong một bước thời gian. Dùng vận tốc pixel/giây × số giây, không cộng một số pixel cố định mỗi lần vẽ.
3. **Render:** vẽ trạng thái mới nhất; không tặng điểm hay trừ máu trong hàm vẽ.

{{fig:input-update-render}}

### Delta time và bước cố định

Đồng hồ của trình duyệt cấp timestamp bằng **mili giây**. Chia cho 1.000 để ra giây. Với 120 px/s và bước 1/60 s, mỗi bước mô phỏng đi 2 px. Nếu trình duyệt chỉ vẽ ở 30 FPS, một lần vẽ có thể có hai bước; ở 120 FPS, có lần vẽ mà chưa cần bước mới. Demo giữ phần thời gian dư trong một bộ tích lũy thay vì bỏ đi. Dùng bước cố định giúp luật dễ kiểm thử; nó không tự bảo đảm game multiplayer đồng bộ tuyệt đối.

## Game loop và game thread có giống nhau không?

**Game loop** là cách tổ chức các việc lặp lại: lấy input, cập nhật trạng thái, gửi việc vẽ. **Game thread** là tên gọi thông dụng cho luồng thực thi phụ trách phần lớn logic game trong một kiến trúc cụ thể. Loop trả lời “việc gì lặp lại?”; thread trả lời “việc đó chạy ở đâu?”. Có loop không đồng nghĩa phải tạo thread mới; cách gọi và trách nhiệm chính xác còn tùy engine.

Trong demo Canvas này, trình duyệt gọi hàm `frame` theo lịch `requestAnimationFrame` trên luồng chính của trang. Hàm trả quyền lại sau mỗi lượt để trình duyệt xử lý đầu vào và công việc khác. Nếu đặt một vòng `while (true)` dài và không nhường quyền tại đây, trang có thể mất phản hồi; đó không phải cách làm loop của demo. Trong game cài đặt dùng engine, engine thường có sẵn vòng đời; code của ta được gọi vào các bước như update hoặc bước vật lý, và engine có thể phân việc render, âm thanh hay tải tài sản sang luồng khác. Chưa cần tự chia luồng ở bài này. Khi game bắt đầu giật, cũng đừng vội thêm thread: trước tiên xác định phần nào đang chiếm thời gian.

## Ví dụ chạy được: mở và nhìn từng bước

1. Tải thư mục `code/chapter-02/` từ repo. Mở `index.html` bằng trình duyệt desktop; không cần cài Unity, web server hay thư viện.
2. Giữ → hoặc D. Ô vuông dịch sang phải; thả ra thì dừng. Giữ ← hoặc A để quay lại. Nó không vượt khỏi mép sân.
3. Chuyển sang tab khác rồi quay lại. Demo làm trống phím khi mất focus và giới hạn khoảng thời gian được bù, nên không lao qua sân để bù cả thời gian bỏ tab.
4. Nếu có Node.js, ở thư mục gốc chạy `node --test code/chapter-02/loop.test.cjs`. Bài test mô phỏng một giây ở 30, 60 và 120 lần vẽ; cả ba đi 120 pixel khi giữ phải và chưa chạm biên.

Mô phỏng và bộ tích lũy là một file dùng chung với bài test, không phải bản code minh họa khác:

{{code:chapter-02/loop.js}}

Trong `index.html`, `requestAnimationFrame(frame)` hẹn lần vẽ tiếp theo. Hàm vẽ chỉ đọc `state.x`. Giữ logic trong `loop.js` nên Node có thể test mà không cần vẽ Canvas. Đây mới là bài tập vòng lặp, chưa phải mini-game hoàn chỉnh của chương 4.

## Góc chuyên sâu: khi nào cần nội suy?

Demo vẽ trực tiếp trạng thái mới nhất. Màn hình nhanh hơn bước mô phỏng có thể thấy hai khung đứng cùng vị trí dù tốc độ tổng thể đúng. Nội suy giữa hai trạng thái giúp chuyển động nhìn mượt hơn, nhưng không được dùng vị trí nội suy để tính thắng/thua. Chỉ thêm nội suy sau khi bạn đã hiểu và test được luật gốc.

## Lỗi thường gặp

- **Không đổi mili giây sang giây:** nhân vật bay khỏi khung gần như ngay lập tức.
- **Quên reset input khi cửa sổ mất focus:** sự kiện nhả phím đến ứng dụng khác và nhân vật tưởng phím vẫn đang giữ.
- **Bù hết một lần treo dài:** quá nhiều bước dồn vào một khung, có thể làm khung sau lại chậm. Demo bỏ bớt thời gian dài thay vì cố đuổi.
- **Thử tốc độ khi sát mép:** cả ba cấu hình có thể cùng dừng ở biên dù mô phỏng sai. Test trong khoảng trống trước, rồi test biên riêng.

## Bài tập và lời giải tham khảo

Đổi vận tốc thành 180 px/s. Nếu giữ phải trong nửa giây và không chạm biên, nhân vật phải đi 90 px ở cả ba tốc độ vẽ. Thêm ca giữ trái và phải cùng lúc: với cách cộng trục trong demo, hai hướng triệt tiêu, vị trí không đổi. Sau đó thử giới hạn chiều ngang nhỏ hơn để chắc rằng test tốc độ và test biên đang kiểm hai điều khác nhau.

## Tóm tắt

Lấy input, chạy luật bằng thời gian mô phỏng và vẽ kết quả. Khi tách ba khâu, bạn kiểm được chuyển động chỉ bằng đầu vào, đồng hồ và trạng thái.
