---
chapter: 16
title: "Xương và chuyển động"
summary: "Tạo armature có gốc ổn định, gán trọng số cho robot và làm các clip Idle, Walk, Jump để kiểm trong game."
---
# Chương 16. Xương và chuyển động

## Mục tiêu

Bản robot của Chương 15 mới chỉ đẹp khi đứng im. Bạn sẽ tạo một bộ xương nhỏ cho Mầm-01, kiểm tư thế gập tay/gối, và làm ba clip có tên rõ `Idle`, `Walk`, `Jump`. Mục tiêu không phải phim hoạt hình hoàn chỉnh: bạn cần kiểm soát **bộ phận nào đi theo xương nào**, phân biệt lỗi deform với lỗi nhịp chân, và biết clip xuất sang game bắt đầu ở đâu.

## Armature, bone, rest pose và pose

**Armature** là object Blender chứa bộ xương; mỗi **bone** có đầu, đuôi, trục cục bộ và quan hệ cha–con. **Rest pose** là bộ khung khi chưa áp tư thế animation; chỉnh trong Edit Mode của armature. **Pose** là trạng thái biến đổi của bone khi diễn động tác; chỉnh trong Pose Mode. Xoay một bone ở Pose Mode khác với xoay toàn bộ object armature ở Object Mode: cái trước là chuyển động của khớp, cái sau là dời bộ xương trong cảnh.

**FK** (forward kinematics) nghĩa là xoay từ khớp cha để khớp con đi theo, như quay vai làm cẳng tay và bàn tay cùng dời. **IK** (inverse kinematics) giải bài toán ngược: cho trước nơi bàn chân phải đến, hệ thống tính góc khớp. Bài này dùng FK; bạn không cần dựng ảnh hưởng IK để nhảy thử. Khi dùng IK về sau, kiểm pipeline export có bake kết quả pose hay không, không giả định constraint Blender sẽ tồn tại trong engine.

### Phác bộ xương từ chân lên

Giữ `Root` tại sàn, thêm `Pelvis` quanh hông, `Body` nối lên ngực, `Head` ở cổ. Hai nhánh tay: `UpperArm.L` → `Forearm.L` và bên R; chân: `Thigh.L` → `Shin.L` → `Foot.L` và bên R. Với một robot bé, cây này đủ. Đặt đầu và đuôi xương tại tâm khớp cơ học, không lấy cạnh ngoài của vai làm pivot. Dùng tên không dấu khi nhập phần mềm khác; hậu tố `.L`/`.R` giúp nhận ra cặp đối xứng.

{{fig:blender-rig-arm-chain}}

- `Root` chủ yếu định vị hệ xương. Nếu dùng để điều khiển, có thể tắt Deform cho bone root, nhưng không tắt việc kế thừa biến đổi ở con.
- Cho xương cẳng tay và cẳng chân nối vào đuôi xương cha khi thực sự chung khớp. Các nhánh tay có thể parent vào thân với **Keep Offset**, không ép đầu xương vai phải trùng đuôi xương sống.
- Để xương điều khiển mô hình cứng mà không làm méo từng miếng, dùng trọng số 1.0 trên mỗi miếng. Đó là lựa chọn tốt cho robot, không phải lời khuyên gán cứng cho da mềm.

## Bài làm 1: rig cứng cho robot

