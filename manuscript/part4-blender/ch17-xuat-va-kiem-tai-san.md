---
chapter: 17
title: "Xuất và kiểm tài sản"
summary: "Chuyển robot từ .blend sang GLB hoặc FBX, rồi nghiệm thu tỉ lệ, mặt trước, texture, trục, origin và ba clip trong scene kiểm riêng."
---
# Chương 17. Xuất và kiểm tài sản

## Mục tiêu

Bạn sẽ bàn giao Mầm-01 cho một engine, không chỉ bằng lời “file export được”. Phiếu giao gồm chiều cao mục tiêu, điểm đặt, mặt trước, tên clip, thời lượng và đầu mối khi màu bị sai. Bài cho hai nhánh: **Blender 4.5 LTS → GLB → Godot 4.x** hoặc **Blender 4.5 LTS → FBX → Unity 6**. Chọn một nhánh làm chính. Các bước GUI dưới đây đối chiếu manual chính thức; tên/mục có thể thay đổi theo phiên bản cài đặt và không thay cho một lượt kiểm runtime trên máy của bạn.

## Chốt một hợp đồng nhỏ trước khi xuất

| Hạng mục | Cam kết của Mầm-01 |
| --- | --- |
| File nguồn | `mam01-rig.blend`, kèm texture gốc (nếu có) |
| File giao | `mam01.glb` hoặc `mam01.fbx`, cộng thư mục texture cần thiết |
| Bề ngoài | Mầm-01 xanh ngọc, mặt tối, túi kem; cao khoảng 1 m |
| Sàn và pivot | Bàn chân ở sàn, xương/root nằm gần điểm giữa hai chân, không có giá trị bù ẩn để sửa ở từng scene |
| Hướng trước | Tác giả ghi trước là −Y trong Blender; ở engine, nhìn mặt kính để xác nhận hướng thực tế sau chuyển trục |
| Clip | `Idle` ~2 s lặp; `Walk` ~1 s lặp; `Jump` ~1 s không lặp; prototype là in-place |
| Không giao | Camera xem mẫu, đèn, sàn kiểm, vật bỏ đi, ứng dụng/phím điều khiển gắn cứng vào model |

Các trục của file nguồn và runtime có thể khác. glTF định nghĩa +Y lên; Blender dùng +Z lên; exporter thường thực hiện bước chuyển. Godot dùng Y lên, camera mặc định nhìn theo −Z; Unity dùng Y lên và hướng forward thường là +Z của object. Đó không phải bảo đảm rằng “mặt trước robot” sẽ phải đúng theo một con số trục khi nhập mọi preset. Đặt một dấu mũi tên ở scene nhập và kiểm mặt kính. Không xoay 90° ở cả Blender và engine để chữa cùng một lỗi.

### Chọn định dạng vì lý do cụ thể

- **GLB:** một tệp glTF nhị phân, thường đóng gói mesh, texture và animation bên trong; tiện bàn giao PBR chuẩn và test độc lập. `.gltf` dạng text có thể đi kèm `.bin` và ảnh, hữu ích khi cần soi cấu trúc nhưng dễ thiếu tệp khi sao chép.
- **FBX:** thuận tiện khi dự án Unity đã chuẩn hóa Model Importer, Avatar và Animation Clips. FBX chuyển geometry và animation tốt trong nhiều pipeline, nhưng không phải mọi Blender shader hay texture tự chuyển đúng. Bài tập lưu texture gốc cạnh file, kiểm màu sau nhập.
- **.blend:** vẫn là file làm việc. Godot có thể tự nhập .blend nếu môi trường có Blender tương thích; với nhóm nhiều máy hoặc CI, GLB rõ phiên bản và ít phụ thuộc trình cài Blender hơn. Unity cũng có thể dùng quy trình chuyển đổi file nguồn trong một số cấu hình, nhưng ở bài này ta chủ động xuất FBX, không buộc đồng đội cài Blender để mở project.

