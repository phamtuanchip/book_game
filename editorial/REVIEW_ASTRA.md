# Review độc lập bản thảo *Tôi đi làm game*

**Kết luận:** Bản thảo có nền tảng tốt để phát triển thành sách thực hành cho người đã biết lập trình. Phần Canvas có mã nguồn và kiểm thử thực sự hữu ích. Điểm cần sửa trước khi trau chuốt câu chữ là sự đứt mạch giữa các dự án, một số ví dụ kỹ thuật chưa chính xác và khoảng cách giữa nội dung cam kết với bài thực hành được cung cấp.

Tôi đề nghị xử lý 10 phát hiện dưới đây theo thứ tự ưu tiên.

## P1 — Cần sửa trước khi chốt bản thảo

### 1. Chương 12 gọi là port game nhưng đã thay đổi luật chơi

- `manuscript/part2-game-2d/ch09-hoan-thanh-game-web-2d.md:10–22`
- `manuscript/part3-unity-2d-25d/ch12-dua-qua-san-vao-unity-2d.md:10–22`
- `code/chapter-09/game.js:27–40`
- `code/chapter-12/QuaSanRunner2D.cs:57–87`

Chương 9 cho người chơi di chuyển bốn hướng, nhặt ba mảnh rồi mở cửa. Chương 12 chuyển sang chạy ngang, nhảy, tránh bẫy và rơi khỏi sân.

Không có bản Canvas đi kèm nào thực hiện đúng luật của chương 12. Bảng đối chiếu còn nhắc đến phím Space và thao tác nhảy như kiến thức đã có.

**Đề xuất:** Hoặc bổ sung một bản Canvas chạy–nhảy trước chương 12, hoặc gọi chương 12 là biến thể platformer. Thêm bảng chỉ rõ phần kế thừa, phần thay đổi và kiến thức mới.

Đây là điểm đứt mạch lớn nhất của sách.

### 2. Tuyến Blender → Unity 3D chưa hoàn thành

- `manuscript/part4-blender/ch17-xuat-va-kiem-tai-san.md:55–62,91`
- `manuscript/part5-engine-3d/ch18-unity-dung-san-choi-3d.md:12–19,43–46`
- `manuscript/part5-engine-3d/ch19-unity-nhat-vat-ve-dich-va-build.md:12–27`
- `manuscript/part5-engine-3d/ch21-unreal-hoan-thien-prototype-3d.md:110–121`

Chương 17 chuẩn bị Mầm-01 để đưa vào prototype. Chương 18 tạo project mới với Capsule. Chương 19 hoàn thành trò chơi nhưng chưa có bước thay Capsule bằng robot, nối Animator và kiểm chuyển động.

Nhánh Unreal có hướng dẫn thay model rõ hơn nhánh Unity.

**Đề xuất:** Thêm một mục thực hành cuối chương 19 gồm thay Body bằng Mầm-01, căn chân, giữ CharacterController, tạo Idle/Walk, truyền tốc độ thực tế vào Animator và kiểm tra lại gameplay sau khi thay hình.

### 3. Lời giải bài xuyên tường chương 8 chưa đúng với hitbox của demo

- `manuscript/part2-game-2d/ch08-tilemap-va-va-cham.md:24–36,62–67`
- `code/chapter-09/game.js:3,21–32`

Lời giải dùng tốc độ 2.400 px/s tại 60 tick/s, tức 40 px mỗi bước, để minh họa xuyên tường dày 32 px.

Nhưng nhân vật có hitbox rộng 18 px. Để đi xuyên hoàn toàn một bức tường thẳng theo phương ngang, tâm phải dịch chuyển tối thiểu:

`9 + 32 + 9 = 50 px`

Bước 40 px chưa đủ cho trường hợp minh họa này. Hiện tượng xuyên vật vẫn có thể xảy ra trong các cấu hình hình học khác.

**Đề xuất:** Dùng 3.600 px/s, tương ứng 60 px/tick. Cho tọa độ đầu, cuối cụ thể và thêm test tái hiện trước khi giới thiệu giải pháp chia bước.

### 4. Mục lục cam kết nhiều nội dung mà chương thực tế chưa cung cấp

- `manuscript/00-front-matter/01-muc-luc.md:20–22,29–31,41,45–49`
- `manuscript/part3-unity-2d-25d/ch10-unity-hub-va-editor.md:12`
- `manuscript/part5-engine-3d/ch18-unity-dung-san-choi-3d.md:39`

| Chương | Mục lục cam kết | Nội dung thực tế |
|---|---|---|
| 6–7 | Đứng, chạy, nhảy, hit | Mẫu có đứng và hai tư thế bước |
| 10 | Ảnh từng bước, phiên bản thực kiểm | Sơ đồ, có ghi chưa kiểm chứng cài đặt |
| 12 | Chuyển màn Canvas giữ nguyên luật | Thay đổi cơ chế chơi |
| 18 | Camera theo nhân vật | Camera cố định |
| 19 | Animation và âm thanh | Chủ yếu luật, HUD và build |

Đây là vấn đề về độ tin cậy của sách, đặc biệt với người mua dựa trên mục lục.

