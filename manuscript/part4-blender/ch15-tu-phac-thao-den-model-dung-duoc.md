---
chapter: 15
title: "Từ phác thảo đến model dùng được"
summary: "Dựng robot low-poly nguyên bản, kiểm normals và topology, mở UV và dùng vật liệu có thể chuyển sang game engine."
---
# Chương 15. Từ phác thảo đến model dùng được

## Mục tiêu

Bạn sẽ làm robot đưa thư **Mầm-01**, cao khoảng 1 m, từ hình khối đơn giản. Bạn sẽ biết khi nào ưu tiên hình dáng, khi nào cần thêm cạnh để bề mặt uốn được, và phân biệt bề mặt lỗi do normals, UV hay vật liệu. Kết quả sẽ dùng tiếp ở chương rig: file nguồn `mam01-model.blend`, quy ước chân tại Z=0, hướng trước −Y, màu rõ ở khoảng cách camera chơi.

## Trước khi thêm cạnh: ba góc nhìn, ba quyết định

Một mẫu xem đẹp trên nền trắng có thể mất hút trong game. Hãy phác ba góc: mặt trước, mặt cạnh và góc camera dự định nhìn. Quy ước của Mầm-01: thân xanh ngọc, mặt tối có hai mắt sáng, hai chi dưới ngắn và một túi thư sáng sau lưng. Chọn tối đa ba mảng màu chính, không kể chi tiết phát sáng. Hãy tắt vật liệu để xem silhouette còn đọc được không. Nếu hình chỉ dễ hiểu nhờ mắt phát sáng, sửa khối lớn trước.

- **Kích thước và tỉ lệ:** chân chạm sàn ở Z=0; đầu lên khoảng Z=1,0. Đừng dựng mẫu cao 1 đơn vị rồi giả định 1 đơn vị tự biến thành mét sau xuất.
- **Vật cứng và vùng uốn:** thân, đầu, tấm giáp là vỏ cứng. Cánh tay hoặc khớp bọc cao su cần cách bố trí cạnh khác.
- **Chi tiết gần camera:** khe tay rộng vài milimét có thể không cần geometry nếu camera gameplay luôn cách 5 m. Vẽ hoặc bake thay vì tạo thêm mặt nếu chi tiết không đổi silhouette.

## Mesh và topology không phải một khái niệm

**Vertex** là điểm, **edge** là cạnh, **face** là mặt. **Mesh** chứa các thành phần đó cùng dữ liệu bề mặt. **Topology** là cách chúng liên kết: các vòng cạnh đi qua đâu, có đỉnh thừa hay chỗ chỉ nối bằng một cạnh không. Game engine dựng bề mặt từ tam giác; quad trong Blender thường dễ chỉnh và rig hơn, nhưng không có nghĩa game giữ quad nguyên. Một n-gon phẳng có thể dùng khi dựng nháp; n-gon lõm hoặc không đồng phẳng có thể ra đường chia tam giác bất ngờ. Trước bàn giao, kiểm bằng bản sao Triangulate hoặc bật hiển thị thống kê, xem ngay chỗ vai, mặt và bàn chân.

### Dựng Mầm-01 theo số đo

Dùng cube, N → Item → Dimensions rồi đặt Location tương ứng. Có thể dùng Bevel nhẹ, 1 segment, để bắt một mép sáng; Apply Scale trước khi thêm. Chừa khe ở khớp nếu chọn rig cứng như robot.

| Bộ phận | Kích thước X × Y × Z (m) | Tâm Z (m) và gợi ý |
| --- | --- | --- |
| Thân | 0,36 × 0,24 × 0,37 | 0,51; là khối chính |
| Đầu | 0,29 × 0,22 × 0,24 | 0,86 |
| Mặt kính | 0,20 × 0,018 × 0,12 | 0,87; Y khoảng −0,115 |
| Đùi mỗi bên | 0,10 × 0,12 × 0,15 | 0,22; X khoảng ±0,10 |
| Ống chân mỗi bên | 0,09 × 0,105 × 0,11 | 0,12; X như đùi |
| Giày mỗi bên | 0,11 × 0,18 × 0,07 | 0,035; đưa mũi về −Y |
| Cánh tay trên / dưới | 0,10 × 0,10 × 0,15 mỗi đoạn | Tâm Z khoảng 0,56 / 0,40; X khoảng ±0,24 |
| Túi thư | 0,23 × 0,08 × 0,22 | 0,53; Y khoảng +0,15 |

