---
chapter: 19
title: "Unity: Nhặt vật, về đích và đóng gói bản chơi"
summary: "Viết luật điểm và thắng, kiểm tra lượt mới, rồi đóng gói bản Windows độc lập."
---
# Chương 19. Unity: Nhặt vật, về đích và đóng gói bản chơi

## Mục tiêu

Biến sân Chương 18 thành một trò chơi có đầu và cuối. Luật đủ ngắn để nói trong một câu: **đi nhặt đủ ba viên pin (mỗi viên một điểm), rồi bước vào đích xanh để thắng**. Đến đích sớm chỉ báo khóa, không trừ điểm. Sau khi thắng, người chơi dừng di chuyển; **R** làm lại từ đầu, cả khi đang chơi lẫn lúc đã thắng. Không có mạng, kho đồ hay save giữa lượt.

## 1. Đặt pin và đích

Dựng thêm các đối tượng dưới đây trong chính cảnh `CollectAndExit`. Để Rotation = (0,0,0) và vừa đặt xong thì lưu cảnh.

| Tên | Primitive | Position (X,Y,Z) | Scale (X,Y,Z) |
| --- | --- | --- | --- |
| PickupA | Sphere | (−5,0.55,−5) | (0.75,0.75,0.75) |
| PickupB | Sphere | (+5,0.55,+1) | (0.75,0.75,0.75) |
| PickupC | Sphere | (−4,0.55,+6) | (0.75,0.75,0.75) |
| Goal | Cylinder | (0,0.06,+9) | (2.5,0.06,2.5) |

Bỏ Collider trên cả bốn đối tượng. Gán một Material vàng cho pin và xanh lam cho đích để chúng dễ nhận ra. Đây là tài sản tạo bằng khối có sẵn trong Unity, không cần tải hình hay mesh của người khác. Đích là **một vạch kiểm tra vô hình trên đĩa**, không phải một cánh cửa vật lý. Người chơi có thể đi qua đĩa từ đầu nhưng chưa thắng.

Sao chép `CollectionRules.cs` và `PrototypeRun.cs` từ `code/chapter-19/UnityPrototype/Assets/Scripts/` vào `Assets/Scripts/` cạnh file của Chương 18. Tạo **Create Empty → GameRules**; gắn component **Prototype Run** lên GameRules. Kéo Player từ Hierarchy vào ô **Player**, đích vào **Goal**, đặt **Pickups → Size = 3** rồi kéo A, B, C lần lượt vào ba dòng. Không kéo cùng một pin vào hai ô. Lưu cảnh. Không gắn `CollectionRules` vào Hierarchy: nó là lớp C# giữ luật, không phải component.

**Điểm kiểm tra:** vào Play, thấy `Score: 0 / 3`. Nếu Console báo phải gán Player/Goal/Pickups, thoát Play và sửa các ô còn trống. Chưa nhặt được mà vào được đích không phải lỗi: quan sát thông báo khóa.

## 2. Chia phần luật và phần trình bày

`CollectionRules` không biết Sphere, GameObject hay Camera. Nó biết số pin phải nhặt, tập ID đã nhặt, và lượt đã thắng hay chưa. Có ba hay một nghìn lần báo nhặt cùng một ID thì điểm vẫn chỉ tăng một lần. Khi đủ điểm, `GoalUnlocked` là đúng; `Won` chỉ đúng sau `TryFinish`. Hai biến này trả lời hai câu hỏi khác nhau.

```csharp
public bool TryCollect(int id)
{
    if (Won || id < 0 || id >= Target) return false;
    return collected.Add(id);
}

public bool TryFinish()
{
    if (Won || !GoalUnlocked) return false;
    Won = true;
    return true;
}
```

`PrototypeRun` nối luật vào cảnh. Sau khi Player di chuyển, script so khoảng cách trên mặt sàn đến từng viên pin. Ở trong bán kính 0.85 và được luật nhận thì pin biến mất. Script chỉ thử chốt thắng ở **lần bước vào** vòng đích bán kính 1.25; nếu tới sớm, rời vòng rồi quay lại sau khi đủ pin. Điểm có một nguồn duy nhất: `rules.Score`. HUD đọc lại số đó, không tăng nó.

```csharp
float x = a.x - b.x;
float z = a.z - b.z;
return x * x + z * z <= radius * radius;
```

