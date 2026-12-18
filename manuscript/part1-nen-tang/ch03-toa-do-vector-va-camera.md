---
chapter: 3
title: "Tọa độ, vector và camera"
summary: "Dùng một vị trí trong bản đồ để tính chỗ vẽ trên màn hình; cho camera đi theo mà HUD đứng yên."
---
# Chương 3. Tọa độ, vector và camera

## Mục tiêu

Bạn sẽ dự đoán được một vật nằm ở đâu trên màn hình khi khung nhìn dịch chuyển, vẽ hướng đi chéo mà không chạy nhanh hơn, và đặt đồng hồ ở góc màn hình thay vì cho nó trôi theo bản đồ.

## Thử nhìn qua một ô cửa

Tưởng tượng có một bản đồ rộng 1.200 và cao 720 đơn vị. Cửa sổ chỉ cho thấy một vùng rộng 480, cao 300. Một viên pin nằm tại (590, 250). Khi góc trên trái của cửa sổ ở (400, 170), bạn thấy pin cách góc đó 190 đơn vị sang phải, 80 đơn vị xuống dưới. Dịch cửa sổ sang phải thêm 35, viên pin xuất hiện ở (155, 80). Viên pin không hề di chuyển trong bản đồ.

Ta gọi bản đồ là **thế giới**, khung nhìn là **camera**, và con số kể từ góc trên trái cửa sổ là **tọa độ màn hình**. Ở Canvas 2D, bài này quy ước x tăng sang phải, y tăng xuống dưới. Không mang quy ước đó sang mọi engine: trong một số hệ tọa độ, y tăng lên trên. Mẫu của sách dùng đơn vị logic trùng với pixel Canvas gốc; khi CSS thu nhỏ Canvas, 1 đơn vị logic không nhất thiết là 1 pixel CSS hay 1 pixel vật lý.

{{fig:c03-world-screen}}

## Một cặp số chưa nói hết ý nghĩa

- **Vị trí** (590, 250) trả lời “vật ở đâu?” Nó cần một gốc tọa độ để có nghĩa.
- **Độ dời** (35, 0) trả lời “đi thêm bao xa và hướng nào?” Nó không phải một địa chỉ.
- **Vận tốc** (172, 0) trả lời “mỗi giây thay đổi bao nhiêu?” Nhân vận tốc với thời gian của bước mô phỏng để đổi ra độ dời.

Các cặp số kiểu này thường được gọi là **vector**. Để tìm vector từ A tới B, lấy B trừ A theo từng trục. Ví dụ A = (10, 5), B = (13, 9), ta được (3, 4), dài 5 đơn vị. Chia mỗi thành phần cho 5 để còn hướng (0,6; 0,8) dài 1. Đó là **chuẩn hóa**. Vector (0, 0) không có hướng, vì vậy để nguyên, không chia cho 0.

Khi người chơi giữ D và S, hai trục là (1, 1). Nếu đi 172 đơn vị mỗi giây trên *từng* trục, tốc độ đường chéo sẽ là 172 × √2, khoảng 243 đơn vị/giây. Hãy chuẩn hóa đầu vào trước khi nhân với 172: mỗi trục khi ấy khoảng 122 đơn vị/giây, còn độ lớn vận tốc vẫn là 172. Nếu giữ hai phím ngược trục, chẳng hạn A và D, chúng triệt tiêu trên trục ngang.

## Tính camera và giữ nó trong bản đồ

Đặt góc camera ở vị trí tâm nhân vật trừ nửa bề rộng và nửa bề cao khung nhìn. Với tâm nhân vật (620, 310), camera là (380, 160). Không dùng góc trái của hình nhân vật thay tâm nếu bạn muốn nhân vật đứng chính giữa.

Giới hạn từng trục để camera không nhìn ra ngoài bản đồ lớn. Giới hạn x trong ví dụ là từ 0 tới 1.200 trừ 480, tức 720; giới hạn y từ 0 đến 420. Khi nhân vật chạy sát mép, camera dừng còn nhân vật tiếp tục dịch trong khung. Nếu bản đồ nhỏ hơn khung nhìn, bài này giữ camera tại 0 trên trục đó; phần trống dùng màu nền. Muốn căn giữa bản đồ nhỏ là một chính sách trình bày khác, không phải vá công thức bằng cận trên âm.

Công thức ở đây không có xoay hay zoom: màn hình = thế giới trừ góc camera. Đi ngược lại thì cộng góc camera. Khi Canvas co theo CSS và bạn đọc vị trí chạm, trước hết đổi tọa độ CSS sang tọa độ Canvas logic: lấy điểm chạm trừ góc hộp Canvas rồi nhân theo tỉ lệ kích thước từng trục. Sau đó mới cộng camera nếu cần tìm vị trí trong bản đồ. Chương 4 dùng nút chạm chỉ hướng nên không cần tìm vật theo tọa độ chạm.

## Thực hành: HUD không chạy theo nhân vật

Trong ví dụ chương 4, hàm vẽ lưu trạng thái Canvas, gọi `translate(-camera.x, -camera.y)`, vẽ ô lưới, cửa và nhân vật, rồi khôi phục trạng thái. Đồng hồ là HTML đặt ở góc của vùng chơi. HUD là lớp giao diện trên trận, gồm những thứ cần đọc ngay như thời gian hoặc số pin. Nó không dùng phép dịch của camera.

Nếu tự vẽ HUD trong Canvas, hãy vẽ nó sau `restore()`. Nếu không, bộ đếm sẽ trôi ra khỏi màn hình khi camera cuộn. Cũng đừng vừa dịch Canvas vừa tự trừ camera cho từng vật: đó là áp dụng phép dịch hai lần. Va chạm luôn dùng tọa độ thế giới, không dùng pixel sau camera.

## Bài tập và lời giải tham khảo

1. Pin tại (860, 460), camera tại (720, 420). Pin hiện ở đâu? **Đáp án:** (140, 40). Nếu camera tiến thêm 20 sang phải mà không bị giới hạn, pin sẽ ở (120, 40); ở bản đồ ví dụ, camera đã ở cận phải nên thực tế không tiến được.
2. Cho hướng (3, 4), vận tốc 100 đơn vị/giây, bước 0,02 giây. Nhân vật dịch bao nhiêu? **Đáp án:** hướng (0,6; 0,8), độ dời (1,2; 1,6), dài 2 đơn vị.
3. Trong chương 4, thử thêm một chữ “BẢN ĐỒ” vào Canvas ở (16, 24), sau dòng `restore()`. **Đáp án:** chữ không di chuyển khi đi qua pin. Nếu chuyển lệnh vẽ chữ lên trước `restore()`, camera dịch thì chữ dịch theo. Test CLI kiểm phép đổi hệ tọa độ; quan sát chữ là bài thử bằng mắt.

## Tóm tắt

Giữ luật trong tọa độ thế giới, chọn camera để nhìn, rồi đổi hệ ở lúc vẽ. Khi lỗi xảy ra, hỏi trước: con số đang là vị trí, độ dời hay vận tốc, và đang được đo từ gốc nào?
