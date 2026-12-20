---
chapter: 12
title: "Từ Qua sân Canvas đến biến thể chạy–nhảy Unity"
summary: "Tái dùng cấu trúc một lượt chơi, đổi sang chạy ngang và nhảy, rồi dựng collider và hoạt ảnh trong Unity."
---
# Chương 12. Đưa Qua sân 2D từ Canvas vào Unity

## Mục tiêu

Bản Canvas ở chương 9 là game nhìn từ trên xuống: đi bốn hướng, nhặt ba mảnh sáng rồi mở cửa. Bài Unity 2D này là **một biến thể chạy–nhảy nhìn ngang**, không phải bản chuyển nền tảng giữ nguyên luật. Bạn dùng phím trái/phải, Space để nhảy, tránh bẫy và hố, rồi vào cửa để thắng. R thử lại.

## 1. Xác định luật đổi, cấu trúc giữ

{{fig:canvas-sang-unity-2d}}

| Thành phần | Canvas chương 9 | Unity chương 12 |
| --- | --- | --- |
| Một lượt chơi và phím thử lại | Tìm đồ → tới cửa → thắng → chơi lại | Chạy, né, qua cửa hoặc thua → chơi lại. Giữ cách tách trạng thái và hiển thị. |
| Điều khiển | Bốn hướng trên mặt phẳng, không nhảy | Trái/phải và Space. Thêm trọng lực; lấy mẫu bàn phím ở Update, áp dụng nhảy ở FixedUpdate. |
| Điều kiện thắng | Nhặt đủ ba mảnh mới mở cửa | Vào cửa khi không chạm bẫy. Bài này không có thu thập vật phẩm. |
| Hình và vùng chạm | Vẽ sprite; mã so hộp va chạm | SpriteRenderer/Animator vẽ; Collider2D và trigger xét kết quả. Tư thế không thay luật. |
| Mặt phẳng | X ngang, Y màn hình tăng xuống | X ngang, Y thế giới tăng lên; camera nhìn theo chiều sâu Z. |

Đừng bê tọa độ trực tiếp. Nếu origin Canvas là giữa ngang, ở mặt sàn `(cx, cy)`, phép đổi từ pixel sang unit thường có dạng `((px-cx)/k, (cy-py)/k)` với k là hệ số bạn chọn cho bố cục. **Pixels Per Unit** của sprite chỉ quyết định kích thước hình trong Editor, không tự chỉnh vận tốc hoặc collider. Chương 13 giữ đúng luật chạy–nhảy ở đây để cho bạn thấy sự khác biệt giữa 2D và một sân nhìn có chiều sâu. Chương 18–19 quay lại họ bài toán nhặt đủ đồ rồi mở cửa của Canvas.

## 2. Nhập một sprite sheet, chưa bắt buộc animation

1. Lấy `code/chapter-09/robot.png` đi kèm sách (xuất từ SVG nguyên bản Mầm-01, 72 × 24 px) hoặc PNG sprite sheet bạn tự tạo. Chép vào `Assets/Art`. Chọn file trong Project; Inspector đặt **Texture Type = Sprite (2D and UI)**, **Sprite Mode = Multiple**, **Pixels Per Unit = 30**, Apply. Pixel art thường dùng Filter Mode **Point** và cân nhắc Compression None để kiểm pixel nét. Với ảnh vẽ lớn, đừng mặc định Point.
2. Mở **Sprite Editor**. Nếu nút không có, kiểm package **2D Sprite** trong Package Manager và Texture Type. Trong Sprite Editor chọn **Slice → Grid By Cell Size** nếu ảnh có lưới đều, nhập 24 × 24 cho PNG đi kèm, hoặc kích thước một ô đúng với file bạn tự vẽ. Nếu ảnh có margin/gutter, điền Offset/Padding tương ứng; nếu dùng Automatic thì kiểm tay không cắt mất tay/chân. Chọn Bottom Center nhất quán cho bài này. Apply ở Sprite Editor.
3. Mở mũi tên cạnh PNG trong Project. Bạn phải thấy các sprite con, mỗi sprite là một ô. Kéo **một sprite con** vào Scene, không lấy nguyên tấm sheet làm hình nhân vật. Phân biệt pivot của ảnh (điểm để nó đặt hình) với collider gameplay.
4. Nếu sprite đang hoạt hình xấu, vẫn dùng Square bằng màu như chương 11 để hoàn tất luật trước. Sau khi chơi được, thêm `Visual` làm con của Runner, vị trí local `(0,-0.4,0)`, scale 1 và gắn Sprite Renderer vào con. Ô 24 px tại 30 PPU cao 0,8 unit; phần alpha có thể khiến thân nhìn thấp hơn, nên kiểm chân bằng cách nhìn Scene thay vì tăng kích thước collider. Bước này cho phép lật ảnh và đổi pivot mà không xê dịch probe hoặc collider gốc.

