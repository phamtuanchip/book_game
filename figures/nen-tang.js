'use strict';
module.exports = {
  'vong-choi': {
    cap: 'Vòng chơi nhìn từ phía người chơi: phản hồi của lần trước tạo quyết định lần sau.',
    draw(d) {
      d.size(620, 150);
      const labels = ['Quan sát', 'Quyết định', 'Hành động', 'Phản hồi'];
      const b = labels.map((s, i) => d.box(8 + i * 155, 32, 130, 52, s, i === 3 ? 'son' : 'muc'));
      for (let i = 0; i < b.length - 1; i++) d.arrow(b[i], b[i+1]);
      d.arrow(b[3], b[0], { from: 'b', to: 'b', via: [[540, 112], [73, 112]] });
    }
  },
  'input-update-render': {
    cap: 'Mỗi lần vẽ có thể chạy 0, 1 hoặc nhiều bước update. Luật chơi chỉ chạy ở bước 2.',
    steps: [
      { cap: 'Input: phím phải đang giữ.', draw(d) { d.size(520, 90); d.box(12, 14, 235, 56, 'Phím phải → hướng +1', 'muc'); } },
      { cap: 'Update: một bước 1/60 giây, dịch thêm 2 pixel.', draw(d) { d.size(520, 90); const a = d.box(12, 14, 165, 56, 'x = 20 px', 'muc'); const b = d.box(230, 14, 165, 56, 'x = 22 px', 'son'); d.arrow(a, b); } },
      { cap: 'Render: vẽ nhân vật tại x = 22; không đổi trạng thái.', draw(d) { d.size(520, 90); d.box(12, 14, 330, 56, 'Canvas đọc x = 22 px', 'luc'); } }
    ]
  }
};
