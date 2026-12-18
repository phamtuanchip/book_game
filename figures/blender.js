'use strict';
module.exports = {
  'blender-origin-pivot': {
    cap: 'Origin gắn với object; pivot chỉ là tâm của thao tác đang thực hiện. Đổi pivot không dời origin.',
    draw(d) {
      d.size(640, 178);
      const object = d.box(20, 61, 145, 56, 'Object: hộp cứu thương', 'muc');
      const origin = d.box(242, 20, 176, 51, 'Origin: gốc của hộp', 'luc');
      const pivot = d.box(242, 107, 176, 51, 'Pivot: tâm lần xoay', 'son');
      const cursor = d.box(488, 107, 135, 51, '3D Cursor (nếu chọn)', 'muc');
      d.arrow(object, origin);
      d.arrow(object, pivot);
      d.arrow(cursor, pivot);
    }
  },
  'blender-mesh-to-uv': {
    cap: 'Cắt ở seam và trải UV chỉ thay ánh xạ lên ảnh; không làm tấm giáp biến dạng trong cảnh.',
    draw(d) {
      d.size(637, 126);
      const a = d.box(15, 28, 142, 56, 'Mặt trên mesh', 'muc');
      const b = d.box(174, 28, 146, 56, 'Cắt theo seam', 'son');
      const c = d.box(335, 28, 135, 56, 'Đảo UV 2D', 'luc');
      const f = d.box(485, 28, 138, 56, 'Mẫu ô kiểm UV', 'muc');
      d.arrow(a,b);d.arrow(b,c);d.arrow(c,f);
    }
  },
  'blender-rig-arm-chain': {
    cap: 'Xoay cánh tay trên kéo cẳng tay theo; weight quyết định các điểm mesh nào đi theo xương.',
    draw(d) {
      d.size(650, 129);
      const root = d.box(17, 27, 123, 57, 'Root ở sàn', 'muc');
      const body = d.box(166, 27, 115, 57, 'Thân', 'muc');
      const arm = d.box(307, 27, 142, 57, 'Cánh tay trên', 'son');
      const forearm = d.box(475, 27, 153, 57, 'Cẳng tay', 'luc');
      d.arrow(root,body);d.arrow(body,arm);d.arrow(arm,forearm);
    }
  },
  'blender-asset-handoff': {
    cap: 'Cảnh kiểm là nơi đối chiếu hình, kích thước, mặt trước và ba clip. Không sửa collider trong file nhập.',
    draw(d) {
      d.size(650, 164);
      const src = d.box(18, 56, 132, 57, '.blend nguồn', 'muc');
      const glb = d.box(210, 14, 148, 52, 'GLB → Godot', 'luc');
      const fbx = d.box(210, 102, 148, 52, 'FBX → Unity', 'luc');
      const verify = d.box(437, 56, 184, 57, 'Cảnh kiểm / phiếu giao', 'son');
      d.arrow(src,glb);d.arrow(src,fbx);d.arrow(glb,verify);d.arrow(fbx,verify);
    }
  }
};
