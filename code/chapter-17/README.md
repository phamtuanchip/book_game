# Mầm-01 — mẫu GLB riêng cho Chương 17

`mam01-practice.glb` là mô hình robot low-poly tự dựng dành cho bài kiểm pipeline trong `book_game`. Không tải thêm texture hay file BIN, không dùng mẫu bên thứ ba. glTF có trục Y lên, mặt kính nhìn theo +Z, chiều cao tư thế nghỉ khoảng 1 m. Gốc đứng giữa hai chân tại sàn. Có ba clip node cứng: Idle 2 s, Walk 1 s, Jump 1 s. Dữ liệu này không chứa rig skinning hoặc weight paint; muốn học phần đó hãy làm bài Chương 16 bằng tệp Blender của mình.

## Chạy kiểm tra offline

Từ thư mục gốc repo, cần Node.js, không cần Blender:

```text
node code/chapter-17/check-glb.cjs
```

Kết quả phải có GLB 2.0, chiều cao khoảng 1 m và tên ba clip. Đây là bộ kiểm hẹp cho mẫu này (header, chunk, accessor, rig node và kích thước), không phải bộ chứng nhận mọi GLB bất kỳ. Không kiểm rendering/loop playback của engine; hãy đưa file vào scene kiểm theo Chương 17. Trong Blender, File → Import → glTF 2.0 để mở bản này và xem từng Action; trong Godot, đưa GLB vào FileSystem như bài nhánh A.

Để tái tạo đúng mẫu từ mã không phụ thuộc thư viện:

```text
node code/chapter-17/build-mam01.cjs
node code/chapter-17/check-glb.cjs
```
