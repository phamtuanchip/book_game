# Đối chiếu sách và tiêu chí chốt bản thảo

Đã xem các trang tác giả/nhà xuất bản, mục lục và phần trích được công khai; chưa đọc hết các sách có phí. Đây là ghi chú biên tập, không phải nhận xét tổng quát về từng cuốn.

| Nguồn | Điểm dùng làm chuẩn | Việc phải làm tốt hơn trong bản này |
| --- | --- | --- |
| [Game Programming Algorithms and Techniques — Sanjay Madhav (Pearson, đọc thử)](https://ptgmedia.pearsoncmg.com/images/9780321940155/samplepages/0321940156.pdf) | Lời tựa và sơ đồ phụ thuộc đi từ lý thuyết không lệ thuộc engine sang hai dự án mẫu. | Khóa thứ tự khái niệm: pixel/khung/sprite trước FPS; tọa độ trước camera; trạng thái trước thắng/thua; đưa một bản làm chạy được vào mỗi chặng. |
| [Game Programming Patterns — Robert Nystrom, Game Loop](https://github.com/munificent/game-programming-patterns/blob/master/book/game-loop.markdown) | Giải thích lý do vòng lặp tồn tại và các cách xử lý nhịp cập nhật khác nhau. | Giữ demo đo được ở ba FPS, nhấn rõ game loop không phải game thread; không dạy pattern nâng cao trước khi người đọc gặp lỗi thật. |
| [Beginning J2ME — Sing Li, Jonathan Knudsen (Apress)](https://link.springer.com/book/10.1007/978-1-4302-0020-8) | Mục lục đưa phần giao diện tùy biến trước Game API, sau đó mới đến 3D và âm thanh. | Dùng ký ức điện thoại phím bấm để hiểu vai trò của Canvas, Sprite, lớp bản đồ; không biến J2ME thành điều kiện cài đặt cũng không nói sprite sinh ra ở J2ME. |
| [The Art of Game Design — Jesse Schell](https://schellgames.com/art-of-game-design) và [Game Feel — Steve Swink](https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282) | Câu hỏi thiết kế gắn với trải nghiệm; phản hồi và cảm giác chơi không chỉ là code chạy đúng. | Mỗi dự án có một bài chơi thử và một lần sửa có căn cứ, ví dụ đầu vào đến phản hồi hoặc thắng/thua dễ đọc. Không biến sách thành giáo trình thiết kế toàn diện. |
| [Game Programming with Unity and C# — Casey Hardman (Apress)](https://link.springer.com/book/10.1007/978-1-4842-9720-9), [Blueprints Visual Scripting for Unreal Engine 5 (Packt)](https://www.packtpub.com/en-us/product/blueprints-visual-scripting-for-unreal-engine-5-9781801811583) | Bài học engine cho người mới có trình tự, dự án tích lũy và thao tác theo công cụ. | Từng nhánh phải có phiên bản rõ, project kiểm nhanh, bước kỳ vọng và cách sửa khi không thấy kết quả. Chọn một engine để hoàn thành, không buộc người đọc học cả hai. |
| [Blender 3D By Example (Packt)](https://www.packtpub.com/en-us/product/blender-3d-by-example-9781789617993) và [Your first 2D game (Godot Docs)](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/) | Ví dụ tạo sản phẩm có thể nhìn/chạy thay vì thuyết minh tên công cụ. | Với Blender, nối một asset nguyên bản qua model, UV, rig, chuyển động và nhập engine; thêm ảnh chụp thực ở những chỗ dễ lạc. Godot dùng làm chuẩn đối chiếu hướng dẫn, không mở thêm tuyến học bắt buộc. |

## Sách này đáng viết nếu

Người biết lập trình tiếng Việt nhưng chưa từng làm game có thể lên từng nấc: hiểu ảnh trên màn hình → làm game 2D chơi được → đưa hình vào không gian 2.5D → tự tạo tài sản Blender → dựng bản 3D với một trong hai engine. Bản 2D và hai nhánh 3D dùng nhiệm vụ cùng họ để người đọc chuyển kiến thức, không phải học lại luật từ đầu. Một phần riêng cho thấy game còn có thiết kế, art, QA và vận hành sau phát hành.

## Điều còn yếu trước khi gửi anh review

1. Nêu rõ ví dụ nào nối tiếp (luật/trạng thái), ví dụ nào là biến thể (điều khiển, camera và số vật cản). Không gọi các demo độc lập là cùng một project có thể sao chép Tệp A qua Tệp B.
2. Các chương Unity có hai phiên bản tài liệu (6.0 và 6.7). Khóa một bản thực hành hoặc ghi khác biệt đã chạy; không lẫn tên menu. Blender phải nối được một tài sản đến đích đã học; GLB node cứng không thay ví dụ rig/skinning.
3. Sơ đồ là sơ đồ, không phải ảnh chụp GUI. Tối thiểu một lượt đi thật với từng hướng dẫn công cụ trước bản hoàn chỉnh; với bản review ghi rõ màn nào chưa kiểm.
4. Kiểm mục lục, gọi file mẫu và test; đọc như người mới từ chương 1 đến bài chạy đầu tiên, ghi điểm đứt mạch. Nhờ Codex review độc lập, chỉ chỉ ra lỗi, không gửi bản chưa kiểm cho anh như bản hoàn chỉnh.


## Ba quyết định của vòng biên tập này

1. **Tách điều ta quan sát được khỏi cách thực hiện.** Giữ ví dụ ba FPS và phần phân biệt game loop với luồng thực thi, vì người đọc có phép thử trước khi đụng editor. Tham chiếu phần Game Loop công khai của Nystrom và trích đoạn Pearson của Madhav để kiểm thứ tự. Sau đó, tách rõ sprite (điều được vẽ), trạng thái (bản ghi của game) và tick (nhịp cập nhật), không giải quyết cả ba bằng một ví dụ Unity chưa cài được.
2. **Mỗi bước có dấu hiệu để biết đã làm đúng.** Trang và mục lục Apress về sách của Hardman dùng các dự án thực hành tích lũy; danh mục Packt của sách Blueprint dùng trình tự theo công cụ. Bản này bổ sung năm mốc Canvas chạy độc lập, mỗi mốc có lỗi để tự tạo; Unity và Unreal có ca đầu ra mong đợi. Việc đối chiếu dựa trên trang giới thiệu và mục lục công khai, không suy diễn chất lượng các chương thương mại chưa đọc.
3. **Giữ một họ bài toán, không gọi mọi dự án là bản port.** Từ sân J2ME/Canvas tới Mầm-01 trong 3D, thứ giữ được là cách nhìn về vòng chơi, va chạm, phản hồi và nghiệm thu; biến thể platformer thay luật một cách có chủ ý. Bài tập cửa khóa nối việc thiết kế với kiểm thử và vận hành bản phát hành, thay vì thêm một đoạn liệt kê công cụ. Không cần học cả Unity lẫn Unreal để kết thúc tuyến 3D.
