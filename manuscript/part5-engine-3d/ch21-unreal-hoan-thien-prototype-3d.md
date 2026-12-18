---
chapter: 21
title: "Unreal: hoàn thiện prototype 3D"
summary: "Nhặt ba vật phẩm, mở đích, cập nhật HUD, chơi lại và đóng gói Windows; sau đó thay model và chuyển động nếu muốn."
---
# Chương 21. Unreal: hoàn thiện prototype 3D

Mai có một nhân vật đi được, nhưng chưa có lý do để đi tới cuối sân. Chương này thêm luật như bản Unity: **nhặt đủ ba vật phẩm, tới đích, rồi bấm R để chơi lại**. Nhặt và vào đích bằng cách bước vào vùng kích hoạt; E ở chương trước dùng để học cách gắn phím, không phải điều kiện qua màn.

| Tình huống | Kết quả quan sát được |
| --- | --- |
| Bắt đầu | HUD hiện 0 / 3, nhân vật ở điểm xuất phát |
| Vào vùng của vật chưa nhặt | Vật biến mất, tăng bộ đếm đúng một |
| Tới cổng khi thiếu vật | Không thắng, HUD báo số còn thiếu |
| Nhặt vật cuối | 3 / 3 và hướng dẫn tới cổng, chưa thắng |
| Tới cổng với đủ ba vật | Báo hoàn thành đúng một lần |
| R trước hoặc sau khi thắng | Nạp lại map, ba vật xuất hiện lại, HUD về 0 / 3 |

Dùng WASD, chuột và Space có sẵn. Để có cả phím mũi tên như bài Unity, mở IMC của template rồi thêm bốn mapping cho action di chuyển: sao chép action, modifiers và triggers của W/S/A/D tương ứng sang ↑/↓/←/→. Nhờ giữ đúng Negate hoặc Swizzle của mẫu, phím trái không chạy tiến hay đổi hướng ngược. Kiểm riêng từng phím. Bài có một map, một người chơi, không lưu tiến độ qua lần thoát; để đơn giản, Character giữ state. Khi có nhiều màn hoặc đổi Character giữa ván, nên tách state ván chơi khỏi Character, không giao luật cho widget.

## 1. Dựng tuyến chơi

Mở `L_Collect3D`. Chọn một vùng sàn dễ nhìn, đặt tuyến **xuất phát → thấy vật đầu → rẽ qua hai vật còn lại → tới cổng**. Giữ lối quay lại. Cổng có thể đặt gần một nhánh dễ đi tắt để bạn thử trạng thái chưa đủ đồ, nhưng không để trigger cổng chồng lên trigger vật phẩm. Đặt hình dáng và độ tương phản dễ phân biệt, đừng chỉ dựa vào màu đỏ/xanh. Vật phẩm có thể là Sphere từ Engine Basic Shapes, cổng chỉ cần biển hoặc khung ghép từ mesh không chắn lối. Unreal mặc định dùng centimet; số kích thước trong bài là gợi ý để chỉnh theo sân.

## 2. HUD hiển thị, không giữ luật

1. **Add → User Interface → Widget Blueprint**, chọn User Widget nếu được hỏi, đặt `WBP_CollectHUD`. Trong Designer đặt Canvas Panel nếu chưa có, thêm hai Text Block ở gần góc trên trái, không chồng nhau. Đặt tên `TXT_Count` và `TXT_Status`, bật **Is Variable**.
2. Trong Graph của Widget, tạo function **RenderHUD**, nhập hai pin kiểu Text `CountLabel` và `StatusLabel`. Kéo hai biến Text Block vào graph rồi thực thi hai node **SetText (Text)** theo thứ tự, target tương ứng với từng dòng. Không bind dữ liệu theo từng frame.
3. Trong `BP_CollectorCharacter`, tạo `Collected` (Integer, 0), `Required` (Integer, 3), `Won` (Boolean, false), `StatusLabel` (Text, “Nhặt đủ ba vật phẩm.”) và `HUDRef` (WBP_CollectHUD **Object Reference**, không phải Class Reference). Tạo function **RefreshHUD**; kiểm `HUDRef` với `Is Valid?`, định dạng `{Current} / {Total}` bằng `Format Text` và gọi RenderHUD trên HUDRef.
4. Trong BeginPlay của Character tạo widget như dưới đây. Nếu template đã dùng BeginPlay, dùng Sequence để bổ sung thay vì tháo logic có sẵn. Khi HUD chỉ để đọc, chọn visibility không bắt hit test cho lớp phủ để không giành thao tác chuột.

