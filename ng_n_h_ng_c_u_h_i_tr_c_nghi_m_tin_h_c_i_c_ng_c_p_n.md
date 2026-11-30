# NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM TIN HỌC ĐẠI CƯƠNG & VĂN PHÒNG (CÓ ĐÁP ÁN)

---

## CHUYÊN ĐỀ 1: NHÓM HÀM LOGIC VÀ TÌM KIẾM THAM CHIẾU EXCEL

**Câu 1:** Hàm AND trong Microsoft Excel nhận các biểu thức logic làm tham số. Phát biểu nào sau đây phản ánh ĐÚNG NHẤT bản chất hoạt động của hàm AND?
A. Trả về giá trị TRUE khi có ít nhất một biểu thức điều kiện thành phần đạt giá trị TRUE.
*B. Trả về giá trị TRUE khi và chỉ khi TẤT CẢ các biểu thức điều kiện thành phần đều đạt giá trị TRUE.
C. Trả về giá trị FALSE khi tất cả các biểu thức điều kiện thành phần đều đạt giá trị TRUE.
D. Tự động chuyển đổi các biểu thức chứa dạng văn bản thành giá trị 0 trước khi kiểm tra.

**Câu 2:** Trong quản lý nhân sự, để xác định một nhân viên có đạt yêu cầu xét khen thưởng hay không, cần thỏa mãn đồng thời hai điều kiện: Doanh số đạt từ 100 triệu trở lên (cột B) VÀ Số ngày công từ 22 ngày trở lên (cột C). Công thức logic nào sau đây biểu diễn ĐÚNG yêu cầu trên cho dòng 5?
A. `=OR(B5>=100, C5>=22)`
*B. `=AND(B5>=100, C5>=22)`
C. `=AND(B5 > 100; C5 > 22)`
D. `=NOT(AND(B5<100, C5<22))`

**Câu 3:** Người dùng nhập biểu thức công thức toán học vào ô Excel như sau: `=5<A1<10` (với ô A1 chứa giá trị 8). Kết quả nhận được và bản chất xử lý của Excel là gì?
A. Excel trả về TRUE vì giá trị 8 nằm trong khoảng từ 5 đến 10.
B. Excel báo lỗi cú pháp #VALUE! do không hỗ trợ so sánh kép.
*C. Excel thực thi tuần tự từ trái sang phải: `(5<8)` trả về TRUE (tương đương 1), sau đó tiếp tục so sánh `(1<10)` trả về TRUE nhưng mang tính ngẫu nhiên sai logic toán học.
D. Excel tự động chuyển đổi biểu thức thành `=AND(A1>5, A1<10)` để tính toán.
*(Ghi chú: Đáp án C trong đề gốc bị gõ nhầm chữ FALSE ở đầu câu, nhưng phần giải thích cơ chế thực thi từ trái sang phải `(5<8) -> TRUE (1) -> (1<10) -> TRUE` là bản chất chính xác của Excel).*

**Câu 4:** Phát biểu nào sau đây mô tả ĐÚNG về cơ chế hoạt động của hàm OR trong Excel?
*A. Hàm OR trả về TRUE nếu có ÍT NHẤT MỘT biểu thức thành phần đạt TRUE; chỉ trả về FALSE khi TẤT CẢ biểu thức thành phần đều FALSE.
B. Hàm OR trả về TRUE khi và chỉ khi đúng duy nhất một biểu thức thành phần đạt TRUE.
C. Hàm OR chỉ chấp nhận tối đa 2 biểu thức logic làm tham số.
D. Hàm OR tự động bỏ qua tất cả các ô có kết quả lỗi #N/A trong danh sách tham số.

**Câu 5:** Để xét duyệt học bổng cho sinh viên: Sinh viên được duyệt nếu có Điểm trung bình (B2) >= 8.5 HOẶC (Điểm trung bình >= 8.0 VÀ Điểm rèn luyện (C2) >= 90). Công thức lồng ghép nào sau đây biểu diễn CHÍNH XÁC quy tắc trên?
*A. `=IF(OR(B2>=8.5, AND(B2>=8.0, C2>=90)), "Duyệt", "Không duyệt")`
B. `=IF(AND(B2>=8.5, OR(B2>=8.0, C2>=90)), "Duyệt", "Không duyệt")`
C. `=IF(OR(B2>=8.5, B2>=8.0, C2>=90), "Duyệt", "Không duyệt")`
D. `=IF(AND(OR(B2>=8.5), B2>=8.0, C2>=90), "Duyệt", "Không duyệt")`

**Câu 6:** Hàm `NOT(logical)` có chức năng gì trong tính toán logic Excel?
A. Chuyển đổi một giá trị logic thành số 0 hoặc 1.
*B. Đảo ngược giá trị logic của tham số: chuyển TRUE thành FALSE và ngược lại.
C. Kiểm tra xem một ô có chứa giá trị dữ liệu trống hay không.
D. Báo lỗi hệ thống khi phát hiện điều kiện sai.

**Câu 7:** Cho công thức lồng ghép sau: `=IF(NOT(A1<50), "Đạt", "Học lại")`. Nếu ô A1 chứa giá trị số 50, kết quả trả về tại ô chứa công thức là gì?
A. Học lại
*B. Đạt
C. #VALUE!
D. TRUE