Đổi tên theo chức năng: `Body`, `Head`, `Forearm.L`, `Forearm.R`… Qui ước tay trái/phải theo **robot**, không theo người đang nhìn. Nếu mirror cần đồng bộ hai bên, chọn trục qua giữa thân và xem trước sau. Không cần giữ mọi object bằng nhau về số cạnh. Tâm riêng của từng object chưa phải là root của nhân vật. Ở chương rig, root chung vẫn đặt ở mặt đất.

### Bình thường, bị tối, hay bị chọc thủng?

**Normal** là hướng mà bề mặt dùng khi chiếu sáng; chiều winding của mặt còn có thể quyết định mặt trước/mặt sau. Bật Viewport Overlays → Face Orientation để tìm mặt bị lộn. Mặt kín nhìn từ ngoài không nên có vạt đỏ giữa một mảng cùng hướng (màu phủ có thể do theme cài đặt). Trong Edit Mode chọn hết, Shift+N (Mesh → Normals → Recalculate Outside) là bước sửa đầu tiên với khối kín. Tấm phẳng một mặt hoặc mesh có cạnh hở có thể cần chọn mặt và Flip bằng tay; đừng ép mọi vật liệu thành two-sided để che lỗi.

**Shade Flat** giữ ranh sáng rõ theo mặt, hợp với phong cách low-poly. **Shade Smooth** đổi nội suy ánh sáng; không tạo thêm đỉnh hay làm mịn silhouette. Trước khi xóa cạnh do thấy nó “gãy”, tắt vật liệu, nhìn wireframe và xác định đó là hình học hay shading. Nếu blender và engine khác normal sau triangulation, thử chốt tam giác/normal trên bản export riêng, đối chiếu thiết lập nhập và chỉ thay một biến mỗi lần.

## UV: lấy bề mặt 3D đặt lên giấy

`U, V` là hai trục của ảnh phẳng. Một **UV island** là một nhóm mặt sau trải vẫn nối liền trên ảnh. **Seam** là chỗ ta cho cắt khi trải. Vị trí 3D của đỉnh không đổi chỉ vì kéo UV; cũng như việc đổi vị trí hình dán không làm hộp méo.

{{fig:blender-mesh-to-uv}}

1. Chọn thân, vào Edit Mode. Ở chế độ cạnh, chọn một đường cắt dọc phía sau và cạnh quanh hai nắp trên/dưới. Ctrl+E → Mark Seam. Vùng dễ thấy nhất ở mặt trước nên tránh có seam nếu có thể.
2. Chọn toàn bộ mặt, U → Unwrap. Nếu menu có các phương pháp, Angle Based hoặc Conformal đều là điểm bắt đầu cho khối đơn giản; quan trọng là kiểm lại kết quả. Nếu chỉ làm nháp, Smart UV Project có thể cho nhiều đảo rất nhanh nhưng khó vẽ qua cạnh vì cắt nhiều chỗ.
3. Vào UV Editing, nhìn các đảo. Dùng checker/grid tự tạo hoặc UV Grid cho một vật liệu kiểm tra. Ô vuông trên mặt phẳng không nên bị kéo thành hình chữ nhật dài. Mặt trước đọc chữ bị ngược thì thay hình thử bất đối xứng; checker đối xứng không thể chỉ ra hết lỗi lật.
4. Ở UV Editor, chọn các đảo, trước hết dùng Average Islands Scale nếu cần độ nét gần đều, rồi Pack Islands và chừa khoảng hở. Đừng đẩy sát mép; lọc texture/mipmap có thể lấy màu từ đảo bên cạnh. Nếu cố ý dành nhiều pixel cho mặt kính hoặc dùng UV mirror, ghi rõ để tránh coi overlap dự kiến là lỗi.
5. Tách bản kiểm màu thử khỏi bản giao. Màu không lên trên một mặt có thể do mặt đó chưa được **Assign** vào material slot, còn ảnh bị méo sau khi Assign mới thường là UV.

