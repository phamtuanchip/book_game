---
chapter: 11
title: "Đi một vòng trong Unity Editor"
summary: "Dựng cảnh kiểm tra, gắn C# vào vật thể và chạy một lượt nhập phím – di chuyển – đặt lại."
---
# Chương 11. Đi một vòng trong Unity Editor

## Mục tiêu

Sau chương này, bạn có scene `01-QuaSanPreview` với một nhân vật hình vuông, điểm mốc và phím đặt lại. Ta cố ý chưa làm vật lý. Bài thử cho phép tách lỗi “không đọc phím”, “không thấy nhân vật” và “script chưa gắn” trước khi làm game.

## Sáu nơi, sáu câu hỏi

{{fig:sau-cua-so-editor}}

- **Hierarchy**: scene đang mở có những GameObject nào? Đây là cây các vật thể trong cảnh, không phải danh sách mọi file. Nhấp vào `Runner` để chọn.
- **Scene**: đặt vật thể ở đâu? Đây là khung nhìn dựng cảnh. Đổi góc trong Scene không tự đổi ảnh mà người chơi thấy.
- **Game**: camera nhìn ra sao ở tỉ lệ màn hình đang chọn? Nhấp vào Game trước khi kiểm phím để chắc nó nhận focus.
- **Inspector**: vật đang chọn có Transform và các component nào? Trị số Position có thay đổi lúc chạy không?
- **Project**: asset, script, prefab và các scene đã lưu nằm ở file nào? Kéo một sprite asset vào scene tạo một đối tượng sử dụng nó, không sao chép file gốc.
- **Console**: lỗi biên dịch và log xảy ra ở đâu? Đọc lỗi đầu, nhấp đôi để tới file và dòng được báo. Có lỗi đỏ chặn biên dịch thì các component script có thể không nạp.

Nếu panel đóng, tìm lại trong **Window → General**. Panel có thể nằm vị trí khác vì layout. Nút `2D` của Scene giúp dựng trên mặt phẳng nhưng không đổi Camera, cũng không biến script 3D thành 2D.

## GameObject, component, asset, prefab

Một **GameObject** là vật trong scene. `Runner` có **Transform** ghi vị trí/xoay/tỉ lệ; có **Sprite Renderer** để nhìn thấy; có component `QuaSanPreview` để đọc phím và đổi vị trí. Scene lưu các vật và trạng thái ban đầu. Nó không phải một khung hình. Một prefab là **asset mẫu** tái sử dụng, khác instance bạn đang nhìn trong Hierarchy. Nếu muốn tạo mẫu, kéo `Runner` từ Hierarchy vào thư mục Project `Assets/Prefabs`; kéo mẫu trở lại Scene để tạo bản thứ hai. Chỉnh một instance không phải lúc nào cũng chỉnh SOURCE prefab; xem Overrides và chỉ Apply khi bạn muốn sửa mọi instance.

{{fig:gameobject-component-va-prefab}}

## 1. Dựng cảnh

1. Đóng Play Mode. Trong project chương trước, dùng **File → New Scene** và lưu dưới `Assets/Scenes/01-QuaSanPreview.unity`. Nếu chọn template scene, ưu tiên scene với Camera. Nếu không có camera, tạo bằng **GameObject → Camera**. Trong Inspector đặt vị trí `(0, 0, -10)`, Rotation `(0, 0, 0)`, Projection **Orthographic**, Size `4`. Camera nhìn dọc +Z ở cấu hình này.
2. Tạo `Runner` qua **GameObject → 2D Object → Sprites → Square** nếu menu có sẵn; nếu không, kéo một sprite vuông đã import từ Project vào Hierarchy rồi đổi tên. Đặt Position `(-3, 0, 0)`, Scale `(0.7, 0.7, 1)`. Trong Sprite Renderer đổi Color sang cam.
3. Tạo thêm sprite vuông tên `Marker`, Position `(3, 0, 0)`, Scale `(0.45, 1.2, 1)`, Color xanh. Đây chỉ là mốc nhìn, không phải trigger. Nếu hai sprite không thấy, kiểm Z bằng 0, Camera đang bật, camera nhìn về +Z và màu nền khác màu sprite.
4. Lưu và chọn tab **Game**. Thử tỉ lệ **16:9** nếu cả hai vừa khung. Kéo Scene camera thoải mái rồi xem Game view: ảnh từ Camera của game không di chuyển chỉ vì bạn quan sát Scene từ xa hơn.

## 2. Cài Input System cho cả hai chương sau