### Mẫu kiểm offline có sẵn

Nếu chưa có Blender, vẫn có thể tập các bước nghiệm thu phía engine bằng `code/chapter-17/mam01-practice.glb`. Đây là Mầm-01 nguyên bản dựng từ các khối có khớp cứng, đứng cao 0,98 m, gồm Idle 2,0 s, Walk 1,0 s và Jump 1,0 s. Mẫu không có skinning/weight paint: nó không thay cho bài tự dựng rig, nhưng cho bạn một file GLB có các clip để làm đối chứng.

Từ thư mục gốc repo, chạy `node code/chapter-17/check-glb.cjs`. Công cụ kiểm phần đầu GLB, buffer và ảnh không trỏ tài nguyên ngoài, phạm vi dữ liệu, thời gian keyframe thực trong BIN và kích thước nghỉ của mẫu. Phép đo chiều cao chỉ dùng mô hình khối chuẩn, không áp dụng cho asset bất kỳ có xoay ở tư thế nghỉ, ma trận hay scale cha đặc biệt. Kết quả đạt không đồng nghĩa hình và animation đã được xác nhận trong Unity/Godot; tự kiểm bằng scene nhập vẫn là bước bắt buộc. Không cần tải tài sản, cài thư viện hoặc có kết nối mạng để chạy lệnh này.

{{fig:blender-asset-handoff}}

## Dọn bản bàn giao, không phá file gốc

1. Lưu file nguồn, làm bản sao `mam01-export.blend` để thử thao tác phá huỷ. Kiểm chân tại Z=0, chiều cao khoảng 1 m, Scale mesh và rig có chủ đích. Nếu rig đã key xong nhưng Scale bất thường, đừng Ctrl+A tùy tiện trên bản gốc; thử bản sao rồi so đủ ba clip, vì bind/constraints và animation có thể thay đổi.
2. Tạo collection xuất gồm mesh và rig; nếu chọn đối tượng, phải chọn cả hai. Ẩn hoặc bỏ chọn camera, đèn, reference và object ảnh. Tài sản không bao gồm floor collider hay capsule gameplay; các thứ đó thuộc scene riêng của engine.
3. Mở từng Action ở Blender, kiểm đúng gốc và tên, thử thời lượng, kéo frame đầu/cuối và chụp một góc cố định. Nếu quy trình 4.5 dùng Actions cần exporter nhận clip không active, dùng Action Editor Stash/Push Down hoặc quy trình track do dự án chọn. Đặt tên không trùng, không để `Action.001` làm tên cuối.
4. Nếu muốn kiểm “nguyên nhân do file hay do engine”, re-import file xuất vào cảnh Blender trống trước. Đây chỉ là bước phân lập lỗi, không thay cho việc nhập và chạy trong engine.

## Nhánh A: GLB → Godot 4.x