## Texture, material và giới hạn bản xuất

**Texture** là ảnh/dữ liệu đưa vào shader. **Material** quy định dùng ảnh đó cùng thông số nào để ánh sáng phản hồi. Một mesh có thể dùng nhiều material, nhưng đổi material slot thường chia thêm phần vật thể để vẽ; chưa cần gom thành atlas cho một robot đơn. Khi có nhiều robot trên màn hình, dùng chung số ít vật liệu hoặc texture atlas là phương án để đo thử, không phải mặc định lúc nào cũng nhanh.

Bắt đầu với **Principled BSDF**: Base Color cho vùng sơn, Metallic thấp cho lớp sơn nhựa, Roughness vừa. Chọn màu vật liệu xanh ngọc cho thân, xám rất đậm cho mặt kính, kem cho túi thư. Nếu dùng Image Texture thì Base Color thường dùng không gian sRGB; roughness, metallic và normal maps là dữ liệu, đặt Non-Color. Normal map đi qua node **Normal Map** trước khi nối vào input Normal; đừng nối ảnh RGB trực tiếp vào Normal.

Nếu dùng procedural Noise/ColorRamp hoặc shader tùy biến để tạo vết xước, file engine không có nghĩa sẽ mang nguyên đồ thị Blender. Với phần cần giữ, bake dữ liệu thành ảnh phù hợp, hoặc làm lại material trong engine. Lưu ảnh từ Image Editor thật sự xuống đĩa; nhìn được ảnh trong Blender không đồng nghĩa texture đã được bàn giao. Chưa cần tự ép cấu trúc kênh roughness/metallic nếu exporter sẽ xử lý theo kết nối node được hỗ trợ; lúc cần đóng gói thủ công, hãy đọc tài liệu định dạng ở Chương 17.

## Tiêu chí dừng và bài tập

- Có thể nhận Mầm-01 trong ảnh nhỏ hoặc màu xám; bàn chân chạm Z=0, chiều cao gần 1 m.
- Khối kín không bật hướng bất thường; mắt không nhấp nháy do hai mặt trùng.
- UV checker không méo rõ trên thân; vật liệu có tên và đường dẫn ảnh tương đối hoặc ảnh đóng gói đúng dự án.
- Lưu `mam01-model.blend`; chuẩn bị bản sao `mam01-rig.blend`, không thay model nguồn khi thử rig.

1. Mặt kính chỉ bị tối từ một góc. Nên đổi roughness trước hay kiểm mặt? **Đáp án:** kiểm Face Orientation, vị trí hai mặt và nguồn sáng trước; đổi roughness không sửa mặt bị lộn hay z-fighting.
2. Tay nối liền phải gập 90°. Có nên xóa hết cạnh ở khuỷu? **Đáp án:** không. Nếu dùng tay mềm, đặt các vòng cạnh quanh khớp và thử tư thế; tay robot cứng có thể chia làm hai khối và che khe bằng một đốt tròn thay vì tạo biến dạng da.
3. Ký hiệu bên hông bị đọc ngược nhưng checker đẹp. **Đáp án:** kiểm hướng UV bằng texture có chữ/mũi tên; chọn đảo đúng, lật lại nếu không chủ ý dùng UV mirror.
4. Thân nhìn đẹp trong Material Preview nhưng nặng khi một trăm robot xuất hiện. **Đáp án:** xem số material, hình học sau triangulate và texture đã tải; đo trên thiết bị đích trước khi quyết định gom vật liệu hoặc giảm mặt.

### Đọc thêm

- [Blender 4.5 LTS Manual: các thao tác UV](https://docs.blender.org/manual/en/4.5/modeling/meshes/editing/uv.html)
- [Blender Studio 4.5 LTS: UV Unwrapping & Seams](https://studio.blender.org/training/blender-fundamentals-45-lts/blender_4-5_lts_what-is-unwrapping/)
- [Blender 4.5 LTS Manual: Principled BSDF](https://docs.blender.org/manual/en/4.5/render/shader_nodes/shader/principled.html)
