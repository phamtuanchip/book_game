'use strict';
module.exports = {
  'hub-editor-va-project': {
    cap: 'Hub quản lý bản cài. Editor mở thư mục project và chạy scene.',
    alt: 'Ba hộp Hub, Editor 6000.0 và Project Qua sân. Module thuộc bản cài Editor; package thuộc project.',
    draw(d) {
      d.size(690, 200);
      const hub=d.box(20,28,184,67,['Unity Hub','Cài và chọn bản'],'muc');
      const editor=d.box(252,28,185,67,['Editor 6000.0','Dựng, Play, build'],'son');
      const project=d.box(485,28,185,67,['Project Qua sân','Assets, Packages, Settings'],'luc');
      d.arrow(hub,editor);d.arrow(editor,project);
      d.box(252,128,185,47,['Module','Hỗ trợ đích build'],'vang');
      d.box(485,128,185,47,['Package','Ví dụ: Input System'],'giay');
      d.line(344,97,344,128,'vang');d.line(576,97,576,128,'luc');
    }
  },
  'sau-cua-so-editor': {
    cap: 'Sáu panel theo chức năng, không phải layout bắt buộc của Editor.',
    alt: 'Sơ đồ Editor: Hierarchy và Inspector hai bên khung Scene/Game; Project và Console phía dưới.',
    draw(d) {
      d.size(670,260);
      d.group(13,12,644,228,'Bố cục minh họa của Editor','giay');
      d.box(26,44,128,108,['Hierarchy','Vật trong scene'],'muc');
      d.box(171,44,158,108,['Scene','Dựng cảnh'],'son');
      d.box(342,44,158,108,['Game','Góc nhìn camera'],'luc');
      d.box(514,44,130,108,['Inspector','Trị số và component'],'vang');
      d.box(26,169,302,54,['Project','Asset trên đĩa'],'muc');
      d.box(342,169,302,54,['Console','Lỗi và log'],'do');
    }
  },
  'gameobject-component-va-prefab': {
    cap: 'Prefab là mẫu trong Project; Runner trong Scene là một instance với nhiều component.',
    alt: 'Prefab Runner bên trái tạo instance; ba thành phần Transform, Sprite Renderer và script được gắn với instance.',
    draw(d) {
      d.size(670,230);
      const a=d.box(19,93,170,57,['Prefab Runner','Asset mẫu'],'muc');
      const b=d.box(242,93,182,57,['Runner trong Scene','Instance'],'son');
      d.arrow(a,b);
      const names=['Transform','Sprite Renderer','QuaSanPreview'];
      for(let i=0;i<names.length;i++){
        const c=d.box(488,38+i*62,158,43,names[i],i===2?'luc':'giay');
        d.arrow(b,c,{ff:.22+i*.27,kind:'son'});
      }
    }
  },
  'canvas-sang-unity-2d': {
    cap: 'Hai game dùng chung cấu trúc một lượt chơi, nhưng biến thể Unity đổi điều khiển và luật thắng.',
    alt: 'Bên trái Canvas nhìn từ trên, giữa cấu trúc lượt chơi, bên phải Unity 2D chạy ngang.',
    draw(d) {
      d.size(690,218);
      const left=d.box(17,25,191,68,['Canvas','Đi bốn hướng, nhặt mảnh'],'muc');
      const mid=d.box(249,25,191,68,['Cấu trúc lượt chơi','Chơi, kết quả, thử lại'],'son');
      const right=d.box(481,25,191,68,['Unity 2D','Chạy, nhảy, qua cửa'],'luc');
      d.arrow(left,mid);d.arrow(mid,right);
      d.box(17,120,191,71,['Input khi trình duyệt vẽ','Va chạm trong mô phỏng JS'],'giay');
      d.box(249,120,191,71,['Tách luật và hình','Đặt lại về điểm đầu'],'vang');
      d.box(481,120,191,71,['Update → FixedUpdate','Collider, kích hoạt trigger'],'giay');
    }
  },
  'mat-phang-choi-va-san-3d': {
    cap: 'Hình dựng có chiều sâu, nhưng nhân vật chỉ chạy và nhảy trên mặt phẳng X–Y cố định.',
    alt: 'Sàn hộp có chiều sâu. Đường chạy ở giữa, cửa bên phải; cột trang trí nằm sau, trục Z không điều khiển.',
    draw(d) {
      d.size(670,260);
      d.raw('<g class="k-giay"><path class="s" d="M93 139 L514 139 L593 96 L171 96 Z"/><path class="s" d="M93 139v26h421v-26z"/><path class="s" d="M514 139l79 -43v26l-79 43z"/></g>');
      d.raw('<g class="k-muc"><rect class="s" x="456" y="47" width="17" height="55"/><rect class="s" x="508" y="53" width="16" height="48"/></g>');
      d.raw('<g class="k-luc"><rect class="s" x="473" y="108" width="15" height="31"/></g>');
      d.line(122,126,503,126,'son',true);
      d.dot(179,125,'son',7);d.arrow([189,123],[271,123],{kind:'son'});d.arrow([178,116],[178,73],{kind:'son'});
      d.text(173,64,'+Y: nhảy',{size:13});d.text(243,114,'+X: chạy',{size:13});
      d.text(488,43,'Cột trang trí',{anchor:'middle',size:13});d.text(483,157,'Đích',{anchor:'middle',size:12});
      d.arrow([115,193],[193,155],{kind:'muc',dash:true});d.text(202,199,'+Z: chiều sâu cảnh, không điều khiển',{size:13});
      d.box(141,214,392,32,'Mặt phẳng chơi: khóa Z của Rigidbody','son');
    }
  },
  'hai-camera-cung-mot-san': {
    cap: 'Cùng kích thước thế giới, cột xa nhìn nhỏ hơn với camera phối cảnh; luật không đổi.',
    alt: 'Hai khung: trực giao thấy hai cột cùng cao, phối cảnh thấy cột phía xa thấp hơn; chiều cao vật lý bằng nhau.',
    draw(d) {
      d.size(660,225);
      d.group(14,17,303,186,'Trực giao','muc');
      d.group(343,17,303,186,'Phối cảnh','son');
      d.line(37,159,294,159,'giay');d.line(364,159,623,159,'giay');
      d.box(95,72,37,87,'','muc');d.box(206,72,37,87,'','luc');
      d.box(424,72,37,87,'','muc');d.box(550,108,21,51,'','luc');
      for(const [x,s] of [[113,'gần'],[225,'xa'],[443,'gần'],[561,'xa']])
        d.text(x,178,s,{size:13,anchor:'middle'});
    }
  }
};