```text
Character.BeginPlay
  -> Create Widget (Class = WBP_CollectHUD; Owning Player = Get Player Controller 0)
  -> Set HUDRef = Return Value
  -> Add to Viewport (Target = HUDRef)
  -> RefreshHUD

RefreshHUD
  -> Is Valid? (HUDRef)
       Is Valid -> HUDRef.RenderHUD(
          Format Text "{Current} / {Total}" với Current=Collected, Total=Required,
          StatusLabel)
```

Để kiểm có thật sự kéo số từ state, đặt text mặc định tạm thành “CHƯA CÓ STATE”. Khi bấm Play, phải thấy đổi thành 0 / 3. Nếu chỉ thấy text mặc định, kiểm dây thực thi RefreshHUD và target SetText.

## 3. Nhặt bằng trigger, chống nhặt lặp

Tạo function **TryCollect** trong Character, có output Boolean `Accepted`. Nối Branch, Set và Return Node theo sơ đồ. Với nhánh chọn thông báo, dùng Select kiểu Text với index Boolean hoặc hai nhánh Branch.

```text
TryCollect
  -> Branch(Won OR Collected >= Required)
       True  -> Return(Accepted=false)
       False -> Set Collected = Collected + 1
             -> Set StatusLabel: nếu đủ -> "Đủ đồ, đến cổng!"
                                nếu thiếu -> "Tiếp tục tìm vật phẩm."
             -> RefreshHUD
             -> Return(Accepted=true)
```

Tạo **Blueprint Class → Actor** tên `BP_Pickup`. Giữ DefaultSceneRoot; thêm Static Mesh làm hình, đặt collision của Mesh thành **NoCollision**. Thêm Sphere Collision tên `PickupTrigger`, khoảng 90 cm, chỉnh **Collision Preset = Custom**, **Collision Enabled = Query Only**, **Generate Overlap Events** bật và response **Pawn = Overlap**, các kênh khác **Ignore**. Kiểm tra Capsule của Character bật Generate Overlap Events. Trigger chỉ phát sự kiện, không cản lối.

Tạo Boolean `Consumed` mặc định false; chọn PickupTrigger trong Components và thêm event **On Component Begin Overlap**. Nối **Other Actor** vào pin Object của Cast; không nối Other Comp.

```text
PickupTrigger.OnComponentBeginOverlap
  -> Branch(NOT Consumed)
       True -> Cast OtherActor to BP_CollectorCharacter
            -> TryCollect (Target = kết quả Cast)
            -> Branch(Accepted)
                 True -> Set Consumed = true
                      -> PickupTrigger.SetCollisionEnabled(NoCollision)
                      -> Destroy Actor (Target = Self)
```

Đặt đúng ba instance, mỗi trigger cách điểm sinh và không đè lên nhau. Compile, Play rồi đi qua vật đầu: chỉ vật đó biến mất và HUD tăng thành 1 / 3. Nếu không thấy thay đổi, đặt một Print String ngay sau event để phân biệt lỗi collision với lỗi Cast/logic. Xóa dòng debug sau khi sửa. Nếu có âm thanh ngắn do bạn sở hữu hoặc được phép dùng, gọi **Play Sound 2D** trên nhánh Accepted (trước Destroy Actor); bộ đếm và hình vẫn phải phản hồi khi tắt âm.

## 4. Cổng kiểm điều kiện, không tự thắng khi đủ đồ

Tạo `BP_Goal` là Actor, có Box Collision `GoalTrigger`. Dùng cùng cấu hình Query Only, Generate Overlap Events và Pawn Overlap như vật phẩm; biển/cổng trang trí không được chặn người chơi trước khi họ vào trigger. Tạo function **TryFinish** trong Character rồi nối:

