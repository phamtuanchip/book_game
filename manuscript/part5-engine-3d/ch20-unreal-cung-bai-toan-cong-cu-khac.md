---
chapter: 20
title: "Unreal: cùng bài toán, công cụ khác"
summary: "Cài Unreal Engine, đọc Level Editor và dựng đầu vào tương tác bằng Blueprint từ mẫu Third Person."
---
# Chương 20. Unreal: cùng bài toán, công cụ khác

Mai đã làm một sân chơi 3D bằng Unity. Đổi sang Unreal, Mai không đổi mục tiêu thành “học hết Editor”. Mai chỉ cần trả lời ba câu: ai nhận phím, ai giữ luật và thứ gì người chơi nhìn thấy? Mở một màn trống rồi viết lại bộ điều khiển, camera và chuyển động từ đầu sẽ làm ba câu đó khó trả lời hơn. Ta dùng mẫu Third Person để có sẵn những phần vừa đủ và chỉ thêm luật của mình.

**Đích của chương:** đi, chạy và nhảy trong map riêng; phím E phát đúng một sự kiện khi nhấn; biết phân biệt lỗi không nhận phím với lỗi trong luật chơi. E là bài tập nhập phím, không bắt buộc để nhặt đồ. Chương 21 dùng chính project này để làm vòng chơi thu thập rồi tới đích, có HUD và chơi lại. Không cần học C++, có tài sản trả phí hay cài engine thứ hai để so sánh.

## 1. Từ Launcher đến project

Bài dùng **Unreal Engine 5.x** trên Windows; các bước tham chiếu tài liệu UE 5.9. Ghi rõ số phiên bản mà bạn thực sự cài vào README. Tên menu, vị trí nội dung template và màn import có thể đổi giữa các nhánh UE 5; không có ảnh chụp Editor hay bản build đi kèm bài này.

1. Tải Epic Games Launcher từ trang chính thức, cài rồi đăng nhập. Đây là ứng dụng để tải và chọn phiên bản engine, không phải nơi dựng màn chơi.
2. Trong Launcher, mở **Unreal Engine → Library**. Tại **Engine Versions**, thêm một ô phiên bản nếu chưa có; chọn bản 5.x bạn định dùng rồi **Install**. Trong **Options**, giữ bộ thành phần đáp ứng bài Windows, chưa cần các đích di động hay editor debug symbols. Kiểm tra dung lượng yêu cầu hiện trên Launcher trước khi chọn ổ đĩa.
3. Bấm **Launch** để mở **Unreal Project Browser**. Chọn **Games → Third Person → Blueprint → Desktop**. Nếu có ô Variant, chọn mẫu mặc định **None**. Nếu có Quality Preset và máy yếu, chọn mức nhẹ hơn; không cần thêm Starter Content cho bài này.
4. Đặt tên `Collect3D_UE`, chọn một thư mục làm việc dễ tìm rồi **Create**. Lần mở đầu có thể mất thời gian chuẩn bị shader. Mở lại bằng tệp `.uproject`; giữ Launcher để quản lý đúng phiên bản.
5. Mở map mẫu nếu chưa vào sẵn, bấm **Play**, bấm vào Viewport để game nhận chuột. Thử WASD, rê chuột và Space. Bấm **Esc** để dừng Play in Editor (PIE).

**Mốc kiểm:** camera theo nhân vật, đi được qua sàn và nhảy. Nếu chưa qua mốc này, đừng tạo Blueprint mới: kiểm tra có đang Play chứ không phải Simulate, cửa sổ game đã nhận bàn phím chưa, và có chọn đúng map mẫu không.

## 2. Bốn khu vực cần dùng

| Khu vực | Dùng để làm gì ngay bây giờ? | Đối chiếu gần đúng với Unity |
| --- | --- | --- |
| Viewport | Chọn và đặt đồ vật; W/E/R khi sửa level là di chuyển/xoay/đổi tỉ lệ | Scene View; khi Play có thể dùng ngay viewport để chơi |
| World Outliner | Xem những Actor đã đặt trong map hiện tại | Hierarchy |
| Details | Xem và sửa thuộc tính của Actor hoặc Component đang chọn | Inspector |
| Content Browser / Content Drawer | Tìm và tạo tài sản của project: map, Blueprint Class, mesh, input action | Project |
| Output Log / Blueprint Compiler Results | Đọc lý do compile hoặc chạy lỗi | Console, nhưng thông báo phân bố ở nhiều cửa sổ |

Thử chọn một khối trong Outliner, bấm **F** khi đang ở Viewport để đưa góc nhìn tới nó, rồi xem **Transform** trong Details. Đây là di chuyển camera biên tập, không phải camera của nhân vật. Bấm **Play**, sau đó **Stop**: thay đổi thử trong phiên PIE không phải thay đổi đã lưu của map.

## 3. Một vật có hình, chưa chắc là nhân vật

