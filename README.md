# Tôi đi làm game

[Đọc online](https://phamtuanchip.github.io/book_game/) · [Tải PDF](https://phamtuanchip.github.io/book_game/toi-di-lam-game.pdf)

Sách tiếng Việt cho người **đã biết lập trình nhưng chưa từng làm game**. Từ game loop và sprite thời J2ME đến một prototype 3D chạy được bằng Unity hoặc Unreal.

- [Mục lục chi tiết và lộ trình thực hành](manuscript/00-front-matter/01-muc-luc.md)
- [Mẫu chương và quy chuẩn ảnh từng bước](prompts/chapter-template.md)
- [Định hướng nghề trong game studio](manuscript/00-front-matter/02-vai-tro-game-studio.md)
- [Chương 1: Một game là gì?](manuscript/part1-nen-tang/ch01-mot-game-la-gi.md)
- [Chương 2: Game loop và thời gian](manuscript/part1-nen-tang/ch02-game-loop-va-thoi-gian.md)
- [Lời mở đầu](manuscript/00-front-matter/00-loi-tua.md)

**Trạng thái:** bản thảo 22 chương để đọc và góp ý, chưa phải sách hoàn chỉnh. Sơ đồ khác với ảnh chụp phần mềm; các bước chưa chạy trực tiếp trong Editor hoặc trên thiết bị được ghi rõ. Unity/C# là đường thực hành chính; Unreal/Blueprint là đường thay thế cho dự án 3D. Không cần học cả hai cùng lúc.

Khung trình bày được chuyển thể từ [rust_book](https://github.com/phamtuanchip/rust_book). Thư mục `manuscript/` lưu bản thảo, `templates/` là giao diện đọc, `tools/` là trình dựng trang. Chạy `npm ci`, `npm run check`, `npm run build:html`; mở `dist/index.html`. Khi viết chính thức, mã mẫu và hình sẽ được tách theo chương.