1. Sao chép `mam01-model.blend` thành `mam01-rig.blend`. Chốt mặt trước −Y, Z lên, Scale mesh bằng 1, và robot đứng trên Z=0. Không di chuyển rig và mesh riêng lẻ sau khi đã bind nếu không hiểu phép biến đổi đang thay đổi như thế nào.
2. Thêm Armature (F3: Add Armature) ở gốc, đặt tên `MAM01_Rig`. Cho nó hiện trước bề mặt để dễ nhìn: trong Object Properties → Viewport Display bật **In Front**. Tab vào Edit Mode của armature, dựng root rồi các xương theo phác thảo. Extrude từ đầu/đuôi phù hợp hoặc thêm bone mới và parent Keep Offset với nhánh không cùng điểm gốc.
3. Nếu đã dựng các miếng robot rời, hãy giữ một bản mô hình rời trong collection ẩn hoặc file nguồn. Ở bản rig, có thể gộp các mesh bằng Ctrl+J; material slots được giữ theo từng mặt, các nhóm hình vẫn là những đảo geometry rời nếu bạn không gộp vertex. Chọn mesh trước và armature cuối, Ctrl+P → Armature Deform → **With Empty Groups**.
4. Chọn mesh, vào Edit Mode. Bỏ chọn toàn bộ, dùng L khi con trỏ đặt trên một miếng để chọn hình học liên kết của miếng đó. Trong phần Vertex Groups của mesh, chọn group tên đúng bone, Weight=1.000, bấm **Assign**. Làm lần lượt: thân vào `Body`, đầu vào `Head`, từng cẳng tay, đùi, cẳng chân và giày vào xương tương ứng. Cụm mask, mắt và miếng kính đều đi với `Head`. Nếu miếng bọc vai cứng, chủ động quyết định nó đi theo xương vai hay thân.
5. Chọn armature, vào Pose Mode. Thử xoay một cẳng tay 45–90°, rồi xoay đùi và gập cẳng chân. Mỗi bộ phận phải chỉ đi theo nhánh của nó. Hoàn tác sau từng lần thử, hoặc xóa Rotation của xương thử bằng Alt+R. Nếu dùng `Clear Transforms`, nhớ đó là xóa pose thử, không phải xóa bộ xương.
6. Kiểm lại trong Object Mode: mesh có Armature Modifier trỏ đúng rig. Một bone quay được nhưng không kéo da có thể là do bạn chưa Assign group hoặc tên group khác tên bone. Một miếng kéo theo hai xương không dự tính thường do nó còn nằm trong hai group hoặc đã được auto-weight từ trước.

### Nếu làm tay mềm, dùng Weight Paint đúng chỗ

Với da mềm, polygon quanh khuỷu cần đủ vòng cạnh để có độ uốn. Có thể thử `With Automatic Weights` trên **bản sao**, sau đó Weight Paint để sửa chuyển tiếp. Auto là đề xuất dựa theo hình và xương, không biết vị trí tay áo hay ý đồ nhân vật. Dùng ảnh màu trọng số hoặc bảng nhóm vertex để kiểm từng xương; đọc màu theo group đang xem, không theo màu vật liệu. Xem cả hai mặt khuỷu ở hai tư thế, rồi Normalize All cho các nhóm deform nếu hợp cấu trúc của bạn. Không dùng auto-weight để sửa rig cứng đã gán tay từng miếng vì nó có thể ghi đè các group cùng tên.

## Bài làm 2: ba Action, một quy ước thời gian

Đặt Output Properties → Frame Rate = **24 fps**. Cứ 24 khoảng frame là khoảng 1 giây. Chọn armature, mở Dope Sheet và chuyển sang **Action Editor**. Tạo Action có tên `Idle`, tạo clip riêng cho `Walk` và `Jump`. Blender 4.5 có **Action Slots**: nhiều đối tượng có thể dùng chung Action qua các slot, nhưng bài này mỗi Action chỉ dành cho một armature. Nếu thấy clip có tên đúng mà không tác động lên rig, xem slot có gắn với armature hay không.

Để dễ kiểm, nhập keyframe cho Location/Rotation/Scale bằng keying set phù hợp hoặc hover trực tiếp thuộc tính muốn chốt rồi bấm I. Với vài bone, chốt rotation riêng đã đủ; chỉ key location ở `Root` hoặc `Pelvis` khi thực sự dời. Kiểm dấu keyframe trong Timeline/Dope Sheet sau mỗi thao tác. Có thể bật Auto Keying cho một đoạn luyện, nhưng tắt ngay khi chỉnh tư thế ngoài clip để không vô tình tạo thêm key.

| Clip | Range nguồn | Thử đặt pose ở | Có lặp? |
| --- | --- | --- | --- |
| `Idle` | 1–49 | 1 đứng; 25 thân nhô nhẹ 1–2 cm, đầu nghiêng vài độ; 49 đúng bằng frame 1 | Có. Chú ý tốc độ chuyển tiếp không giật |
| `Walk` | 1–25 | 1 chạm chân trái; 7 bước qua; 13 chạm chân phải; 19 bước qua; 25 bằng frame 1 | Có. Cả hai chân luân phiên thật |
| `Jump` | 1–25 | 1 đứng; 5 nén hông; 11 tư thế trên không; 19 chạm; 25 đứng lại | Không. Trở về Idle khi action kết thúc |