1. Trong Blender, File → Export → glTF 2.0. Chọn **glTF Binary (.glb)**. Bật **Selected Objects** hoặc giới hạn xuất đúng collection theo cách đã chọn. Giữ chuyển trục +Y Up mặc định cho pipeline glTF trừ khi dự án có cách khác đã thử. Bật xuất animation; với ba Action, dùng **Actions** và đảm bảo Action được gắn hoặc stashed đúng cách; nếu dùng **NLA Tracks**, chủ động tổ chức một track cho mỗi clip, kiểm tên/số clip ở đầu ra. Hai chế độ không tương đương khi nhiều Action dùng chung rig.
2. Lưu `mam01.glb` vào `res://art/characters/mam01/` trong project Godot. Chờ nhập, chọn tài sản trong FileSystem và mở **Advanced Import Settings** nếu cần xem scene, track và loop. Tuỳ phiên bản, có thể có `Animation > Import` hoặc chế độ của từng clip; tài liệu Import Configuration mô tả lựa chọn này. Nếu mất clip từ file, hãy kiểm lại file xuất trước khi thêm track thủ công trong engine.
3. Kéo tài sản vào scene kiểm mới, lưu `check_mam01.tscn`. Đặt khối chuẩn cao 1 m trên cùng sàn, thêm camera và DirectionalLight3D (hoặc môi trường sáng đơn giản). Để instance ở transform mặc định và quay camera, đừng rescale instance để “cho giống” trước khi ghi lỗi gốc.
4. Mở animation trong AnimationPlayer của scene nhập hoặc trong preview/Advanced Import. Xác nhận có ba clip với tên mong muốn. Chỉnh loop cho Idle/Walk, Jump không loop. Nếu node/animation nhập được không sửa tại chỗ, dùng inherited scene, wrapper scene hoặc tách animation thành tài nguyên ngoài qua cấu hình nhập; không sửa trực tiếp file được tái tạo khi reimport.
5. Chạy scene kiểm và nhìn phá góc. Kiểm mặt trước, chân chạm sàn, clip không dời root ngoài ý muốn, texture vẫn hiện khi copy chỉ GLB sang một project mới. Nếu dùng `.gltf` tách rời thay vì GLB, phải copy cả `.bin` và ảnh phụ đúng đường dẫn.

## Nhánh B: FBX → Unity 6

1. Trong Blender, File → Export → **FBX (.fbx)**. Bật Selected Objects; lọc Armature và Mesh, không mang Camera/Light. Dùng preset của dự án nếu có, ghi lại Apply Scalings/Forward/Up đã dùng. Preset FBX mặc định của Blender thường được thử trước với Forward −Z, Up Y; kiểm bản thật trong Unity thay vì vừa chỉnh hướng xuất vừa Bake Axis Conversion rồi quay prefab để chữa.
2. Với một armature đã gắn key, bật **Bake Animation** khi cần chuyển đường chuyển động. Nếu bất ngờ có nhiều clip, kiểm **NLA Strips** và **All Actions**, không bật cả hai theo thói quen. Để dễ tách lỗi, trước hết xuất một Action active với cả hai tuỳ chọn đó tắt và kiểm; sau đó mới đưa version có ba clip từ các Action hợp lệ hoặc dùng một FBX mesh/rig kèm FBX chuyển động riêng. Nếu bộ xương engine sinh nhiều bone lá không dùng, kiểm tuỳ chọn **Add Leaf Bones** của exporter và giữ nhất quán trong mọi lần xuất.
3. Kéo FBX và texture rời vào một thư mục `Assets/Art/Characters/Mam01/`. Chọn FBX → tab **Model**, kiểm thiết lập scale theo file và axis conversion theo nhu cầu; bấm Apply sau thay đổi. Đặt bản vào scene và so khối 1 m trước khi sửa Scale Factor.
4. Chọn **Rig → Animation Type: Generic** cho robot này. Humanoid dùng cho quy trình retarget người có cấu trúc được map phù hợp; không chọn chỉ vì robot đứng hai chân. Chọn root node nếu hệ Generic cần xác định root, Apply. Trong **Animation**, bật Import Animation, xác định clip và range, đặt Loop Time Idle/Walk, bỏ Jump. Xem preview và bấm Apply lại. Với mesh FBX riêng và clip FBX riêng, dùng rig/avatar tương thích và kiểm đường dẫn xương.
5. Ở scene test, thêm sàn, đèn, camera, khối chuẩn và cho Animator thử lần lượt các clip. Với clip in-place, không để Animator áp root motion rồi lại cộng tốc độ script cho cùng nhân vật. Với vật liệu nhìn hồng tím hoặc sai độ bóng, xem shader đang tương thích render pipeline chưa (ví dụ Built-in/URP có shader khác nhau); gắn lại ảnh nếu importer không lấy đúng.
6. Giữ FBX là dữ liệu nhập. Đặt collider, controller và scene logic ở prefab wrapper, để khi export lại không mất thiết lập của đối tượng chơi.

