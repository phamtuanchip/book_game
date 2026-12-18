---
chapter: 13
title: "2.5D: cái gì thật sự là 3D?"
summary: "Dựng sân có chiều sâu, khóa nhân vật trên mặt phẳng X–Y, đối chiếu camera trực giao và phối cảnh."
---
# Chương 13. 2.5D: cái gì thật sự là 3D?

## Mục tiêu

Dựng lại **Qua sân** với sàn có bề dày, cột và vách ở phía sau. Nhìn thấy cả chiều sâu, nhưng người chơi vẫn chỉ chạy trái/phải và nhảy, không thể lách bẫy bằng trục Z. Ta dùng Unity để minh họa, **không phải 2.5D đòi Unity**: cùng ý tưởng có thể làm bằng một engine khác, renderer 3D riêng, hoặc các lớp hình 2D được sắp để tạo ảo giác chiều sâu.

## Bóc tách ba thứ dễ lẫn

“2.5D” là một cách mô tả hợp lý, không phải một kiểu Collider hay công tắc trong Unity. Có game vẽ 2D nhiều lớp nhưng trông có chiều sâu; có game dùng hình học 3D, ánh sáng 3D và vật lý 3D nhưng chỉ cho đi theo một mặt phẳng; lại có game dùng mesh 3D với camera trực giao, song điều khiển được cả chiều sâu. Chỉ nhìn ảnh một màn chưa đủ để phân loại. Hãy hỏi độc lập:

1. **Hình ảnh:** sprite, mesh hay kết hợp? Có sàn, vách, vật trang trí với Z khác nhau không?
2. **Luật:** nhân vật đi ở đâu, có được đổi lane, né bằng chiều sâu hoặc xoay camera không?
3. **Cách kiểm va chạm:** 2D hay 3D? Một đối tượng dùng Rigidbody2D không tự va vào Collider 3D, dù mắt bạn thấy chúng chạm nhau.

{{fig:mat-phang-choi-va-san-3d}}

Sân bài này chọn **hình học và vật lý 3D, luật chơi khóa X–Y**. Chương 12 có vật lý 2D; hai cách cùng đạt cảm giác Qua sân. Đừng lấy sample Unity 3D rồi thêm chuyển động Z để “thành 2.5D”. Nếu cho di chuyển Z tự do, trước hết hãy thiết kế luật mới: bẫy rộng toàn sàn hay có thể né quanh nó? Cửa thắng có cần đúng lane? Đó là thay đổi thiết kế, không phải đổi một slider.

## 1. Giữ bản 2D, dựng cảnh mới có chiều sâu

1. Lưu scene chương 12. Tạo scene mới tên `03-QuaSan25D` trong `Assets/Scenes`. Giữ cùng project 6000.0 và Input System đã cài; không sửa scene 2D đã chạy. Bạn có thể dựng Cube, Capsule và ánh sáng 3D trong project template 2D Built-in. Nút 2D trên Scene view chỉ đổi góc dựng; tắt nó để nhìn chiều sâu khi cần.
2. Qua **GameObject → 3D Object → Cube**, tạo `Ground3D` ở `(0,-0.5,0)`, scale `(12,1,4)`. Mặt sàn trên Y=0; thay chiều sâu qua scale Z. Giữ BoxCollider **3D** (không Is Trigger), layer Ground. Camera ở Z âm thì Z dương nằm xa hơn trong bố cục này.
3. Tạo `Runner3D` bằng **3D Object → Capsule** ở `(-4,1.05,0)`; scale đừng thay lúc mới kiểm. Giữ CapsuleCollider **3D** và thêm **Rigidbody** (không chọn Rigidbody2D). Use Gravity bật, Is Kinematic tắt, Constraints: Freeze Position Z và Freeze Rotation X, Y, Z; script cũng đặt các khóa này. Tạo Empty child `FootProbe` local Position `(0,-0.95,0)`, kiểm nó ở ngay sát phía trên sàn khi nhân vật đứng.
4. Tạo `Hazard3D` là Cube, Position `(0,0.25,0)`, Scale `(1,0.5,1.3)`. BoxCollider Is Trigger, tag Hazard. Tạo `Goal3D`, Position `(4.5,0.85,0)`, Scale `(0.4,1.7,1.3)`; Is Trigger, tag Goal. Bề rộng theo Z là để trigger bao quanh mặt phẳng chơi; không phụ thuộc hình đẹp. Dùng tags/layer của chương 12.
5. Tạo hai cột ở Z khoảng 2,2, hai bên x=-3 và x=3; có thể thêm một vách lùi tới Z=4. Đổi material bằng cách tạo **Assets → Create → Material**, dùng shader Built-in phù hợp và chọn màu. Với vật trang trí, bỏ collider trên các Cube nếu chúng không phục vụ luật chơi. Không đặt layer Ground lên props chỉ để làm màu. Thêm **GameObject → Light → Directional Light** nếu scene chưa có đèn. Xoay đèn (ví dụ `(45,-30,0)`) và quan sát mặt sàn sáng/tối. Nếu dùng URP thay Built-in, dùng shader Lit tương ứng pipeline; màu hồng thường báo shader không tương thích, không phải trục tọa độ sai.

