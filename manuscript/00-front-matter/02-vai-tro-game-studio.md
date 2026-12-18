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

## Chân dung từng vai: một ngày làm việc trông ra sao?

### Product manager, project manager và producer

- **Product manager:** Hỏi làm gì, cho ai, và vì sao. Ví dụ thấy người mới bỏ sau trận đầu, người phụ trách sản phẩm xem dữ liệu theo nhóm người chơi, đọc phản hồi, rồi đặt mục tiêu cho một đợt cải thiện: nhiều người hoàn tất hướng dẫn hơn, nhưng không làm người chơi cũ phải chờ lâu hơn. Đầu ra là giả thuyết, thứ tự ưu tiên, thước đo và quyết định tiếp tục hay dừng. Hợp với người thích điều tra nhu cầu và phải chọn giữa hai việc đều có ích.
- **Project manager:** Hỏi ai làm, thứ tự nào, giao lúc nào và đang mắc ở đâu. Một bộ đòn mới cần thiết kế chốt trước, animator có ảnh tư thế, programmer có dữ liệu, QA có bản build đúng phiên bản. Đầu ra là lịch, phụ thuộc, rủi ro và phương án giảm phạm vi khi trễ. Hợp với người nhìn ra chỗ nghẽn và biết kéo đúng người vào giải quyết.
- **Producer:** Thường giữ nhịp sản xuất giữa các nhóm và giúp chốt phạm vi, mốc nghiệm thu, mức chất lượng. Có nơi producer làm cả phần project, có nơi chia thêm phần product; đừng đoán trách nhiệm chỉ từ chức danh. Ở team nhỏ, một người kiêm nhiều mũ nhưng mỗi quyết định vẫn cần người chịu trách nhiệm.

### Game design, narrative, art và engineering

- **Game designer:** Dựng thử một bộ luật, quan sát người chơi, sửa đặc tả và thử lại. Combat designer nghiêng về bộ đòn, khoảng cách và nhịp; systems designer thường lo các quy tắc xuyên nhiều tính năng, như điểm, tiến trình và phần thưởng. Bài thử nghề: viết bảng hai đòn có vai trò khác nhau, rồi chơi cùng một người và ghi lại điều trái dự đoán.
- **Narrative designer / writer:** Writer có thể viết nhân vật, thoại và giọng điệu; narrative designer đặt câu chuyện vào những chỗ người chơi có thể tác động, như điều kiện mở chương hay lựa chọn làm đổi kết quả. Bài thử: viết một cảnh 30 giây và vẽ ba nhánh thắng, thua, chơi lại, không để người chơi phải xem lại toàn bộ cảnh khi thua.
- **Game artist / animator / technical artist:** Artist dựng hình ảnh; animator làm cho hành động đọc được qua tư thế và nhịp; technical artist lo đưa tài sản đó vào engine, kiểm shader, rig, kích thước texture hay chi phí render mà vẫn giữ đúng ý đồ. Bài thử: làm ba pose có chung điểm đặt chân, nhập vào engine và ghi lại vì sao một pose bị giật khi đổi frame.
- **Gameplay / backend programmer:** Gameplay hiện thực hóa input và luật trận đấu; backend làm dịch vụ dùng chung như tài khoản, ghép trận, lưu tiến độ hoặc cấp thưởng. Họ thống nhất dữ liệu qua API và ai quyết định kết quả cuối. Bài thử: tách luật tính điểm khỏi hình ảnh, rồi mô phỏng một yêu cầu cấp thưởng được gửi hai lần nhưng chỉ ghi một lần.

### QA game: không chỉ chơi game cả ngày

**Chân dung:** người tò mò có phương pháp. Họ nhìn cùng một màn như người mới, người chơi lâu năm và người dùng thiết bị yếu. Một buổi thường bắt đầu bằng xác định build, chạy luồng chính, rồi thử những ranh giới dễ hỏng: nhấn liên tiếp, thoát giữa trận, đổi mạng, mất kết nối đúng lúc nhận quà, hoặc nâng cấp từ bản cũ. QA báo mức ảnh hưởng và góp ý sẵn sàng phát hành; ai ra quyết định cuối tùy cách tổ chức.

**Bàn giao:** test plan dựa trên rủi ro, báo lỗi có build/thiết bị/điều kiện, bước tái hiện, mong đợi so với thực tế, ảnh hoặc log đã làm sạch; sau bản sửa là kiểm lại lỗi và các chức năng có thể bị ảnh hưởng. Phân biệt **functional QA** (luật có chạy đúng không), **playtest** (người thật có hiểu và thấy vui không) và **test tự động** (kiểm lặp lại những quy tắc ổn định). Ba việc bổ sung nhau, không thay thế nhau.

**Thử nghề:** viết sáu ca nhận thưởng, trong đó có nhận bình thường, bấm hai lần, rớt mạng, quay lại, hết hạn và tài khoản không đủ điều kiện. Tái hiện một lỗi rồi viết báo cáo sao cho người chưa nhìn màn hình làm lại được.

