---
title: "Ai làm gì trong một game studio?"
---
# Ai làm gì trong một game studio?

Một cú đá quét chỉ diễn ra trong nửa giây, nhưng không bắt đầu bằng code. Đầu tiên, có người quyết định vì sao nó tồn tại: bắt đối thủ đứng thủ, tầm ngắn, trượt thì dễ bị phản công. Sau đó cần người làm tư thế, người biến ý đó thành luật chạy được, và người kiểm chứng luật có tạo ra trận đấu hay không.

| Vai trò | Chịu trách nhiệm chính | Giao thứ gì cho người tiếp theo? |
| --- | --- | --- |
| Game designer / combat designer / systems designer | Luật, cảm giác chơi, bộ đòn, điểm, chỉ số, tiến trình và cân bằng. Studio nhỏ có thể chỉ một người đảm nhiệm. | Đặc tả so sánh được, bảng thông số, tình huống test và giả thuyết cần kiểm. |
| Narrative designer / game writer | Nhân vật, cốt truyện, lời thoại; nối sự kiện truyện với nhiệm vụ, lựa chọn hay điều kiện mở khóa. | Sơ đồ nhánh truyện, kịch bản cảnh, bảng thoại và điều kiện. |
| Game artist / animator / technical artist | Tạo hình, môi trường, sprite/model, tư thế và nhịp động tác; technical artist nối tài sản với engine và tối ưu. | Sprite sheet hoặc model/rig, clip, điểm phát hiệu ứng, ghi chú nhập tài sản. |
| Gameplay programmer | Viết cách input, trạng thái, va chạm, tính điểm và hệ thống lưu thực thi luật. Đưa thông số ra dữ liệu để chỉnh không cần sửa logic. | Tính năng chạy được, test tự động, công cụ debug và cấu hình. |
| QA / playtest / analytics | QA kiểm lỗi và giúp tái hiện; người chơi thử cho thấy cảm giác; phân tích dữ liệu so sánh theo trình độ, đối thủ và hoàn cảnh. | Bước tái hiện, video, số liệu và đề xuất cần kiểm thêm. |
| Audio / level design / production | Âm thanh báo lực và thời điểm; level designer thiết kế không gian; producer lo phạm vi, phụ thuộc và mốc bàn giao. | Cue âm thanh, sơ đồ sân, thứ tự việc và tiêu chí nghiệm thu. |

## Ví dụ: cân một cú đá quét

Combat designer có thể khởi tạo một mẫu **minh họa**: 12 khung lấy đà, 3 khung có thể trúng, 24 khung hồi, 45 sát thương trên 1.000 máu, tầm ngắn. Đây là giả thuyết để thử, không phải công thức chung. So với đá gót, cú quét không nhất thiết yếu hơn: nó mở được một thế thủ khác nhưng phải chịu rủi ro khi đánh hụt. Đừng nén sức mạnh thành một số nếu không nói rõ số đó đo gì; **tốc độ di chuyển** không phải **tốc độ ra đòn**, còn **tầm đánh** phải nói rõ đang đo đòn nào.

Animator dựng thế lấy đà, chạm và thu chân; programmer khớp trạng thái với vùng trúng đòn và điều kiện đỡ; QA thử trúng, hụt, bị đỡ và đổi hướng; designer xem lại trận thật rồi mới chỉnh số. Một đòn có tỷ lệ thắng cao chưa chắc quá mạnh nếu chỉ người chơi kinh nghiệm mới dùng nó. Thiết kế và cân bằng là vòng lặp, không phải bảng Excel đi một chiều.

**Bài tự thử:** chọn một trong ba việc: vẽ ba tư thế, thiết kế bảng hai đòn trái tính, hoặc code bản mô phỏng tính điểm. Cách làm nào khiến bạn muốn thử thêm là một manh mối để chọn hướng nghề; không cần giỏi mọi vai trò cùng lúc.
