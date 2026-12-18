---
title: "Mục lục chi tiết (bản nháp)"
---
# Mục lục chi tiết

Đọc trước: [Ai làm gì trong một game studio?](02-vai-tro-game-studio.html) (trên GitHub: xem file Markdown cùng thư mục).

## Phần I — Hiểu game trước khi mở engine

1. **Một game là gì?** Luật, mục tiêu, phản hồi và vòng chơi; tách trạng thái, hình ảnh và đầu vào. Bài làm: mô tả một trò né vật cản trên một trang.
2. **Game loop và thời gian.** Input → update → render; delta time, bước mô phỏng cố định, FPS khác tần số vật lý. Bài làm: vật thể di chuyển cùng tốc độ ở hai mức FPS.
3. **Tọa độ, vector và camera.** Vị trí, hướng, vận tốc, tọa độ thế giới/màn hình. Bài làm: camera đi theo mà HUD đứng yên.
4. **Chơi được trước khi đẹp.** Vòng chơi khởi động → chơi → thắng/thua → chơi lại. Bài làm: prototype ô vuông bằng Canvas và JavaScript, chưa cần cài engine.

Đọc trước: [Ai làm gì trong một game studio?](02-vai-tro-game-studio.html) (trên GitHub: xem file Markdown cùng thư mục).

## Phần II — Sprite, J2ME và game 2D đầu tiên

5. **Từ game điện thoại phím bấm tới 2D hiện đại.** J2ME/MIDP 2.0 là ví dụ lịch sử, không phải nơi sprite ra đời. Đối chiếu GameCanvas, Sprite, TiledLayer và LayerManager với loop, sprite và tilemap ngày nay. [Đặc tả JSR 118](https://jcp.org/aboutJava/communityprocess/final/jsr118/).
6. **Tạo sprite và sprite sheet.** Vẽ hoặc mở ảnh bằng LibreSprite/Krita; alpha, khung ảnh, pivot, kích thước và xuất PNG. Bài làm: xuất bộ đứng, chạy, nhảy và kiểm từng ô.
7. **Animation 2D và trạng thái.** Clip, nhịp đổi khung, lật hướng, chuyển idle/run/jump/hit. Phân biệt biên ảnh, điểm đặt chân và vùng va chạm.
8. **Map, va chạm và camera.** Tilemap, AABB, trigger, lớp va chạm; thử một lỗi xuyên vật thể. Bài làm: thêm sàn và một cửa kiểm tra thắng.
9. **Làm thành game 2D.** Menu, HUD, âm thanh, lưu điểm, nút chạm và màn nhỏ. Kết phần: một bản web có thể chơi và kiểm thử.

Đọc trước: [Ai làm gì trong một game studio?](02-vai-tro-game-studio.html) (trên GitHub: xem file Markdown cùng thư mục).

## Phần III — Làm quen Unity và cầu nối 2.5D

10. **Unity Hub khác Unity Editor thế nào?** Hub cài/chọn Editor và module, tạo/mở project; Editor dùng để dựng, chạy và build. Có ảnh từng bước, phiên bản thực kiểm và cách mở lại project khi chọn nhầm Editor.
11. **Đi một vòng trong Unity Editor.** Hierarchy, Scene, Game, Inspector, Project, Console; Scene, GameObject, Component, Prefab và script C#. Bài làm: một cảnh mẫu có input và restart.
12. **Đưa game 2D vào engine.** Import/slice sprite, SpriteRenderer, Animator, Rigidbody2D/Collider2D; bài làm: chuyển một màn khỏi Canvas mà luật chơi giữ nguyên.
13. **2.5D: cái gì thật sự là 3D?** Nền 3D, sprite hoặc model, camera trực giao/phối cảnh, ánh sáng, khóa mặt phẳng di chuyển. Bài làm: một sân nhìn có chiều sâu nhưng chỉ chơi theo hai trục.

Đọc trước: [Ai làm gì trong một game studio?](02-vai-tro-game-studio.html) (trên GitHub: xem file Markdown cùng thư mục).

## Phần IV — Blender và đường đi của tài sản 3D

14. **Làm quen Blender.** Viewport, chọn đối tượng, Object/Edit Mode, trục, đơn vị, pivot, thao tác di chuyển/xoay/thu phóng và phím tắt tương đương từng menu. Bài làm: dựng đạo cụ từ khối đơn giản.
15. **Từ phác thảo đến model dùng được.** Mesh, tỷ lệ, topology vừa đủ, normal, UV, texture, material; bài làm: tạo một nhân vật low-poly nguyên bản.
16. **Xương và chuyển động.** Armature, weight paint, keyframe, clip đứng/đi/nhảy; minh họa lỗi vai gập, chân trượt và sửa theo từng bước.
17. **Xuất và kiểm tài sản.** Quy trình từ .blend tới FBX hoặc glTF theo engine và phiên bản đã kiểm; scale, trục, origin, đường dẫn texture, đặt tên clip. Bài làm: import lại, so sánh hình và chuyển động trước/sau xuất.

## Phần V — Làm một game 3D bằng Unity hoặc Unreal

18. **Unity 3D: dựng sân và chơi thử.** Transform 3D, camera theo nhân vật, đèn, collider, input, prototype bằng khối; thay model Blender sau.
19. **Unity 3D: hoàn thiện một vòng chơi.** Mục tiêu, tương tác, animation, HUD, âm thanh, restart và build độc lập.
20. **Unreal: cùng bài toán, công cụ khác.** Epic Games Launcher, Project Browser, Level Editor, Actor/Component, Pawn/Character, Blueprint và input. Chỉ rõ mục nào tương đương Unity, mục nào không.
21. **Unreal: hoàn thiện prototype tương đương.** Import model, Animation Blueprint, camera, trigger, UI, đóng gói bản desktop. C++ là đường học tiếp, không bắt buộc.
22. **Kiểm thử, hiệu năng và phát hành.** Profiler, build so với Editor, màn hình nhỏ, máy cấu hình thấp, quản lý asset/Git LFS và giấy phép. Chốt một bản có hướng dẫn chơi, ảnh minh họa, bài test và link tải.

## Thực hành theo chặng

Canvas 2D → game sprite 2D hoàn chỉnh → sân 2.5D → tài sản Blender tự làm → prototype 3D trên **một** engine. Phụ lục dự kiến: từ điển thuật ngữ, phím tắt Blender/Unity/Unreal, bảng đối chiếu engine, checklist debug/build và lộ trình học tiếp.