### Tư thế chạy không quyết định thắng

Mở **Window → Animation → Animation** khi chọn `Visual`, tạo clip `Idle.anim` và `Run.anim` từ các sprite con phù hợp. Thêm track **Sprite Renderer → Sprite**, kéo từng tư thế vào các mốc mong muốn; kiểm **Samples** trong cửa sổ Animation (có thể cần menu của cửa sổ) để biết số mẫu/giây. Tạo hoặc dùng Animator Controller gắn qua **Animator** trên Visual. Trong Animator tạo tham số bool `Moving`, cho trạng thái Idle ↔ Run hai transition tương ứng; tắt Has Exit Time nếu muốn phản ứng tức thời, điều chỉnh Transition Duration ngắn, và bật `Loop Time` ở clip chạy. Script mẫu sẽ cập nhật bool nếu bạn kéo Animator vào trường tùy chọn. Đừng gắn Animator khiến nó keyframe Transform gốc của Rigidbody2D. Đổi hướng bằng `SpriteRenderer.flipX` của Visual trong bản mở rộng; không cần lật collider hoặc chân dò.

## 3. Dựng scene `02-QuaSan2D`

Tạo scene mới cùng template. Giữ Runner gốc scale 1; đặt Size của BoxCollider2D bằng `(0.8,0.8)` và chỉnh hình ở Visual riêng. Camera `(0, 1.5, -10)`, rotation `(0, 0, 0)`, Orthographic Size `4.5`, Game view 16:9. Bảng sau dùng Square sprite mặc định rộng/cao khoảng một unit; nếu asset của bạn khác, chỉnh scale hoặc collider để đạt kích thước trong bảng. Nên để sprite hiển thị bên ngoài Rigidbody2D hoặc trên Visual con. Với sprite gốc dùng tạm, sự lệch collider nhìn thấy ngay trong Scene.

| Vật | Position (X,Y,Z) | Kích thước mong muốn | Component |
| --- | --- | --- | --- |
| Ground | (0, -0.5, 0) | (12, 1) | SpriteRenderer, BoxCollider2D, layer Ground; mặt trên Y=0 |
| Runner | (-4, 0.45, 0) | (0.8, 0.8) | Rigidbody2D Dynamic, BoxCollider2D không trigger, QuaSanRunner2D |
| FootProbe, con Runner | dưới chân khoảng 0,43 unit so với tâm | chỉ là Transform | Empty child, không cần renderer hay collider |
| Hazard | (0, 0.25, 0) | (1, 0.5) | BoxCollider2D Is Trigger, tag Hazard |
| Goal | (4.5, 0.75, 0) | (0.45, 1.5) | BoxCollider2D Is Trigger, tag Goal |

Trong **Edit → Project Settings → Tags and Layers**, thêm layer `Ground` và tags `Hazard`, `Goal`; đặt đúng tag/layer trên từng GameObject. Tag nhận diện cửa và bẫy; layer giới hạn phép dò mặt đất. Không cho Runner, Hazard hoặc Goal vào layer Ground. Nếu Runner bị scale (0.8, 0.8, 1), nhập Local Position Y của FootProbe khoảng `-0.54` để đạt -0,43 unit thế giới; đừng đặt -0,43 local rồi quên scale cha. Dùng gizmo hoặc Inspector để đo. Với Runner để scale 1, nhập -0,43 trực tiếp. Chọn Rigidbody2D, Gravity Scale `1`, **Freeze Rotation Z**, Interpolate **Interpolate** (tùy chọn để nhìn mượt), Collision Detection **Continuous** nếu thấy xuyên khi tăng tốc; bình thường kiểm kích cỡ collider trước.

Chép `code/chapter-12/QuaSanRunner2D.cs` vào `Assets/Scripts`, gắn vào Runner. Kéo FootProbe vào trường **Foot Probe**, đặt LayerMask **Ground**, tùy chọn kéo Animator đã tạo. Nếu bạn biến Ground thành CompositeCollider2D hoặc Tilemap, phải kiểm mặt nền vẫn có collider, layer dò không đổi và script không cần biết sprite là tile hay vuông. Bài này không đòi Composite/Tilemap.

## 4. Chạy ca kiểm thử

