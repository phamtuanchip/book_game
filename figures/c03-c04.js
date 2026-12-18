'use strict';
module.exports = {
 'c03-world-screen': {
   cap:'Cùng viên pin (590, 250) được chiếu sang (190, 80). Camera là tọa độ góc khung nhìn, không phải vị trí của vật.',
   draw(d){d.size(625,145);
     const a=d.box(7,26,182,60,'Thế giới: pin (590, 250)','muc');
     const b=d.box(216,26,192,60,'Trừ camera (400, 170)','son');
     const c=d.box(435,26,183,60,'Màn hình: pin (190, 80)','luc');
     d.arrow(a,b);d.arrow(b,c);
   }
 },
 'c04-state-flow': {
   cap:'Đang chơi là trạng thái duy nhất tính di chuyển, pin và giờ. Cả thắng lẫn thua đều có đường quay về một ván mới.',
   draw(d){d.size(620,218);
     const ready=d.box(10,21,148,52,'Sẵn sàng','muc');
     const playing=d.box(222,21,158,52,'Đang chơi','luc');
     const won=d.box(465,15,143,48,'Thắng','luc');
     const lost=d.box(465,90,143,48,'Thua','son');
     const again=d.box(222,149,158,52,'Chơi lại / R','muc');
     d.arrow(ready,playing);d.arrow(playing,won);d.arrow(playing,lost,{via:[[411,48],[411,114]]});
     d.arrow(won,again,{from:'r',to:'r',via:[[615,39],[615,173]]});
     d.arrow(lost,again,{from:'b',to:'r',via:[[536,161],[403,173]]});
     d.arrow(again,playing,{from:'t',to:'b'});
   }
 }
};