```text
GoalTrigger.OnComponentBeginOverlap
  -> Cast OtherActor to BP_CollectorCharacter
  -> TryFinish (Target = kết quả Cast)

TryFinish
  -> Branch(Won)
       True  -> Return
       False -> Branch(Collected >= Required)
                 True  -> Set Won = true
                       -> Set StatusLabel("Hoàn thành! Nhấn R để chơi lại.")
                       -> RefreshHUD
                 False -> Set StatusLabel("Còn thiếu {Remaining} vật phẩm.")
                       -> RefreshHUD
```

Ở dòng thiếu vật, dùng Format Text với `Remaining = Required - Collected`. Đặt đúng một Goal. “Khóa” ở đây nghĩa là **chưa thể thắng**; cổng bản cơ bản không có tường chắn. Tới cổng sớm để thử thông báo; sau khi nhặt đủ, vào cổng lại để phát Begin Overlap mới. Không đặt vật cuối trong cùng vùng cổng, nơi thứ tự hai sự kiện có thể làm kết quả khó đoán. Khi đã thắng, giữ input game: nhân vật có thể đi tiếp nhưng không được ghi thắng lần hai.

## 5. R khởi động lại trọn ván

Thay dây debug `IA_Restart.Started` bằng **Open Level (by Name)**. Name là `/Game/Collect3D/Maps/L_Collect3D`, không phải đường dẫn ổ đĩa, cũng không có đuôi `.umap`. Dùng **Absolute** để không mang tùy chọn travel cũ. Nạp map tạo lại Character, Actor, HUD; chỉ gán `Collected = 0` sẽ không hồi sinh vật đã phá. Xóa Print String của E; có thể bỏ mapping E nếu không làm phần nâng cấp.

Chạy R khi mới nhặt một vật và khi thắng: mỗi lượt lại đúng một HUD, đủ ba vật, nhân vật ở PlayerStart. R không hoạt động? Kiểm Started, context và focus. R mở lỗi map? Kiểm package path, Save All và danh sách map sẽ cook ở phần sau.

**Biến thể nhấn E:** thay nhặt tự động bằng ghi nhận vật ở gần tại Begin Overlap, xóa đúng tham chiếu tại End Overlap; chỉ nhấn E mới gọi chức năng nhặt của vật đã chọn. Nếu có nhiều vật gần nhau, chọn vật hợp lệ gần nhất. Giữ kiểm thử nhặt một lần, và đừng đồng thời bật cơ chế chạm tự nhặt.

## 6. Thay model và animation mà không sửa luật

Bước này làm sau vòng chơi cơ bản; mannequin template đủ cho bản đóng gói đầu tiên.

1. Xuất từ Chương 17 một FBX Skeletal Mesh đã skin/weight, cộng Idle và Walk “tại chỗ” từ cùng rig. Import mesh vào `/Game/Collect3D/Art` dưới dạng **Skeletal Mesh**; với rig mới để Unreal tạo Skeleton. Import Idle và Walk thành từng **Animation Sequence** riêng, chọn đúng Skeleton của mesh và Preview từng clip. Hộp import có thể khác giữa các bản UE, nên xác nhận lại tài sản tạo ra và Skeleton của nó.
2. Chọn Mesh Component trong Character, đổi Skeletal Mesh và sửa **Relative Location/Rotation** cho chân gần sàn, mặt nhìn đúng hướng. Giữ nguyên capsule và CharacterMovement lúc đầu. Camera, nhặt đồ và cổng phải vẫn hoạt động dù vừa thay hình.
3. Tạo **Animation Blueprint** `ABP_Collector` cho Skeleton này. Thêm biến Float `Speed`. Trong Event Graph nối **Blueprint Update Animation → Is Valid? (Try Get Pawn Owner) → Set Speed**, với giá trị từ **Get Velocity → Vector Length XY**. Trong AnimGraph nối State Machine → Output Pose; Entry vào Idle. Idle và Move phát hai clip lặp tương ứng. Luật chuyển Idle → Move là `Speed > 10` cm/s, chiều về là `Speed < 5` cm/s; khoảng cách hai ngưỡng tránh giật khi tốc độ quanh mốc.
4. Ở Mesh đặt **Animation Mode = Use Animation Blueprint**, **Anim Class = ABP_Collector**. Kiểm đứng/đi/dừng. Với đúng hai clip, lúc nhảy model vẫn phát Idle hoặc Walk, chấp nhận được cho bài. Khi thêm clip nhảy, dùng IsFalling của CharacterMovement và state Air. Nếu muốn chuyển clip mannequin sang rig khác, tìm **IK Rig / IK Retargeter** thay vì gắn Skeleton khác và đoán rằng clip chạy.
5. Thử đi sau tường với Spring Arm của chương trước. Quan sát chân trượt, T-pose, máy quay va chạm hoặc model lệch khỏi capsule; sửa từng phần và kiểm lại pickup trước khi sang bước sau.

