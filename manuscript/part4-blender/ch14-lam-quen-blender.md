---
chapter: 14
title: "Làm quen Blender"
summary: "Điều khiển khung nhìn, phân biệt Object/Edit Mode và dựng một hộp cứu thương đúng kích thước, đúng origin."
---
# Chương 14. Làm quen Blender

## Mục tiêu

Trong một buổi, bạn sẽ dựng hộp cứu thương bằng vài khối đơn giản, đặt đáy hộp trên sàn và đặt tâm cầm nắm ở đúng chỗ. File làm được phải dùng lại được khi mang vào game: nhìn ra hình từ nhiều góc, kích thước có chủ đích và biết tại sao nó xoay quanh điểm đã chọn. Các tên lệnh lấy theo Blender 4.5 LTS, giao diện tiếng Anh, sơ đồ phím Blender mặc định. Nếu máy đặt sơ đồ Industry Compatible, hãy ưu tiên tên lệnh/menu.

## Hộp cứu thương, nhìn từ phía người chơi

Trong cảnh game, một hộp cứu thương không phải cứ vẽ nhiều chi tiết thì tốt. Ở khoảng nhìn xa, thân hộp sáng, ký hiệu màu nổi và tay xách thường có ích hơn từng con vít. Việc đầu tiên là dựng một hình đọc được từ góc bên trên, nơi camera game thực sự nhìn xuống. Kích thước ví dụ là rộng 0,40 m, sâu 0,26 m, thân cao 0,20 m; tay xách đưa tổng chiều cao lên khoảng 0,25 m. Số đo dùng để thống nhất tỉ lệ, không phải luật nghệ thuật.

### Bốn nơi cần nhớ

- **3D Viewport:** nơi nhìn và chỉnh cảnh. Hướng nhìn này không tự trở thành camera trong game.
- **Outliner:** danh sách đối tượng và quan hệ cha–con. Khi khó bấm trúng tay xách, chọn đúng tên tại đây.
- **Properties:** thuộc tính cảnh, object, vật liệu… tùy tab. Đừng nhầm với bảng **Sidebar** bật bằng N trong viewport.
- **Timeline:** vị trí thời gian hiện tại; chưa cần animate, hãy để cảnh tĩnh ở frame 1.

Lệnh phím tắt tùy **vùng dưới con trỏ**. N trong viewport mở bảng Transform; cùng phím ở một editor khác có thể làm việc khác. Nếu lệnh không chạy, nhìn vùng chuột và tên mode trước khi đổi thiết lập.

### Bản đồ thao tác

| Việc cần làm | Phím/cử chỉ mặc định | Đường thay thế hoặc tên lệnh F3 |
| --- | --- | --- |
| Quay góc nhìn quanh mẫu | Giữ nút giữa chuột và kéo | Kéo gizmo trục ở góc viewport; View → Navigation → Orbit |
| Trượt khung nhìn ngang/dọc | Shift + nút giữa kéo | Kéo nút hình bàn tay ở cạnh viewport |
| Thu gần hoặc lùi xa | Con lăn chuột | Kéo nút hình kính lúp |
| Nhìn trước / phải / từ trên | Numpad 1 / 3 / 7 | View → Viewpoint → Front / Right / Top |
| Chuyển phối cảnh/song song | Numpad 5 | View → Perspective/Orthographic |
| Đưa vật đang chọn vào khung | Numpad . | View → Frame Selected |
| Dời / xoay / đổi cỡ | G / R / S, kế đó là X, Y hoặc Z nếu cần | Object → Transform, hoặc dùng công cụ Move/Rotate/Scale |
| Chuyển Object/Edit Mode với mesh | Tab | Hộp chọn mode góc trên trái viewport |
| Xem số transform và kích thước | N → Item | View → Sidebar, rồi chọn Item |

Không có Numpad vẫn làm được với View → Viewpoint hoặc bấm vòng tròn X/Y/Z trên gizmo. Nếu bật Emulate Numpad trong Preferences → Input, kiểm tra lại việc dùng các phím số 1/2/3 để chọn đỉnh/cạnh/mặt trong Edit Mode. Trong bài này có thể bấm ba biểu tượng cạnh hộp Mode thay vì xung đột phím.

## Trục, đơn vị, origin và pivot