Bỏ qua Y vì sân chỉ có một tầng. Cách so bình phương tránh lấy căn và đủ cho một bài nhỏ chạy bộ. Đừng lấy nguyên phép thử này sang bản đồ hai tầng, vì người ở tầng dưới có thể nhặt pin trên đầu. Khi thêm tầng, dùng khoảng cách đủ ba trục hoặc vùng trigger 3D, rồi viết riêng ca kiểm tra khác tầng. Ở tốc độ rất cao cũng không nên chỉ kiểm tra vị trí cuối khung vì nhân vật có thể nhảy qua vùng nhận.

HUD dùng `OnGUI` và chỉ đọc trạng thái. Hàm đó có thể được gọi nhiều lần một khung nên không đặt logic nhặt vật trong đó. Đây là giao diện gỡ lỗi dùng để hoàn tất bài, không cần mang nguyên sang sản phẩm.

## 3. Cho phép nạp lại cảnh

1. Mở **File → Build Profiles**. Trong **Platforms → Scene List**, chọn **Add Open Scenes** khi đang mở `CollectAndExit`. Giữ dấu chọn bên cạnh cảnh. Đưa cảnh này lên đầu danh sách để file chạy mở đúng sân ngay, không vào SampleScene khác.
2. Nếu profile đang ghi đè danh sách cảnh riêng, thêm cảnh vào **danh sách của profile đang dùng**, không chỉ danh sách toàn cục. Bỏ chọn cảnh mẫu không dùng. Lưu project.
3. Chạy Play, nhặt một viên rồi nhấn **R**. `SceneManager.LoadSceneAsync` nạp lại cảnh hiện tại với `LoadSceneMode.Single`. Mỗi lần nạp lại có đối tượng GameRules mới, điểm bằng 0 và pin xuất hiện lại; không có biến static giữ điểm giữa hai lượt. `reloading` chặn tạo nhiều lần nạp trong khi lần đầu đang chạy.

Nếu hiện `Add this scene to the active Build Profile before restarting.`, script không nạp cảnh. Hãy kiểm tra đúng cảnh đã lưu, trong đúng Scene List và vẫn được chọn.

## 4. Đưa Mầm-01 từ Blender vào sân, không thay luật

Trước hết chạy được một lượt bằng Capsule. Ta tiếp tục nhánh **FBX → Unity** từ chương 17. Dùng FBX do bạn xuất từ bài Blender, không dùng file GLB node cứng để giả định đã có skeletal rig. Nếu chưa có FBX khớp, giữ Capsule và làm hết lượt chơi; chưa đánh dấu đạt ca tích hợp model.

1. Đặt FBX và texture trong `Assets/Art/Characters/Mam01/`. Mở preview trong Importer. Với rig robot không theo sơ đồ người, chọn **Generic** nếu file có rig phù hợp. Kiểm Idle/Walk trong tab Animation; bật Loop Time cho hai clip này và Apply. Nếu không có clip, quay về bài xuất thay vì thêm một clip rỗng.
2. Thêm instance FBX bên dưới `Player` dưới tên `Visual`; tắt **Renderer** của Body cũ hoặc ẩn riêng Body. Giữ `CharacterController`, script và scale gốc của Player. Đặt chân Visual ngang Y=0 của Player, chỉnh vị trí/hướng ở Visual; nếu muốn hình cao gần như Capsule trong sân, đo trước rồi chỉnh scale ở Visual, không kéo giãn collider để bù ảnh.
3. Tạo Animator Controller có `Idle` mặc định, `Walk`, tham số float `Speed`. Tạo Idle → Walk với `Speed > 0.10`, Walk → Idle với `Speed < 0.08`, tắt Has Exit Time và đặt chuyển cảnh ngắn. Gắn Animator và controller lên Visual, tắt Apply Root Motion. Chép `Mam01Animation.cs` vào `Assets/Scripts`, gắn lên **cùng GameObject với Animator** và kéo Player vào trường Player.
4. Chạy lượt kiểm: đứng yên thấy Idle; đi khắp sân thấy Walk; đẩy thẳng vào tường phải về Idle nếu không thật sự dời ngang. Script đọc quãng dời đo sau `CharacterController.Move`, không đọc phím làm tốc độ. Nếu người đi đúng mà hình sai, kiểm Animator, clip và chiều Visual; nếu luật mới sai, hiện lại Body để tách lỗi hình và luật. Chạy lại cả ca cửa khóa, thắng và nhấn R.