## 2. Camera: trực giao để đọc trận, phối cảnh để thấy chiều sâu

{{fig:hai-camera-cung-mot-san}}

Bắt đầu bằng camera Position `(0,4.5,-11)`, Rotation `(12,0,0)`, Projection **Orthographic**, Size `4.6`. Ở set này, trục ngang X vẫn dễ đọc, còn góc hơi nhìn xuống cho thấy bề mặt sàn. Tỉ lệ Game view thử 16:9 trước. Giá trị Size là nửa chiều cao vùng nhìn trong world unit của camera trực giao. Nếu cửa bị cắt, tăng Size hoặc đặt lại camera. Không sửa logic collision vì cửa “nhìn xa quá”.

Dùng **Perspective** để đối chiếu, bắt đầu Field of View khoảng `42°`, chỉnh camera lùi/tiến cho cả mốc qua đích trong khung. Lúc này cột xa trông nhỏ hơn cột gần nếu chúng cùng kích thước thế giới. Chọn lại **Orthographic** nếu ưu tiên đọc kích thước và khoảng cách trên cùng mặt phẳng. Với camera trực giao, cột xa không tự nhỏ đi vì khoảng cách camera; vẫn có dấu chiều sâu từ che khuất, bóng, ánh sáng và hình học. Cả hai projection không đổi collider hay collider layer mask. Thử nghiệm có kiểm soát: kéo hai cột ra hai cao độ Z khác nhau, giữ nguyên size, đặt chúng ngoài đường chạy; ảnh thay đổi theo camera nhưng tỉ lệ vật lý không thay đổi.

## 3. Chạy cùng luật, đổi hệ vật lý

Chép `code/chapter-13/QuaSanRunner3D.cs` vào `Assets/Scripts`; gắn **QuaSanRunner3D** lên Runner3D, không gắn cùng `QuaSanRunner2D`. Kéo FootProbe và chọn Ground Mask. Mã đọc phím như chương trước, đặt vận tốc X, nhảy theo +Y, ép vận tốc Z về 0 và dùng khóa Freeze Position Z để cả va chạm cũng không đẩy nhân vật ra khỏi mặt phẳng. `Physics.CheckSphere` dò sàn 3D, `OnTriggerEnter(Collider)` ghi bẫy hoặc đích. **Cả sàn/hazard/goal/runner đều dùng các collider 3D trong scene này.** Lớp 2D và lớp 3D có thể đồng thời tồn tại trong project, nhưng chọn đúng component cho scene muốn thử.

Nếu muốn nhân vật trông 2D: giữ capsule/collider gốc, tắt Mesh Renderer của capsule, thêm một child Visual dùng SpriteRenderer và sprite đã slice. Đặt sprite hướng mặt về camera và giữ chân trùng gần đáy capsule. Đừng làm sprite billboard tự lật bằng cách xoay Transform gốc; khóa Rigidbody khác với ý đồ hướng mặt sprite. SpriteRenderer mặc định có thể không hắt bóng/nhận đèn như mesh; kiểm shader, vật liệu và culling riêng nếu phối hợp với môi trường 3D. Nếu giữ nhân vật 3D, không nhất thiết phải import model Blender ở đây; capsule đủ để kiểm luật.

## 4. Ca kiểm và chẩn đoán