- **Actor** là thực thể có thể được đặt hoặc sinh trong level: sàn, cổng, vật phẩm, đèn. Có Actor không có hình, chẳng hạn `PlayerStart`.
- **Component** bổ sung dữ liệu hoặc hành vi vào Actor. Một vật phẩm có thể có `StaticMesh` để vẽ, `Sphere Collision` để phát hiện ở gần. Hai vai trò độc lập: vô hiệu hình vẽ không mặc nhiên tắt va chạm.
- **Pawn** là Actor có thể được một Controller điều khiển. Một chiếc xe và một camera tự do có thể là Pawn mà không cần là người.
- **Character** là Pawn chuyên dùng cho kiểu nhân vật di chuyển với capsule va chạm và `CharacterMovement`. Trong mẫu Third Person, một Skeletal Mesh, một Spring Arm và Camera được gắn thêm vào Character.
- **PlayerController** đại diện việc điều khiển của người chơi; **GameMode** chọn luật và lớp Pawn mặc định. `PlayerStart` là điểm xuất phát; có Pawn đứng sẵn trong scene không đồng nghĩa người chơi đã điều khiển đúng Pawn đó.
- **Blueprint Class** là tài sản tạo lớp bằng đồ thị. Kéo cùng lớp vào map hai lần sẽ có hai **instance** riêng. Điều này giống một phần cách dùng Prefab trong Unity, nhưng Blueprint còn là lớp có thể kế thừa và tự định nghĩa hành vi, không phải bản sao một-một. Unreal Level cũng gần với Scene của Unity nhưng cách nạp map và chọn luật không giống hệt.

Ví dụ: muốn một khối phát sáng khi người chơi đi tới, thay Material trên Mesh xử lý vẻ ngoài, Sphere xử lý điều kiện ở gần, và Blueprint nối điều kiện với phản hồi. Đừng dùng độ to của hình vẽ để suy ra kích thước vùng kích hoạt.

## 4. Tạo map riêng và dùng lại bộ điều khiển

1. Mở Content Drawer, tạo thư mục `/Game/Collect3D`. Tạo thêm `Maps`, `Blueprints`, `UI`, `Art` dưới thư mục này. Không di chuyển cả bộ asset template sang đó; dự án mới có thể tham chiếu tài sản gốc.
2. Khi đang mở map Third Person, **File → Save Current Level As**; lưu bản sao `/Game/Collect3D/Maps/L_Collect3D`. Giữ một vùng sàn bằng, tài sản ánh sáng và `PlayerStart`; không cần xóa các khối bên ngoài tuyến chơi.
3. Tìm Character mẫu trong Content Browser, thường là `BP_ThirdPersonCharacter`. **Duplicate** thành `BP_CollectorCharacter` trong thư mục Blueprints. Mở **Components**: tìm Capsule, Mesh, Camera Boom/Spring Arm và Follow Camera. Mở Event Graph và xem các action dùng để Move, Look và Jump; chưa sửa cách chuyển động.
4. Tạo Blueprint Class dựa trên **GameModeBase**, đặt `BP_CollectGameMode`. Trong **Class Defaults**, đặt **Default Pawn Class** thành `BP_CollectorCharacter`. Mở **World Settings** của map riêng, đặt **GameMode Override** thành GameMode mới. Nếu template phiên bản của bạn thiết lập input ở **PlayerController Class** riêng, đặt lớp Controller tương ứng từ GameMode mẫu vào GameMode mới để giữ thiết lập đó. Kiểm tra không có Character đặt sẵn với Auto Possess Player chiếm người chơi.
5. **Compile → Save All**. Chạy và kiểm lại WASD, chuột, Space. Nếu nhân vật rơi xuyên sàn, kiểm tra Collision của sàn rồi đặt `PlayerStart` rõ ràng phía trên sàn. Nếu camera không theo nhân vật mới, trong khi PIE chạy hãy chọn đối tượng đang được điều khiển trong Outliner để xác nhận đúng lớp.

Với camera mẫu, thử thay **Target Arm Length** từ giá trị gốc thành một giá trị gần hơn, ví dụ 320 cm; lưu giá trị cũ để so sánh. Đặt một khối chắn có phản hồi chặn kênh **Camera**, giữ **Do Collision Test** của Spring Arm, rồi lùi gần khối. Nếu cấu hình đúng, camera thu về để tránh đi xuyên vật cản. Không sửa đồng thời tiêu cự, vị trí mesh và chiều dài tay đòn khi chưa biết yếu tố nào tạo khác biệt.

## 5. Nhấn E đi qua những đâu?

```text
Bàn phím E
    -> IMC_Collector: E tương ứng IA_Interact
    -> Enhanced Input Local Player Subsystem đang dùng context
    -> BP_CollectorCharacter: IA_Interact (Started)
    -> hành động của ván chơi
```