- Lần 1: cứ giữ D/→, **không** nhảy, Runner chạm bẫy → **Thua**. R đưa về chỗ bắt đầu.
- Lần 2: khi còn cách bẫy khoảng một đến hai unit, bấm Space và giữ phải, đáp qua bẫy rồi vào cửa xanh → **Thắng**. Đây là điểm bắt đầu chỉnh cảm giác, không phải một mốc duy nhất đúng.
- Lần 3: chạy hẳn sang mép trái, rơi dưới `fallY` → **Thua**. R thử lại; đừng disable cả GameObject của nhân vật, nếu không Update không còn đọc phím R.
- Lần 4: bấm/giữ Space trên không; không có bước nhảy thêm. Bấm đúng một lần trên đất được nhận trong `Update` rồi dùng một lần ở `FixedUpdate`.
- Lần 5: để camera nhìn nhân vật nhưng tạm tắt Animator; luật vẫn, chỉ tắt đổi tư thế. Inspector của Collider không được lắc theo clip.

Với bản 6000.0, mã dùng `Rigidbody2D.linearVelocity`. Cập nhật velocity ở `FixedUpdate`, Unity tự tích phân theo nhịp vật lý, nên không nhân tiếp `fixedDeltaTime` cho velocity. `Update` vẫn đọc cạnh nhấn phím; nếu dùng `wasPressedThisFrame` chỉ trong FixedUpdate thì có thể lệch nhịp lấy mẫu. Trong tutorial, trigger được xếp cờ và chốt ở bước vật lý tiếp theo, hiểm nguy ưu tiên nếu chạm cả hai giữa hai lần chốt. Đừng sửa đồng thời `transform.position` để chạy và velocity để nhảy trên cùng Rigidbody Dynamic trong mỗi khung; trạng thái vật lý dễ bị giằng.

| Lỗi | Kiểm trước |
| --- | --- |
| Nhảy không được, nhưng X di chuyển | Xem Focus, vị trí FootProbe, bán kính, layer Ground; collider Ground không được là trigger. |
| Vượt qua bẫy như không có | Tên tag phân biệt hoa/thường; Hazard có Is Trigger, Runner có Rigidbody2D; kiểm layer collision matrix. |
| Sprite va vào đích nhưng không thắng | Collider không bám theo ảnh mới hoặc loại collider 3D/2D bị nhầm. Mở Edit Collider và nhìn trong Scene. |
| Vật đi xuyên sàn khi tăng vận tốc | Giảm tốc khi kiểm, kiểm scale/độ dày/layer, thử Continuous. Không sửa bằng cách tăng mỗi FPS. |
| Không xuất được build có scene đúng | Nếu build ở bước tùy chọn, mở **File → Build Profiles** rồi kiểm Scene List và đích; nút Play một scene không tự đưa scene đó vào build. |

## Bài tập và lời giải mẫu

1. **Đo tốc độ trong Unity.** Tăng/giảm FPS render của Editor (ví dụ trong Game view có bật VSync hay không). Tốc độ vật lý theo giây giữ gần giá trị cài, nhưng hình có thể nhìn không mượt bằng. Không dùng tốc độ tính theo số lần vẽ.
2. **Sao chép bẫy.** Tạo prefab từ Hazard, tạo instance mới ở x=2, giữ BoxCollider2D Is Trigger và tag. Biến minh họa khó quá? Di chuyển đích sang x=5 và bẫy thứ hai ra xa để có đủ sân đáp. Lý do: phối nhịp và khoảng trống quan trọng hơn chỉ tăng số bẫy.
3. **Giải thích đè trạng thái.** Cố ý đặt cửa và bẫy trùng, kết quả phải là thua sau khi resolve. Lời giải: `pendingHazard` được xét trước `pendingGoal`, không dựa vào thứ tự callback của engine.
4. **Thêm HUD thật.** Lấy trạng thái ở script rồi cập nhật TextMeshPro/uGUI khi đổi trạng thái. Mã sách có `OnGUI` nhỏ để kiểm nhanh; không lấy đó làm mẫu giao diện cuối cùng cho mobile.

### Tài liệu chính thức

- [Sprite Editor – Unity 6.0 Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/sprite/editor/sprite-editor.html)
- [Sprite Renderer – Unity 6.0 Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/class-SpriteRenderer.html)
- [Rigidbody2D.linearVelocity – Unity 6.0](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody2D-linearVelocity.html)
- [OnTriggerEnter2D – Unity 6.0](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/MonoBehaviour.OnTriggerEnter2D.html)
- [Build Profiles – Unity 6.0 Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/build-profiles.html)