## Bảng sự cố và phép thử nhỏ nhất

| Hiện tượng | Kiểm nhanh | Chỉ thay một biến |
| --- | --- | --- |
| Cao 100 m thay vì 1 m | Khối chuẩn 1 m và nguồn đo trong Blender | Kiểm scale/đơn vị file ở importer trước khi sửa từng instance |
| Đứng úp bụng hoặc đi lùi | Xem gốc, mũi và trục của instance mặc định | Chỉ thay preset export *hoặc* cấu hình nhập rồi so lại |
| Mắt/mặt mất khi nhìn từ trước | Face Orientation trong Blender | Sửa normal/winding, không bật double-sided cho mọi mesh |
| Sai màu hoặc ảnh trắng | Cứu một Base Color texture đơn giản trước | Kiểm path, import texture, render pipeline, rồi mới thêm normal/roughness |
| Clip có tên nhưng không chuyển động | Preview ngay tại file import | Xem action đúng rig/slot, armature có nằm trong lựa chọn, export có bake không |
| Chuyển động lệch sau khi đổi format | Thử clip Idle với validation scene | So root và frame đầu/cuối; kiểm sample rate, track trùng hoặc unbaked constraints |
| Tải lại thì mất chỉnh sửa | Xem bạn có sửa file nhập sinh tự động không | Chuyển điều chỉnh sang wrapper scene/prefab hoặc tài nguyên tách riêng |

## Bài nghiệm thu và đáp án tham khảo

1. Xuất lại đúng file và reimport. Màu, trục và vòng Walk còn giống lần đầu? **Đáp án:** nếu không, tạo bảng hai cột “trước/sau” cho scale, hướng, material, clip; chỉ khôi phục một thiết lập xuất/nhập một lần. Collider gameplay nằm bên ngoài file nhập nên không biến mất.
2. Đo robot đứng yên và trong Jump: nếu nguồn yêu cầu 1 m, cao trong khoảng 0,98–1,02 m là một ngưỡng kiểm hợp lý cho bài. **Đáp án:** đo rest pose khi đứng trên sàn; ở Jump, chiều cao mesh thay đổi theo pose không tự động là lỗi scale.
3. Bỏ một texture khỏi thư mục dự định. **Đáp án:** với GLB nhúng đầy đủ, màu vẫn tồn tại sau khi nhập vào project trống; với FBX và ảnh rời, lỗi sẽ lộ. Khôi phục file và ghi phụ thuộc. Không dùng cache của project cũ làm bằng chứng.
4. Phiếu kiểm cuối chỉ ghi “Unity nhìn ổn”. Hãy viết lại. **Đáp án:** ghi phiên bản Blender/engine, định dạng và preset, số đo, hướng mặt, tên ba clip, kết quả loop, có/không root motion, ảnh kiểm và một việc chưa xác minh. Người sau làm lại được mà không cần hỏi bạn nhìn ở màn hình nào.

### Tài liệu chính thức

- [Blender 4.5 LTS: glTF 2.0 importer/exporter](https://docs.blender.org/manual/en/4.5/addons/import_export/scene_gltf2.html)
- [Blender 4.5 LTS: FBX importer/exporter](https://docs.blender.org/manual/en/4.5/addons/import_export/scene_fbx.html)
- [Godot: Available 3D formats](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/available_formats.html)
- [Godot: Import configuration](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/import_configuration.html)
- [Unity 6: Model importer](https://docs.unity3d.com/6000.0/Documentation/Manual/FBXImporter-Model.html), [Rig](https://docs.unity3d.com/6000.0/Documentation/Manual/FBXImporter-Rig.html), [Animation](https://docs.unity3d.com/6000.0/Documentation/Manual/FBXImporter-Animations.html)

Giữ nguyên scene kiểm làm cổng vào Chương 18: trước khi thay khối xám trong prototype, phải biết robot nhập đúng đã. Sau đó mới gắn camera, collider, điều khiển và luật chơi.