Ta dùng Input System, không trộn đoạn mã `Input.GetKey` cũ vào ví dụ mới. Trong **Window → Package Management → Package Manager** (một số giao diện hiển thị **Window → Package Manager**), chọn Unity Registry và cài **Input System** bản tương thích mà Editor cung cấp cho project 6000.0. Trong **Edit → Project Settings → Player → Other Settings → Configuration → Active Input Handling**, chọn **Input System Package (New)**. Nếu có plugin cũ bắt buộc, dùng **Both** có chủ đích; project bài này không cần Both. Chấp nhận khởi động lại Editor nếu có yêu cầu, lưu scene trước khi khởi động.

Bài dùng trực tiếp `Keyboard.current` để bạn kiểm từng phím mà chưa cần asset Input Actions. Đây là lựa chọn giảng dạy cho bàn phím. Khi hỗ trợ tay cầm hoặc nút chạm, tách lớp lấy input và dùng Input Actions hay bề mặt chạm; đừng viết cứng A/D trong toàn bộ logic.

## 3. Gắn script và kiểm

1. Chép `code/chapter-11/QuaSanPreview.cs` của sách vào `Assets/Scripts/QuaSanPreview.cs` (tạo thư mục `Scripts` trong Project nếu chưa có). Chờ Editor biên dịch. Tên file và tên lớp MonoBehaviour phải khớp.
2. Chọn `Runner` → **Add Component** → gõ `Qua San Preview`; hoặc kéo file script từ Project vào Inspector của Runner. Kiểm có mục **Units Per Second = 3**.
3. Bấm Play, nhấp Game, giữ `A/D` hoặc hai mũi tên. Chuyển động là `speed × Time.deltaTime`; mỗi giây đi khoảng 3 đơn vị, không phải 3 đơn vị mỗi khung. Bấm `R` để đặt về điểm bắt đầu.
4. Stop, sửa Units Per Second ở Edit Mode thành 5. Play lại và so sánh. Thử đổi 5 thành 8 khi đang Play rồi Stop: thay đổi runtime của Inspector không phải cách lưu prefab/scene.

**Kỳ vọng:** Runner đi sang hai bên, Marker đứng yên, R trả Runner về bên trái. Đây chưa phải game hoàn chỉnh; không có thua, thắng, trọng lực hay va chạm ở chương này.

## Khi không chạy

| Triệu chứng | Việc kiểm cụ thể |
| --- | --- |
| Gõ tên component không thấy | Console không lỗi đỏ; file trong Assets; class và tên file khớp; script có kế thừa MonoBehaviour. |
| Lỗi tên `UnityEngine.InputSystem` không tồn tại | Input System chưa được nhập thành công vào **project này**, hoặc Unity đang chờ biên dịch/khởi động. |
| Không di chuyển, không lỗi | Đặt focus vào Game; GameObject và component bật; Active Input Handling đúng; kiểm Position ở Inspector khi Play. |
| Inspector di chuyển nhưng Game không thấy | Camera/culling mask, tọa độ X/Z, màu sprite và Scene khác với Game. |
| Bấm R về sai tọa độ | Script lưu spawn một lần trong Awake. Nếu muốn đổi spawn, Stop, đặt lại Runner rồi Play. |

## Bài tập và lời giải mẫu

1. **Thay Marker thành prefab.** Kéo Marker vào `Assets/Prefabs`, tạo thêm instance ở `(2, 1, 0)`, phụ thuộc cùng mẫu nhưng Position của mỗi instance riêng. Giải thích vì sao thay đổi file Sprite PNG khác với di chuyển một instance.
2. **Kiểm tra 3 đơn vị/giây.** Đặt Runner tại x=-3, tốc độ 3, giữ D khoảng 1 giây, vị trí x gần 0; dao động nhỏ do thao tác tay. Không khẳng định chính xác từng pixel nếu đo bằng đếm tay. Có thể đọc Inspector hoặc đặt breakpoint ở đoạn cộng vị trí.
3. **Bẫy “script có trong Project là nó chạy”.** Tắt component trên Runner khi Play; Runner không còn phản ứng. File vẫn nằm trong Project. Bật lại để kiểm; Stop và kiểm cờ enable trong Edit Mode trước khi lưu.

### Tài liệu chính thức

- [Giao diện Unity Editor – Unity 6.0 Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/UsingTheEditor.html)
- [GameObject và component – Unity 6.0 Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/GameObjects.html)
- [Prefabs – Unity 6.0 Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/Prefabs.html)
- [Input System – Unity 6.0](https://docs.unity3d.com/6000.0/Documentation/Manual/com.unity.inputsystem.html); [Time.deltaTime – tham chiếu Unity 6.0](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Time-deltaTime.html)