Blender đặt Z hướng lên. Trong bài, quy ước mặt trước của vật nhìn về phía −Y, X là chiều ngang. Đây là lựa chọn của dự án, không phải mọi game hay mọi exporter đều dùng. Đặt Scene Properties → Units → Unit System = Metric, Unit Scale = 1, rồi dùng mét cho các số dưới đây. Thay đổi Unit System không tự làm một vật đã dựng lớn hay nhỏ đi; kiểm tra Dimensions, không chỉ nhìn lưới.

**Origin** là gốc tọa độ riêng của một object. Khi chỉ chọn hộp và xoay bằng pivot mặc định, hộp quay quanh origin của nó. **Pivot thao tác** là điểm lấy làm tâm cho *lần biến đổi đang làm*: Median Point, Individual Origins, 3D Cursor… Chuyển pivot sang 3D Cursor không di dời origin. **3D Cursor** là điểm tham chiếu trong cảnh, cũng là vị trí mặc định khi thêm object mới; không phải con trỏ chuột. Dùng Shift+S → Cursor to World Origin hoặc tìm lệnh bằng F3 để đưa nó về (0, 0, 0) trước khi dựng.

{{fig:blender-origin-pivot}}

| Tình huống | Object Mode | Edit Mode |
| --- | --- | --- |
| Dịch hình bằng G | Object và origin đi cùng nhau | Chỉ đỉnh/cạnh/mặt được chọn dịch so với origin |
| Thu hình bằng S | Scale của object đổi | Tọa độ hình học đổi, Scale của object không đổi |
| Dùng R với một hộp | Thay hướng object | Xoay nhóm phần tử được chọn theo pivot hiện tại |

Thử tạo cube riêng: Object Mode, G X 1 làm Location X tăng 1; hoàn tác. Tab vào Edit Mode, chọn hết rồi G X 1; trở về Object Mode, Location không đổi nhưng hình lệch khỏi chấm origin. Hoàn tác trước khi sang bài chính. Đây là cách nhanh nhất để nhìn thấy origin và hình học là hai thứ khác nhau.

## Thực hành: hộp cứu thương trên sàn

1. Tạo cảnh **General** mới, lưu thành `medkit-source.blend`. Xóa Camera và Light nếu không dùng; giữ hoặc thêm Cube làm thân. Trong Outliner, đặt tên `medkit_body`. Chọn thân, mở N → Item, nhập Dimensions X=0,40; Y=0,26; Z=0,20 m. Tùy thiết lập nhập số, có thể gõ dấu chấm: `0.40`.
2. Giữ Location X=0, Y=0. Đặt Location Z=0,10 m: cube mặc định có origin ở tâm nên đáy vừa chạm Z=0. Nhìn ngang bằng Right với chế độ song song để kiểm tra. Nếu đặt Z=0 mà nửa hộp chui xuống sàn, đó là vị trí origin chứ không phải lỗi camera.
3. Tạo nắp bằng cube mới ở (0, 0, 0,21) với Dimensions (0,40; 0,26; 0,02). Tạo tay xách kiểu chữ U bằng ba cube: hai chân (0,03; 0,04; 0,03), tâm tại X=±0,065, Y=0, Z=0,235; thanh ngang (0,16; 0,04; 0,018), tâm tại Z=0,255. Đổi tên từng chi tiết để sau này nhìn Outliner biết ngay mình đang sửa gì.
4. Thêm hai thanh dẹt màu đỏ thành ký hiệu chữ thập trên mặt trước −Y. Ví dụ thanh dọc có Dimensions (0,028; 0,008; 0,090), thanh ngang (0,090; 0,008; 0,028); cả hai nằm gần (0; −0,133; 0,11). Tránh đặt hai mặt lớn đồng phẳng: cho thanh ngang dịch về trước thêm khoảng 0,002 m nếu hai thanh nhấp nháy ở phần giao. Bài sau giải thích khi nào nên vẽ ký hiệu vào texture thay vì dựng thêm mặt.
5. Chọn các object mesh của hộp. Chạy Ctrl+A → Scale (F3: Apply Scale) trước khi chỉnh bevel hoặc đem đi rig. Hình phải giữ nguyên kích thước trong cảnh; các giá trị Scale thành (1,1,1). Không dùng Apply Location ở bước này chỉ để làm bảng đẹp, vì việc đó thay đổi gốc đo và có thể phá ý định đặt pivot.
6. Đặt vật liệu đơn giản: thân trắng ấm, tay xách xám than, chữ thập đỏ san hô. Vào Material Preview để nhìn màu; Solid Mode có thể không hiện màu vật liệu như game. Thêm bevel chỉ khi phù hợp góc nhìn: thử Bevel Modifier trên thân, Amount khoảng 0,005 m, Segments 1–2. Nếu nắp và thân có khe không mong muốn, kiểm tra Z từng khối trước khi tăng bevel.
7. Nếu dùng trong game, có thể giữ các khối riêng và parent vào một Empty tại (0,0,0), đặt tên `MedkitRoot`; chọn mesh trước, chọn Empty cuối, Ctrl+P → Object (Keep Transform). Hoặc lưu bản sao, gộp các mesh bằng Ctrl+J, đưa 3D Cursor về gốc thế giới, rồi Object → Set Origin → Origin to 3D Cursor. Hai cách đều cho điểm đặt vật ngay trên sàn; chọn một cách và nhớ quy ước của dự án.
8. Lưu file và kiểm tra lại sau khi đóng/mở: nhìn chéo từ trên, nhìn cạnh và xoay quanh Z khoảng 90° rồi hoàn tác. Hộp không được bay khỏi vị trí đặt chỉ vì origin bị lệch.

