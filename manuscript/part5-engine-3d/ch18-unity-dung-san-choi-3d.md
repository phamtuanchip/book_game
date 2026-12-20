---
chapter: 18
title: "Unity: Dựng sân thử 3D và điều khiển nhân vật"
summary: "Dùng primitive, camera cố định và CharacterController để dựng sân 3D có thể đi bộ và va chạm."
---
# Chương 18. Unity: Dựng sân thử 3D và điều khiển nhân vật

## Mục tiêu

Dựng sân của trò **Thu pin mở cổng**. Người chơi bắt đầu ở đầu sân, đi nhặt ba viên pin, rồi bước vào đích. Chương này làm phần **đi và nhìn**. Chương 19 thêm điểm, điều kiện thắng và bản chạy ngoài Editor. Chương 20–21 sẽ dựng lại cùng vòng chơi trong Unreal.

Không cần tìm model. Một viên pin chỉ là quả cầu, nhân vật là viên nang, đường đi là vài khối hộp. Khi một đoạn đường khó đi, bạn có thể dịch khối hộp vài đơn vị rồi thử lại ngay, thay vì sửa một cảnh đã hoàn thiện.

## 1. Tạo project để có chỗ thử riêng

Bài dùng **Unity 6.0 (6000.0)** và Input System như chương 10–13, với giao diện Editor tiếng Anh. Ta chỉ đổi template sang Universal 3D để dựng sân 3D; project 2D cũ giữ nguyên. Trong Unity Hub chọn **New project → Universal 3D** (mẫu 3D dùng URP), đặt tên `CollectAndExit`. Tạo project ở một thư mục riêng, không mở hay ghi đè project khác. Không cần Starter Assets, Asset Store, Blender hay gói đồ họa bổ sung.

1. Trong bảng **Project**, tạo `Assets/Scenes` và `Assets/Scripts`. Mở cảnh mặc định có Main Camera và Directional Light, chọn **File → Save As…**, lưu thành `Assets/Scenes/CollectAndExit.unity`. Nếu cảnh có đối tượng mẫu khác, giữ lại đúng camera và đèn rồi xóa các đối tượng mẫu không dùng trong **cảnh mới**.
2. Trong **Window → Package Management → Package Manager** (hoặc **Window → Package Manager**), cài **Input System** tương thích từ Unity Registry. Trong **Edit → Project Settings → Player → Other Settings → Configuration**, chọn **Active Input Handling → Input System Package (New)**, lưu và khởi động lại nếu Editor yêu cầu. Không cần tạo Input Actions cho bài bàn phím này. Nhìn Console trước khi bấm Play; nếu thiếu namespace Input System, kiểm tra package trong đúng project này.
3. Bật tab **Game** và **Console**. **Scene** là chỗ chỉnh đồ; **Game** là khung nhìn từ camera; **Hierarchy** là các đối tượng có mặt trong cảnh; **Inspector** là nơi chỉnh thông số của đối tượng đang chọn.

**Điểm kiểm tra:** tên cảnh đang mở là CollectAndExit. Khi bấm Play, camera hiển thị cảnh. Thoát Play trước khi sửa Inspector: phần lớn chỉnh sửa làm trong Play Mode không được lưu vào cảnh.

## 2. Dựng sân bằng hộp

Vào **GameObject → 3D Object → Cube**. Dùng các tọa độ dưới đây trong **Transform**, theo thứ tự `(X, Y, Z)`. Đặt Rotation `(0,0,0)` cho tất cả, trừ camera. X nằm ngang, Y hướng lên, Z đi từ chỗ xuất phát về đích. Các vật trong bảng phải ở cấp gốc trong Hierarchy hoặc nằm dưới một đối tượng cha có vị trí và góc xoay bằng 0, Scale bằng 1.

| Tên | Position | Scale | Vai trò |
| --- | --- | --- | --- |
| Floor | (0,-0.5,0) | (18,1,24) | Mặt sàn nằm ở Y = 0 |
| WallLeft | (-9,1,0) | (0.5,2,24) | Mép trái |
| WallRight | (9,1,0) | (0.5,2,24) | Mép phải |
| WallStart | (0,1,-12) | (18,2,0.5) | Mép sau điểm xuất phát |
| WallEnd | (0,1,12) | (18,2,0.5) | Mép sau đích |
| Barrier | (0,1,0) | (6,2,1) | Buộc đi vòng sang trái hoặc phải |

Giữ **Box Collider** sẵn có trên hộp; để **Is Trigger** tắt. Không thêm Rigidbody vào tường hoặc sàn. Có thể tạo hai Material bằng **Assets → Create → Material**: `FloorSlate` màu xám xanh và `BarrierOrange` màu cam. Gán vào Renderer bằng cách kéo vật liệu lên đối tượng. Vật liệu chỉ đổi hình bề mặt, không biến nó thành vật cản; Collider mới làm việc đó.

Chọn Main Camera, đặt **Position (0,25,-14)**, **Rotation (60,0,0)**, **Projection = Orthographic**, **Size = 16**. Đặt Game view rộng, chẳng hạn 16:9. Góc này cho thấy cả tuyến đường và mặt bên của tường. Đổi Size nếu tỉ lệ cửa sổ khiến mép sân bị cắt. Nếu Scene nhìn đẹp mà Game không thấy sân, sửa chính Main Camera thay vì xoay chuột trong Scene.

