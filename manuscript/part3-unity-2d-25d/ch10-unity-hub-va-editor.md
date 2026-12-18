---
chapter: 10
title: "Unity Hub khác Unity Editor thế nào?"
summary: "Cài đúng Unity 6.0, chọn module theo đích, mở project và kiểm tra một vòng Play."
---
# Chương 10. Unity Hub khác Unity Editor thế nào?

## Mục tiêu

Sau chương này, bạn có một project Unity 6.0 dùng cho các bài thực hành **Qua sân**. Bạn biết cửa sổ nào chỉ quản lý bản cài, cửa sổ nào thật sự mở scene, cách nhận ra phiên bản lệch, và khi nào mới cần cài thêm module. Không cần Android, Blender hay một gói tài sản trả phí để đi hết chương.

> **Mốc của phần này:** Unity 6.0, dòng phiên bản **6000.0**. Ký hiệu `6000.0.xf1` dưới đây là mẫu tên phiên bản chứ không phải số bản vá cần nhập. Chọn một bản vá 6000.0 phù hợp trong Hub hoặc từ mục lưu trữ chính thức, ghi lại số chính xác hiện trên máy. Giao diện Hub do Hub quyết định và có thể khác vị trí hoặc tên nhẹ; các bước Editor nhắm tới 6000.0. Các hình trong chương là sơ đồ tự vẽ, không phải ảnh chụp một lần cài đặt đã kiểm chứng.

## Hai ứng dụng, hai công việc

Hãy hình dung một bộ dụng cụ. **Hub** là tủ quản lý: tìm và cài bản Editor, sửa bộ module, tạo hoặc tìm project, mở project bằng bản phù hợp. **Editor** là bàn làm việc: chỉnh scene, gắn component, bấm Play, xem Console, đóng gói. Một máy có thể cài nhiều bản Editor; cập nhật Hub không tự nâng cấp phiên bản project.

{{fig:hub-editor-va-project}}

Cũng đừng nhầm **module** với **package**. Module hỗ trợ một đích build ở cấp bản cài Editor (ví dụ Android Build Support). Package bổ sung thứ project dùng, như Input System; nó được khai báo riêng ở `Packages/manifest.json`. Cài package Input System không đem Android SDK về, và cài Android Build Support không bật Input System.

## 1. Chuẩn bị máy và thư mục riêng

1. Mở yêu cầu hệ thống của 6000.0 tại link cuối chương. So đúng hệ điều hành, kiến trúc CPU và quyền cài trên máy của bạn. Để thừa dung lượng ngoài kích thước tải vì Hub còn giải nén, và lần mở đầu sinh cache. SSD giúp nhập asset nhanh hơn.
2. Chọn một thư mục làm bài ngắn, ở ổ có quyền ghi và không đồng bộ trực tiếp với dịch vụ đám mây, ví dụ `C:\Projects\QuaSanUnity` trên Windows. Đây là đường dẫn minh họa, không phải yêu cầu cài vào ổ C. Đừng tạo project Unity đè lên project Canvas.
3. Tải Unity Hub từ trang chính thức. Chạy trình cài và mở Hub. Nếu Hub yêu cầu đăng nhập hoặc kích hoạt quyền sử dụng, làm theo mục tài khoản/giấy phép hiện có của Hub và chỉ chọn gói bạn đủ điều kiện. Không cần mua gói chỉ để thử khi bạn đủ điều kiện dùng quyền miễn phí. Không ghi thông tin đăng nhập vào project, ảnh chụp hoặc mã nguồn.

**Bạn nên thấy:** một cửa sổ Hub có khu vực Projects và Installs. Nếu mở ra một cửa sổ có Hierarchy và Scene thì đó là Editor, không phải Hub.

## 2. Cài Editor, chưa cài mọi thứ một lượt

1. Trong Hub chọn **Installs → Install Editor**. Tìm **Unity 6.0 / 6000.0**. Nếu không nằm trong danh sách đề xuất, dùng khu vực Archive trong hộp cài đặt hoặc đường dẫn Unity Download Archive chính thức, chọn bản 6000.0 và mở bằng Hub. Đừng chọn một dòng mới hơn chỉ vì chữ “Unity 6” giống nhau.
2. Ở màn hình module, chọn phần bổ sung theo việc sắp làm. Để dựng và bấm Play trong bài này, giữ gói Editor cần thiết. Nếu đã có trình soạn C#, không cần cài thêm IDE chỉ để có hai trình giống nhau. Tích hợp trình soạn mã có thể chỉnh sau trong **Preferences/Settings → External Tools** tùy nền tảng.
3. Với build Windows, nếu dùng backend IL2CPP thì cần module Windows Build Support (IL2CPP) và toolchain tương ứng. Nếu bài chỉ chạy trong Editor, chưa cần chạm tới backend build. Khi thật sự học Android, thêm **Android Build Support** cùng các lựa chọn **Android SDK & NDK Tools** và **OpenJDK** do Hub cung cấp, trừ khi có lý do rõ ràng để quản lý toolchain riêng. Chọn đúng đích, không cài cả danh sách “phòng khi cần”.
4. Đợi cài xong. Cạnh bản 6000.0 trong Installs mở menu quản lý để tìm **Add Modules**, nếu cần. Tùy Hub, tùy chọn này có thể không có với Editor được cài ngoài Hub. Đừng nhầm “Add Modules” với “Manage packages” trong Editor.