Khoảng `1–25` có 24 *khoảng thời gian* giữa hai key biên; một số phần mềm đếm số mẫu bao gồm cả hai đầu. Dùng giây và xem playback, đừng suy ra mọi exporter luôn cho đúng 25 mẫu. Với `Jump`, engine sở hữu quỹ đạo nhảy và collider trong prototype: pose nén/hạ không nên lại đẩy cả root lên một quỹ đạo thứ hai. Với `Walk`, làm **in-place**: giữ root ở (0,0,0) và để game dời nhân vật. Root motion là lựa chọn khác; phải cấu hình nhất quán, không cộng cùng lúc vận tốc script và độ dời clip.

Để giữ các Action đã tạo, lưu `Fake User` nếu Action không còn gắn trực tiếp, hoặc dùng Push Down/Stash vào NLA tùy workflow. Để export glTF ở chế độ Actions, xem Chương 17: giữ dữ liệu tồn tại trong file và việc exporter thực sự nhận Action là hai kiểm tra riêng. Sau lưu và mở lại file, chọn mỗi Action rồi di thanh thời gian. Nếu jump đụng chỉ số từ walk, có thể bạn đang sửa chung một Action thay vì đã tạo Action mới, hoặc NLA đang trộn nhiều track.

## Dò hai lỗi bằng số đo

**Vai gấp như giấy:** tắt action Walk, pose cục bộ vai 45° rồi 90°. Nếu robot cứng bị méo, kiểm group: điểm của giáp chỉ nên ăn weight 1.0 trên một bone. Nếu tay mềm bị gãy, kiểm đỉnh quanh khớp có đủ vòng để uốn, bone quay đúng tâm, weight có chuyển tiếp qua khuỷu và không ảnh hưởng sang thân đối diện. Sửa một nguyên nhân rồi thử lại, không mài mờ cả avatar bằng brush Smooth.

**Chân trượt trên đất:** kiểm ở frame chân đang **trụ**, không phải frame chân đang vung. Trong scene game, chọn một dấu trên sàn, quay góc bên, phát chậm 0,25× và xem chân trụ có kéo qua dấu không. Nếu chỉ trượt khi game dời nhanh: kiểm vận tốc game so với cadence clip. Chẳng hạn mỗi chu kỳ trái→trái 1 s, quãng đi thiết kế 0,9 m thì ban đầu thử 0,9 m/s rồi điều chỉnh theo đo. Nếu root đã di sẵn và script còn dời, sửa quy ước trước. Nếu đùi xuyên sàn ngay cả trong Blender, sửa pose và nhịp contact trước khi thay vận tốc game.

## Bài tập và đáp án tham khảo

1. Xoay khuỷu trái mà túi thư chuyển theo. **Đáp án:** kiểm túi bị gán vào group `Forearm.L` hay xương túi parent sai; sửa sau khi xác định lỗi thuộc mesh hay cây xương.
2. Frame cuối Walk nhìn giống đầu nhưng vòng vẫn giật. **Đáp án:** xem nhịp tiếp cận và rời key biên; key trùng pose không đảm bảo vận tốc khớp liên tục. Kiểm nội suy ở Graph Editor và kiểm xem engine có pause thừa tại mẫu cuối hay không.
3. Muốn nhân vật nhảy cao hơn trong gameplay mà không sửa bề mặt robot. **Đáp án:** nếu controller sở hữu chuyển động, chỉnh quỹ đạo/cường lực nhảy trong game; tinh chỉnh thời điểm chốt pose airborne/landing đi kèm, không đẩy thêm root trong clip.
4. Đổi FPS từ 24 lên 48 sau khi đã làm xong. **Đáp án:** cùng range 24 khoảng giờ chỉ là 0,5 giây; nếu muốn giữ nhịp giây thì retime keyframe hoặc chọn lại frame rate đúng, sau đó đo ở engine.

### Đọc thêm

- [Blender 4.5 LTS Manual: Armature Modifier](https://docs.blender.org/manual/en/4.5/modeling/modifiers/deform/armature.html)
- [Blender 4.5 LTS Manual: Armature Deform Parent](https://docs.blender.org/manual/en/4.5/animation/armatures/skinning/parenting.html)
- [Blender 4.5 LTS Manual: Action Editor](https://docs.blender.org/manual/en/4.5/editors/dope_sheet/action.html)
