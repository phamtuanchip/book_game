---
chapter: 22
title: "Kiểm thử, hiệu năng và phát hành"
summary: "Mang Qua sân ra khỏi Editor, kiểm bản đóng gói và bàn giao một bản người khác chơi được."
---
# Chương 22. Kiểm thử, hiệu năng và phát hành

## Mục tiêu

Bạn đã làm được một game có thể đi từ lúc mở màn đến lúc thắng rồi chơi lại. Giờ hãy chọn một đích phát hành, đóng gói, chạy đúng bản mà người khác nhận được và viết bằng chứng ngắn về những gì đã kiểm. Đây là bài kiểm cho **một bản cụ thể**, không phải lời cam kết mọi thiết bị đều chạy tốt.

## Câu chuyện: nút Chơi lại chỉ hoạt động trong Editor

Mai mở Qua sân trong Editor, lấy đủ ba món, qua cổng rồi bấm Chơi lại. Mọi thứ đúng. Bạn cô tải bản đóng gói, thắng ván đầu nhưng nút Chơi lại đưa tới màn đen. Cuối cùng họ phát hiện cảnh dùng để khởi động lại không nằm trong danh sách cảnh của bản đóng gói. Cú bấm không sai; thứ họ phát hành khác thứ họ dùng để test.

**Bài học:** Editor là xưởng. Bản đóng gói là món đồ rời xưởng. Phải kiểm ở cửa mà người dùng thực sự bước vào.

## Bước 1. Chốt đích và đường đi phải chạy được

Chọn **một** đích đầu tiên, chẳng hạn web desktop hoặc Windows. Đừng gộp trình duyệt, Windows, Android và cửa hàng vào cùng một lượt nghiệm thu. Với web, đối chiếu bản chạy tại URL thật, không chỉ file đang mở ở máy dev. Với Windows, chạy gói hoàn chỉnh ở thư mục mới, không lấy mỗi file EXE. Với Android là phần mở rộng: kiểm cài mới và cập nhật bằng đúng loại gói và cấu hình ký dành cho kênh phát hành, không đưa khóa vào repo.

| Ca chơi tay | Cách làm | Kết quả chấp nhận |
| --- | --- | --- |
| Khởi động sạch | Mở bản đóng gói như người mới, chưa có tiến độ | Vào màn chơi, biết cách di chuyển và điều kiện thắng |
| Cổng chưa mở | Đi thẳng tới cổng khi chưa đủ ba vật phẩm | Không thắng; báo thiếu gì |
| Đi đủ vòng | Nhặt đủ ba, đi qua cổng | Đúng ba vật phẩm, chỉ hiện thắng một lần |
| Chơi lại | Dùng nút hoặc phím được ghi trong hướng dẫn | Về điểm đầu; bộ đếm và cổng reset đúng |
| Rời rồi quay lại | Chuyển cửa sổ/tab khi đang giữ hướng, rồi quay lại | Không bị kẹt phím hoặc chạy vọt |
| Màn nhỏ | Chơi trên kích thước thấp nhất bạn định hỗ trợ | Đọc được HUD và thao tác đủ nút; không che cổng/nhân vật |
| Nâng cấp, nếu có save | Cài bản cũ, tạo dữ liệu thử, cập nhật bằng bản mới | Giữ đúng loại dữ liệu đã cam kết, hoặc có hướng dẫn chuyển rõ ràng |

Ghi phiên bản, thiết bị và kết quả theo từng dòng. Khoanh riêng ca chưa chạy: test tự động xanh không đồng nghĩa Android thật, touch, GPU khác hay lưu qua cập nhật đã được kiểm.

## Bước 2. Đo một vấn đề, không đoán tối ưu

Người chơi nói “khựng khi nhặt đồ” chứ không nói “máy thiếu GPU”. Hãy chạy lại đoạn này đủ lần trên cùng cấu hình, đặt cùng độ phân giải, đo **thời gian mỗi khung** và nhìn đoạn nhọn tương ứng. Mốc 60 FPS tương ứng khoảng 16,7 ms một khung; 30 FPS khoảng 33,3 ms. Một số FPS trung bình cao vẫn có thể đi kèm cú khựng dễ thấy.