## 3. Tạo người chơi có va chạm

1. **Create Empty**, đổi tên `Player`, Position `(0,0.05,-9)`, Scale `(1,1,1)`.
2. **Add Component → Character Controller**. Đặt **Center (0,1,0)**, **Height 2**, **Radius 0.45**, **Step Offset 0.3**. Transform nằm gần bàn chân; tâm của collider cao hơn một đơn vị. Không thêm Rigidbody.
3. Tạo **Capsule** làm con của Player, tên `Body`. Đặt **local** Position `(0,1,0)`, Scale `(0.9,1,0.9)`. Xóa **Capsule Collider** trên Body: hình và collider điều khiển là hai việc riêng. Gán vật liệu xanh nhạt nếu muốn dễ nhìn.
4. Sao chép `PrototypePlayer.cs` từ `code/chapter-18/UnityPrototype/Assets/Scripts/` vào `Assets/Scripts/` của project. Chờ Console hết biên dịch, rồi gắn **Prototype Player** lên đối tượng Player. Component có **Speed = 5**, **Gravity = -20** mặc định; giữ nguyên lần đầu. Tên tệp và lớp phải cùng là `PrototypePlayer`.

**Cách điều khiển:** W hay ↑ đi theo +Z, S hay ↓ theo −Z, A hay ← theo −X, D hay → theo +X. Bấm vào tab **Game** trước khi thử. Bài không có nhảy, xoay camera hoặc điều khiển bằng chuột.

## Đọc đoạn mã quan trọng

```csharp
Vector3 horizontal = Vector3.ClampMagnitude(new Vector3(x, 0f, z), 1f);
float dt = Time.deltaTime;
if (controller.isGrounded && verticalSpeed < 0f) verticalSpeed = -2f;
verticalSpeed += gravity * dt;
Vector3 velocity = horizontal * speed + Vector3.up * verticalSpeed;
CollisionFlags flags = controller.Move(velocity * dt);
```

**Vì sao nhân vật không đi chéo nhanh hơn?** Khi giữ W và D, vector thô là (1,0,1), dài √2. `ClampMagnitude` giới hạn độ dài còn 1. Khi không bấm gì thì nó vẫn là vector 0. Sau đó mới nhân Speed để đổi sang đơn vị/giây.

**Vì sao nhân `dt` hai chỗ?** Gia tốc nhân giây cho ra phần thay đổi của vận tốc. Vận tốc nhân giây cho ra quãng dời gửi cho `Move`. `CharacterController.Move` không tự thêm trọng lực; code cấp lực rơi, giữ một vận tốc nhỏ hướng xuống khi chạm sàn và dùng cờ `Below` để không tích vận tốc rơi qua nhiều khung.

**Vì sao không gán thẳng `transform.position`?** Đặt thẳng vị trí là dịch chuyển, hữu ích khi đặt lại nơi xuất phát nhưng bỏ qua đường đi. Ở đây nhân vật cần bị tường chặn trên đường đi, vì vậy ta gọi Character Controller.

## Kiểm tra trước khi viết luật

| Thử trong Game view | Kết quả mong đợi |
| --- | --- |
| Vừa nhấn Play, không đụng phím | Viên nang đứng gần đầu sân, không rơi xuyên sàn |
| Giữ W, xuất phát tại X = 0 | Nhân vật bị Barrier chặn, không xuyên qua |
| Giữ D đến X > 3.5 rồi W | Đi vòng được sang phía bên kia Barrier |
| Giữ W + D trên đoạn trống | Đi chéo nhưng không nhanh hơn đi thẳng |
| Giữ phím hướng về biên | Bị tường biên chặn, vẫn nằm trong sân |

Muốn đo thử tốc độ, bật Inspector của Player trong khi chạy, ghi hai vị trí và thời gian thực tế giữa chúng. So sánh **độ dài quãng dời ngang**, không so riêng X hoặc Z trên hai hướng. Dùng đoạn trống và khoảng đo đủ ngắn để không chạm tường. Đây là cách kiểm tra thủ công, không phải phép đo FPS chính xác.

Nếu phím không hoạt động, kiểm tra Game view có focus, rồi kiểm tra **Active Input Handling** và Console. Nếu đi xuyên tường, chọn tường đúng trong Hierarchy, xem Box Collider còn bật và **Is Trigger** có tắt không. Nếu hình thấy cao quá hoặc chìm xuống sàn, kiểm tra Local Position của Body và Center của Character Controller thay vì bù tọa độ bằng tay.

## Bài tập

Dời Barrier sang X = 2. Đoán lối vòng nào ngắn hơn rồi thử. Sau đó khôi phục X = 0 cho Chương 19. Bài này phân biệt sửa **bố cục sân** bằng Inspector với sửa **luật di chuyển** bằng C#.

## Tài liệu chính thức (Unity 6.0)

- [GameObject](https://docs.unity3d.com/6000.0/Documentation/Manual/class-GameObject.html)
- [CharacterController.Move](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/CharacterController.Move.html)
- [Input System trên Unity 6.0](https://docs.unity3d.com/6000.0/Documentation/Manual/com.unity.inputsystem.html)