`Jump` vẫn có trong phiếu giao tài sản để xem thử trong preview; sân này không có luật nhảy, nên không tự gắn animation Jump để giả vờ có bước nhảy. Các thao tác nhập/vận hành Animator ở trên chưa được xác minh trong Unity Editor.

## 5. Tạo bản Windows và thử không dựa vào Editor

Trong **Build Profiles**, chọn **Windows**. Nếu chưa hoạt động thì dùng **Switch Profile** hoặc **Switch Platform** theo nút hiện trên Editor. Nếu Windows không có sẵn, thêm module Windows Build Support tương ứng đúng bản Editor trong Unity Hub rồi mở lại project. Để kiến trúc mặc định phù hợp máy x64, chọn **Build and Run** và xuất tới một thư mục như `Builds/Windows` bên ngoài `Assets`. Development Build là tùy chọn khi cần log, không phải điều kiện để chơi.

Khi cửa sổ game mở, thực hiện trọn bộ: đi thẳng lên đích bằng cách vòng qua Barrier và tránh pin; xác nhận đích còn khóa. Quay lại nhặt đủ ba viên, vào vòng đích lần nữa; xác nhận thông báo thắng. Nhấn R và chơi lại. Sau đó đóng game rồi chạy lại `CollectAndExit.exe` (hoặc tên sản phẩm bạn đã đặt). Giữ EXE cùng thư mục dữ liệu và DLL do Unity xuất; gửi riêng EXE sẽ không đủ.

## Checklist nghiệm thu

Cột dưới là **kết quả mong đợi**, không phải kết quả chạy đã quan sát của bản thảo. Lặp trong Editor và trong bản Windows:

| Tình huống | Kết quả mong đợi |
| --- | --- |
| Mở game | Player ở điểm xuất phát, có ba pin, HUD 0/3 |
| Bước vào đích khi 0/3 hoặc 2/3 | Báo cổng khóa; vẫn đi được |
| Nhặt một viên rồi quay lại vị trí cũ | Pin biến mất; điểm không tăng nữa |
| Nhặt viên cuối ở xa đích | HUD 3/3 và báo đích mở; chưa thắng |
| Bước vào đích khi 3/3 | Báo thắng một lần; phím đi không còn tác dụng |
| Nhấn R ở 1/3 hoặc sau khi thắng | Trở về điểm đầu, có đủ ba pin, HUD 0/3 |
| Đóng Editor, mở EXE trong thư mục build | Vẫn hoàn tất đủ một lượt và nạp lại cảnh bằng R |

Có tệp kiểm thử đơn giản `code/chapter-19/tests/CollectionRulesSmoke.cs` cho luật thuần C#. Nó kiểm tra ID trùng và sai, thắng sớm, nhặt đủ nhưng chưa bước vào đích, kết thúc và tạo lượt mới. Không đưa tệp test có `Main` vào `Assets`; chạy ngoài Unity với một console project rồi thêm đúng **hai** file `CollectionRules.cs` và `CollectionRulesSmoke.cs`, xóa Program.cs mặc định của project test, và chạy `dotnet run`. Test này không đo vị trí (XZ), kiểm tra nút bàn phím hay thay cho bản chạy độc lập.

## Bài tập

Đổi một vị trí pin sao cho có hai lộ trình gom đủ nhưng không lộ trình nào đi xuyên Barrier. Nhờ người khác chơi mà không nói trước vị trí pin. Nếu họ không nhận ra đích phải đi vào sau viên cuối, thử tăng độ tương phản và sửa câu HUD trước khi thêm tính năng.

Khi sang Unreal, giữ nguyên điều kiện thắng rồi so ba câu hỏi: sự kiện nào đổi điểm, lớp nào giữ trạng thái lượt và nút R đặt lại những gì. Nếu đổi cả luật lẫn engine cùng lúc, rất khó biết khác biệt đến từ đâu.

## Tài liệu chính thức (Unity 6.0)

- [SceneManager.LoadSceneAsync](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/SceneManagement.SceneManager.LoadSceneAsync.html)
- [Build Profiles window reference](https://docs.unity3d.com/6000.0/Documentation/Manual/build-profiles.html)
- [Manage scenes in a build](https://docs.unity3d.com/6000.0/Documentation/Manual/build-profile-scene-list.html)