**Câu 8:** Trong Excel, điều gì sẽ xảy ra nếu tham số của hàm AND hoặc OR chứa một ô có giá trị lỗi (ví dụ #N/A hoặc #VALUE!)?
A. Hàm tự động bỏ qua ô lỗi và chỉ tính toán trên các ô chứa giá trị logic hợp lệ.
*B. Hàm lập tức trả về chính mã lỗi đó làm kết quả của biểu thức.
C. Hàm mặc định coi ô lỗi là giá trị FALSE.
D. Hàm trả về kết quả 0.

**Câu 9:** Cú pháp chuẩn của hàm VLOOKUP là `=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])`. Phát biểu nào sau đây mô tả ĐÚNG quy tắc bắt buộc về vùng bảng tra cứu (`table_array`)?
*A. Giá trị tra cứu (`lookup_value`) bắt buộc phải nằm ở cột ĐẦU TIÊN (cột trái cùng) của vùng bảng tra cứu `table_array`.
B. Giá trị tra cứu bắt buộc phải nằm ở cột CUỐI CÙNG của vùng bảng tra cứu `table_array`.
C. Vùng `table_array` bắt buộc phải được sắp xếp theo thứ tự giảm dần trước khi tra cứu.
D. Cột lấy dữ liệu trả về bắt buộc phải nằm bên trái cột chứa giá trị tra cứu.

**Câu 10:** Tham số thứ 4 `[range_lookup]` trong hàm VLOOKUP quyết định phương thức tra cứu. Điểm khác biệt căn bản giữa hai giá trị 0 (FALSE) và 1 (TRUE) của tham số này là gì?
A. Giá trị 0 (FALSE) dùng để dò tìm tương đối; Giá trị 1 (TRUE) dùng để dò tìm chính xác tuyệt đối.
*B. Giá trị 0 (FALSE) dùng để dò tìm chính xác tuyệt đối; Giá trị 1 (TRUE) dùng để dò tìm tương đối (khoảng) và yêu cầu cột tra cứu phải được sắp xếp tăng dần.
C. Giá trị 0 tìm từ trên xuống dưới; Giá trị 1 tìm từ dưới lên trên.
D. Hai giá trị này hoàn toàn giống nhau, Excel tự động điều chỉnh theo dữ liệu.

**Câu 11:** Một nhân viên lập công thức dò tìm bậc thuế suất theo thu nhập chịu thuế bằng hàm VLOOKUP tương đối: `=VLOOKUP(A2, D2:E6, 2, TRUE)`. Nếu cột D (Thu nhập) chưa được sắp xếp tăng dần, rủi ro lớn nhất hệ thống gặp phải là gì?
A. Excel báo lỗi cú pháp #NAME? ngay lập tức.
*B. Hàm có thể trả về kết quả sai lệch hoàn toàn mà không phát ra bất kỳ cảnh báo lỗi nào.
C. Excel tự động thực hiện sắp xếp lại cột D trước khi tính toán.
D. Hàm tự động chuyển sang chế độ dò tìm chính xác tuyệt đối.

**Câu 12:** Khi thực hiện tra cứu bằng VLOOKUP chính xác: `=VLOOKUP(A2, D2:E10, 2, FALSE)`, ô kết quả xuất hiện mã lỗi #N/A. Nguyên nhân chính dẫn đến lỗi này là gì?
A. Vùng bảng tra cứu D2:E10 chưa được cố định địa chỉ bằng dấu `$`.
*B. Không tìm thấy giá trị A2 trong cột đầu tiên (cột D) của vùng bảng tra cứu.
C. Tham số `col_index_num` bằng 2 vượt quá số cột của bảng.
D. Dữ liệu ở cột E chứa ký tự văn bản.

**Câu 13:** Người dùng gõ công thức `=VLOOKUP(A2, D2:F10, 5, FALSE)`. Kết quả nhận được trên ô tính là lỗi nào sau đây?
A. #N/A
*B. #REF!
C. #VALUE!
D. #NAME?

**Câu 14:** Khi nào hàm VLOOKUP trả về lỗi #VALUE! liên quan đến tham số `col_index_num`?
*A. Khi `col_index_num` là số âm hoặc nhỏ hơn 1.
B. Khi `col_index_num` là số thập phân.
C. Khi `col_index_num` bằng số cột tối đa của `table_array`.
D. Khi `col_index_num` là một ô tham chiếu chứa số 1.

**Câu 15:** Giả sử bảng dữ liệu có Cột A là 'Tên nhân viên', Cột B là 'Mã nhân viên'. Nếu muốn từ 'Mã nhân viên' tra cứu ra 'Tên nhân viên' bằng hàm VLOOKUP, tại sao không thể thực hiện trực tiếp?
A. Vì hàm VLOOKUP không hỗ trợ tra cứu dữ liệu dạng chuỗi ký tự.
*B. Vì VLOOKUP chỉ hỗ trợ dò tìm từ trái sang phải; không thể lấy dữ liệu ở cột nằm bên trái cột chứa giá trị tra cứu.
C. Vì Mã nhân viên bắt buộc phải là kiểu số.
D. Vì hàm VLOOKUP yêu cầu tên nhân viên phải xếp theo thứ tự bảng chữ cái.

**Câu 16:** Hàm HLOOKUP khác hàm VLOOKUP ở điểm căn bản nào về mặt cấu trúc tra cứu dữ liệu?
*A. HLOOKUP thực hiện dò tìm theo hàng (dòng đầu tiên) từ trái sang phải, sau đó gióng xuống hàng chỉ định (`row_index_num`) để lấy dữ liệu.
B. HLOOKUP chỉ sử dụng cho dữ liệu số, VLOOKUP dùng cho dữ liệu chuỗi.
C. HLOOKUP không cần tham số phương thức tra cứu `[range_lookup]`.
D. HLOOKUP tự động cố định địa chỉ bảng tra cứu.

**Câu 17:** Hàm `MATCH(lookup_value, lookup_array, [match_type])` trả về kết quả là gì?
A. Trả về trực tiếp giá trị của ô tìm thấy trong mảng.
*B. Trả về vị trí tương đối (chỉ số dòng hoặc cột dưới dạng một số nguyên) của phần tử tìm thấy trong mảng 1 chiều.
C. Trả về giá trị TRUE/FALSE cho biết phần tử có tồn tại hay không.
D. Trả về địa chỉ ô dạng chuỗi (ví dụ 'B5').

**Câu 18:** Trong hàm MATCH, tham số `[match_type] = 0` có ý nghĩa kỹ thuật là gì?
*A. Tìm vị trí của giá trị đầu tiên bằng chính xác tuyệt đối giá trị `lookup_value` (mảng không cần sắp xếp).
B. Tìm vị trí của giá trị lớn nhất nhỏ hơn hoặc bằng `lookup_value` (mảng phải sắp xếp tăng dần).
C. Tìm vị trí của giá trị nhỏ nhất lớn hơn hoặc bằng `lookup_value` (mảng phải sắp xếp giảm dần).
D. Bỏ qua phân biệt chữ hoa và chữ thường trong dãy số.

**Câu 19:** Hàm `INDEX(array, row_num, [column_num])` thực hiện chức năng gì trong Excel?
A. Đếm số lượng hàng và số lượng cột của vùng dữ liệu `array`.
*B. Trả về giá trị của phần tử nằm tại giao điểm của hàng `row_num` và cột `column_num` trong vùng dữ liệu `array`.
C. Tìm kiếm vị trí của một giá trị trong mảng 2 chiều.
D. Tự động tạo chỉ số thứ tự cho bảng dữ liệu.

**Câu 20:** Bộ giải pháp lồng ghép INDEX + MATCH được coi là công cụ tra cứu mạnh mẽ thay thế hoàn hảo cho VLOOKUP. Cú pháp kết hợp cơ bản để tra cứu 1 chiều là gì?
*A. `=INDEX(Vùng_Chứa_Giá_Trị_Cần_Lấy, MATCH(Giá_Trị_Dò, Vùng_Chứa_Giá_Trị_Dò, 0))`
B. `=MATCH(Vùng_Chứa_Giá_Trị_Cần_Lấy, INDEX(Giá_Trị_Dò, Vùng_Chứa_Giá_Trị_Dò, 0))`
C. `=INDEX(Giá_Trị_Dò, MATCH(Vùng_Chứa_Giá_Trị_Cần_Lấy, Vùng_Chứa_Giá_Trị_Dò), 0)`
D. `=MATCH(INDEX(Vùng_Chứa_Giá_Trị_Cần_Lấy, Giá_Trị_Dò), 0)`

**Câu 21:** Ưu điểm vượt trội ĐẶC BIỆT của cặp hàm INDEX + MATCH so với hàm VLOOKUP truyền thống là gì?
*A. Có thể tra cứu lấy dữ liệu ở cột nằm BÊN TRÁI cột dò tìm và không bị hỏng công thức khi chèn/xóa cột trong bảng.
B. Tốc độ tính toán chậm hơn nhưng độ chính xác cao hơn.
C. Tự động sửa lỗi chính tả trong chuỗi tra cứu.
D. Không cần cố định địa chỉ vùng dữ liệu bằng dấu `$`.

**Câu 22:** Để thực hiện tra cứu 2 chiều linh hoạt (Dynamic 2-way Lookup) xác định doanh số theo Tên Nhân viên (dòng) và Tháng (cột), người dùng lồng ghép INDEX với 2 hàm MATCH theo công thức nào?
*A. `=INDEX(Vùng_Bảng_Doanh_Số, MATCH(Tên_NV, Vùng_Tên_NV, 0), MATCH(Tháng, Vùng_Tháng, 0))`
B. `=INDEX(Vùng_Tên_NV, MATCH(Tháng, Vùng_Bảng_Doanh_Số, 0), MATCH(Tên_NV, Vùng_Tháng, 0))`
C. `=MATCH(INDEX(Vùng_Bảng_Doanh_Số, Tên_NV, Tháng), 0)`
D. `=VLOOKUP(Tên_NV, Vùng_Bảng_Doanh_Số, MATCH(Tháng, Vùng_Tháng, 0), 0)`

**Câu 23:** Trong thực tế quản lý dữ liệu, ô A2 chứa Mã sản phẩm dạng Chuỗi văn bản `"1025"`, nhưng cột D trong bảng tra cứu lại lưu Mã sản phẩm dạng Số `1025`. Công thức `=VLOOKUP(A2, D2:E10, 2, FALSE)` bị lỗi #N/A. Cách xử lý nào sau đây là CHÍNH XÁC nhất?
*A. Chuyển đổi tham số A2 thành dạng số bằng hàm VALUE: `=VLOOKUP(VALUE(A2), D2:E10, 2, FALSE)` (hoặc `=VLOOKUP(A2*1, D2:E10, 2, FALSE)`).
B. Đổi tham số FALSE thành TRUE.
C. Thay VLOOKUP bằng hàm HLOOKUP.
D. Xóa bớt ký tự trong ô A2.

**Câu 24:** Dữ liệu nhập từ phần mềm hệ thống thường bị lẫn khoảng trắng ẩn ở đầu cuối chuỗi (ví dụ `"NV01 "`). Để tra cứu chính xác Mã NV01 bằng INDEX+MATCH mà không bị lỗi #N/A do khoảng trắng ẩn, giải pháp kết hợp nào là ĐÚNG?
*A. Sử dụng hàm TRIM để cắt sạch khoảng trắng thừa trước khi tra cứu: `=INDEX(Vùng_KQ, MATCH(TRIM(A2), Vùng_Mã, 0))`.
B. Dùng hàm LEN để kiểm tra độ dài mã.
C. Dùng hàm UPPER để chuyển mã thành chữ hoa.
D. Thêm dấu sao vào sau mã: `A2 & "*"`

**Câu 25:** Doanh nghiệp có 2 bảng giá: Bảng giá sỉ và Bảng giá lẻ. Để tự động tra cứu giá bán từ Bảng 1 (nếu có) hoặc chuyển sang Bảng 2 (nếu Bảng 1 không có mã), công thức lồng ghép an toàn nào sau đây được khuyên dùng?
*A. `=IFERROR(VLOOKUP(Mã, Bảng_Sỉ, 2, 0), VLOOKUP(Mã, Bảng_Lẻ, 2, 0))`
B. `=IF(VLOOKUP(Mã, Bảng_Sỉ, 2, 0), VLOOKUP(Mã, Bảng_Lẻ, 2, 0))`
C. `=AND(VLOOKUP(Mã, Bảng_Sỉ, 2, 0), VLOOKUP(Mã, Bảng_Lẻ, 2, 0))`
D. `=OR(VLOOKUP(Mã, Bảng_Sỉ, 2, 0), VLOOKUP(Mã, Bảng_Lẻ, 2, 0))`

---

## CHUYÊN ĐỀ 2: NHÓM HÀM XỬ LÝ CHUỖI VĂN BẢN (TEXT FUNCTIONS) TRONG EXCEL

**Câu 1:** Hàm `LEN(text)` trong Microsoft Excel thực hiện chức năng nào sau đây?
A. Đếm số từ (words) có trong chuỗi văn bản.
*B. Đếm tổng số ký tự trong chuỗi văn bản, bao gồm cả chữ cái, chữ số, ký hiệu và khoảng trắng.
C. Đếm số ký tự chữ cái trong chuỗi văn bản, tự động bỏ qua chữ số và khoảng trắng.
D. Đếm số ô dữ liệu chứa văn bản trong một vùng được chọn.

**Câu 2:** Cú pháp chuẩn của hàm LEFT là `LEFT(text, [num_chars])`. Nếu người dùng bỏ qua tham số thứ hai `[num_chars]` (ví dụ gõ `=LEFT(A1)`), hàm sẽ trả về kết quả như thế nào?
A. Bị lỗi #VALUE! do thiếu tham số bắt buộc.
*B. Mặc định lấy 1 ký tự đầu tiên từ bên trái của chuỗi `text`.
C. Trả về toàn bộ chuỗi `text` trong ô A1.
D. Mặc định lấy tất cả các ký tự trừ ký tự cuối cùng.

**Câu 3:** Hàm `RIGHT("NV-2026-HN", 2)` trả về kết quả nào sau đây?
*A. Chuỗi văn bản `"HN"`
B. Giá trị số `26`
C. Chuỗi văn bản `"26"`
D. Chuỗi văn bản `"-HN"`

**Câu 4:** Trong hàm `MID(text, start_num, num_chars)`, hai tham số `start_num` và `num_chars` có ý nghĩa lần lượt là gì?
A. Ký tự bắt đầu tìm kiếm và Ký tự kết thúc cắt chuỗi.
*B. Vị trí bắt đầu cắt (tính từ 1) và Số lượng ký tự cần lấy.
C. Số lượng ký tự từ bên trái và Số lượng ký tự từ bên phải.
D. Vị trí hàng bắt đầu và Vị trí cột kết thúc trong bảng.

**Câu 5:** Chức năng cốt lõi của hàm `VALUE(text)` trong Excel là gì?
A. Đếm giá trị số lượng ký tự có trong ô văn bản.
*B. Chuyển đổi một chuỗi văn bản đại diện cho một số hợp lệ thành một giá trị kiểu Số (Number).
C. Định dạng một giá trị số thành dạng chuỗi văn bản hiển thị tiền tệ.
D. Kiểm tra xem ô dữ liệu có phải là kiểu Số hay không (trả về TRUE/FALSE).

**Câu 6:** Tại ô A1 chứa chuỗi mã sản phẩm `"889955"`. Khi nhập công thức `=LEFT(A1,4)`, kết quả nhận được có kiểu dữ liệu là gì?
A. Kiểu Số (Number) mang giá trị 8899.
*B. Kiểu Chuỗi văn bản (Text) mang giá trị `"8899"`.
C. Kiểu Ngày tháng (Date).
D. Kiểu Logic (Boolean).

**Câu 7:** Khi thực hiện công thức `=VALUE("KTOAN2026")`, Excel sẽ trả về kết quả nào?
A. Giá trị số 2026
B. Giá trị 0
*C. Thông báo lỗi #VALUE!
D. Chuỗi `"2026"`

**Câu 8:** Nếu người dùng nhập công thức `=MID("EXCEL2026", 0, 3)`, hệ thống Excel sẽ xử lý và hiển thị như thế nào?
A. Trả về 3 ký tự đầu tiên là `"EXC"`.
B. Trả về kết quả rỗng (`""`).
*C. Báo lỗi #VALUE! vì tham số `start_num` phải lớn hơn hoặc bằng 1.
D. Trả về thông báo lỗi #REF!.

**Câu 9:** Cho ô A1 chứa chuỗi `"KTOAN"`. Kết quả của công thức `=MID(A1,2,10)` là gì?
A. Báo lỗi #VALUE! do `num_chars` (10) vượt quá độ dài còn lại của chuỗi.
*B. Trả về chuỗi `"TOAN"`.
C. Trả về chuỗi `"TOAN "` (kèm 6 khoảng trắng bù vào).
D. Trả về lỗi #N/A.

**Câu 10:** Ô A1 có dữ liệu dạng văn bản là `"  Excel 2026 "` (có 2 khoảng trắng ở đầu và 1 khoảng trắng ở cuối). Công thức `=LEN(A1)` sẽ cho kết quả bằng bao nhiêu?
A. 10
*B. 13
C. 11
D. 12

**Câu 11:** Tại bảng quản lý hồ sơ, Mã nhân viên được đặt theo quy chuẩn: `"NV-2023-085"` (ô A2). Để trích xuất thông tin Năm vào làm việc là chuỗi `"2023"`, công thức nào sau đây là ĐÚNG?
A. `=MID(A2,3,4)`
*B. `=MID(A2,4,4)`
C. `=LEFT(A2,4)`
D. `=RIGHT(A2,4)`

**Câu 12:** Mã hóa đơn tại ô B5 có dạng `"HD-00456"`. Người quản lý cần lấy ra số thứ tự hóa đơn dưới dạng kiểu Số (Number) mang giá trị 456 để thực hiện tính toán. Công thức chuẩn xác nhất là gì?
A. `=RIGHT(B5,3)`
B. `=RIGHT(B5,5)`
*C. `=VALUE(RIGHT(B5,5))`
D. `=VALUE(RIGHT(B5,3))`

**Câu 13:** Mã vật tư tại ô A3 có dạng `"SP2026_099"`. Cần lấy ra ký tự gạch dưới `"_"`. Công thức nào dưới đây trả về đúng ký tự gạch dưới?
A. `=MID(A3,6,1)`
*B. `=MID(A3,7,1)`
C. `=LEFT(A3,7)`
D. `=RIGHT(A3,4)`

**Câu 14:** Cột A chứa Mã phòng ban dạng Text: `"01"`, `"02"`, `"03"`. Bảng tham chiếu có cột Mã dạng Number: `1`, `2`, `3`. Công thức `=VLOOKUP(LEFT(B2,2), Bảng_TK, 2, FALSE)` bị báo lỗi #N/A. Nguyên nhân chính là gì?
A. Do hàm LEFT không thể làm tham số cho hàm VLOOKUP.
*B. Do hàm LEFT trả về kiểu Chuỗi (`"01"`), trong khi cột tham chiếu chứa kiểu Số (`1`), gây lệch kiểu dữ liệu.
C. Do tham số dò tìm FALSE không áp dụng cho dạng mã.
D. Do vùng `Bảng_TK` chưa được cố định bằng dấu `$`.

**Câu 15:** Mã tài khoản tại ô A1 luôn kết thúc bằng 3 ký tự hậu tố đuôi `".VN"` (ví dụ `"ACC102.VN"`, `"BANK9.VN"`). Để trích xuất phần mã phía trước (bỏ 3 ký tự đuôi `".VN"`), công thức tổng quát nào là đúng?
A. `=LEFT(A1,3)`
*B. `=LEFT(A1,LEN(A1)-3)`
C. `=RIGHT(A1,LEN(A1)-3)`
D. `=MID(A1,1,3)`

**Câu 16:** Cho ô A1 chứa mã sinh viên `"SV2024"`. Công thức `=VALUE(RIGHT(A1,4))+2` sẽ trả về kết quả bằng bao nhiêu?
A. Chuỗi `"20242"`
*B. Giá trị số 2026
C. Chuỗi `"SV2026"`
D. Báo lỗi #VALUE!

**Câu 17:** Ô A1 chứa chuỗi `"2026"`. Nếu thực hiện công thức `=VALUE(A1)*2`, kết quả là gì?
A. Báo lỗi #VALUE! vì `"2026"` là văn bản.
*B. Giá trị số 4052
C. Chuỗi `"20262026"`
D. Giá trị 0

**Câu 18:** Cho chuỗi mã giao dịch tại ô C3: `"PAY-0089-OK"`. Công thức nào lấy ra giá trị số 89 dưới dạng kiểu Số (Number)?
A. `=MID(C3,5,4)`
*B. `=VALUE(MID(C3,5,4))`
C. `=VALUE(MID(C3,4,4))`
D. `=RIGHT(MID(C3,5,4),2)`

**Câu 19:** Cho ô A1 chứa chuỗi `"KHOA-CNTT"`. Công thức `=LEN(RIGHT(A1,4))` cho kết quả bằng bao nhiêu?
A. 9
*B. 4
C. 5
D. 8

**Câu 20:** Biết ô A1 chứa chuỗi `"100"`. Biểu thức logic `=LEFT(A1,3)=100` trả về giá trị nào trong Excel?
A. TRUE
*B. FALSE
C. #VALUE!
D. #N/A

**Câu 21:** Mã lớp học tại ô A1 có dạng `"CLB-K65-01"`. Công thức nào sau đây lấy ra được chuỗi `"K65"`?
A. `=MID(A1,4,3)`
*B. `=MID(A1,5,3)`
C. `=LEFT(RIGHT(A1,6),3)`
D. `=RIGHT(LEFT(A1,7),3)`

**Câu 22:** Một nhân viên nhập mã `"NV01"` vào ô A1 nhưng khi dò tìm bằng VLOOKUP lại báo lỗi không thấy. Khi gõ `=LEN(A1)` thì kết quả hiển thị là 5. Điều này phản ánh nguyên nhân gì?
A. Mã `"NV01"` chứa ký tự mã hóa không hợp lệ.
*B. Ô A1 có chứa 1 khoảng trắng (space) thừa ở đầu hoặc cuối mã.
C. Hàm LEN bị lỗi tính toán.
D. Ô A1 được định dạng ở dạng số.

**Câu 23:** Cho ô A1 chứa mã đơn hàng `"OD-000789"`. Công thức `=VALUE(MID(A1, 4, 6))` trả về giá trị nào?
A. Chuỗi `"000789"`
*B. Giá trị số 789
C. Báo lỗi #VALUE!
D. Giá trị số 0

**Câu 24:** Mã hợp đồng ở ô A1 luôn có tiền tố `"HD-"` (3 ký tự). Công thức nào lấy ra toàn bộ phần mã phía sau dấu gạch ngang bất kể độ dài phần mã đó là bao nhiêu?
A. `=RIGHT(A1,3)`
*B. `=RIGHT(A1,LEN(A1)-3)`
C. `=MID(A1, 3, LEN(A1))`
D. `=LEFT(A1, LEN(A1) - 3)`

**Câu 25:** Phát biểu nào sau đây là ĐÚNG nhất về đặc điểm của 5 hàm LEN, LEFT, RIGHT, MID, VALUE?
A. Tất cả 5 hàm trên đều trả về kết quả thuộc kiểu dữ liệu Văn bản (Text).
*B. Hàm LEN và VALUE trả về kiểu Số (Number); các hàm LEFT, RIGHT, MID trả về kiểu Văn bản (Text).
C. Hàm VALUE luôn trả về kiểu Văn bản nếu tham số đầu vào là dạng văn bản.
D. Hàm LEFT và RIGHT không thể dùng chung với hàm VALUE trong cùng một công thức.

---

## CHUYÊN ĐỀ 3: NHÓM HÀM THỐNG KÊ CÓ ĐIỀU KIỆN VÀ CƠ SỞ DỮ LIỆU EXCEL

**Câu 1:** Hàm `SUMIF(range, criteria, [sum_range])` trong Excel có cơ chế xử lý như thế nào khi người dùng bỏ qua tham số thứ ba `[sum_range]`?
A. Excel báo lỗi #VALUE! do thiếu tham số bắt buộc.
*B. Excel sẽ tự động tính tổng trên chính vùng dữ liệu được khai báo ở tham số `range`.
C. Hàm trả về giá trị 0 vì không xác định được cột tính tổng.
D. Excel sẽ tính tổng trên cột ngay bên phải của vùng `range`.

**Câu 2:** Trong hàm `COUNTIF(range, criteria)`, nếu muốn đếm số lượng ô chứa chuỗi ký tự bắt đầu bằng chữ 'H' và có tổng cộng đúng 4 ký tự, biểu thức điều kiện `criteria` nào sau đây là ĐÚNG?
A. `"H*"`
*B. `"H???"`
C. `"H#3"`
D. `"H[3]"`

**Câu 3:** Xét công thức `=SUMIF(A2:A10, ">=50", B2:B10)`. Biểu thức điều kiện `">=50"` được Excel hiểu và xử lý như thế nào?
*A. Cộng tất cả các ô trong vùng B2:B10 nếu ô tương ứng trong A2:A10 có giá trị số lớn hơn hoặc bằng 50.
B. Cộng tất cả các ô trong A2:A10 lớn hơn 50 rồi nhân với B2:B10.
C. Đếm số ô trong B2:B10 có giá trị lớn hơn hoặc bằng 50.
D. Báo lỗi cú pháp vì dấu `">=50"` phải viết dưới dạng toán học `>=50` không có dấu nháy kép.

**Câu 4:** Khi tham chiếu điều kiện `criteria` trong hàm COUNTIF đến một ô chứa giá trị số (ví dụ ô C1 chứa số 100), để đếm các ô lớn hơn giá trị ô C1, công thức nào sau đây viết ĐÚNG cú pháp?
A. `=COUNTIF(A2:A20, ">C1")`
B. `=COUNTIF(A2:A20, >C1)`
*C. `=COUNTIF(A2:A20, ">"&C1)`
D. `=COUNTIF(A2:A20, ">")&C1`

**Câu 5:** Hàm `COUNTIF(A1:A10, "Thành công")` có phân biệt chữ hoa và chữ thường khi so sánh chuỗi ký tự không?
A. Có phân biệt, chuỗi `"Thành công"` và `"thành công"` sẽ cho kết quả đếm khác nhau.
*B. Không phân biệt chữ hoa hay chữ thường, các chuỗi `"THÀNH CÔNG"`, `"thành công"` đều được tính là thỏa mãn điều kiện.
C. Chỉ phân biệt khi vùng A1:A10 chứa dữ liệu dạng số ghép chuỗi.
D. Trả về lỗi #NAME? nếu trong vùng xuất hiện chữ thường.

**Câu 6:** Điểm khác biệt quan trọng nhất về thứ tự tham số giữa hàm SUMIF và hàm SUMIFS trong Excel là gì?
A. Hàm SUMIF đặt `sum_range` ở đầu tiên, còn SUMIFS đặt `sum_range` ở cuối cùng.
*B. Hàm SUMIF đặt `sum_range` ở cuối cùng (tùy chọn), trong khi hàm SUMIFS bắt buộc đặt `sum_range` ở ngay tham số đầu tiên.
C. Hai hàm có thứ tự tham số hoàn toàn giống nhau, chỉ khác số lượng điều kiện.
D. Hàm SUMIFS không sử dụng tham số `sum_range` mà tự động cộng cột đầu tiên.

**Câu 7:** Nếu trong công thức `=SUMIFS(C2:C10, A2:A10, "Kinh doanh", B2:B8, ">50")`, vùng `criteria_range2` (B2:B8) có số hàng ít hơn `criteria_range1` (A2:A10), Excel sẽ xử lý ra sao?
A. Excel tự động mở rộng B2:B8 thành B2:B10 bằng cách bổ sung ô rỗng.
B. Excel tính toán bình thường trên vùng giao nhau B2:B8.
*C. Excel trả về thông báo lỗi #VALUE! do kích thước các vùng kiểm tra điều kiện không đồng nhất.
D. Excel tự động lấy giá trị 0 cho các hàng thiếu.

**Câu 8:** Để đếm số lượng nhân viên thuộc phòng 'Kế toán' có thâm niên công tác từ 5 năm đến 10 năm (nằm trong khoảng [5, 10]), công thức COUNTIFS nào sau đây là ĐÚNG?
A. `=COUNTIFS(B2:B50, "Kế toán", C2:C50, ">=5 AND <=10")`
*B. `=COUNTIFS(B2:B50, "Kế toán", C2:C50, ">=5", C2:C50, "<=10")`
C. `=COUNTIFS(B2:B50, "Kế toán", C2:C50, 5<=C2:C50<=10)`
D. `=COUNTIFS(B2:B50, "Kế toán", C2:C50, ">=5", "<=10")`

**Câu 9:** Các điều kiện được khai báo trong hàm `SUMIFS(sum_range, criteria_range1, criteria1, criteria_range2, criteria2)` kết hợp với nhau theo phép toán logic nào?
A. Phép toán OR (Chỉ cần 1 trong các điều kiện thỏa mãn là được tính tổng).
*B. Phép toán AND (Tất cả các điều kiện phải đồng thời thỏa mãn tại cùng một dòng dữ liệu).
C. Phép toán NOT (Loại trừ các dòng thỏa mãn điều kiện).
D. Phép toán XOR (Chỉ tính tổng khi số điều kiện thỏa mãn là số lẻ).

**Câu 10:** Công thức `=COUNTIFS(A2:A20, "*")` có chức năng gì khi áp dụng trên vùng dữ liệu A2:A20 chứa mixed data (số, văn bản, ô trống)?
A. Đếm tất cả các ô không trống trong vùng A2:A20.
B. Đếm tất cả các ô chứa giá trị kiểu số trong vùng A2:A20.
*C. Đếm tất cả các ô chứa dữ liệu kiểu văn bản (Text) trong vùng A2:A20 (bỏ qua ô kiểu số và ô trống).
D. Trả về lỗi #VALUE! vì ký tự đại diện `*` không áp dụng được cho hàm COUNTIFS.

**Câu 11:** Dạng tổng quát của các hàm làm việc với cơ sở dữ liệu trong Excel (như DSUM, DCOUNT, DAVERAGE...) có đặc điểm chung gì về cấu trúc cú pháp?
A. Luôn bắt đầu bằng chữ D và chứa 2 đối số bắt buộc: `(database, criteria)`.
*B. Luôn bắt đầu bằng chữ D và có chung cú pháp gồm 3 đối số: `=Tên_hàm(database, field, criteria)`.
C. Yêu cầu dữ liệu nguồn phải được định dạng dưới dạng Pivot Table.
D. Không chứa tên tiêu đề cột trong vùng khai báo `database`.

**Câu 12:** Trong các hàm cơ sở dữ liệu `=DSUM(database, field, criteria)`, đối số `database` bắt buộc phải được chọn như thế nào?
A. Chỉ chọn vùng dữ liệu chứa số, không bao gồm dòng tiêu đề cột.
*B. Là toàn bộ vùng cơ sở dữ liệu bao gồm cả hàng tiêu đề (`field names`) ở dòng đầu tiên.
C. Chỉ chọn cột chứa tiêu chí lọc điều kiện.
D. Là một địa chỉ ô đơn lẻ chứa tên bảng dữ liệu.

**Câu 13:** Đối số `field` trong hàm `=DAVERAGE(database, field, criteria)` dùng để chỉ định cột cần tính trung bình. Cách khai báo nào sau đây cho đối số `field` là KHÔNG hợp lệ?
A. Nhập tên trường trong cặp dấu nháy kép, ví dụ: `"Doanh thu"`.
B. Sử dụng chỉ số thứ tự của cột trong vùng `database` (ví dụ gõ số 3 nếu là cột thứ 3).
C. Sử dụng địa chỉ ô tham chiếu trực tiếp đến ô tiêu đề cột (ví dụ C3).
*D. Gõ trực tiếp tên trường không có dấu nháy kép, ví dụ: `Doanh thu`.

**Câu 14:** Điểm khác biệt cơ bản giữa hàm DCOUNT và hàm DCOUNTA là gì?
A. DCOUNT đếm tất cả các ô thỏa mãn điều kiện; DCOUNTA chỉ đếm các ô chứa công thức.
*B. DCOUNT chỉ đếm các ô chứa giá trị kiểu số trong trường chỉ định thỏa mãn điều kiện; DCOUNTA đếm tất cả các ô không rỗng (chứa bất kỳ kiểu dữ liệu nào) thỏa mãn điều kiện.
C. DCOUNT dùng cho vùng điều kiện Quy tắc 1; DCOUNTA dùng cho vùng điều kiện Quy tắc 2.
D. DCOUNT không phân biệt chữ hoa chữ thường, DCOUNTA có phân biệt.

**Câu 15:** Hàm `DGET(database, field, criteria)` được thiết kế nhằm mục đích gì và trả về lỗi gì khi có nhiều hơn một bản ghi thỏa mãn điều kiện?
*A. Dùng để lấy ra một giá trị duy nhất thỏa mãn điều kiện; nếu có nhiều hơn 1 bản ghi thỏa mãn sẽ trả về lỗi #NUM!.
B. Dùng để tính tổng các giá trị; nếu có nhiều bản ghi sẽ trả về lỗi #VALUE!.
C. Dùng để trích lọc danh sách sang vị trí mới; nếu có nhiều bản ghi sẽ trả về lỗi #N/A.
D. Dùng để tìm giá trị lớn nhất; nếu trùng nhau sẽ trả về lỗi #REF!.

**Câu 16:** Khi xây dựng vùng điều kiện cho các hàm CSDL theo **Quy tắc 1 (Lập tiêu đề cột và điều kiện)**, yêu cầu bắt buộc đối với dòng tiêu đề của vùng điều kiện là gì?
A. Phải để trống không ghi chữ gì.
*B. Phải chứa tên trường giống hệt như tên trường trong vùng CSDL nguồn.
C. Phải bắt đầu bằng dấu ngoặc vuông `[`.
D. Phải là một công thức so sánh logic.

**Câu 17:** Trong vùng điều kiện Quy tắc 1 của các hàm CSDL, nếu các biểu thức điều kiện được đặt **trên cùng một dòng ngang**, Excel sẽ hiểu các điều kiện đó kết hợp với nhau theo logic nào?
A. Logic OR (Hoặc - thỏa mãn 1 trong các điều kiện).
*B. Logic AND (Đồng thời xảy ra - thỏa mãn tất cả điều kiện).
C. Logic NOT (Phủ định).
D. Excel xem là các điều kiện độc lập không liên quan.

**Câu 18:** Khi xây dựng vùng điều kiện cho hàm CSDL theo **Quy tắc 2 (Sử dụng công thức logic)**, dòng tiêu đề của vùng điều kiện phải tuân theo nguyên tắc nào?
A. Phải trùng tên với trường cần tính toán trong CSDL.
B. Phải để tên trùng với tên trường dữ liệu kiểm tra.
*C. Phải sử dụng tiêu đề KHÔNG ĐƯỢC TRÙNG với bất kỳ tên trường nào trong CSDL (hoặc để trống).
D. Phải ghi rõ chữ 'Rule2'.

**Câu 19:** Trong công thức điều kiện viết theo Quy tắc 2 (ví dụ lập tại ô F2 của vùng điều kiện F1:F2), biểu thức công thức phải tham chiếu đến ô nào của trường dữ liệu cần kiểm tra?
A. Tham chiếu đến ô tiêu đề cột của trường dữ liệu.
*B. Tham chiếu đến ô chứa giá trị dữ liệu ĐẦU TIÊN của trường đó trong CSDL.
C. Tham chiếu đến toàn bộ vùng dữ liệu của cột.
D. Tham chiếu đến ô chứa kết quả hàm CSDL.

**Câu 20:** Cho vùng CSDL có cột 'Số lượng' từ D3:D15. Cần lập vùng điều kiện Quy tắc 2 tại H1:H2 để lọc các dòng có 'Số lượng' lớn hơn giá trị trung bình của toàn bộ cột. Công thức nào đặt tại ô H2 là ĐÚNG?
A. `=D4>AVERAGE(D4:D15)`
*B. `=D4>AVERAGE($D$4:$D$15)`
C. `="D4>AVERAGE(D4:D15)"`
D. `=Số lượng>AVERAGE(D4:D15)`

**Câu 21:** Giả sử có CSDL bán hàng, cần tính tổng doanh thu (cột Doanh thu - E3:E20) của mặt hàng 'Máy tính' HOẶC các đơn hàng có Số lượng (cột D3:D20) >= 10. Vùng điều kiện Quy tắc 1 được lập tại G1:H3 nào sau đây là ĐÚNG?
A. G1: "Tên hàng", H1: "Số lượng" | G2: "Máy tính", H2: ">=10"
*B. G1: "Tên hàng", H1: "Số lượng" | G2: "Máy tính", H2: "" | G3: "", H3: ">=10"
C. G1: "Tên hàng", G2: "Số lượng" | H1: "Máy tính", H2: ">=10"
D. G1: "Tên hàng", H1: ">=10" | G2: "Máy tính", H2: "Số lượng"

**Câu 22:** Xét hàm `=DSUM(A3:E20, "Thành tiền", G1:G2)`. Nếu vùng điều kiện G1:G2 có G1 là tiêu đề 'Mặt hàng' và G2 là ô TRỐNG (không nhập giá trị gì), kết quả hàm DSUM sẽ là bao nhiêu?
A. Trả về giá trị 0 vì không có mặt hàng nào tên là rỗng.
B. Trả về lỗi #VALUE! do vùng điều kiện thiếu dữ liệu.
*C. Tính tổng toàn bộ tất cả các dòng trong cột 'Thành tiền' (tương đương không lọc điều kiện).
D. Trả về lỗi #N/A.

**Câu 23:** Doanh nghiệp muốn tìm giá trị đơn hàng LỚN NHẤT (cột 'Thành tiền') của khách hàng 'Khách hàng 1' trong tháng 5/2026. Công cụ nào sau đây xử lý tối ưu và chuẩn xác nhất trong Excel?
A. Sử dụng hàm `=MAXIF()` có sẵn trong Excel 2016.
*B. Sử dụng hàm `=DMAX(database, "Thành tiền", criteria)` với vùng điều kiện phù hợp.
C. Sử dụng hàm `=SUMIFS()` kết hợp với MAX.
D. Sử dụng hàm `=VLOOKUP()` tìm kiếm tương đối.

**Câu 24:** Trong bảng quản lý nhân sự, để tính LƯƠNG TRUNG BÌNH (cột 'Lương') của các nhân viên có trình độ 'Đại học' và có tuổi trên 30, hàm CSDL nào và tham số `field` nào là ĐÚNG?
A. `=AVERAGEIF(database, "Lương", criteria)`
*B. `=DAVERAGE(database, "Lương", criteria)` với `criteria` gồm tiêu đề 'Trình độ' và 'Tuổi' ghép điều kiện.
C. `=DSUM(database, "Lương", criteria) / DCOUNT(database, "Lương", criteria)`
D. `=DCOUNTA(database, "Lương", criteria)`

**Câu 25:** So sánh giữa nhóm hàm thống kê có điều kiện (SUMIF, COUNTIF, SUMIFS, COUNTIFS) và nhóm hàm cơ sở dữ liệu (DSUM, DCOUNT, DAVERAGE...), nhận định nào sau đây là ĐÚNG?
*A. Nhóm hàm SUMIFS/COUNTIFS không thể xử lý điều kiện OR linh hoạt trên nhiều cột, trong khi nhóm hàm CSDL (D-functions) xử lý rất mạnh mẽ nhờ vùng điều kiện dạng bảng (Criteria range).
B. Nhóm hàm CSDL chạy chậm hơn và không hỗ trợ tính tổng.
C. Nhóm hàm SUMIF chỉ áp dụng cho dữ liệu kiểu chuỗi, nhóm hàm CSDL chỉ áp dụng cho dữ liệu kiểu số.
D. Cả hai nhóm hàm đều bắt buộc phải viết công thức mảng (`Ctrl+Shift+Enter`).

---

## CHUYÊN ĐỀ 4: NHÓM HÀM TOÁN HỌC VÀ ĐẾM / THỨ HẠNG EXCEL

**Câu 1:** Trong Microsoft Excel, công thức nào sau đây thực hiện làm tròn số `12567.89` đến hàng trăm gần nhất?
A. `=ROUND(12567.89, 2)`
*B. `=ROUND(12567.89, -2)`
C. `=ROUNDUP(12567.89, 2)`
D. `=INT(12567.89/100)`

**Câu 2:** Xét hai công thức `=INT(-4.2)` và `=ROUNDDOWN(-4.2, 0)` trong Excel. Kết quả trả về của hai công thức này lần lượt là bao nhiêu?
A. -4 và -4
B. -5 và -5
*C. -5 và -4
D. -4 và -5

**Câu 3:** Một cửa hàng muốn làm tròn tăng giá bán của sản phẩm `142.100` VNĐ lên hàng chục nghìn gần nhất. Công thức nào sau đây cho kết quả chính xác `150.000` VNĐ?
A. `=ROUND(142.100, -4)`
*B. `=ROUNDUP(142.100, -4)`
C. `=ROUNDUP(142.100, 4)`
D. `=INT(142.100/10000)`

**Câu 4:** Công thức `=SQRT(ABS(-16))` trong Excel trả về kết quả bằng bao nhiêu?
A. -4
*B. 4
C. #NUM!
D. #VALUE!

**Câu 5:** Kết quả của công thức `=PRODUCT(POWER(2,3), 5)` trong Excel là bao nhiêu?
A. 30
*B. 40
C. 24
D. 125

**Câu 6:** Khi thực hiện phép tính `=INT(15.9)` và `=ROUND(15.9, 0)`, sự khác biệt về bản chất giữa hai hàm này là gì?
A. Cả hai hàm luôn trả về cùng một kết quả số nguyên đối với mọi số thực.
*B. INT lấy phần nguyên nhỏ hơn hoặc bằng số đó (cho kết quả 15), còn ROUND làm tròn đến số nguyên gần nhất (cho kết quả 16).
C. INT làm tròn đến số nguyên gần nhất, còn ROUND cắt bỏ hoàn toàn phần thập phân.
D. INT chỉ dùng cho số dương, còn ROUND dùng cho cả số dương và số âm.

**Câu 7:** Trong bảng tính lương, ô A1 chứa số tiền lương `8.456.700` VNĐ. Để làm tròn số tiền này đến hàng nghìn gần nhất (thành `8.457.000` VNĐ), công thức nào sau đây là ĐÚNG?
A. `=ROUND(A1, 3)`
*B. `=ROUND(A1, -3)`
C. `=ROUNDDOWN(A1, -3)`
D. `=INT(A1/1000)`

**Câu 8:** Công thức `=MOD(17,5)` trong Excel trả về giá trị nào sau đây?
A. 3
*B. 2
C. 3.4
D. 0.4

**Câu 9:** Một kho hàng có 43 sản phẩm cần đóng vào các thùng, mỗi thùng chứa tối đa 10 sản phẩm. Công thức nào sau đây giúp tính số sản phẩm lẻ còn dư chưa đủ đóng thành một thùng đầy?
A. `=INT(43/10)`
*B. `=MOD(43, 10)`
C. `=ROUND(43/10, 0)`
D. `=43 - INT(43)`

**Câu 10:** Một nhân viên làm việc tổng cộng 135 phút. Quản lý muốn quy đổi thời lượng này thành số giờ và số phút lẻ còn lại (2 giờ và 15 phút). Cặp công thức nào sau đây là ĐÚNG?
A. Số giờ: `=ROUND(135/60, 0)` | Số phút: `=MOD(135, 60)`
*B. Số giờ: `=INT(135/60)` | Số phút: `=MOD(135, 60)`
C. Số giờ: `=INT(135/60)` | Số phút: `=135 - INT(135/60)`
D. Số giờ: `=MOD(135,60)` | Số phút: `=INT(135/60)`

**Câu 11:** Công thức `=MOD(A1, 2) = 0` trong Excel thường được dùng để kiểm tra điều kiện gì của ô A1?
A. Kiểm tra ô A1 có phải là số nguyên dương hay không.
*B. Kiểm tra ô A1 có phải là số chẵn hay không.
C. Kiểm tra ô A1 có chia hết cho 10 hay không.
D. Kiểm tra ô A1 có chứa dữ liệu kiểu ngày tháng hay không.

**Câu 12:** Phát biểu nào sau đây mô tả ĐÚNG nhất về bản chất hoạt động của hàm COUNT trong Excel?
A. Đếm tất cả các ô không rỗng trong vùng dữ liệu được chọn.
*B. Chỉ đếm các ô chứa dữ liệu dạng số (Number) và ngày tháng (Date).
C. Đếm các ô chứa văn bản (Text) và logic (Boolean).
D. Đếm tất cả các ô bao gồm cả ô trống có định dạng.

**Câu 13:** Phát biểu nào sau đây thể hiện sự KHÁC BIỆT giữa hàm COUNT và hàm COUNTA?
A. COUNT đếm tất cả các ô không rỗng, còn COUNTA chỉ đếm các ô chứa số.
*B. COUNT chỉ đếm các ô chứa số, còn COUNTA đếm tất cả các ô không rỗng (chứa số, chữ, chuỗi rỗng `""`, lỗi...).
C. COUNT đếm được cả ô trống, còn COUNTA bỏ qua ô trống.
D. Cả hai hàm đều cho cùng một kết quả trong mọi trường hợp dữ liệu.

**Câu 14:** Trong bảng điểm, vùng B2:B10 chứa kết quả thi. Ô B2:B7 chứa điểm số (dạng số), ô B8 chứa chữ 'Vắng' (văn bản), ô B9:B10 để trống. Công thức `=COUNT(B2:B10)` và `=COUNTA(B2:B10)` trả về kết quả lần lượt là bao nhiêu?
*A. 6 và 7
B. 6 và 9
C. 7 và 7
D. 7 và 9

**Câu 15:** Giả sử ô A1 chứa công thức `=IF(B1>10, B1, "")` và điều kiện sai làm cho A1 hiển thị chuỗi rỗng `""`. Khi đó kết quả của `=COUNT(A1)` và `=COUNTA(A1)` lần lượt là bao nhiêu?
A. 0 và 0
*B. 0 và 1
C. 1 và 1
D. 1 và 0

**Câu 16:** Một danh sách lớp có 40 sinh viên (họ tên ở cột A2:A41, điểm thi ở cột B2:B41). Một số sinh viên vắng thi nên ô điểm tương ứng để trống. Công thức nào sau đây tính số sinh viên VẮNG THI?
A. `=COUNT(B2:B41)`
*B. `=COUNTA(A2:A41) - COUNT(B2:B41)`
C. `=COUNTA(A2:A41) - COUNTA(B2:B41)` *(Cũng có thể dùng nếu ô trống hoàn toàn, nhưng B chuẩn hơn nếu có chữ "Vắng")*
D. `=COUNT(A2:A41) - COUNT(B2:B41)`

**Câu 17:** Khi truyền trực tiếp các hằng số vào hàm `=COUNT(10, "20", "ABC", TRUE)`, kết quả hàm trả về bằng bao nhiêu?
A. 1
B. 2
*C. 3
D. 4
*(Giải thích: Khi truyền trực tiếp dưới dạng tham số hằng, Excel ép kiểu `"20"` thành số và `TRUE` thành 1, nên cả 3 giá trị `10`, `"20"`, `TRUE` đều được đếm).*

**Câu 18:** Công thức `=LARGE(array, k)` trong Excel có chức năng gì?
A. Trả về vị trí của phần tử lớn nhất trong mảng `array`.
*B. Trả về giá trị lớn thứ `k` trong tập dữ liệu `array`.
C. Trả về tổng của `k` giá trị lớn nhất trong mảng `array`.
D. Làm tròn giá trị `array` lên `k` chữ số.

**Câu 19:** Cho dãy số tại vùng A1:A5 gồm: `12, 5, 20, 8, 15`. Công thức `=SMALL(A1:A5, 2)` trả về kết quả bằng bao nhiêu?
A. 5
*B. 8
C. 12
D. 15

**Câu 20:** Vùng dữ liệu B1:B4 chứa các số: `90, 90, 80, 70`. Công thức `=LARGE(B1:B4, 2)` trả về kết quả bằng bao nhiêu?
*A. 90
B. 80
C. 85
D. #NUM!

**Câu 21:** Trường hợp nào sau đây khiến công thức `=LARGE(A1:A10, k)` trả về mã lỗi #NUM!?
A. Khi trong vùng A1:A10 chứa ô văn bản.
*B. Khi tham số `k <= 0` hoặc `k` lớn hơn tổng số phần tử dữ liệu dạng số trong vùng A1:A10.
C. Khi các số trong vùng A1:A10 đều là số âm.
D. Khi vùng A1:A10 chứa các số trùng nhau.

**Câu 22:** Để tính trung bình cộng điểm số của 5 bài kiểm tra (vùng A1:A5) sau khi đã LOẠI BỎ 1 ĐIỂM THẤP NHẤT, công thức nào sau đây là ĐÚNG?
A. `=(SUM(A1:A5) - MIN(A1:A5)) / 4`
B. `=(SUM(A1:A5) - SMALL(A1:A5, 1)) / (COUNT(A1:A5) - 1)`
*C. Cả A và B đều đúng.
D. `=(SUM(A1:A5) - LARGE(A1:A5, 5)) / 5`

**Câu 23:** Một công ty muốn tính mức chênh lệch doanh số giữa Nhân viên xuất sắc nhất (Top 1) và Nhân viên xuất sắc thứ hai (Top 2) trong vùng B2:B20. Công thức nào thể hiện đúng thuật toán này?
A. `=MAX(B2:B20) - MIN(B2:B20)`
*B. `=LARGE(B2:B20, 1) - LARGE(B2:B20, 2)`
C. `=LARGE(B2:B20, 1) - SMALL(B2:B20, 2)`
D. `=SUM(B2:B20) / 2`

**Câu 24:** Để tính điểm trung bình của một sinh viên từ 5 môn học (vùng B2:F2) và làm tròn kết quả đến 1 chữ số thập phân, công thức kết hợp nào sau đây là chuẩn xác nhất?
A. `=ROUND(SUM(B2:F2) / 5, 1)`
B. `=ROUND(SUM(B2:F2) / COUNTA(B2:F2), 1)`
C. `=ROUND(AVERAGE(B2:F2), 1)`
*D. Cả B và C đều đúng.

**Câu 25:** Trong chính sách thưởng doanh số (vùng B2:B20), công ty quyết định thưởng cho những nhân viên nằm trong Nhóm 3 người có doanh số cao nhất. Công thức đặt tại ô C2 để xét duyệt cho nhân viên ô B2 là gì?
*A. `=IF(B2 >= LARGE($B$2:$B$20, 3), "Thưởng", "Không")`
B. `=IF(B2 >= SMALL($B$2:$B$20, 3), "Thưởng", "Không")`
C. `=IF(B2 > MAX($B$2:$B$20), "Thưởng", "Không")`
D. `=IF(B2 = LARGE($B$2:$B$20, 3), "Thưởng", "Không")`

---

## CHUYÊN ĐỀ 5: CHƯƠNG 1 - HỆ ĐIỀU HÀNH WINDOWS 10

**Câu 1:** Trong kiến trúc của hệ điều hành Windows 10, chế độ Hạt nhân (Kernel mode) có đặc điểm và vai trò nào sau đây?
A. Bị giới hạn quyền truy cập và phải thông qua hệ thống quản lý I/O Manager để gọi tài nguyên phần cứng.
*B. Toàn quyền truy cập trực tiếp tới phần cứng, quản lý bộ nhớ, phân bổ luồng ưu tiên CPU và chạy trong vùng nhớ được bảo vệ.
C. Chỉ quản lý các giao diện ứng dụng người dùng và tự động xử lý khi có lỗi phần mềm ứng dụng.
D. Là môi trường thực thi duy nhất cho các phần mềm văn phòng như Microsoft Word và Excel.

**Câu 2:** Khi một ứng dụng người dùng (như trình duyệt web) đang chạy ở chế độ User mode muốn truy xuất dữ liệu từ ổ đĩa cứng, hệ điều hành Windows 10 sẽ xử lý như thế nào?
A. Ứng dụng tự động chuyển trực tiếp sang Kernel mode mà không cần sự cho phép của hệ thống.
*B. Ứng dụng gửi yêu cầu I/O đến bộ quản lý vào/ra (I/O Manager) để Kernel mode kiểm tra cấp quyền và thực thi.
C. Hệ điều hành ngắt toàn bộ các tiến trình khác để dành riêng bộ nhớ cho ứng dụng đó đọc ổ đĩa.
D. Ứng dụng bị ngắt hoạt động do vi phạm vùng nhớ bảo vệ của hệ thống.

**Câu 3:** Để khai thác tối đa công suất bộ xử lý và quản lý dung lượng bộ nhớ RAM lớn hơn 4 GB trên máy tính cá nhân, người dùng nên lựa chọn cài đặt phiên bản kiến trúc nào của Windows 10?
A. Windows 10 kiến trúc 16-bit.
B. Windows 10 kiến trúc 32-bit (IA-32).
*C. Windows 10 kiến trúc 64-bit (x86-64).
D. Kiến trúc 32-bit hay 64-bit đều quản lý bộ nhớ RAM tối đa giống nhau.

**Câu 4:** Sự khác biệt căn bản giữa hai chế độ tiết kiệm điện Sleep (Nghỉ tạm thời) và Hibernate (Ngủ đông) trong Windows 10 là gì?
A. Sleep lưu dữ liệu vào đĩa cứng và tắt máy; Hibernate lưu dữ liệu vào RAM và tiêu thụ điện liên tục.
*B. Sleep lưu dữ liệu vào RAM và tiêu thụ một lượng nhỏ điện năng; Hibernate lưu dữ liệu vào đĩa cứng rồi tắt máy hoàn toàn.
C. Sleep làm máy tính khởi động lại chậm hơn Hibernate khi tiếp tục làm việc.
D. Sleep ngắt toàn bộ nguồn điện cung cấp cho RAM, còn Hibernate giữ nguồn điện ổn định cho bộ nhớ.

**Câu 5:** Tính năng xác thực đăng nhập tự động bằng nhận dạng khuôn mặt, vân tay hoặc mã PIN trên Windows 10 được gọi là gì?
A. Windows Defender
B. Windows SmartScreen
*C. Windows Hello
D. Windows Action Center

**Câu 6:** Theo quy định của hệ điều hành Windows 10, tập hợp 9 ký tự đặc biệt nào sau đây **KHÔNG** được phép sử dụng để đặt tên cho tệp tin hoặc thư mục?
*A. `\ / : * ? " < > |`
B. `! @ # $ % ^ & ( )`
C. `[ ] { } + = - _ ~`
D. `, . ; ' ` spaces`

**Câu 7:** Một tệp tin quan trọng của hệ thống được thiết lập thuộc tính **Read-only** (Chỉ đọc). Hệ điều hành Windows sẽ hạn chế thao tác nào của người dùng đối với tệp tin này?
A. Không cho phép người dùng xem nội dung tệp tin.
B. Không cho phép người dùng sao chép tệp tin sang vị trí khác.
*C. Mặc định không cho phép ghi đè thay đổi nội dung hoặc xóa tệp tin.
D. Không cho phép đổi tên tệp tin.

**Câu 8:** Thuộc tính **System** (Hệ thống) áp dụng lên một tệp tin trong Windows 10 bao gồm kết hợp các hạn chế của hai thuộc tính nào?
A. Archive và Read-only
*B. Hidden và Read-only
C. Hidden và Archive
D. Read-only và Compressed

**Câu 9:** Theo quy ước ký hiệu tên ổ đĩa của hệ điều hành Windows, hai ký hiệu chữ cái **A:** và **B:** mặc định được nhà sản xuất dành riêng cho thiết bị lưu trữ nào?
A. Ổ đĩa cứng vật lý đầu tiên của máy tính.
B. Ổ đĩa quang CD-ROM hoặc DVD-ROM.
*C. Ổ đĩa mềm (Floppy Disk Drive).
D. Ổ đĩa lưu trữ di động USB Flash.

**Câu 10:** Trong hệ điều hành Windows 10, cấu trúc cây thư mục phân biệt các cấp thư mục như thế nào?
*A. Thư mục gốc tương đương ổ đĩa có cấp 0; các thư mục con trực thuộc lần lượt có cấp 1, cấp 2...
B. Thư mục gốc luôn có cấp 1; thư mục chứa tệp tin có cấp 0.
C. Cấp thư mục giảm dần từ phải sang trái trong đường dẫn tuyệt đối.
D. Toàn bộ thư mục nằm trên cùng một ổ đĩa đều có chung cấp thư mục bằng 0.

**Câu 11:** Trong cây thư mục của hệ điều hành Windows, ký hiệu hai dấu chấm **(..)** đại diện cho đối tượng nào?
A. Thư mục gốc của ổ đĩa hiện thời.
B. Thư mục hiện thời đang làm việc.
*C. Thư mục cha (Parent Directory) chứa thư mục hiện thời.
D. Thư mục rỗng không chứa dữ liệu.

**Câu 12:** Đường dẫn tuyệt đối `D:\TM1\TM2\VB1.DOC` cho biết thông tin chính xác nào về vị trí của tệp tin `VB1.DOC`?
A. Tệp `VB1.DOC` nằm trong thư mục TM1 ở thư mục gốc ổ đĩa D:.
*B. Tệp `VB1.DOC` nằm trong thư mục TM2, thư mục TM2 nằm trong thư mục TM1, và TM1 thuộc thư mục gốc ổ đĩa D:.
C. Tệp `VB1.DOC` là thư mục cha của thư mục TM2.
D. Đường dẫn này chỉ có giá trị khi ổ đĩa D: là ổ đĩa hiện thời.

**Câu 13:** Tệp lối tắt (Shortcut) trong Windows 10 có đặc điểm nhận diện và cơ chế hoạt động nào sau đây?
A. Có phần mở rộng `.LNK`, chứa toàn bộ dữ liệu gốc của chương trình ứng dụng.
*B. Có hình mũi tên nhỏ ở góc dưới biểu tượng, đóng vai trò như đường dẫn tới đối tượng gốc và khi xóa lối tắt thì tệp gốc không bị xóa.
C. Khi đổi tên tệp lối tắt thì tệp gốc lập tức bị đổi tên theo.
D. Chỉ tạo được lối tắt cho các tệp tin văn bản, không tạo được cho thư mục hay ứng dụng.

**Câu 14:** Tổ hợp phím tắt chuẩn trên bàn phím dùng để khởi động nhanh ứng dụng quản lý tệp tin và thư mục **File Explorer** trong Windows 10 là gì?
A. `Windows + R`
*B. `Windows + E`
C. `Windows + F`
D. `Ctrl + Shift + Esc`

**Câu 15:** Để tạo nhanh một **Thư mục mới (New Folder)** trong cửa sổ làm việc của File Explorer bằng bàn phím, người dùng bấm tổ hợp phím nào?
A. `Ctrl + N`
*B. `Ctrl + Shift + N`
C. `Alt + Shift + N`
D. `Windows + N`

**Câu 16:** Khi cần chọn nhiều tệp tin hoặc thư mục nằm **không liên tục** (rời rạc) trong danh sách của File Explorer, người dùng giữ phím nào trong quá trình kích chuột chọn từng đối tượng?
A. Phím Shift
B. Phím Alt
*C. Phím Ctrl
D. Phím Tab

**Câu 17:** Để đổi tên (Rename) cho một tệp tin hoặc thư mục đang được chọn trong File Explorer, phím chức năng tắt nào được sử dụng?
A. Phím F1
*B. Phím F2
C. Phím F5
D. Phím F12

**Câu 18:** Thao tác xóa tệp tin nào sau đây sẽ **xóa vĩnh viễn** tệp tin khỏi đĩa cứng mà **KHÔNG** đưa vào thùng rác (Recycle Bin)?
A. Chọn tệp tin rồi nhấn phím Delete trên bàn phím.
B. Nhấn chuột phải vào tệp tin và chọn lệnh Delete.
*C. Chọn tệp tin rồi bấm tổ hợp phím `Shift + Delete`.
D. Kéo thả tệp tin vào biểu tượng Recycle Bin trên Desktop.

**Câu 19:** Để khôi phục lại một tệp tin đã bị xóa tạm thời nằm trong thùng rác Recycle Bin về lại vị trí thư mục ban đầu, người dùng chọn tệp tin đó rồi thực hiện lệnh nào?
A. Bấm nút Empty Recycle Bin trên thanh công cụ.
*B. Chọn lệnh Restore (hoặc Restore the selected items).
C. Bấm tổ hợp phím `Ctrl + Z` trên Desktop.
D. Chọn lệnh Properties và thay đổi thuộc tính tệp.

**Câu 20:** Tính năng lưu trữ đám mây được tích hợp sẵn trong File Explorer của Windows 10 cho phép đồng bộ dữ liệu cá nhân và cài đặt người dùng là gì?
A. Google Drive
B. iCloud Drive
*C. OneDrive
D. Dropbox

**Câu 21:** Khi đang mở nhiều cửa sổ ứng dụng trên màn hình, tổ hợp phím tắt nào giúp thu nhỏ tất cả các cửa sổ để **trở về màn hình nền (Desktop)** nhanh nhất?
*A. `Windows + D`
B. `Windows + M`
C. `Alt + Tab`
D. `Ctrl + Alt + Tab`

**Câu 22:** Khi kích chuột phải vào vùng trống trên màn hình nền Desktop, tùy chọn nào trong menu ngắn cho phép sắp xếp lại các biểu tượng theo Tên, Kích thước hoặc Loại tệp?
A. View
*B. Sort by
C. Display settings
D. Personalize

**Câu 23:** Thành phần nào nằm ở góc ngoài cùng bên phải của thanh Taskbar giúp chuyển nhanh về làm việc với màn hình Desktop chỉ bằng một cú nhấp chuột?
A. Nút Start
B. Trung tâm điều khiển (Action Center)
C. Vùng hiển thị thông báo (Notification area)
*D. Nút Show Desktop

**Câu 24:** Để ghim một ứng dụng thường dùng lên thanh Taskbar nhằm mở nhanh cho các lần làm việc sau, người dùng thực hiện thao tác chuột nào?
*A. Kích chuột phải vào biểu tượng ứng dụng và chọn 'Pin to Taskbar'.
B. Kéo thả biểu tượng ứng dụng vào nút Start.
C. Kích đúp chuột vào vùng trống trên Taskbar.
D. Vào Settings > Personalize > Desktop icons.

**Câu 25:** Tổ hợp phím tắt nào cho phép khởi chạy trực tiếp các ứng dụng đã được ghim trên thanh Taskbar theo vị trí thứ tự từ trái sang phải (từ 1 đến 9)?
A. `Alt + Số thứ tự (1-9)`
*B. `Windows + Số thứ tự (1-9)`
C. `Ctrl + Số thứ tự (1-9)`
D. `Shift + Số thứ tự (1-9)`

**Câu 26:** Tính năng **Jump List** xuất hiện khi kích chuột phải vào biểu tượng một ứng dụng (như Word) trên thanh Taskbar cung cấp tiện ích gì?
A. Tự động quét virus cho tệp tin văn bản.
*B. Hiển thị danh sách các tệp/thư mục vừa mở gần đây hoặc được ghim liên quan đến ứng dụng đó để truy cập nhanh.
C. Xóa lịch sử sử dụng ứng dụng.
D. Thay đổi giao diện màu sắc của biểu tượng ứng dụng.

**Câu 27:** Để mở nhanh bảng **Trung tâm điều khiển (Action Center)** chứa các thông báo hệ thống và các công cụ cài đặt nhanh (Wifi, Bluetooth, Brightness) trên Windows 10, phím tắt nào được sử dụng?
*A. `Windows + A`
B. `Windows + I`
C. `Windows + K`
D. `Windows + X`

**Câu 28:** Biểu tượng hình dấu mũ `^` (**Show hidden icons**) nằm ở vùng thông báo (Notification area) trên thanh Taskbar có chức năng gì?
A. Mở trình quản lý tiến trình Task Manager.
*B. Hiển thị các biểu tượng chương trình hệ thống chạy ngầm đang bị ẩn.
C. Thu nhỏ cửa sổ ứng dụng hiện thời.
D. Tắt tất cả các kết nối mạng không dây.

**Câu 29:** Menu Start trong Windows 10 được chia làm **3 vùng chính**. Vùng ở giữa (All programs) có đặc điểm tổ chức như thế nào?
A. Chứa các ô trực tiếp Live Tiles hiển thị thông tin thời gian thực.
*B. Chứa danh sách biểu tượng tất cả ứng dụng đã cài đặt, được sắp xếp thứ tự theo bảng chữ cái A-Z.
C. Chứa các nút điều khiển hệ thống như Power, Settings và User name.
D. Chứa duy nhất các biểu tượng phần mềm do người dùng tự ghim vào.

**Câu 30:** Khi kích chuột vào nút **Power** trên Menu Start, tùy chọn **Restart** có chức năng gì?
A. Lưu tài liệu vào RAM và chuyển máy tính sang chế độ tiết kiệm điện.
B. Lưu tài liệu vào đĩa cứng rồi tắt máy an toàn.
*C. Đóng các chương trình về chế độ an toàn và khởi động lại máy tính.
D. Khóa máy tính và quay trở lại màn hình đăng nhập.

**Câu 31:** Tổ hợp phím tắt chuẩn dùng để mở nhanh cửa sổ trung tâm cài đặt **Windows Settings** trong Windows 10 là gì?
A. `Windows + S`
*B. `Windows + I`
C. `Windows + U`
D. `Ctrl + Alt + S`

**Câu 32:** Trong cửa sổ Windows Settings, người dùng muốn điều chỉnh độ phân giải màn hình (Display resolution) hoặc độ sáng màn hình thì chọn nhóm cài đặt nào?
*A. System
B. Devices
C. Personalization
D. Ease of Access

**Câu 33:** Để gỡ bỏ hoàn toàn một phần mềm ứng dụng đã cài đặt trên máy tính, người dùng truy cập vào đâu trong Windows Settings?
A. Settings > Personalization > Apps
*B. Settings > Apps > Apps & features
C. Settings > Devices > Software
D. Settings > System > Storage

**Câu 34:** Mục **Startup** trong nhóm cài đặt `Apps` (Windows Settings) cho phép người dùng thiết lập điều gì?
A. Thay đổi ứng dụng mặc định dùng để mở từng loại tệp tin.
*B. Quản lý và bật/tắt các chương trình tự động khởi động cùng hệ điều hành Windows.
C. Cập nhật các bản vá lỗi bảo mật mới nhất.
D. Cài đặt phông chữ mới cho hệ thống.

**Câu 35:** Người dùng muốn thay đổi hình ảnh nền màn hình Desktop, màu sắc chủ đề (Colors) hoặc giao diện màn hình khóa (Lock screen) cần truy cập nhóm cài đặt nào trong Settings?
A. Accounts
*B. Personalization
C. Ease of Access
D. Update & Security

---

## CHUYÊN ĐỀ 6: CHƯƠNG 2 - HỆ SOẠN THẢO VĂN BẢN MICROSOFT WORD 2016

**Câu 1:** Theo giáo trình Tin học Đại cương, khái niệm nào sau đây mô tả đầy đủ nhất về phần mềm Microsoft Word?
A. Là phần mềm hệ thống dùng để quản lý phần cứng và điều khiển các thiết bị ngoại vi của máy tính.
*B. Là chương trình ứng dụng chuyên nghiệp cho phép làm việc với văn bản thô, phông chữ, hình ảnh đồ họa và kiểm tra chính tả/ngữ pháp.
C. Là công cụ bảng tính điện tử dùng để tính toán các công thức toán học và quản lý dữ liệu dạng hàng/cột.
D. Là phần mềm hệ thống dùng để tạo các trang slide thuyết trình đa phương tiện.

**Câu 2:** Trong hệ điều hành Windows, phần mềm nào được tích hợp sẵn cho phép soạn thảo văn bản đơn giản và lưu tệp dưới dạng định dạng thuần văn bản `.TXT`?
A. Wordpad
*B. Notepad
C. Microsoft Word 2016
D. Paint

**Câu 3:** Quy trình soạn thảo văn bản chuẩn bao gồm 3 bước theo đúng thứ tự nào sau đây?
A. Hiệu chỉnh văn bản -> Nhập nội dung thô -> Mở tệp mới và lưu trữ.
B. Mở tệp mới và lưu trữ -> Định dạng nâng cao -> Nhập nội dung thô.
*C. Mở tệp mới và lưu trữ -> Nhập nội dung thô -> Hiệu chỉnh văn bản.
D. Nhập nội dung thô -> Hiệu chỉnh văn bản -> Mở tệp mới và lưu trữ.

**Câu 4:** Khi soạn thảo văn bản tiếng Việt, quy tắc đặt dấu câu nào sau đây là ĐÚNG quy chuẩn?
A. Các dấu `, . ; : ! ? )` phải gõ cách từ phía trước một khoảng trắng.
*B. Các dấu `, . ; : ! ? )` phải gõ liền với từ đi trước, sau đó là một dấu cách rồi mới gõ từ tiếp theo.
C. Các dấu mở ngoặc `( '` phải gõ cách từ đi sau một khoảng trắng.
D. Không cần gõ dấu cách sau các dấu chấm, phẩy nếu từ tiếp theo viết hoa.

**Câu 5:** Để gõ văn bản tiếng Việt hiển thị đúng phông chữ Times New Roman hoặc Arial, người dùng bắt buộc phải chọn bảng mã nào trong bộ gõ Unikey?
A. TCVN3 (ABC)
B. VNI Windows
*C. Unicode
D. VIQR

**Câu 6:** Tệp văn bản được tạo bởi Microsoft Word từ phiên bản 2007 trở đi (bao gồm Word 2016) có phần mở rộng ngầm định là gì?
A. `.DOC`
*B. `.DOCX`
C. `.TXT`
D. `.RTF`

**Câu 7:** Điểm khác biệt cơ bản về hình thức bản quyền giữa bộ phần mềm Microsoft Office và Microsoft 365 là gì?
A. Microsoft Office trả phí theo tháng/năm, còn Microsoft 365 chỉ mua bản quyền một lần.
*B. Microsoft Office mua bản quyền một lần, còn Microsoft 365 trả phí dịch vụ theo tháng/năm.
C. Microsoft 365 không thể sử dụng ứng dụng Microsoft Word.
D. Microsoft Office tự động cập nhật tính năng mới liên tục, còn Microsoft 365 thì không.

**Câu 8:** Thanh công cụ nằm ở góc trên cùng bên trái cửa sổ Word 2016, chứa các lệnh thường dùng như Save, Undo, Repeat được gọi là gì?
A. Thanh Ribbon (Ribbon bar)
B. Thanh trạng thái (Status bar)
*C. Thanh truy cập nhanh (Quick Access Toolbar)
D. Thanh thước đo (Ruler)

**Câu 9:** Trong Word 2016, để thao tác với các thẻ Ribbon và nút lệnh hoàn toàn bằng bàn phím theo Quy tắc Alt 2s, người dùng cần thực hiện thao tác gì?
A. Nhấn tổ hợp phím `Ctrl + Alt + Delete`.
*B. Giữ phím `Alt` trong 2 giây để hiển thị các ký tự phím tắt trên các thẻ và nút lệnh.
C. Nhấn đúp phím `Shift` 2 lần liên tiếp.
D. Giữ phím `Tab` trong 2 giây rồi gõ mã lệnh.

**Câu 10:** Thẻ phụ (Contextual Tab) nào trên thanh Ribbon sẽ tự động xuất hiện khi người dùng kích chuột làm việc với Bảng biểu (Table)?
A. Picture Tools
B. Chart Tools
*C. Table Tools (bao gồm thẻ Design và Layout)
D. Drawing Tools

**Câu 11:** Tổ hợp phím nào sau đây được sử dụng để Thoát hoàn toàn khỏi chương trình Microsoft Word 2016?
A. `Ctrl + F4`
*B. `Alt + F4`
C. `Ctrl + W`
D. `Shift + Esc`

**Câu 12:** Khi đóng một văn bản chưa lưu thay đổi, hộp thoại thông báo xuất hiện. Nếu chọn nút Cancel (hoặc bấm phím ESC), hệ thống sẽ thực hiện điều gì?
A. Lưu văn bản rồi thoát khỏi Word.
B. Thoát khỏi Word nhưng không lưu văn bản.
*C. Hủy thao tác đóng, không lưu thay đổi và quay về màn hình soạn thảo.
D. Tự động sao lưu thành một tệp bản sao mới.

**Câu 13:** Khi một tệp văn bản bị lỗi không thể mở làm việc bình thường, hộp thoại Open cung cấp tính năng hữu ích nào để khắc phục?
A. Read-Only
B. Open as Copy
*C. Open and repair
D. Open in Browser

**Câu 14:** Để đặt mật khẩu mã hóa bảo vệ tệp văn bản trong Word 2016, người dùng truy cập theo đường dẫn nào sau đây?
A. Home -> Editing -> Protect Document
*B. File -> Info -> Protect Document -> Encrypt with Password
C. Review -> Restrict Editing -> Password
D. Insert -> Text -> Object Security

**Câu 15:** Tổ hợp phím tắt nào sau đây dùng để mở nhanh một Văn bản mới (Blank document) trong Word 2016?
A. `Ctrl + O`
*B. `Ctrl + N`
C. `Ctrl + S`
D. `Ctrl + M`

**Câu 16:** Phím chức năng nào trên bàn phím cho phép kích hoạt nhanh lệnh Save As (Lưu văn bản với tên mới hoặc vị trí mới)?
A. F2
B. F5
*C. F12
D. F8

**Câu 17:** Để xuất nội dung văn bản đang soạn thảo sang tệp định dạng PDF bằng chức năng Save As, tại hộp thoại Save As người dùng cần chọn tùy chọn nào?
A. Chọn Word Template (`*.dotx`) trong ô File name.
*B. Chọn PDF (`*.pdf`) trong hộp chọn Save as type.
C. Kích chọn Export to Web Page.
D. Đổi tên tệp có phần đuôi thủ công thành `.pdf`.

**Câu 18:** Khi đang mở đồng thời nhiều tập tin văn bản Word, tổ hợp phím tắt nào cho phép di chuyển nhanh qua lại giữa các tập tin này?
A. `Ctrl + Tab`
*B. `Ctrl + F6`
C. `Alt + Shift`
D. `Ctrl + Shift + S`

**Câu 19:** Để chọn (bôi đen) Toàn bộ nội dung của văn bản hiện tại, người dùng sử dụng tổ hợp phím nào?
*A. `Ctrl + A`
B. `Ctrl + Shift + A`
C. `Alt + A`
D. `Ctrl + Home`

**Câu 20:** Để chọn các khối văn bản Rời rạc (không liên tục) tại các vị trí khác nhau trong văn bản, người dùng thực hiện thao tác chuột kết hợp với giữ phím nào?
A. Phím Shift
*B. Phím Ctrl
C. Phím Alt
D. Phím Tab

**Câu 21:** Thao tác giữ phím Alt trong khi rê chuột chọn văn bản có tác dụng đặc biệt gì?
A. Chọn tất cả các hình ảnh trong tài liệu.
*B. Chọn khối văn bản theo hình chữ nhật.
C. Sao chép khối văn bản tự động.
D. Chọn các đoạn văn bản có cùng kiểu phông chữ.

**Câu 22:** Điểm khác biệt căn bản giữa thao tác Sao chép (Copy) và Di chuyển (Cut) một khối văn bản là gì?
A. Sao chép dùng `Ctrl + X` còn di chuyển dùng `Ctrl + C`.
*B. Sao chép giữ nguyên khối văn bản gốc và tạo bản sao ở vị trí mới; Di chuyển xóa khối văn bản ở vị trí gốc và đưa đến vị trí mới.
C. Di chuyển không cần thực hiện lệnh Dán (`Ctrl + V`).
D. Sao chép chỉ áp dụng cho ký tự, không áp dụng được cho hình ảnh.

**Câu 23:** Tổ hợp phím tắt nào được sử dụng để mở nhanh hộp thoại định dạng phông chữ Font?
A. `Ctrl + F`
*B. `Ctrl + D`
C. `Ctrl + H`
D. `Ctrl + Shift + F12`

**Câu 24:** Để Tăng hoặc Giảm nhanh cỡ chữ cho khối văn bản đang chọn, người dùng sử dụng cặp tổ hợp phím tắt nào?
A. `Ctrl + [` và `Ctrl + ]`
*B. `Ctrl + Shift + >` (Tăng) và `Ctrl + Shift + <` (Giảm)
C. `Alt + Shift + >` và `Alt + Shift + <`
D. `Ctrl + Up` và `Ctrl + Down`

**Câu 25:** Khi cần gõ chỉ số trên ($X^2$) và chỉ số dưới ($H_2O$), người dùng sử dụng lần lượt các tổ hợp phím tắt nào?
A. Chỉ số trên: `Ctrl + =` ; Chỉ số dưới: `Ctrl + Shift + +`
*B. Chỉ số trên: `Ctrl + Shift + +` ; Chỉ số dưới: `Ctrl + =`
C. Chỉ số trên: `Alt + Shift + =` ; Chỉ số dưới: `Alt + =`
D. Chỉ số trên: `Ctrl + Alt + U` ; Chỉ số dưới: `Ctrl + Alt + D`

**Câu 26:** Trong hộp thoại Font (thẻ Advanced), mục Scale có chức năng định dạng gì cho ký tự?
A. Thay đổi khoảng cách giữa các dòng trong đoạn.
*B. Thay đổi tỷ lệ co giãn bề ngang của ký tự.
C. Thay đổi góc xoay nghiêng của phông chữ.
D. Tự động căn giữa ký tự theo chiều dọc.

**Câu 27:** Đoạn văn bản trong Word được kết thúc bằng việc nhấn phím Enter. Để căn chỉnh đoạn văn bản Đều 2 bên (Justify), người dùng bấm tổ hợp phím nào?
A. `Ctrl + L`
B. `Ctrl + E`
C. `Ctrl + R`
*D. `Ctrl + J`

**Câu 28:** Trong hộp thoại Paragraph, kiểu thụt lề Hanging tại mục Special có đặc điểm gì?
A. Thụt lề dòng đầu tiên của đoạn văn bản vào trong.
*B. Thụt lề tất cả các dòng trong đoạn văn bản, trừ dòng đầu tiên.
C. Thụt lề toàn bộ đoạn văn bản so với lề phải.
D. Căn đều khoảng cách giữa các đoạn.

**Câu 29:** Khoảng cách dãn dòng 1.5 lines có nghĩa là gì?
A. Khoảng cách giữa các dòng bằng 1.5 pt.
*B. Khoảng cách giữa các dòng gấp rưỡi (1,5 lần) khoảng cách dòng bình thường.
C. Khoảng cách phía trước đoạn tăng thêm 1.5 cm.
D. Tự động ngắt đoạn sau 1.5 dòng.

**Câu 30:** Trong hộp thoại Paragraph (thẻ Line and Page Breaks), tính năng Widow/Orphan control có vai trò gì?
A. Tránh việc ngắt trang ở đúng vị trí chèn bảng biểu.
*B. Tránh hiện tượng dòng đầu tiên của đoạn nằm cô đơn ở cuối trang cũ hoặc dòng cuối cùng nằm ở đầu trang mới.
C. Tự động ngắt trang trước mỗi đoạn văn bản được chọn.
D. Bắt buộc gom tất cả các dòng của đoạn vào cùng một trang.

**Câu 31:** Trong thiết lập điểm dừng Tab (hộp thoại Tabs), mục Leader cho phép người dùng thiết lập điều gì?
A. Vị trí chính xác của điểm dừng Tab trên thước ngang.
B. Kiểu căn lề cho Tab (Tab trái, Tab giữa, Tab phải).
*C. Ký hiệu dẫn xuất hiện khi bấm phím Tab (như dấu chấm `....`, dấu gạch ngang `----`).
D. Độ rộng khoảng cách giữa hai lần bấm phím Tab.

**Câu 32:** Để thay đổi hướng in của trang giấy từ hướng dọc (Portrait) sang hướng ngang (Landscape), người dùng chọn nút lệnh nào trong nhóm Page Setup (thẻ Layout)?
A. Margins
*B. Orientation
C. Size
D. Columns

**Câu 33:** Muốn sử dụng công cụ Format Painter để sao chép định dạng cho Nhiều vùng văn bản khác nhau, người dùng phải thực hiện thao tác chuột như thế nào vào biểu tượng chiếc chổi?
A. Kích chuột trái 1 lần.
B. Kích chuột phải 1 lần.
*C. Kích đúp chuột (nhấp 2 lần liên tiếp).
D. Nhấn giữ phím Ctrl rồi kích chuột.

**Câu 34:** Thao tác tạo nhanh một bảng biểu trong Word bằng cách vào Insert -> Table và kéo rê chuột trên vùng mô hình lưới ô cho phép tạo tối đa bao nhiêu dòng x cột?
A. 5 cột x 5 dòng
*B. 10 cột x 8 dòng
C. 12 cột x 12 dòng
D. Không giới hạn số lượng

**Câu 35:** Để gộp nhiều ô đang chọn trong bảng thành một ô duy nhất, người dùng sử dụng nút lệnh nào trong thẻ phụ Layout của Table Tools?
A. Split Cells
*B. Merge Cells
C. Split Table
D. AutoFit

**Câu 36:** Khi chèn một Biểu đồ (Chart) vào văn bản Word 2016 (Insert > Chart), chương trình nào sẽ tự động được khởi động kèm theo để người dùng nhập dữ liệu cho biểu đồ?
A. Microsoft PowerPoint
B. Microsoft Access
*C. Microsoft Excel
D. Notepad

**Câu 37:** Tính năng ưu việt nổi bật của đối tượng Hộp văn bản (Text Box) so với đoạn văn bản thông thường là gì?
A. Không thể xóa nội dung bên trong.
*B. Có thể dễ dàng đặt ở bất kỳ vị trí nào trên trang và hỗ trợ xoay 360 độ.
C. Tự động kiểm tra chính tả nâng cao.
D. Không tốn dung lượng lưu trữ tệp.

**Câu 38:** Lệnh Drop Cap (Insert > Text > Drop Cap) được sử dụng nhằm mục đích gì trong trình bày văn bản?
A. Tạo chữ nghệ thuật uốn lượn làm tiêu đề.
*B. Tạo chữ hoa phóng to chiếm nhiều dòng ở đầu đoạn văn bản.
C. Chèn ký tự toán học đặc biệt vào đầu trang.
D. Đánh số thứ tự tự động cho các đoạn.

**Câu 39:** Để chèn tiêu đề xuất hiện lặp lại ở đầu mỗi trang in (Header) hoặc cuối mỗi trang in (Footer), người dùng làm việc với nhóm lệnh nào trên thẻ Insert?
A. Illustrations
*B. Header & Footer
C. Text
D. Pages

**Câu 40:** Để chèn các Ký tự đặc biệt (như biểu tượng bàn tay, điện thoại, sách vở...) không có sẵn trên bàn phím, người dùng chọn phông chữ nào trong hộp thoại Symbol?
A. Times New Roman
*B. Wingdings / Webdings / Symbol
C. Arial
D. Calibri

**Câu 41:** Tổ hợp phím tắt `Ctrl + F` trong Word 2016 có chức năng kích hoạt nhanh công cụ nào?
A. Mở hộp thoại Tìm kiếm và Thay thế (Find and Replace).
*B. Mở khung tác vụ Tìm kiếm (Navigation) ở bên trái màn hình.
C. Tự động sửa lỗi chính tả.
D. Thay đổi phông chữ cho toàn bộ văn bản.

**Câu 42:** Trong hộp thoại Find and Replace (mở bằng `Ctrl + H`), nếu người dùng nhấn nút Replace All, điều gì sẽ xảy ra?
A. Chỉ thay thế duy nhất vị trí con trỏ đang đứng.
B. Tìm vị trí tiếp theo nhưng không thực hiện thay thế.
*C. Tự động thay thế tất cả các từ tìm thấy trong toàn bộ văn bản bằng từ mới.
D. Hủy bỏ tất cả các thao tác định dạng trước đó.

**Câu 43:** Chế độ hiển thị văn bản nào trong thẻ View (Document Views) chỉ hiển thị nội dung bố cục đơn giản để nhập liệu nhanh, KHÔNG hiển thị trang in, hình ảnh minh họa hay tiêu đề đầu/cuối trang?
A. Print Layout
B. Read Mode
*C. Draft
D. Web Layout

**Câu 44:** Để xem đồng thời 2 trang văn bản song song trên cửa sổ làm việc của Word, người dùng chọn nút lệnh nào trong nhóm Zoom (thẻ View)?
A. One Page
*B. Multiple Pages
C. Page Width
D. 100%

**Câu 45:** Trong cửa sổ in văn bản (File > Print hoặc `Ctrl + P`), tùy chọn Print Current Page có ý nghĩa gì?
A. In toàn bộ tất cả các trang có trong tập tin.
*B. Chỉ in duy nhất trang văn bản mà con trỏ soạn thảo đang đứng hiện tại.
C. Chỉ in các trang được đánh số lẻ.
D. In các trang từ trang 1 đến trang 10.