- **Trái/phải rồi nhảy:** xem X và Y trong Inspector thay đổi, Z của Runner3D vẫn bằng giá trị spawn qua cả nhảy lẫn chạm vật. Kiểm ở Game view; Scene view dùng để thấy cả chiều sâu và gizmo.
- **Rơi khỏi mép:** chạy sang trái qua sàn; dưới ngưỡng rơi phải thua. R đặt lại; tắt MeshRenderer để thử không được tắt cả object.
- **Cửa thắng/bẫy:** giống chương 12. Đừng suy từ việc thấy hai hình chồng lên nhau là trigger chạy. Quan sát collider 3D xuyên theo mặt phẳng nào, đã tick Is Trigger đúng ở cửa/bẫy chưa.
- **Đổi camera:** một lần Orthographic, một lần Perspective. Không đổi toạ độ bẫy, speed hoặc collider. Hai lần chạy thẳng chạm bẫy đều phải thua.
- **Bóng và vật cản:** đặt một cột trang trí ở phía trước âm Z có thể che Runner nhưng không nên chặn luật. Đưa nó về phía sau hoặc dùng trong suốt hợp lý; đừng xóa collider của bẫy chỉ vì ảnh bị che.

| Dấu hiệu | Chẩn đoán |
| --- | --- |
| Nhìn như có bề dày nhưng không chạm sàn | Hệ collider trộn 2D/3D, hoặc layer va chạm không cho phép. Sàn của chương này cần BoxCollider. |
| Runner chạy lệch lane sau khi bị đẩy | Kiểm Freeze Position Z, chạy bằng Rigidbody thay vì tự dời Transform, kiểm spawn có Z=0. |
| Nhân vật lăn khi đụng mép | Khóa rotation ở Rigidbody, đừng sửa bằng xoay Visual và bỏ qua physics. |
| Camera thấy nửa sàn | So Game aspect, Projection, Size/FOV và Camera Position. Chỉnh camera trước khi thay biến gameplay. |
| Không có hình khi thay model thành sprite | Kiểm mặt phẳng/hướng của sprite, shader và renderer đang bật. Collider vẫn có thể chạy. |
| Vuông phẳng tối/hồng | Kiểm Directional Light, normal, pipeline/material. Màu hồng không sửa bằng việc cài thêm mono script. |

## Bài tập và lời giải mẫu

1. **Cho camera thấy thêm chiều sâu mà không đổi luật.** Nghiêng camera thêm vài độ, dời vách ra Z=5 và chọn vật liệu tối hơn. Kiểm lại Z của nhân vật và kết quả qua bẫy. Lời giải đúng khi ảnh khác mà hành vi không đổi.
2. **Dùng sprite thay capsule nhìn thấy.** Tắt MeshRenderer không tắt CapsuleCollider; dùng child Visual và căn chân. Chạy lại test thua/thắng. Collider cũ phải giữ đúng giúp isolating nếu hình ảnh mới có lỗi.
3. **Phân biệt 2.5D với 3D tự do.** Nếu bỏ khóa Z, chỉ thêm prop không đủ để thay đổi luật, bởi input hiện vẫn không gửi tín hiệu Z. Muốn làm game 3D tự do phải thiết kế điều khiển, camera và quy tắc cửa/bẫy lại. Với sân 2.5D này, trả khóa ban đầu để giữ hợp đồng.
4. **Tự kiểm phiên bản.** Ghi `6000.0.xf1` thực tế, kiểu Camera, layer Ground, khoảng X/Z sử dụng, trình duyệt/thiết bị nếu bạn định build. Hình ở đây là sơ đồ hướng dẫn; bản thảo chưa khẳng định các ảnh GUI hay build Unity đã chạy.

### Tài liệu chính thức

- [Camera Inspector, Built-in – Unity 6.0 Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/class-Camera.html)
- [RigidbodyConstraints.FreezePositionZ – Unity 6.0](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/RigidbodyConstraints.FreezePositionZ.html)
- [Rigidbody.linearVelocity – Unity 6.0](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Rigidbody-linearVelocity.html)
- [OnTriggerEnter – Unity 6.0](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/MonoBehaviour.OnTriggerEnter.html)
- [Physics.CheckSphere – Unity 6.0](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Physics.CheckSphere.html)