**Input Action (IA)** đặt tên cho ý định. **Input Mapping Context (IMC)** gắn ý định đó với phím hoặc nút điều khiển. Một context chỉ có tác dụng khi đã được kích hoạt cho local player. Ta giữ context của template để WASD và camera vẫn chạy, rồi kích hoạt một context nhỏ cho bài tập.

1. Trong thư mục Blueprints, dùng **Add → Input → Input Action** tạo `IA_Interact` và `IA_Restart`. Đặt mỗi action là **Digital (Bool)**, không thêm Trigger hoặc Modifier.
2. Tạo **Input Mapping Context** `IMC_Collector`; thêm hai dòng `IA_Interact → E` và `IA_Restart → R`. Kiểm tra E/R không có chức năng khác trong context mẫu đang hoạt động.
3. Cách dễ kiểm trong bài một người chơi: mở **Level Blueprint** riêng của `L_Collect3D`, nối sơ đồ dưới đây. Tìm node lấy **Enhanced Input Local Player Subsystem** bằng cách kéo từ kết quả `Get Player Controller` (chọn node nhận PlayerController nếu có nhiều biến thể), rồi nối nó vào `Add Mapping Context`. Nếu BeginPlay đã có logic, dùng `Sequence` để bổ sung thay vì xóa dây cũ. Khi mở lại cùng map, thêm lại cùng một mapping context không tạo hai mapping E khác nhau.
4. Trong Event Graph của `BP_CollectorCharacter`, tìm event **Enhanced Input Action IA_Interact**. Nối chân thực thi **Started** tới `Print String` với nội dung `E: đã nhận`. Làm tương tự cho R với dòng `R: đã nhận`. Nhấn phím một lần rồi giữ khoảng hai giây: kỳ vọng chỉ có một dòng cho lần nhấn đó. Đừng dùng `Triggered` cho bài test nhấn một lần; với cấu hình mặc định, nó có thể chạy lặp khi giữ phím.

```text
Level Blueprint của L_Collect3D
BeginPlay -> Is Valid? (Enhanced Input Local Player Subsystem) -> Add Mapping Context
                        ^                                       IMC = IMC_Collector
                       Get Player Controller (0)                 Priority = 1

Event Graph của BP_CollectorCharacter
IA_Interact.Started -> Print String("E: đã nhận")
IA_Restart.Started  -> Print String("R: đã nhận")
```

Sơ đồ trong sách là bản đồ nối node, không phải đoạn mã để dán vào Unreal. Pin trắng điều khiển thứ tự chạy; các pin màu mang dữ liệu như số, chuỗi hay tham chiếu. Một biến tham chiếu đến Actor không phải một Actor mới. **Construction Script** hỗ trợ khởi tạo lúc dựng; **Event BeginPlay** chạy khi bắt đầu chơi. Chưa cần `Event Tick` để dò phím hay tăng điểm.

## 6. Chẩn đoán theo từng lớp

| Hiện tượng | Kiểm đầu tiên |
| --- | --- |
| Không đi được, E cũng im | Focus, chế độ Play, Pawn đang được điều khiển, GameMode của map |
| Đi được nhưng E/R im | Context mới có được Add cho local player? Level hiện tại có đúng Level Blueprint? Mapping E/R có được lưu? |
| Một lần giữ phím in nhiều dòng | Dây đang nối Started hay Triggered? Có đăng ký action ở hai Blueprint cùng lúc không? |
| Viewport đúng nhưng chạy lại mở map khác | Editor Startup Map và Game Default Map là hai thiết lập khác nhau; chương sau sẽ đặt cả hai |
| Compiler báo lỗi pin/reference | Compile từng Blueprint, đọc lỗi đầu tiên, kiểm tra kiểu Object Reference khác Class Reference |

Khi qua các mốc, lưu phiên bản trong ghi chú: engine, map đang dùng, cách nhập lệnh và kết quả thử. Đến Chương 21, thay hai `Print String` bằng luật thật; không giữ message debug như cách hiển thị thông tin chính.

**Thực hành thêm:** đổi E thành F trong `IMC_Collector` mà không sửa Event Graph; kiểm tra E ngừng hoạt động và F thay thế được. Đổi lại E trước khi sang chương sau. Cách này cho thấy “ý định” độc lập với “phím”.

### Đọc thêm từ Epic

- [Cài Unreal Engine](https://dev.epicgames.com/documentation/en-us/unreal-engine/install-unreal-engine) và [Third Person Template](https://dev.epicgames.com/documentation/en-us/unreal-engine/third-person-template-in-unreal-engine)
- [Đối chiếu Unity với Unreal](https://dev.epicgames.com/documentation/en-us/unreal-engine/unity-to-unreal-engine-overview) và [Blueprint Quick Start](https://dev.epicgames.com/documentation/en-us/unreal-engine/quick-start-guide-for-blueprints-visual-scripting-in-unreal-engine)
- [Thiết lập Character](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-a-character-in-unreal-engine) và [Enhanced Input / Input Overview](https://dev.epicgames.com/documentation/en-us/unreal-engine/input-overview-in-unreal-engine)