- **Web:** mở công cụ Performance, ghi một đoạn ngắn gồm di chuyển và nhặt vật phẩm; nhìn tác vụ dài trên luồng chính, rồi thử lại không bật ghi để tránh nhầm chi phí do công cụ đo.
- **Unity:** mở Profiler, phân biệt Editor với Player và kết nối Development Build khi phù hợp. Nhìn CPU Timeline, render và lượng cấp phát quanh khung chậm. Đừng bật Deep Profile làm mốc đo thông thường vì nó thêm chi phí.
- **Unreal:** so sánh khung đứng yên với khung có hiệu ứng bằng hiển thị thống kê thời gian khung hoặc Unreal Insights khi cần vết chi tiết. Tránh cộng giản đơn thời gian game thread, render thread và GPU vì chúng có thể làm chồng thời gian.

Nếu khựng đúng lúc tải âm thanh lần đầu, thử chuẩn bị tài sản sớm hơn rồi đo lại đúng đoạn. Nếu GPU quá nặng, thử giảm một hiệu ứng hoặc độ phân giải, đừng đổi đồng thời năm thứ. Lưu trước/sau và có thể hoàn tác. [Unity Profiler](https://docs.unity3d.com/6000.0/Documentation/Manual/Profiler.html), [Unreal Insights](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-insights-in-unreal-engine).

## Bước 3. Đóng gói và bàn giao

1. Đóng băng một commit để có thể dựng lại; ghi phiên bản engine và tùy chọn build.
2. Tách mã nguồn, asset gốc và bản đóng gói. Khi dùng Git LFS cho tệp lớn, xác nhận máy khác kéo được **tệp thật**, không chỉ con trỏ văn bản. Loại cache và thư mục sinh tự động khỏi bản nguồn, nhưng không tự xóa dữ liệu độc giả.
3. Với từng ảnh, nhạc, phông và model, lưu tác giả, nguồn, giấy phép và yêu cầu ghi công. Ảnh tìm trên mạng không đồng nghĩa được phát hành lại. Không đưa tài khoản, token, khóa ký hoặc save người chơi vào bản phát hành.
4. Dựng gói ở thư mục mới; kiểm đủ tệp và chạy bản đó ít nhất từ mở đến chơi lại. Nếu gửi ZIP thì thử tải, giải nén rồi chạy ZIP ấy. Đừng chỉ test thư mục trước khi nén.
5. Tạo ghi chú phát hành: phiên bản, hệ điều hành, điều khiển, cách mở, lỗi đã biết và đường báo lỗi. Nếu thay thế bản dùng thật, giữ một đường quay lại bản ổn định và kiểm tương thích dữ liệu trước khi quay lui.

## Góc chuyên sâu: bản online là một việc khác

Bản địa phương chạy được chưa nói gì về đăng nhập, ghép trận hoặc cấp thưởng trên server. Khi có bản online, kiểm rớt mạng, kết nối lại và gửi yêu cầu lặp. Theo dõi tỷ lệ lỗi, độ trễ và số người không hoàn tất luồng. Chuẩn bị cách tạm dừng một sự kiện mà không buộc đóng cả game, và người có quyền ra quyết định. Quay về phần vai trò ở đầu sách để phân biệt ai vận hành sự kiện, ai vận hành hệ thống và ai quyết định phát hành.

## Lỗi thường gặp

- Chạy từ Editor rồi ghi “đã test bản phát hành”.
- Cho rằng chỉ cần số FPS trung bình, bỏ qua từng đoạn đứng hình.
- Gửi mỗi file chạy, thiếu thư mục dữ liệu hoặc phụ thuộc.
- Dùng chung save thử và save thật, rồi không phân biệt kết quả migration.
- Gắn nhãn “đã hỗ trợ điện thoại” khi mới thu nhỏ cửa sổ desktop.

## Bài tập và lời giải tham khảo

Bạn bè báo “thắng xong bấm chơi lại thì đen” trên một bản Windows. Viết một báo cáo đủ để người khác tái hiện. **Một lời giải:** ghi mã build và máy; mở gói vừa giải nén, nhặt đủ ba món, vào cổng, chọn Chơi lại; mong đợi cảnh đầu với 0/3, thực tế đen; kèm thời điểm, ảnh/nhật ký và việc lỗi có lặp ở bản đóng gói nhưng không lặp trong Editor. Sau khi sửa, dựng gói mới rồi thực hiện lại cả bảy bước liên quan, không chỉ mở thử màn đầu.

## Tóm tắt

Bản chơi được là bản người khác mở được, hiểu phải làm gì, thắng hoặc thua rồi chơi lại được. Một báo cáo kiểm thử ngắn mà trung thực có giá trị hơn lời “chạy ngon” không biết nói về bản nào.
