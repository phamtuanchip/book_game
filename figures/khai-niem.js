'use strict';
module.exports = {
  'frame-va-sprite': {
    cap: 'Khung màn hình ghép nền, nhân vật và điểm; sprite sheet chỉ lưu các tư thế riêng của nhân vật.',
    alt: 'Hai hình cả màn giữ nền và điểm, nhân vật tiến sang phải; ba ô bên dưới là ba tư thế trên cùng tờ ảnh.',
    draw(d) {
      d.size(660, 270);
      d.box(12, 12, 300, 30, 'Khung cả màn 1', 'muc');
      d.box(340, 12, 300, 30, 'Khung cả màn 2', 'muc');
      d.box(12, 48, 300, 96, '', 'giay');
      d.box(340, 48, 300, 96, '', 'giay');
      d.text(28, 70, 'Điểm: 0', { size: 13 });
      d.text(356, 70, 'Điểm: 0', { size: 13 });
      d.text(260, 119, 'Đích', { size: 13 });
      d.text(588, 119, 'Đích', { size: 13 });
      d.text(330, 177, 'Sprite sheet: ba ô tư thế (không có nền sân)', { anchor: 'middle', size: 14 });
      function pose(x, y, dx) {
        d.raw('<rect x="' + (x-6) + '" y="' + (y-17) + '" width="12" height="12" rx="2" fill="#d5743a"/><path d="M ' + x + ' ' + (y-5) + ' v 13 l ' + dx + ' 10 M ' + x + ' ' + (y+8) + ' l ' + (-dx) + ' 10" stroke="#d5743a" stroke-width="5" fill="none" stroke-linecap="round"/>');
      }
      pose(86, 103, 7); pose(450, 103, 2);
      for (let i=0; i<3; i++) {
        const x=130+i*140;
        d.box(x, 190, 120, 68, '', 'giay');
        pose(x+60, 221, [7,2,-7][i]);
        d.text(x+60, 250, 'Ô ' + (i+1), { anchor: 'middle', size: 11 });
      }
    }
  }
};