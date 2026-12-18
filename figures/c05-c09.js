'use strict';
module.exports={
 'c05-j2me-lop-nen':{
  cap:'Ba tầng khái niệm trong ví dụ CLDC/MIDP. Game API thuộc MIDP 2.0, không phải nguồn gốc sprite.',
  draw(d){d.size(520,185);const a=d.box(78,8,364,42,'Ứng dụng (MIDlet): luật và vòng chơi','son');const b=d.box(78,69,364,42,'MIDP: GameCanvas, sprite, lớp và giao diện','muc');const c=d.box(78,130,364,42,'CLDC: tập khả năng Java cho thiết bị nhỏ','luc');d.arrow(a,b,{from:'b',to:'t'});d.arrow(b,c,{from:'b',to:'t'});}
 },
 'c06-atlas-va-neo':{
  cap:'Ba ô 24 px chọn độc lập; mỗi ô được vẽ với một mốc neo ổn định.',
  draw(d){d.size(540,192);const a=[['0 · Đứng','x nguồn: 0'],['1 · Bước trái','x nguồn: 24'],['2 · Bước phải','x nguồn: 48']].map(([name,x],i)=>{const b=d.box(10+178*i,15,164,52,name,'muc');d.box(10+178*i,80,164,35,x,'luc');return b;});const target=d.box(116,138,308,40,'Đích: mốc của nhân vật đặt tại x, y','son');d.arrow(a[1],target,{from:'b',to:'t',via:[[268,72],[364,72],[364,124],[267,124]]});}
 },
 'c07-nhip-buoc':{
  cap:'Tư thế thay theo thời gian đang đi. Trạng thái đứng không đọc dãy bước.',
  steps:[
   {cap:'Chưa dịch được: đứng, sử dụng ô số 0.',draw(d){d.size(520,84);d.box(78,15,364,54,'Phím có thể đang giữ; vị trí sau update không đổi','muc');}},
   {cap:'Bắt đầu di chuyển: dùng ô 1 rồi đổi sang ô 2 sau 0,125 giây.',draw(d){d.size(520,90);const a=d.box(14,16,198,56,'0,00–0,124 s: ô 1','son');const b=d.box(306,16,200,56,'0,125–0,249 s: ô 2','luc');d.arrow(a,b);}}
  ]
 },
 'c08-hop-va-o':{
  cap:'Chặn vị trí mới nếu bất kỳ ô nào mà hộp chồng lên là tường.',
  draw(d){d.size(540,170);d.box(14,10,161,47,'Cột 1: sàn','luc');d.box(188,10,161,47,'Cột 2: sàn','luc');d.box(362,10,161,47,'Cột 3: tường','son');const a=d.box(217,82,224,42,'Hộp phủ cả ô 2 và ô 3','muc');const b=d.box(220,138,219,28,'Từ chối bước này','son');d.arrow(a,b,{from:'b',to:'t'});}
 },

 'c06-xuat-png':{
  cap:'Sơ đồ thao tác vẽ và xuất PNG; không phải ảnh chụp giao diện Krita.',
  steps:[
   {cap:'Tạo mặt vẽ trong suốt 72 × 24; canh ba dải 24 px.',draw(d){d.size(520,85);d.box(10,14,500,53,'Mặt vẽ trong suốt: đứng | bước trái | bước phải','muc');}},
   {cap:'Tắt lớp nền đặc rồi xuất PNG với alpha. Mở ảnh đã xuất để đối chiếu.',draw(d){d.size(520,85);const a=d.box(10,14,196,53,'Nguồn: nền trong suốt','son');const b=d.box(262,14,246,53,'PNG: nền quanh sprite vẫn trong suốt','luc');d.arrow(a,b);}}
  ]
 },
 'c08-camera':{
  cap:'Chỉ đổi tọa độ khi vẽ qua camera, không đổi tọa độ xét tường.',
  draw(d){d.size(580,135);const a=d.box(10,17,167,63,'Thế giới: x = 180','luc');const b=d.box(205,17,166,63,'Camera: x = 64','muc');const c=d.box(402,17,167,63,'Màn hình: x = 116','son');d.arrow(a,b);d.arrow(b,c);d.box(124,99,327,28,'Va chạm vẫn kiểm tra x = 180','luc');}
 },
 'c09-khep-vong-choi':{
  cap:'Luật tạo sự kiện; lớp trình bày chuyển sự kiện thành phản hồi, không sửa luật.',
  draw(d){d.size(620,160);const a=d.box(8,10,135,52,'Phím hoặc chạm','muc');const b=d.box(170,10,135,52,'Bước cố định','son');const c=d.box(330,10,135,52,'Sự kiện thắng','luc');const e=d.box(480,10,135,52,'HUD và âm','muc');d.arrow(a,b);d.arrow(b,c);d.arrow(c,e);const f=d.box(330,100,230,48,'Lưu kỷ lục nếu có thể','luc');d.arrow(c,f,{from:'b',to:'t'});}
 }
};