**Đề xuất:** Đồng bộ mục lục với sản phẩm thực tế của từng chương. Chỉ ghi đã kiểm khi có bằng chứng chạy tương ứng.

## P2 — Nên sửa trước vòng đọc thử với người mới

### 5. Sprite chương 6 không khớp kích thước thực hành chương 12

- `manuscript/part2-game-2d/ch06-ve-sprite-va-atlas.md:18–27,38–42`
- `manuscript/part3-unity-2d-25d/ch12-dua-qua-san-vao-unity-2d.md:24–31,39–49`

Sprite mẫu mỗi ô 24 × 24 px. Với 100 PPU như hướng dẫn Unity, chiều cao ô chỉ đạt 0,24 unit, trong khi Runner cần khoảng 0,8 unit. Nếu giữ Scale 0,8 trên đối tượng cha, chiều cao hiển thị còn 0,192 unit.

Ngoài ra, mã mẫu cung cấp SVG, còn bài Unity bắt đầu bằng PNG.

**Đề xuất:** Cung cấp PNG xuất sẵn từ chính sprite mẫu. Dùng Runner có Scale 1, collider 0,8 × 0,8, Visual riêng với 30 PPU cho ô 24 px, rồi hướng dẫn căn pivot và kiểm tra vùng trong suốt.

### 6. Hai phần Unity đổi đồng thời phiên bản, pipeline và API input

- `manuscript/part3-unity-2d-25d/ch10-unity-hub-va-editor.md:10–12`
- `manuscript/part3-unity-2d-25d/ch11-di-mot-vong-trong-editor.md:38–40`
- `manuscript/part5-engine-3d/ch18-unity-dung-san-choi-3d.md:16–19`
- `code/chapter-18/UnityPrototype/Assets/Scripts/PrototypePlayer.cs:22–28`

Người đọc học Unity 6.0, Built-in và Input System, sau đó chuyển sang 6.7, URP và Input Manager cũ.

Chương 18 có hướng dẫn cấu hình riêng nên chưa đủ căn cứ kết luận mã không chạy. Tuy nhiên, việc đổi cùng lúc ba yếu tố khiến người mới khó phân biệt lỗi code với lỗi môi trường.

**Đề xuất:** Chọn một phiên bản thực hành xuyên suốt và giữ Input System. Nếu cần hai phiên bản, thêm bảng chuyển tiếp cùng kết quả kiểm thử theo từng cấu hình.

### 7. Kỷ lục chương 9 có thể bị thay bằng thành tích chậm hơn khi ghi storage thất bại

- `code/chapter-09/game.js:42–49`
- `code/chapter-09/view.js:17–20,58`
- `code/chapter-09/game.test.cjs:16`
- `manuscript/part2-game-2d/ch09-hoan-thanh-game-web-2d.md:41`

**Đã tái hiện bằng Node.** Giả lập storage đọc được nhưng mọi lần ghi đều thất bại.

| Lượt | Thời gian | Kỷ lục trả về |
|---|---:|---:|
| 1 | 300 tick | 300 |
| 2 | 600 tick | 600 |

Lượt chậm hơn thay mất kỷ lục trong phiên. Test hiện tại chỉ kiểm tình huống đọc storage bị lỗi.

**Đề xuất:** Giữ kỷ lục trong bộ nhớ độc lập với thao tác lưu. Bổ sung test cho trường hợp `getItem` thành công nhưng `setItem` ném lỗi liên tiếp.

### 8. Bản web chưa đạt tiêu chí nghiệm thu cửa khóa của chính chương 22

- `manuscript/part5-engine-3d/ch22-kiem-thu-va-phat-hanh.md:22–29`
- `code/chapter-09/game.js:36–40`
- `code/chapter-09/view.js:20,40–48,55–59`

Chương 22 yêu cầu đến cổng khi chưa đủ vật phẩm phải báo còn thiếu gì.

**Đã mô phỏng bằng Node:** điều khiển nhân vật tới gần tâm cửa khi còn nguyên ba mảnh. Game không thắng, đúng luật, nhưng không phát sự kiện phản hồi cửa khóa. HUD vẫn chỉ có bộ đếm và màu cửa.

**Đề xuất:** Thêm sự kiện `locked` khi bắt đầu vào vùng cửa, hiện “Còn thiếu 3 mảnh sáng” và tránh phát lại mỗi tick. Dùng ca này làm bài học về phản hồi trải nghiệm người chơi.

### 9. Công cụ kiểm GLB chưa xác nhận đầy đủ những gì sách mô tả

- `manuscript/part4-blender/ch17-xuat-va-kiem-tai-san.md:34–36`
- `code/chapter-17/check-glb.cjs:29–48`

Công cụ có kiểm tên clip, phạm vi dữ liệu và kích thước nghỉ theo cấu trúc mẫu. Tuy nhiên:

- Thời lượng clip chỉ được tính và in ra, chưa có assertion so với 2/1/1 giây.
- Chiều cao được suy từ translation và scale của các khối.
- Dòng `No external buffers` được in cố định.