**Nếu không thấy bản 6000.0:** nhìn mục Archive thay vì đổi phiên bản của bài. Nếu tải lỗi, xem dung lượng ở cả nơi cài lẫn nơi tải tạm, quyền ghi và mạng. Chỉ xóa một bản cài khi chắc nó không còn cần cho project khác.

## 3. Tạo project thử

1. Từ **Projects → New project**, chọn bản Editor `6000.0...` vừa cài. Chọn template **2D (Built-in Render Pipeline)** nếu có; một số Hub hiển thị nhãn rút gọn **2D**. Dùng bản Built-in để các ví dụ vật liệu ở chương 13 có chung đường đi. Universal 2D có thể làm game này nhưng khác bộ shader/ánh sáng, nên không trộn tùy chọn theo hai template trong cùng bài.
2. Tên project: `QuaSanUnity`. Chọn thư mục lưu riêng đã chuẩn bị. Đừng nhập tên trùng với một project đang có nếu Hub không cho tạo.
3. Đợi Editor nhập package. Mở **Window → General → Console** nếu chưa thấy Console. Một số gói có thể tải ở lần đầu; trạng thái đang import chưa phải treo.
4. Lưu scene trống bằng **File → Save As** vào `Assets/Scenes/00-UnityCheck.unity`; tạo thư mục `Scenes` từ Project nếu chưa có, không tạo ngoài `Assets`. Bấm **Play**, xem Game view, rồi bấm lại để thoát. Một màn màu nền trống là hợp lệ nếu scene chỉ có camera.
5. Mở file văn bản `ProjectSettings/ProjectVersion.txt` bằng trình soạn mã để ghi phiên bản. Đừng sửa file này để đánh lừa Hub. Khi đưa project vào Git, giữ `Assets/` (kèm `.meta`), `Packages/` và `ProjectSettings/`. Không đưa `Library/`, cache sinh tự động, hoặc gói cài về vào repo.

**Điểm chốt:** Bật/tắt Play được mà Console không có lỗi đỏ chặn biên dịch. Hãy lưu scene thật trước khi thử lại. Các sửa đổi scene trong Play Mode thường bị hoàn nguyên khi Stop; đừng lấy việc đó làm dấu hiệu project hỏng.

## 4. Mở lại đúng phiên bản

Nếu project không hiện trong Hub, dùng thao tác **Add/Open project from disk** trên trang Projects và chọn **thư mục gốc project**, nơi chứa ba thư mục vừa nêu, không chọn riêng file `.unity` hay thư mục `Assets`. Đối chiếu phiên bản hiện ở dòng project với `ProjectVersion.txt`. Nếu bản cần thiết chưa cài, cài bản đó trước. Nếu bạn cố ý đổi phiên bản, dùng bản sao hoặc nhánh mới, đọc thông báo nâng cấp và kiểm lại package, scene và build. Không “bấm Continue cho xong” trên bản duy nhất.

| Dấu hiệu | Cách chẩn đoán trước |
| --- | --- |
| Có Hub nhưng không có Editor để mở project | Kiểm tra Installs, không chỉ biểu tượng Hub trên taskbar. |
| Bản Editor đúng nhưng đích Android yêu cầu module | Thêm module cho đúng bản cài 6000.0; khởi động lại Editor để kiểm tra. |
| Có Editor nhưng Play không vào và Console đỏ | Sửa lỗi biên dịch đầu tiên; không cài lại Hub vì lỗi trong script. |
| Project mở đúng nhưng lỡ sửa lúc Play | Stop, sửa lại trong Edit Mode rồi lưu; Play là lần thử tạm. |
| Game view trống sau khi tạo project | Scene chưa có sprite/mesh là bình thường; sang chương 11 để tạo vật thể nhìn thấy. |

## Bài tập và lời giải mẫu

1. **Bạn muốn thử logic trên PC và sau đó build Android. Thứ tự hợp lý là gì?** Cài Hub và một bản 6000.0, tạo project 2D, chạy Play trên PC. Chỉ trước bước Android mới thêm Android Build Support và toolchain cho chính bản Editor đó.
2. **Máy bạn có hai Editor. Hub chọn nhầm bản mới hơn, làm sao kiểm mà không mở nhầm?** Đọc `ProjectVersion.txt`, tìm bản khớp trong Installs, chọn bản khớp trên dòng project hoặc mở project qua đúng bản Editor. Không sửa số phiên bản trong file.
3. **Tạo nhật ký có thể tái lập.** Ghi “Editor = [số đầy đủ], template = 2D Built-in, scene = `Assets/Scenes/00-UnityCheck.unity`, Play = vào/thoát, Console = [ghi lỗi nếu có]”. So với bạn học, số bản vá có thể khác; tuyệt đối đừng ghi “đã chạy” nếu mới cài Hub.

### Tài liệu chính thức

- [Cài Unity – Unity 6.0 Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/GettingStartedInstallingUnity.html)
- [Yêu cầu hệ thống – Unity 6.0 Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/system-requirements.html)
- [Unity Download Archive](https://unity.com/releases/editor/archive)
- [Thiết lập Android – Unity 6.0 Manual](https://docs.unity3d.com/6000.0/Documentation/Manual/android-sdksetup.html)