## Lỗi dễ gặp và cách dò

- **Kéo viewpoint mà tưởng đang xoay vật:** kiểm tra giá trị Rotation. Nút giữa thay khung nhìn; R biến đổi phần tử đang chọn.
- **Bevel không đều:** xem Scale của thân có lệch tỉ lệ không; áp Scale trước khi thêm bevel, sau đó so lại kích thước cạnh thật.
- **Không thấy hộp sau khi zoom:** chọn đúng mesh trong Outliner, gọi Frame Selected; nếu vẫn mất, xem object có bị ẩn hoặc viewport đang ở Local View không.
- **Tay xách cao bất thường:** kiểm tra Dimensions và Location Z riêng. Dimensions là kích thước; Location là vị trí origin.
- **Mặt chữ thập lấp lánh:** hai mặt quá sát hoặc trùng. Tách bề mặt hoặc chuyển ký hiệu thành texture.

## Bài tập và đáp án tham khảo

1. Đặt hộp trên một bàn có mặt tại Z=0,75 m. **Đáp án:** đặt `MedkitRoot` hoặc origin đáy tại Z=0,75; nếu vẫn dùng thân với origin ở tâm và chưa parent, vị trí tâm riêng thân là Z=0,85, các chi tiết tăng Z tương ứng.
2. Muốn cả hộp quay như vật nhặt được, nên chọn toàn bộ dưới Median Point hay quay `MedkitRoot`? **Đáp án:** quay root, vì tâm ổn định ở origin do dự án chọn, không thay đổi khi thêm vít hoặc tay cầm.
3. Tạo phiên bản rộng gấp rưỡi, vẫn đứng trên sàn. **Đáp án:** sao chép trước, đổi kích thước theo X, kiểm tra toàn bộ chi tiết chịu phép đổi cỡ cùng nhau; sau đó nếu cần modifier với đơn vị thật thì Apply Scale trên mesh, không sửa transform của các object gốc đã đặt ở scene khác.
4. Chụp hai góc, một phối cảnh và một song song. **Đáp án:** ở góc phối cảnh xa, các đường song song có thể hội tụ; trong khung nhìn song song, kích thước tương đối không đổi vì xa gần. Cả hai phải cho thấy tay xách không xuyên vào nắp.

### Đọc thêm

- [Blender Studio 4.5 LTS: điều hướng viewport](https://studio.blender.org/training/blender-fundamentals-45-lts/blender_4-5_lts_viewport-navigation/)
- [Blender 4.5 LTS Manual: Apply](https://docs.blender.org/manual/en/4.5/scene_layout/object/editing/apply.html)
- [Blender 4.5 LTS Manual: Input Preferences](https://docs.blender.org/manual/en/4.5/editors/preferences/input.html)

Chương 15 chuyển từ đạo cụ cứng sang robot có hình dáng và bề mặt đủ rõ để dùng trong game.