### Vận hành game online: hai công việc khác nhau

- **LiveOps (vận hành nội dung và sự kiện):** chuẩn bị lịch, khu vực/múi giờ, nhóm người chơi đủ điều kiện, phần thưởng, thông báo và cách dừng sự kiện. Trước giờ mở, kiểm cấu hình trên môi trường thử và xin duyệt; lúc chạy theo dõi tỷ lệ tham gia, hoàn thành, nhận thưởng và phản hồi. Đầu ra: lịch sự kiện, checklist, nhật ký thay đổi và tổng kết sau khi đóng. Hợp với người kỹ về chi tiết và biết phản ứng khi tình huống thực khác kế hoạch.
- **Platform / DevOps / SRE (vận hành kỹ thuật):** theo dõi độ trễ, lỗi đăng nhập, thời gian chờ ghép trận và máy chủ; chuẩn bị cảnh báo, phân công trực, cách giảm tác động, triển khai và quay về bản ổn định. Kỹ sư backend vẫn sửa logic dịch vụ; người trực phối hợp xử lý sự cố, không nhất thiết là tác giả mọi dịch vụ. Đầu ra: bảng theo dõi, cảnh báo, hướng dẫn xử lý, lịch sử sự cố và việc phòng tái diễn. Hợp với người thích chẩn đoán dựa trên tín hiệu và giữ bình tĩnh khi có lỗi thật.
- **Player Support / Community:** support gom trường hợp lỗi theo triệu chứng, xác minh theo quy trình và trả lời kênh hỗ trợ; community theo dõi phản hồi rộng hơn và chuyển thông báo đã duyệt tới người chơi. Hai nhóm giúp tìm vấn đề mà dashboard chưa thấy. Không gửi dữ liệu người chơi hoặc hứa bồi thường tùy ý.

## Một ca bàn giao: sự kiện cuối tuần mở, người chơi không nhận được quà

1. **Trước khi mở:** Product đặt mục tiêu; designer chốt luật thưởng; LiveOps đặt lịch và ngưỡng tạm dừng; project manager/producer rà người chịu trách nhiệm; QA thử giờ biên và mất mạng; kỹ sư kỹ thuật kiểm cảnh báo và đường phục hồi.
2. **Khi có lỗi:** QA lấy điều kiện tái hiện, support tổng hợp trường hợp, LiveOps tạm dừng hoặc giới hạn sự kiện theo quyền đã duyệt, kỹ sư đối chiếu luồng cấp thưởng và khoanh vùng nguyên nhân. Tách bạch “giao diện báo lỗi” với “máy chủ chưa cấp quà”.
3. **Khi mở lại:** QA kiểm người đã nhận không bị cấp trùng, người còn thiếu được xử lý đúng theo quyết định đã duyệt. LiveOps ghi mốc quay lại, support cập nhật người chơi, producer chốt việc phòng tái diễn và người chịu trách nhiệm.

**Bài định hướng nghề:** làm một tờ kế hoạch phát hành sự kiện giả với đồng đội hoặc tự đổi vai: viết tiêu chí sản phẩm, vẽ phụ thuộc, lập sáu ca test, rồi viết hướng dẫn một trang “khi lỗi thì xem gì và ai quyết định dừng”. Không cần máy chủ thật để thấy mình thích đứng ở khâu nào.

## Ví dụ: cân một cú đá quét

Combat designer có thể khởi tạo một mẫu **minh họa**: 12 khung lấy đà, 3 khung có thể trúng, 24 khung hồi, 45 sát thương trên 1.000 máu, tầm ngắn. Đây là giả thuyết để thử, không phải công thức chung. So với đá gót, cú quét không nhất thiết yếu hơn: nó mở được một thế thủ khác nhưng phải chịu rủi ro khi đánh hụt. Đừng nén sức mạnh thành một số nếu không nói rõ số đó đo gì; **tốc độ di chuyển** không phải **tốc độ ra đòn**, còn **tầm đánh** phải nói rõ đang đo đòn nào.

Animator dựng thế lấy đà, chạm và thu chân; programmer khớp trạng thái với vùng trúng đòn và điều kiện đỡ; QA thử trúng, hụt, bị đỡ và đổi hướng; designer xem lại trận thật rồi mới chỉnh số. Một đòn có tỷ lệ thắng cao chưa chắc quá mạnh nếu chỉ người chơi kinh nghiệm mới dùng nó. Thiết kế và cân bằng là vòng lặp, không phải bảng Excel đi một chiều.

**Bài tự thử:** chọn một trong ba việc: vẽ ba tư thế, thiết kế bảng hai đòn trái tính, hoặc code bản mô phỏng tính điểm. Cách làm nào khiến bạn muốn thử thêm là một manh mối để chọn hướng nghề; không cần giỏi mọi vai trò cùng lúc.