```text
Vận tốc ngang -> Speed -> Idle hoặc Move -> Output Pose
Capsule + CharacterMovement -> vị trí thật -> overlap vào vật/cổng
```

C++ là một đường học tiếp để tổ chức hệ thống dùng chung, viết kiểm thử hoặc tích hợp thư viện; không phải điều kiện hoàn thành vòng chơi này.

## 7. Đóng gói Windows và kiểm ngoài Editor

1. **Save All**. Trong **Project Settings → Maps & Modes**, đặt **Game Default Map = L_Collect3D**. Có thể đặt Editor Startup Map cùng map để mở project thuận tiện; nó không quyết định điểm vào bản đóng gói. Kiểm World Settings của map vẫn dùng `BP_CollectGameMode`.
2. Chọn cấu hình **Development** cho lượt đầu. Trong Project Settings → Packaging, mở thiết lập nâng cao nếu cần; thêm `L_Collect3D` vào **List of maps to include in a packaged build** để map nạp theo tên được cook. Nếu thử Shipping, thêm và kiểm cách thoát rõ ràng, chẳng hạn nút `Quit Game`; đừng dựa vào console.
3. Trên thanh công cụ Editor, dùng **Platforms → Windows → Package Project** (tên/vị trí menu có thể đổi giữa bản UE). Chọn một thư mục xuất ngoài Content. Nếu Editor báo thiếu Windows SDK hay toolchain, đọc thông báo cụ thể trong menu Windows hoặc Output Log rồi đối chiếu tài liệu của bản engine đang dùng; không đoán phiên bản cần cài.
4. Đợi thông báo thành công. Nếu thất bại, bắt đầu từ lỗi cụ thể đầu tiên trong Output Log, không từ dòng tổng kết “Packaging failed”. Sau khi thành công, đóng Editor rồi mở tệp `.exe` trong thư mục xuất. Muốn mang sang máy khác, chép cả thư mục build; tệp thực thi đứng một mình không chứa toàn bộ dữ liệu game.
5. Chạy bảng kiểm đầu chương với file xuất. Thử thêm: thu nhỏ cửa sổ xem HUD có mất chữ không; đứng gần tường xem camera còn theo không; tắt âm vẫn đọc được kết quả; thử R hai lần liên tiếp không nhân HUD.

Ghi lại phiên bản UE, tên map, phím chơi, nguồn tài sản tự thêm và tình trạng của mỗi bài kiểm. Viết “đã kiểm trong PIE, chưa kiểm Windows” nếu mới qua Editor. Các kết quả trong chương là **kỳ vọng của bài thực hành**, không phải thông báo bản build đã chạy.

### Đọc thêm từ Epic

- [Creating Widgets](https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine) và [Blueprint Quick Start: tạo Component và dùng Overlap](https://dev.epicgames.com/documentation/en-us/unreal-engine/quick-start-guide-for-blueprints-visual-scripting-in-unreal-engine)
- [FBX Skeletal Mesh Pipeline](https://dev.epicgames.com/documentation/en-us/unreal-engine/fbx-skeletal-mesh-pipeline), [FBX Animation Pipeline](https://dev.epicgames.com/documentation/en-us/unreal-engine/fbx-animation-pipeline) và [IK Rig](https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-engine-ik-rig)
- [Đổi map mặc định](https://dev.epicgames.com/documentation/en-us/unreal-engine/changing-the-default-level-of-an-unreal-engine-project) và [Packaging Your Project](https://dev.epicgames.com/documentation/en-us/unreal-engine/packaging-your-project)