Mẫu hiện tại cho kết quả đúng như mô tả, nhưng một file bị sửa sai thời lượng vẫn có thể vượt qua các assertion hiện có.

**Đề xuất:** Bổ sung assertion cho thời lượng, buffer ngoài và các giả định hình học. Ghi rõ phạm vi kiểm của công cụ ngay cạnh lệnh chạy.

## P3 — Nâng chất lượng sư phạm và tạo khác biệt

### 10. Người đọc được cung cấp game hoàn chỉnh nhưng còn thiếu quá trình tự xây dựng từng phần

- `manuscript/part1-nen-tang/ch04-choi-duoc-truoc-khi-dep.md:36–47,65–66`
- `manuscript/part2-game-2d/ch05-j2me-va-game-2d-hien-dai.md:43`
- `manuscript/part2-game-2d/ch07-hoat-anh-sprite.md:42`
- `manuscript/part2-game-2d/ch09-hoan-thanh-game-web-2d.md:36–50`
- `editorial/DOI_CHIEU_SACH.md:5–10`

Chương 5–8 nhiều lần yêu cầu mở trước demo hoàn chỉnh của chương 9. Cách này thuận tiện để quan sát nhưng người đọc dễ hiểu từng đoạn riêng mà vẫn chưa biết dựng game từ trang trắng.

**Đề xuất:** Cung cấp các mốc mã nguồn chạy độc lập, có thể là thư mục hoặc tag:

1. Vẽ một sprite.
2. Điều khiển và đổi tư thế.
3. Thêm tilemap và va chạm.
4. Thêm vật phẩm và cửa.
5. Hoàn thiện HUD, âm thanh và lưu kỷ lục.

Mỗi mốc có kết quả hình ảnh mong đợi, một lỗi chủ động tạo ra và một bài sửa lỗi.

---

## Đối chiếu với sách tham khảo

Dựa trên tiêu chí đã ghi trong `editorial/DOI_CHIEU_SACH.md:5–14`.

| Chuẩn tham khảo | Đánh giá bản thảo |
|---|---|
| **Sanjay Madhav** — trình tự kiến thức | Phần nền tảng khá tốt. Cần nối các dự án thành tuyến học rõ hơn. |
| **Robert Nystrom** — game loop | Điểm mạnh. Có fixed timestep, phân biệt update/render và test ba FPS. |
| **Beginning J2ME** | Góc tiếp cận lịch sử phù hợp, tạo nét riêng cho độc giả Việt Nam. |
| **Jesse Schell / Steve Swink** | Có câu chuyện và bài tập cảm giác chơi, còn thiếu ví dụ quan sát người chơi rồi sửa và đo lại. |
| **Hardman / Packt Unreal** | Có nhiều thao tác cụ thể, còn thiếu project mẫu mở được và bằng chứng chạy trên phiên bản xác định. |
| **Blender 3D By Example / Godot** | Mầm-01 là hướng đi tốt. Cần hoàn tất hành trình từ tự dựng model đến điều khiển trong game. |

**Khác biệt đáng giữ nhất** là việc kết hợp lịch sử game điện thoại phím bấm, nền tảng lập trình, art, hai engine và các vai trò QA, LiveOps trong cùng một hành trình tiếng Việt. Nên dùng một nhiệm vụ gameplay nhất quán để kết nối các phần này.

## Những gì đã kiểm chứng

| Hạng mục | Kết quả |
|---|---|
| Chương 2 — Node test | **5/5 đạt** |
| Chương 4 — Node test | **8/8 đạt**, có tuyến di chuyển tới thắng |
| Chương 9 — Node test | **5/5 đạt**, có tuyến di chuyển tới thắng |
| Chương 17 — GLB checker | **PASS**, cao 0,980 m, báo Idle 2 s, Walk 1 s, Jump 1 s |
| Storage ghi thất bại | Tái hiện lỗi kỷ lục |
| Đến cửa khi thiếu vật phẩm | Tái hiện thiếu sự kiện phản hồi |

**Tổng cộng 18/18 test Node hiện có đạt.** Hai vấn đề bổ sung được kiểm tra bằng mô phỏng trong bộ nhớ.

## Những gì chưa kiểm

- Chưa chạy trình duyệt để xác nhận hình ảnh, âm thanh, cảm ứng và bố cục.
- Chưa biên dịch hoặc chạy C# smoke test chương 19.
- Chưa mở Unity, Unreal, Blender, Godot hay Krita.
- Chưa kiểm chứng các thao tác GUI, import FBX, rig, skinning, Blueprint hoặc bản build Windows.
- Chưa dựng lại HTML/PDF và kiểm liên kết xuất bản.
- Đối chiếu sách tham khảo dựa trên hồ sơ biên tập được cung cấp, chưa đọc độc lập toàn văn các sách thương mại.

**Thứ tự sửa đề nghị:** Chốt tuyến gameplay → sửa ví dụ kỹ thuật sai → nối Blender với Unity → đồng bộ mục lục → bổ sung các mốc thực hành → chạy nghiệm thu engine thật → biên tập câu chữ.

Tôi đã giữ đúng phạm vi chỉ đọc, không sửa file, không commit và không push.
