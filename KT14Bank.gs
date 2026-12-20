/**
 * Ngân hàng 100 câu kiểm tra đầu giờ tuần 14 (nội dung tuần 13 – mục 6.2).
 * BẢO MẬT: file này chỉ nằm trong Apps Script, KHÔNG đưa lên GitHub.
 * Mỗi câu: n = số câu, t = dạng, s = đề bài, p = các ý [nhãn, nội dung, điểm, đơn vị, đáp án, sai số tuyệt đối].
 */
const KT14_BANK = [
{
"n": 1,
"t": "AFN theo công thức",
"s": "Công ty CP Thương mại Tây Hồ có doanh thu năm N là 10.000 triệu đồng, dự kiến năm N+1 tăng 10%. Công ty đang hoạt động hết công suất; tài sản gắn với doanh thu bằng 65% doanh thu, nợ tự phát sinh bằng 11% doanh thu, lợi nhuận biên (LNST/doanh thu) 3%, tỷ lệ chi trả cổ tức 60%. Các thông số không đổi.",
"p": [
[
"a",
"Lượng tài sản cần tăng thêm năm N+1",
2.5,
"triệu đồng",
650.0,
0.5
],
[
"b",
"Lượng nợ tự phát sinh tăng thêm",
2.5,
"triệu đồng",
110.0,
0.5
],
[
"c",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
132.0,
0.5
],
[
"d",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
408.0,
1.0
]
]
},
{
"n": 2,
"t": "Dự toán báo cáo KQKD",
"s": "Năm N, Công ty CP Thương mại dịch vụ Phú Lộc có doanh thu thuần 15.000 triệu đồng; giá vốn hàng bán bằng 80% doanh thu; chi phí bán hàng và chi phí quản lý doanh nghiệp bằng 10% doanh thu; chi phí lãi vay 260 triệu đồng. Năm N+1 doanh thu dự kiến tăng 15%; các tỷ lệ chi phí trên doanh thu giữ nguyên, lãi vay tạm giữ như năm N; thuế suất thuế TNDN 20%; tỷ lệ chi trả cổ tức 30% LNST. Lập dự toán báo cáo KQKD năm N+1.",
"p": [
[
"a",
"Lợi nhuận trước lãi vay và thuế (EBIT) năm N+1",
2.5,
"triệu đồng",
1725.0,
0.5
],
[
"b",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
1172.0,
0.5
],
[
"c",
"Cổ tức chi trả năm N+1",
2.5,
"triệu đồng",
351.6,
0.5
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
820.4,
0.5
]
]
},
{
"n": 3,
"t": "Dự toán BCĐKT và AFN",
"s": "Công ty CP Phân phối Khang Thịnh (doanh thu năm N: 26.000 triệu đồng) có BCĐKT ngày 31/12/N (triệu đồng): tiền 780; phải thu khách hàng 2.600; hàng tồn kho 5.200; TSCĐ ròng 6.500; phải trả người bán 1.560; phải trả khác (lương, thuế) 520; vay ngắn hạn 2.400; nợ dài hạn 2.300; vốn góp chủ sở hữu 2.500; LN chưa phân phối 5.800. Năm N+1 doanh thu dự kiến tăng 15%; công ty hoạt động hết công suất, tài sản và nợ tự phát sinh tăng theo tỷ lệ doanh thu; vay và vốn góp giữ nguyên; lợi nhuận biên 4%, tỷ lệ chi trả cổ tức 30%.",
"p": [
[
"a",
"Tổng tài sản dự kiến cuối năm N+1",
2.5,
"triệu đồng",
17342.0,
1.0
],
[
"b",
"Tổng nợ tự phát sinh cuối năm N+1",
2.5,
"triệu đồng",
2392.0,
0.5
],
[
"c",
"LN chưa phân phối cuối năm N+1",
2.5,
"triệu đồng",
6637.2,
0.5
],
[
"d",
"Nhu cầu tài trợ tăng thêm (AFN)",
2.5,
"triệu đồng",
1112.8,
1.0
]
]
},
{
"n": 4,
"t": "Tăng trưởng tối đa không cần tài trợ ngoài",
"s": "Công ty CP Bán lẻ Hưng Khang có doanh thu năm N là 6.000 triệu đồng. Tài sản gắn với doanh thu bằng 55% doanh thu; nợ tự phát sinh bằng 11% doanh thu; lợi nhuận biên 4%; tỷ lệ chi trả cổ tức 20%. Công ty hoạt động hết công suất, các thông số không đổi.",
"p": [
[
"a",
"AFN nếu doanh thu năm N+1 tăng 15%",
3.33,
"triệu đồng",
175.2,
1.0
],
[
"b",
"Tốc độ tăng trưởng doanh thu tối đa không cần tài trợ từ bên ngoài (%)",
3.33,
"%",
7.84,
0.05
],
[
"c",
"Doanh thu tối đa năm N+1 tương ứng",
3.34,
"triệu đồng",
6470.59,
2.0
]
]
},
{
"n": 5,
"t": "AFN khi còn công suất dư",
"s": "Công ty CP Xuất nhập khẩu Vạn Phúc có doanh thu năm N là 19.000 triệu đồng, TSCĐ ròng 2.300 triệu đồng nhưng mới sử dụng 80% công suất. Năm N+1 doanh thu dự kiến tăng 35%. Tài sản ngắn hạn bằng 29% doanh thu; nợ tự phát sinh bằng 12% doanh thu; lợi nhuận biên 6%; tỷ lệ chi trả cổ tức 30%. Khi vượt công suất, TSCĐ cần thêm theo tỷ lệ TSCĐ/doanh thu tối đa hiện có.",
"p": [
[
"a",
"Doanh thu tối đa với TSCĐ hiện có",
3.33,
"triệu đồng",
23750.0,
1.0
],
[
"b",
"TSCĐ cần đầu tư thêm năm N+1",
3.33,
"triệu đồng",
184.0,
1.0
],
[
"c",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
3.34,
"triệu đồng",
237.2,
2.0
]
]
},
{
"n": 6,
"t": "Phản hồi tài trợ",
"s": "Khi lập dự toán BCTC năm N+1, Công ty CP Thương mại Việt Thắng xác định AFN lần 1 là 830 triệu đồng và quyết định tài trợ toàn bộ bằng vay dài hạn với lãi suất 9%/năm (lãi tính đủ năm). Thuế suất thuế TNDN 20%, tỷ lệ chi trả cổ tức 60%. Xét hiệu ứng phản hồi tài trợ.",
"p": [
[
"a",
"Chi phí lãi vay tăng thêm do khoản vay mới",
2.5,
"triệu đồng",
74.7,
0.05
],
[
"b",
"LNST giảm đi",
2.5,
"triệu đồng",
59.76,
0.05
],
[
"c",
"Lợi nhuận để lại giảm đi (nhu cầu vay bổ sung vòng 2)",
2.5,
"triệu đồng",
23.9,
0.05
],
[
"d",
"Tổng nhu cầu vay khi lặp đến hội tụ",
2.5,
"triệu đồng",
854.61,
0.5
]
]
},
{
"n": 7,
"t": "Các yếu tố ảnh hưởng đến AFN",
"s": "Công ty CP Thương mại dịch vụ Đức Thịnh có doanh thu năm N 12.500 triệu đồng, dự kiến năm N+1 tăng 25%. Tài sản gắn với doanh thu 70% doanh thu, nợ tự phát sinh 8% doanh thu, lợi nhuận biên 3%, tỷ lệ chi trả cổ tức 50%; công ty hoạt động hết công suất. Mỗi ý b, c, d xét riêng một thay đổi, các thông số khác như ban đầu.",
"p": [
[
"a",
"AFN theo các thông số ban đầu",
2.5,
"triệu đồng",
1703.12,
1.0
],
[
"b",
"AFN nếu lợi nhuận biên tăng thêm 1 điểm % (lên 4%)",
2.5,
"triệu đồng",
1625.0,
1.0
],
[
"c",
"AFN nếu công ty không chia cổ tức",
2.5,
"triệu đồng",
1468.75,
1.0
],
[
"d",
"AFN nếu nợ tự phát sinh tăng lên 11% doanh thu",
2.5,
"triệu đồng",
1609.38,
1.0
]
]
},
{
"n": 8,
"t": "Phân tích thông số quá khứ",
"s": "Công ty CP Phân phối Toàn Thịnh có số liệu 2 năm gần nhất (triệu đồng): doanh thu năm N−1 20.000, năm N 21.600; hàng tồn kho cuối năm N−1 3.700, cuối năm N 3.564; phải thu khách hàng cuối năm N−1 2.800, cuối năm N 2.916. Năm N+1 doanh thu dự kiến tăng 10% so với năm N. Công ty dùng tỷ lệ % trên doanh thu BÌNH QUÂN 2 năm để dự toán.",
"p": [
[
"a",
"Tỷ lệ hàng tồn kho/doanh thu bình quân (%)",
2.5,
"%",
17.5,
0.05
],
[
"b",
"Hàng tồn kho dự kiến cuối năm N+1",
2.5,
"triệu đồng",
4158.0,
1.0
],
[
"c",
"Phải thu khách hàng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
3267.0,
1.0
],
[
"d",
"Vốn cần tăng thêm cho tồn kho và phải thu so với cuối năm N",
2.5,
"triệu đồng",
945.0,
2.0
]
]
},
{
"n": 9,
"t": "Bổ sung nguồn vốn",
"s": "Dự toán năm N+1 của Công ty CP Bán lẻ Kim Thành cho thấy: tài sản cần tăng 2.000 triệu đồng, nợ tự phát sinh tăng 730 triệu đồng, lợi nhuận để lại tăng 340 triệu đồng. Công ty tài trợ phần thiếu như sau: 30% bằng vay ngắn hạn, phần còn lại phát hành cổ phiếu thường với giá 20.000 đ/CP, chi phí phát hành 2% giá phát hành (bỏ qua phản hồi tài trợ).",
"p": [
[
"a",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
930.0,
0.5
],
[
"b",
"Số vay ngắn hạn bổ sung",
2.5,
"triệu đồng",
279.0,
0.5
],
[
"c",
"Số vốn cần huy động qua phát hành cổ phiếu",
2.5,
"triệu đồng",
651.0,
0.5
],
[
"d",
"Số cổ phiếu cần phát hành (cổ phiếu)",
2.5,
"cổ phiếu",
33214.29,
166.07145
]
]
},
{
"n": 10,
"t": "Khấu hao theo % TSCĐ",
"s": "Công ty CP Xuất nhập khẩu Hải Hà có doanh thu năm N 11.000 triệu đồng, TSCĐ ròng cuối năm N 7.600 triệu đồng; công ty hoạt động hết công suất nên tỷ lệ TSCĐ/doanh thu giữ nguyên. Năm N+1 doanh thu tăng 15%. Giá vốn hàng bán (chưa gồm khấu hao) 76% doanh thu; chi phí bán hàng và QLDN (chưa gồm khấu hao) 9% doanh thu; khấu hao tính bằng 15% TSCĐ ròng cuối năm; lãi vay 340 triệu đồng; thuế TNDN 20%; chi trả cổ tức 50% LNST.",
"p": [
[
"a",
"TSCĐ ròng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
8740.0,
0.5
],
[
"b",
"Chi phí khấu hao năm N+1",
2.5,
"triệu đồng",
1311.0,
0.5
],
[
"c",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
197.2,
1.0
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
98.6,
1.0
]
]
},
{
"n": 11,
"t": "AFN theo công thức",
"s": "Công ty CP Thương mại Thiên Hà có doanh thu năm N là 12.000 triệu đồng, dự kiến năm N+1 tăng 10%. Công ty đang hoạt động hết công suất; tài sản gắn với doanh thu bằng 55% doanh thu, nợ tự phát sinh bằng 15% doanh thu, lợi nhuận biên (LNST/doanh thu) 4%, tỷ lệ chi trả cổ tức 40%. Các thông số không đổi.",
"p": [
[
"a",
"Lượng tài sản cần tăng thêm năm N+1",
2.5,
"triệu đồng",
660.0,
0.5
],
[
"b",
"Lượng nợ tự phát sinh tăng thêm",
2.5,
"triệu đồng",
180.0,
0.5
],
[
"c",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
316.8,
0.5
],
[
"d",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
163.2,
1.0
]
]
},
{
"n": 12,
"t": "Dự toán báo cáo KQKD",
"s": "Năm N, Công ty CP Thương mại dịch vụ Trung Hậu có doanh thu thuần 30.000 triệu đồng; giá vốn hàng bán bằng 78% doanh thu; chi phí bán hàng và chi phí quản lý doanh nghiệp bằng 13% doanh thu; chi phí lãi vay 100 triệu đồng. Năm N+1 doanh thu dự kiến tăng 10%; các tỷ lệ chi phí trên doanh thu giữ nguyên, lãi vay tạm giữ như năm N; thuế suất thuế TNDN 20%; tỷ lệ chi trả cổ tức 30% LNST. Lập dự toán báo cáo KQKD năm N+1.",
"p": [
[
"a",
"Lợi nhuận trước lãi vay và thuế (EBIT) năm N+1",
2.5,
"triệu đồng",
2970.0,
0.5
],
[
"b",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
2296.0,
0.5
],
[
"c",
"Cổ tức chi trả năm N+1",
2.5,
"triệu đồng",
688.8,
0.5
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
1607.2,
0.5
]
]
},
{
"n": 13,
"t": "Dự toán BCĐKT và AFN",
"s": "Công ty CP Phân phối Nhật Tân (doanh thu năm N: 25.000 triệu đồng) có BCĐKT ngày 31/12/N (triệu đồng): tiền 750; phải thu khách hàng 4.250; hàng tồn kho 4.000; TSCĐ ròng 7.500; phải trả người bán 2.500; phải trả khác (lương, thuế) 750; vay ngắn hạn 600; nợ dài hạn 2.600; vốn góp chủ sở hữu 6.000; LN chưa phân phối 4.050. Năm N+1 doanh thu dự kiến tăng 15%; công ty hoạt động hết công suất, tài sản và nợ tự phát sinh tăng theo tỷ lệ doanh thu; vay và vốn góp giữ nguyên; lợi nhuận biên 6%, tỷ lệ chi trả cổ tức 50%.",
"p": [
[
"a",
"Tổng tài sản dự kiến cuối năm N+1",
2.5,
"triệu đồng",
18975.0,
1.0
],
[
"b",
"Tổng nợ tự phát sinh cuối năm N+1",
2.5,
"triệu đồng",
3737.5,
0.5
],
[
"c",
"LN chưa phân phối cuối năm N+1",
2.5,
"triệu đồng",
4912.5,
0.5
],
[
"d",
"Nhu cầu tài trợ tăng thêm (AFN)",
2.5,
"triệu đồng",
1125.0,
1.0
]
]
},
{
"n": 14,
"t": "Tăng trưởng tối đa không cần tài trợ ngoài",
"s": "Công ty CP Bán lẻ Thành Đạt có doanh thu năm N là 6.000 triệu đồng. Tài sản gắn với doanh thu bằng 45% doanh thu; nợ tự phát sinh bằng 14% doanh thu; lợi nhuận biên 6%; tỷ lệ chi trả cổ tức 40%. Công ty hoạt động hết công suất, các thông số không đổi.",
"p": [
[
"a",
"AFN nếu doanh thu năm N+1 tăng 15%",
3.33,
"triệu đồng",
30.6,
1.0
],
[
"b",
"Tốc độ tăng trưởng doanh thu tối đa không cần tài trợ từ bên ngoài (%)",
3.33,
"%",
13.14,
0.05
],
[
"c",
"Doanh thu tối đa năm N+1 tương ứng",
3.34,
"triệu đồng",
6788.32,
2.0
]
]
},
{
"n": 15,
"t": "AFN khi còn công suất dư",
"s": "Công ty CP Xuất nhập khẩu Tường Vy có doanh thu năm N là 13.000 triệu đồng, TSCĐ ròng 4.700 triệu đồng nhưng mới sử dụng 90% công suất. Năm N+1 doanh thu dự kiến tăng 24%. Tài sản ngắn hạn bằng 38% doanh thu; nợ tự phát sinh bằng 14% doanh thu; lợi nhuận biên 5%; tỷ lệ chi trả cổ tức 50%. Khi vượt công suất, TSCĐ cần thêm theo tỷ lệ TSCĐ/doanh thu tối đa hiện có.",
"p": [
[
"a",
"Doanh thu tối đa với TSCĐ hiện có",
3.33,
"triệu đồng",
14444.44,
1.0
],
[
"b",
"TSCĐ cần đầu tư thêm năm N+1",
3.33,
"triệu đồng",
545.2,
1.0
],
[
"c",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
3.34,
"triệu đồng",
891.0,
2.0
]
]
},
{
"n": 16,
"t": "Phản hồi tài trợ",
"s": "Khi lập dự toán BCTC năm N+1, Công ty CP Thương mại Nhật Thành xác định AFN lần 1 là 2.400 triệu đồng và quyết định tài trợ toàn bộ bằng vay dài hạn với lãi suất 13%/năm (lãi tính đủ năm). Thuế suất thuế TNDN 20%, tỷ lệ chi trả cổ tức 40%. Xét hiệu ứng phản hồi tài trợ.",
"p": [
[
"a",
"Chi phí lãi vay tăng thêm do khoản vay mới",
2.5,
"triệu đồng",
312.0,
0.05
],
[
"b",
"LNST giảm đi",
2.5,
"triệu đồng",
249.6,
0.05
],
[
"c",
"Lợi nhuận để lại giảm đi (nhu cầu vay bổ sung vòng 2)",
2.5,
"triệu đồng",
149.76,
0.05
],
[
"d",
"Tổng nhu cầu vay khi lặp đến hội tụ",
2.5,
"triệu đồng",
2559.73,
0.5
]
]
},
{
"n": 17,
"t": "Các yếu tố ảnh hưởng đến AFN",
"s": "Công ty CP Thương mại dịch vụ Thái Hòa Lộc có doanh thu năm N 11.500 triệu đồng, dự kiến năm N+1 tăng 25%. Tài sản gắn với doanh thu 55% doanh thu, nợ tự phát sinh 12% doanh thu, lợi nhuận biên 4%, tỷ lệ chi trả cổ tức 50%; công ty hoạt động hết công suất. Mỗi ý b, c, d xét riêng một thay đổi, các thông số khác như ban đầu.",
"p": [
[
"a",
"AFN theo các thông số ban đầu",
2.5,
"triệu đồng",
948.75,
1.0
],
[
"b",
"AFN nếu lợi nhuận biên tăng thêm 2 điểm % (lên 6%)",
2.5,
"triệu đồng",
805.0,
1.0
],
[
"c",
"AFN nếu công ty không chia cổ tức",
2.5,
"triệu đồng",
661.25,
1.0
],
[
"d",
"AFN nếu nợ tự phát sinh tăng lên 14% doanh thu",
2.5,
"triệu đồng",
891.25,
1.0
]
]
},
{
"n": 18,
"t": "Phân tích thông số quá khứ",
"s": "Công ty CP Phân phối Lạc Việt có số liệu 2 năm gần nhất (triệu đồng): doanh thu năm N−1 17.000, năm N 19.300; hàng tồn kho cuối năm N−1 2.635, cuối năm N 2.702; phải thu khách hàng cuối năm N−1 1.870, cuối năm N 2.219,5. Năm N+1 doanh thu dự kiến tăng 15% so với năm N. Công ty dùng tỷ lệ % trên doanh thu BÌNH QUÂN 2 năm để dự toán.",
"p": [
[
"a",
"Tỷ lệ hàng tồn kho/doanh thu bình quân (%)",
2.5,
"%",
14.75,
0.05
],
[
"b",
"Hàng tồn kho dự kiến cuối năm N+1",
2.5,
"triệu đồng",
3273.76,
1.0
],
[
"c",
"Phải thu khách hàng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
2496.94,
1.0
],
[
"d",
"Vốn cần tăng thêm cho tồn kho và phải thu so với cuối năm N",
2.5,
"triệu đồng",
849.2,
2.0
]
]
},
{
"n": 19,
"t": "Bổ sung nguồn vốn",
"s": "Dự toán năm N+1 của Công ty CP Bán lẻ Ngọc Hà cho thấy: tài sản cần tăng 1.700 triệu đồng, nợ tự phát sinh tăng 260 triệu đồng, lợi nhuận để lại tăng 590 triệu đồng. Công ty tài trợ phần thiếu như sau: 60% bằng vay ngắn hạn, phần còn lại phát hành cổ phiếu thường với giá 25.000 đ/CP, chi phí phát hành 5% giá phát hành (bỏ qua phản hồi tài trợ).",
"p": [
[
"a",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
850.0,
0.5
],
[
"b",
"Số vay ngắn hạn bổ sung",
2.5,
"triệu đồng",
510.0,
0.5
],
[
"c",
"Số vốn cần huy động qua phát hành cổ phiếu",
2.5,
"triệu đồng",
340.0,
0.5
],
[
"d",
"Số cổ phiếu cần phát hành (cổ phiếu)",
2.5,
"cổ phiếu",
14315.79,
71.57895
]
]
},
{
"n": 20,
"t": "Khấu hao theo % TSCĐ",
"s": "Công ty CP Xuất nhập khẩu Phát Đạt có doanh thu năm N 22.000 triệu đồng, TSCĐ ròng cuối năm N 4.400 triệu đồng; công ty hoạt động hết công suất nên tỷ lệ TSCĐ/doanh thu giữ nguyên. Năm N+1 doanh thu tăng 20%. Giá vốn hàng bán (chưa gồm khấu hao) 76% doanh thu; chi phí bán hàng và QLDN (chưa gồm khấu hao) 9% doanh thu; khấu hao tính bằng 15% TSCĐ ròng cuối năm; lãi vay 300 triệu đồng; thuế TNDN 20%; chi trả cổ tức 40% LNST.",
"p": [
[
"a",
"TSCĐ ròng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
5280.0,
0.5
],
[
"b",
"Chi phí khấu hao năm N+1",
2.5,
"triệu đồng",
792.0,
0.5
],
[
"c",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
2294.4,
1.0
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
1376.64,
1.0
]
]
},
{
"n": 21,
"t": "AFN theo công thức",
"s": "Công ty CP Thương mại Thái Sơn có doanh thu năm N là 15.500 triệu đồng, dự kiến năm N+1 tăng 25%. Công ty đang hoạt động hết công suất; tài sản gắn với doanh thu bằng 55% doanh thu, nợ tự phát sinh bằng 12% doanh thu, lợi nhuận biên (LNST/doanh thu) 7%, tỷ lệ chi trả cổ tức 30%. Các thông số không đổi.",
"p": [
[
"a",
"Lượng tài sản cần tăng thêm năm N+1",
2.5,
"triệu đồng",
2131.25,
0.5
],
[
"b",
"Lượng nợ tự phát sinh tăng thêm",
2.5,
"triệu đồng",
465.0,
0.5
],
[
"c",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
949.38,
0.5
],
[
"d",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
716.88,
1.0
]
]
},
{
"n": 22,
"t": "Dự toán báo cáo KQKD",
"s": "Năm N, Công ty CP Thương mại dịch vụ Trúc Lâm có doanh thu thuần 13.000 triệu đồng; giá vốn hàng bán bằng 75% doanh thu; chi phí bán hàng và chi phí quản lý doanh nghiệp bằng 11% doanh thu; chi phí lãi vay 120 triệu đồng. Năm N+1 doanh thu dự kiến tăng 10%; các tỷ lệ chi phí trên doanh thu giữ nguyên, lãi vay tạm giữ như năm N; thuế suất thuế TNDN 20%; tỷ lệ chi trả cổ tức 40% LNST. Lập dự toán báo cáo KQKD năm N+1.",
"p": [
[
"a",
"Lợi nhuận trước lãi vay và thuế (EBIT) năm N+1",
2.5,
"triệu đồng",
2002.0,
0.5
],
[
"b",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
1505.6,
0.5
],
[
"c",
"Cổ tức chi trả năm N+1",
2.5,
"triệu đồng",
602.24,
0.5
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
903.36,
0.5
]
]
},
{
"n": 23,
"t": "Dự toán BCĐKT và AFN",
"s": "Công ty CP Phân phối Tân An (doanh thu năm N: 19.000 triệu đồng) có BCĐKT ngày 31/12/N (triệu đồng): tiền 380; phải thu khách hàng 3.040; hàng tồn kho 3.800; TSCĐ ròng 5.320; phải trả người bán 1.710; phải trả khác (lương, thuế) 380; vay ngắn hạn 1.600; nợ dài hạn 1.000; vốn góp chủ sở hữu 3.500; LN chưa phân phối 4.350. Năm N+1 doanh thu dự kiến tăng 15%; công ty hoạt động hết công suất, tài sản và nợ tự phát sinh tăng theo tỷ lệ doanh thu; vay và vốn góp giữ nguyên; lợi nhuận biên 3%, tỷ lệ chi trả cổ tức 40%.",
"p": [
[
"a",
"Tổng tài sản dự kiến cuối năm N+1",
2.5,
"triệu đồng",
14421.0,
1.0
],
[
"b",
"Tổng nợ tự phát sinh cuối năm N+1",
2.5,
"triệu đồng",
2403.5,
0.5
],
[
"c",
"LN chưa phân phối cuối năm N+1",
2.5,
"triệu đồng",
4743.3,
0.5
],
[
"d",
"Nhu cầu tài trợ tăng thêm (AFN)",
2.5,
"triệu đồng",
1174.2,
1.0
]
]
},
{
"n": 24,
"t": "Tăng trưởng tối đa không cần tài trợ ngoài",
"s": "Công ty CP Bán lẻ Lâm Viên có doanh thu năm N là 7.500 triệu đồng. Tài sản gắn với doanh thu bằng 50% doanh thu; nợ tự phát sinh bằng 14% doanh thu; lợi nhuận biên 5%; tỷ lệ chi trả cổ tức 20%. Công ty hoạt động hết công suất, các thông số không đổi.",
"p": [
[
"a",
"AFN nếu doanh thu năm N+1 tăng 30%",
3.33,
"triệu đồng",
420.0,
1.0
],
[
"b",
"Tốc độ tăng trưởng doanh thu tối đa không cần tài trợ từ bên ngoài (%)",
3.33,
"%",
12.5,
0.05
],
[
"c",
"Doanh thu tối đa năm N+1 tương ứng",
3.34,
"triệu đồng",
8437.5,
2.0
]
]
},
{
"n": 25,
"t": "AFN khi còn công suất dư",
"s": "Công ty CP Xuất nhập khẩu Gia Hưng có doanh thu năm N là 24.000 triệu đồng, TSCĐ ròng 5.900 triệu đồng nhưng mới sử dụng 75% công suất. Năm N+1 doanh thu dự kiến tăng 46%. Tài sản ngắn hạn bằng 32% doanh thu; nợ tự phát sinh bằng 9% doanh thu; lợi nhuận biên 5%; tỷ lệ chi trả cổ tức 50%. Khi vượt công suất, TSCĐ cần thêm theo tỷ lệ TSCĐ/doanh thu tối đa hiện có.",
"p": [
[
"a",
"Doanh thu tối đa với TSCĐ hiện có",
3.33,
"triệu đồng",
32000.0,
1.0
],
[
"b",
"TSCĐ cần đầu tư thêm năm N+1",
3.33,
"triệu đồng",
560.5,
1.0
],
[
"c",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
3.34,
"triệu đồng",
2223.7,
2.0
]
]
},
{
"n": 26,
"t": "Phản hồi tài trợ",
"s": "Khi lập dự toán BCTC năm N+1, Công ty CP Thương mại Gia Bảo xác định AFN lần 1 là 1.750 triệu đồng và quyết định tài trợ toàn bộ bằng vay dài hạn với lãi suất 13%/năm (lãi tính đủ năm). Thuế suất thuế TNDN 20%, tỷ lệ chi trả cổ tức 50%. Xét hiệu ứng phản hồi tài trợ.",
"p": [
[
"a",
"Chi phí lãi vay tăng thêm do khoản vay mới",
2.5,
"triệu đồng",
227.5,
0.05
],
[
"b",
"LNST giảm đi",
2.5,
"triệu đồng",
182.0,
0.05
],
[
"c",
"Lợi nhuận để lại giảm đi (nhu cầu vay bổ sung vòng 2)",
2.5,
"triệu đồng",
91.0,
0.05
],
[
"d",
"Tổng nhu cầu vay khi lặp đến hội tụ",
2.5,
"triệu đồng",
1845.99,
0.5
]
]
},
{
"n": 27,
"t": "Các yếu tố ảnh hưởng đến AFN",
"s": "Công ty CP Thương mại dịch vụ Việt Á có doanh thu năm N 14.000 triệu đồng, dự kiến năm N+1 tăng 25%. Tài sản gắn với doanh thu 45% doanh thu, nợ tự phát sinh 14% doanh thu, lợi nhuận biên 4%, tỷ lệ chi trả cổ tức 60%; công ty hoạt động hết công suất. Mỗi ý b, c, d xét riêng một thay đổi, các thông số khác như ban đầu.",
"p": [
[
"a",
"AFN theo các thông số ban đầu",
2.5,
"triệu đồng",
805.0,
1.0
],
[
"b",
"AFN nếu lợi nhuận biên tăng thêm 1 điểm % (lên 5%)",
2.5,
"triệu đồng",
735.0,
1.0
],
[
"c",
"AFN nếu công ty không chia cổ tức",
2.5,
"triệu đồng",
385.0,
1.0
],
[
"d",
"AFN nếu nợ tự phát sinh tăng lên 17% doanh thu",
2.5,
"triệu đồng",
700.0,
1.0
]
]
},
{
"n": 28,
"t": "Phân tích thông số quá khứ",
"s": "Công ty CP Phân phối Quang Vinh có số liệu 2 năm gần nhất (triệu đồng): doanh thu năm N−1 18.500, năm N 19.300; hàng tồn kho cuối năm N−1 3.145, cuối năm N 3.667; phải thu khách hàng cuối năm N−1 2.035, cuối năm N 2.219,5. Năm N+1 doanh thu dự kiến tăng 20% so với năm N. Công ty dùng tỷ lệ % trên doanh thu BÌNH QUÂN 2 năm để dự toán.",
"p": [
[
"a",
"Tỷ lệ hàng tồn kho/doanh thu bình quân (%)",
2.5,
"%",
18.0,
0.05
],
[
"b",
"Hàng tồn kho dự kiến cuối năm N+1",
2.5,
"triệu đồng",
4168.8,
1.0
],
[
"c",
"Phải thu khách hàng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
2605.5,
1.0
],
[
"d",
"Vốn cần tăng thêm cho tồn kho và phải thu so với cuối năm N",
2.5,
"triệu đồng",
887.8,
2.0
]
]
},
{
"n": 29,
"t": "Bổ sung nguồn vốn",
"s": "Dự toán năm N+1 của Công ty CP Bán lẻ Xuân Phát cho thấy: tài sản cần tăng 5.500 triệu đồng, nợ tự phát sinh tăng 520 triệu đồng, lợi nhuận để lại tăng 400 triệu đồng. Công ty tài trợ phần thiếu như sau: 40% bằng vay ngắn hạn, phần còn lại phát hành cổ phiếu thường với giá 25.000 đ/CP, chi phí phát hành 4% giá phát hành (bỏ qua phản hồi tài trợ).",
"p": [
[
"a",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
4580.0,
0.5
],
[
"b",
"Số vay ngắn hạn bổ sung",
2.5,
"triệu đồng",
1832.0,
0.5
],
[
"c",
"Số vốn cần huy động qua phát hành cổ phiếu",
2.5,
"triệu đồng",
2748.0,
0.5
],
[
"d",
"Số cổ phiếu cần phát hành (cổ phiếu)",
2.5,
"cổ phiếu",
114500.0,
572.5
]
]
},
{
"n": 30,
"t": "Khấu hao theo % TSCĐ",
"s": "Công ty CP Xuất nhập khẩu Thịnh Phát có doanh thu năm N 29.000 triệu đồng, TSCĐ ròng cuối năm N 7.200 triệu đồng; công ty hoạt động hết công suất nên tỷ lệ TSCĐ/doanh thu giữ nguyên. Năm N+1 doanh thu tăng 10%. Giá vốn hàng bán (chưa gồm khấu hao) 78% doanh thu; chi phí bán hàng và QLDN (chưa gồm khấu hao) 9% doanh thu; khấu hao tính bằng 8% TSCĐ ròng cuối năm; lãi vay 420 triệu đồng; thuế TNDN 20%; chi trả cổ tức 30% LNST.",
"p": [
[
"a",
"TSCĐ ròng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
7920.0,
0.5
],
[
"b",
"Chi phí khấu hao năm N+1",
2.5,
"triệu đồng",
633.6,
0.5
],
[
"c",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
2474.72,
1.0
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
1732.3,
1.0
]
]
},
{
"n": 31,
"t": "AFN theo công thức",
"s": "Công ty CP Thương mại Hoa Mai có doanh thu năm N là 7.500 triệu đồng, dự kiến năm N+1 tăng 30%. Công ty đang hoạt động hết công suất; tài sản gắn với doanh thu bằng 70% doanh thu, nợ tự phát sinh bằng 11% doanh thu, lợi nhuận biên (LNST/doanh thu) 6%, tỷ lệ chi trả cổ tức 40%. Các thông số không đổi.",
"p": [
[
"a",
"Lượng tài sản cần tăng thêm năm N+1",
2.5,
"triệu đồng",
1575.0,
0.5
],
[
"b",
"Lượng nợ tự phát sinh tăng thêm",
2.5,
"triệu đồng",
247.5,
0.5
],
[
"c",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
351.0,
0.5
],
[
"d",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
976.5,
1.0
]
]
},
{
"n": 32,
"t": "Dự toán báo cáo KQKD",
"s": "Năm N, Công ty CP Thương mại dịch vụ Sơn Nam có doanh thu thuần 18.000 triệu đồng; giá vốn hàng bán bằng 72% doanh thu; chi phí bán hàng và chi phí quản lý doanh nghiệp bằng 9% doanh thu; chi phí lãi vay 320 triệu đồng. Năm N+1 doanh thu dự kiến tăng 20%; các tỷ lệ chi phí trên doanh thu giữ nguyên, lãi vay tạm giữ như năm N; thuế suất thuế TNDN 20%; tỷ lệ chi trả cổ tức 40% LNST. Lập dự toán báo cáo KQKD năm N+1.",
"p": [
[
"a",
"Lợi nhuận trước lãi vay và thuế (EBIT) năm N+1",
2.5,
"triệu đồng",
4104.0,
0.5
],
[
"b",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
3027.2,
0.5
],
[
"c",
"Cổ tức chi trả năm N+1",
2.5,
"triệu đồng",
1210.88,
0.5
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
1816.32,
0.5
]
]
},
{
"n": 33,
"t": "Dự toán BCĐKT và AFN",
"s": "Công ty CP Phân phối Trường Thành (doanh thu năm N: 11.000 triệu đồng) có BCĐKT ngày 31/12/N (triệu đồng): tiền 550; phải thu khách hàng 1.430; hàng tồn kho 1.980; TSCĐ ròng 3.630; phải trả người bán 880; phải trả khác (lương, thuế) 220; vay ngắn hạn 900; nợ dài hạn 1.300; vốn góp chủ sở hữu 3.500; LN chưa phân phối 790. Năm N+1 doanh thu dự kiến tăng 25%; công ty hoạt động hết công suất, tài sản và nợ tự phát sinh tăng theo tỷ lệ doanh thu; vay và vốn góp giữ nguyên; lợi nhuận biên 3%, tỷ lệ chi trả cổ tức 40%.",
"p": [
[
"a",
"Tổng tài sản dự kiến cuối năm N+1",
2.5,
"triệu đồng",
9487.5,
1.0
],
[
"b",
"Tổng nợ tự phát sinh cuối năm N+1",
2.5,
"triệu đồng",
1375.0,
0.5
],
[
"c",
"LN chưa phân phối cuối năm N+1",
2.5,
"triệu đồng",
1037.5,
0.5
],
[
"d",
"Nhu cầu tài trợ tăng thêm (AFN)",
2.5,
"triệu đồng",
1375.0,
1.0
]
]
},
{
"n": 34,
"t": "Tăng trưởng tối đa không cần tài trợ ngoài",
"s": "Công ty CP Bán lẻ Ngọc Mai có doanh thu năm N là 13.500 triệu đồng. Tài sản gắn với doanh thu bằng 60% doanh thu; nợ tự phát sinh bằng 11% doanh thu; lợi nhuận biên 4%; tỷ lệ chi trả cổ tức 40%. Công ty hoạt động hết công suất, các thông số không đổi.",
"p": [
[
"a",
"AFN nếu doanh thu năm N+1 tăng 20%",
3.33,
"triệu đồng",
934.2,
1.0
],
[
"b",
"Tốc độ tăng trưởng doanh thu tối đa không cần tài trợ từ bên ngoài (%)",
3.33,
"%",
5.15,
0.05
],
[
"c",
"Doanh thu tối đa năm N+1 tương ứng",
3.34,
"triệu đồng",
14195.28,
2.0
]
]
},
{
"n": 35,
"t": "AFN khi còn công suất dư",
"s": "Công ty CP Xuất nhập khẩu Minh Tâm có doanh thu năm N là 12.000 triệu đồng, TSCĐ ròng 2.000 triệu đồng nhưng mới sử dụng 80% công suất. Năm N+1 doanh thu dự kiến tăng 30%. Tài sản ngắn hạn bằng 31% doanh thu; nợ tự phát sinh bằng 8% doanh thu; lợi nhuận biên 6%; tỷ lệ chi trả cổ tức 50%. Khi vượt công suất, TSCĐ cần thêm theo tỷ lệ TSCĐ/doanh thu tối đa hiện có.",
"p": [
[
"a",
"Doanh thu tối đa với TSCĐ hiện có",
3.33,
"triệu đồng",
15000.0,
1.0
],
[
"b",
"TSCĐ cần đầu tư thêm năm N+1",
3.33,
"triệu đồng",
80.0,
1.0
],
[
"c",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
3.34,
"triệu đồng",
440.0,
2.0
]
]
},
{
"n": 36,
"t": "Phản hồi tài trợ",
"s": "Khi lập dự toán BCTC năm N+1, Công ty CP Thương mại Bảo Châu xác định AFN lần 1 là 690 triệu đồng và quyết định tài trợ toàn bộ bằng vay dài hạn với lãi suất 11%/năm (lãi tính đủ năm). Thuế suất thuế TNDN 20%, tỷ lệ chi trả cổ tức 30%. Xét hiệu ứng phản hồi tài trợ.",
"p": [
[
"a",
"Chi phí lãi vay tăng thêm do khoản vay mới",
2.5,
"triệu đồng",
75.9,
0.05
],
[
"b",
"LNST giảm đi",
2.5,
"triệu đồng",
60.72,
0.05
],
[
"c",
"Lợi nhuận để lại giảm đi (nhu cầu vay bổ sung vòng 2)",
2.5,
"triệu đồng",
42.5,
0.05
],
[
"d",
"Tổng nhu cầu vay khi lặp đến hội tụ",
2.5,
"triệu đồng",
735.29,
0.5
]
]
},
{
"n": 37,
"t": "Các yếu tố ảnh hưởng đến AFN",
"s": "Công ty CP Thương mại dịch vụ Kim Cương có doanh thu năm N 17.500 triệu đồng, dự kiến năm N+1 tăng 30%. Tài sản gắn với doanh thu 50% doanh thu, nợ tự phát sinh 10% doanh thu, lợi nhuận biên 5%, tỷ lệ chi trả cổ tức 50%; công ty hoạt động hết công suất. Mỗi ý b, c, d xét riêng một thay đổi, các thông số khác như ban đầu.",
"p": [
[
"a",
"AFN theo các thông số ban đầu",
2.5,
"triệu đồng",
1531.25,
1.0
],
[
"b",
"AFN nếu lợi nhuận biên tăng thêm 1 điểm % (lên 6%)",
2.5,
"triệu đồng",
1417.5,
1.0
],
[
"c",
"AFN nếu công ty không chia cổ tức",
2.5,
"triệu đồng",
962.5,
1.0
],
[
"d",
"AFN nếu nợ tự phát sinh tăng lên 12% doanh thu",
2.5,
"triệu đồng",
1426.25,
1.0
]
]
},
{
"n": 38,
"t": "Phân tích thông số quá khứ",
"s": "Công ty CP Phân phối Mai Anh có số liệu 2 năm gần nhất (triệu đồng): doanh thu năm N−1 17.000, năm N 19.700; hàng tồn kho cuối năm N−1 2.380, cuối năm N 2.561; phải thu khách hàng cuối năm N−1 2.550, cuối năm N 2.758. Năm N+1 doanh thu dự kiến tăng 20% so với năm N. Công ty dùng tỷ lệ % trên doanh thu BÌNH QUÂN 2 năm để dự toán.",
"p": [
[
"a",
"Tỷ lệ hàng tồn kho/doanh thu bình quân (%)",
2.5,
"%",
13.5,
0.05
],
[
"b",
"Hàng tồn kho dự kiến cuối năm N+1",
2.5,
"triệu đồng",
3191.4,
1.0
],
[
"c",
"Phải thu khách hàng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
3427.8,
1.0
],
[
"d",
"Vốn cần tăng thêm cho tồn kho và phải thu so với cuối năm N",
2.5,
"triệu đồng",
1300.2,
2.0
]
]
},
{
"n": 39,
"t": "Bổ sung nguồn vốn",
"s": "Dự toán năm N+1 của Công ty CP Bán lẻ Thanh Hà cho thấy: tài sản cần tăng 1.700 triệu đồng, nợ tự phát sinh tăng 380 triệu đồng, lợi nhuận để lại tăng 490 triệu đồng. Công ty tài trợ phần thiếu như sau: 30% bằng vay ngắn hạn, phần còn lại phát hành cổ phiếu thường với giá 25.000 đ/CP, chi phí phát hành 5% giá phát hành (bỏ qua phản hồi tài trợ).",
"p": [
[
"a",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
830.0,
0.5
],
[
"b",
"Số vay ngắn hạn bổ sung",
2.5,
"triệu đồng",
249.0,
0.5
],
[
"c",
"Số vốn cần huy động qua phát hành cổ phiếu",
2.5,
"triệu đồng",
581.0,
0.5
],
[
"d",
"Số cổ phiếu cần phát hành (cổ phiếu)",
2.5,
"cổ phiếu",
24463.16,
122.3158
]
]
},
{
"n": 40,
"t": "Khấu hao theo % TSCĐ",
"s": "Công ty CP Xuất nhập khẩu Quang Trung có doanh thu năm N 26.000 triệu đồng, TSCĐ ròng cuối năm N 4.800 triệu đồng; công ty hoạt động hết công suất nên tỷ lệ TSCĐ/doanh thu giữ nguyên. Năm N+1 doanh thu tăng 15%. Giá vốn hàng bán (chưa gồm khấu hao) 74% doanh thu; chi phí bán hàng và QLDN (chưa gồm khấu hao) 8% doanh thu; khấu hao tính bằng 8% TSCĐ ròng cuối năm; lãi vay 380 triệu đồng; thuế TNDN 20%; chi trả cổ tức 50% LNST.",
"p": [
[
"a",
"TSCĐ ròng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
5520.0,
0.5
],
[
"b",
"Chi phí khấu hao năm N+1",
2.5,
"triệu đồng",
441.6,
0.5
],
[
"c",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
3648.32,
1.0
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
1824.16,
1.0
]
]
},
{
"n": 41,
"t": "AFN theo công thức",
"s": "Công ty CP Thương mại Vĩnh Thịnh có doanh thu năm N là 16.000 triệu đồng, dự kiến năm N+1 tăng 10%. Công ty đang hoạt động hết công suất; tài sản gắn với doanh thu bằng 70% doanh thu, nợ tự phát sinh bằng 11% doanh thu, lợi nhuận biên (LNST/doanh thu) 5%, tỷ lệ chi trả cổ tức 50%. Các thông số không đổi.",
"p": [
[
"a",
"Lượng tài sản cần tăng thêm năm N+1",
2.5,
"triệu đồng",
1120.0,
0.5
],
[
"b",
"Lượng nợ tự phát sinh tăng thêm",
2.5,
"triệu đồng",
176.0,
0.5
],
[
"c",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
440.0,
0.5
],
[
"d",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
504.0,
1.0
]
]
},
{
"n": 42,
"t": "Dự toán báo cáo KQKD",
"s": "Năm N, Công ty CP Thương mại dịch vụ Cẩm Tú có doanh thu thuần 24.000 triệu đồng; giá vốn hàng bán bằng 74% doanh thu; chi phí bán hàng và chi phí quản lý doanh nghiệp bằng 12% doanh thu; chi phí lãi vay 240 triệu đồng. Năm N+1 doanh thu dự kiến tăng 20%; các tỷ lệ chi phí trên doanh thu giữ nguyên, lãi vay tạm giữ như năm N; thuế suất thuế TNDN 20%; tỷ lệ chi trả cổ tức 30% LNST. Lập dự toán báo cáo KQKD năm N+1.",
"p": [
[
"a",
"Lợi nhuận trước lãi vay và thuế (EBIT) năm N+1",
2.5,
"triệu đồng",
4032.0,
0.5
],
[
"b",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
3033.6,
0.5
],
[
"c",
"Cổ tức chi trả năm N+1",
2.5,
"triệu đồng",
910.08,
0.5
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
2123.52,
0.5
]
]
},
{
"n": 43,
"t": "Dự toán BCĐKT và AFN",
"s": "Công ty CP Phân phối Hải Long (doanh thu năm N: 19.000 triệu đồng) có BCĐKT ngày 31/12/N (triệu đồng): tiền 760; phải thu khách hàng 3.230; hàng tồn kho 2.280; TSCĐ ròng 5.700; phải trả người bán 1.140; phải trả khác (lương, thuế) 570; vay ngắn hạn 3.000; nợ dài hạn 900; vốn góp chủ sở hữu 6.000; LN chưa phân phối 360. Năm N+1 doanh thu dự kiến tăng 10%; công ty hoạt động hết công suất, tài sản và nợ tự phát sinh tăng theo tỷ lệ doanh thu; vay và vốn góp giữ nguyên; lợi nhuận biên 6%, tỷ lệ chi trả cổ tức 30%.",
"p": [
[
"a",
"Tổng tài sản dự kiến cuối năm N+1",
2.5,
"triệu đồng",
13167.0,
1.0
],
[
"b",
"Tổng nợ tự phát sinh cuối năm N+1",
2.5,
"triệu đồng",
1881.0,
0.5
],
[
"c",
"LN chưa phân phối cuối năm N+1",
2.5,
"triệu đồng",
1237.8,
0.5
],
[
"d",
"Nhu cầu tài trợ tăng thêm (AFN)",
2.5,
"triệu đồng",
148.2,
1.0
]
]
},
{
"n": 44,
"t": "Tăng trưởng tối đa không cần tài trợ ngoài",
"s": "Công ty CP Bán lẻ Phú Mỹ có doanh thu năm N là 13.000 triệu đồng. Tài sản gắn với doanh thu bằng 60% doanh thu; nợ tự phát sinh bằng 11% doanh thu; lợi nhuận biên 5%; tỷ lệ chi trả cổ tức 30%. Công ty hoạt động hết công suất, các thông số không đổi.",
"p": [
[
"a",
"AFN nếu doanh thu năm N+1 tăng 20%",
3.33,
"triệu đồng",
728.0,
1.0
],
[
"b",
"Tốc độ tăng trưởng doanh thu tối đa không cần tài trợ từ bên ngoài (%)",
3.33,
"%",
7.69,
0.05
],
[
"c",
"Doanh thu tối đa năm N+1 tương ứng",
3.34,
"triệu đồng",
14000.0,
2.0
]
]
},
{
"n": 45,
"t": "AFN khi còn công suất dư",
"s": "Công ty CP Xuất nhập khẩu Vạn An có doanh thu năm N là 23.000 triệu đồng, TSCĐ ròng 7.500 triệu đồng nhưng mới sử dụng 80% công suất. Năm N+1 doanh thu dự kiến tăng 35%. Tài sản ngắn hạn bằng 28% doanh thu; nợ tự phát sinh bằng 10% doanh thu; lợi nhuận biên 4%; tỷ lệ chi trả cổ tức 50%. Khi vượt công suất, TSCĐ cần thêm theo tỷ lệ TSCĐ/doanh thu tối đa hiện có.",
"p": [
[
"a",
"Doanh thu tối đa với TSCĐ hiện có",
3.33,
"triệu đồng",
28750.0,
1.0
],
[
"b",
"TSCĐ cần đầu tư thêm năm N+1",
3.33,
"triệu đồng",
600.0,
1.0
],
[
"c",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
3.34,
"triệu đồng",
1428.0,
2.0
]
]
},
{
"n": 46,
"t": "Phản hồi tài trợ",
"s": "Khi lập dự toán BCTC năm N+1, Công ty CP Thương mại Khánh Hòa Phát xác định AFN lần 1 là 960 triệu đồng và quyết định tài trợ toàn bộ bằng vay dài hạn với lãi suất 9%/năm (lãi tính đủ năm). Thuế suất thuế TNDN 20%, tỷ lệ chi trả cổ tức 30%. Xét hiệu ứng phản hồi tài trợ.",
"p": [
[
"a",
"Chi phí lãi vay tăng thêm do khoản vay mới",
2.5,
"triệu đồng",
86.4,
0.05
],
[
"b",
"LNST giảm đi",
2.5,
"triệu đồng",
69.12,
0.05
],
[
"c",
"Lợi nhuận để lại giảm đi (nhu cầu vay bổ sung vòng 2)",
2.5,
"triệu đồng",
48.38,
0.05
],
[
"d",
"Tổng nhu cầu vay khi lặp đến hội tụ",
2.5,
"triệu đồng",
1010.95,
0.5
]
]
},
{
"n": 47,
"t": "Các yếu tố ảnh hưởng đến AFN",
"s": "Công ty CP Thương mại dịch vụ Long Phát có doanh thu năm N 7.000 triệu đồng, dự kiến năm N+1 tăng 20%. Tài sản gắn với doanh thu 60% doanh thu, nợ tự phát sinh 14% doanh thu, lợi nhuận biên 5%, tỷ lệ chi trả cổ tức 40%; công ty hoạt động hết công suất. Mỗi ý b, c, d xét riêng một thay đổi, các thông số khác như ban đầu.",
"p": [
[
"a",
"AFN theo các thông số ban đầu",
2.5,
"triệu đồng",
392.0,
1.0
],
[
"b",
"AFN nếu lợi nhuận biên tăng thêm 1 điểm % (lên 6%)",
2.5,
"triệu đồng",
341.6,
1.0
],
[
"c",
"AFN nếu công ty không chia cổ tức",
2.5,
"triệu đồng",
224.0,
1.0
],
[
"d",
"AFN nếu nợ tự phát sinh tăng lên 16% doanh thu",
2.5,
"triệu đồng",
364.0,
1.0
]
]
},
{
"n": 48,
"t": "Phân tích thông số quá khứ",
"s": "Công ty CP Phân phối Minh Long có số liệu 2 năm gần nhất (triệu đồng): doanh thu năm N−1 10.000, năm N 12.900; hàng tồn kho cuối năm N−1 1.650, cuối năm N 1.935; phải thu khách hàng cuối năm N−1 1.800, cuối năm N 2.257,5. Năm N+1 doanh thu dự kiến tăng 15% so với năm N. Công ty dùng tỷ lệ % trên doanh thu BÌNH QUÂN 2 năm để dự toán.",
"p": [
[
"a",
"Tỷ lệ hàng tồn kho/doanh thu bình quân (%)",
2.5,
"%",
15.75,
0.05
],
[
"b",
"Hàng tồn kho dự kiến cuối năm N+1",
2.5,
"triệu đồng",
2336.51,
1.0
],
[
"c",
"Phải thu khách hàng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
2633.21,
1.0
],
[
"d",
"Vốn cần tăng thêm cho tồn kho và phải thu so với cuối năm N",
2.5,
"triệu đồng",
777.23,
2.0
]
]
},
{
"n": 49,
"t": "Bổ sung nguồn vốn",
"s": "Dự toán năm N+1 của Công ty CP Bán lẻ Thiên Tân cho thấy: tài sản cần tăng 4.700 triệu đồng, nợ tự phát sinh tăng 650 triệu đồng, lợi nhuận để lại tăng 1.450 triệu đồng. Công ty tài trợ phần thiếu như sau: 60% bằng vay ngắn hạn, phần còn lại phát hành cổ phiếu thường với giá 30.000 đ/CP, chi phí phát hành 3% giá phát hành (bỏ qua phản hồi tài trợ).",
"p": [
[
"a",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
2600.0,
0.5
],
[
"b",
"Số vay ngắn hạn bổ sung",
2.5,
"triệu đồng",
1560.0,
0.5
],
[
"c",
"Số vốn cần huy động qua phát hành cổ phiếu",
2.5,
"triệu đồng",
1040.0,
0.5
],
[
"d",
"Số cổ phiếu cần phát hành (cổ phiếu)",
2.5,
"cổ phiếu",
35738.83,
178.69415
]
]
},
{
"n": 50,
"t": "Khấu hao theo % TSCĐ",
"s": "Công ty CP Xuất nhập khẩu Phú An có doanh thu năm N 13.000 triệu đồng, TSCĐ ròng cuối năm N 6.000 triệu đồng; công ty hoạt động hết công suất nên tỷ lệ TSCĐ/doanh thu giữ nguyên. Năm N+1 doanh thu tăng 10%. Giá vốn hàng bán (chưa gồm khấu hao) 78% doanh thu; chi phí bán hàng và QLDN (chưa gồm khấu hao) 8% doanh thu; khấu hao tính bằng 15% TSCĐ ròng cuối năm; lãi vay 160 triệu đồng; thuế TNDN 20%; chi trả cổ tức 40% LNST.",
"p": [
[
"a",
"TSCĐ ròng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
6600.0,
0.5
],
[
"b",
"Chi phí khấu hao năm N+1",
2.5,
"triệu đồng",
990.0,
0.5
],
[
"c",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
681.6,
1.0
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
408.96,
1.0
]
]
},
{
"n": 51,
"t": "AFN theo công thức",
"s": "Công ty CP Thương mại Tiến Phát có doanh thu năm N là 18.000 triệu đồng, dự kiến năm N+1 tăng 20%. Công ty đang hoạt động hết công suất; tài sản gắn với doanh thu bằng 65% doanh thu, nợ tự phát sinh bằng 15% doanh thu, lợi nhuận biên (LNST/doanh thu) 3%, tỷ lệ chi trả cổ tức 60%. Các thông số không đổi.",
"p": [
[
"a",
"Lượng tài sản cần tăng thêm năm N+1",
2.5,
"triệu đồng",
2340.0,
0.5
],
[
"b",
"Lượng nợ tự phát sinh tăng thêm",
2.5,
"triệu đồng",
540.0,
0.5
],
[
"c",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
259.2,
0.5
],
[
"d",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
1540.8,
1.0
]
]
},
{
"n": 52,
"t": "Dự toán báo cáo KQKD",
"s": "Năm N, Công ty CP Thương mại dịch vụ Phúc An có doanh thu thuần 15.000 triệu đồng; giá vốn hàng bán bằng 75% doanh thu; chi phí bán hàng và chi phí quản lý doanh nghiệp bằng 13% doanh thu; chi phí lãi vay 120 triệu đồng. Năm N+1 doanh thu dự kiến tăng 10%; các tỷ lệ chi phí trên doanh thu giữ nguyên, lãi vay tạm giữ như năm N; thuế suất thuế TNDN 20%; tỷ lệ chi trả cổ tức 50% LNST. Lập dự toán báo cáo KQKD năm N+1.",
"p": [
[
"a",
"Lợi nhuận trước lãi vay và thuế (EBIT) năm N+1",
2.5,
"triệu đồng",
1980.0,
0.5
],
[
"b",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
1488.0,
0.5
],
[
"c",
"Cổ tức chi trả năm N+1",
2.5,
"triệu đồng",
744.0,
0.5
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
744.0,
0.5
]
]
},
{
"n": 53,
"t": "Dự toán BCĐKT và AFN",
"s": "Công ty CP Phân phối Đông Đô (doanh thu năm N: 13.000 triệu đồng) có BCĐKT ngày 31/12/N (triệu đồng): tiền 650; phải thu khách hàng 1.300; hàng tồn kho 2.080; TSCĐ ròng 2.860; phải trả người bán 1.040; phải trả khác (lương, thuế) 130; vay ngắn hạn 900; nợ dài hạn 900; vốn góp chủ sở hữu 2.000; LN chưa phân phối 1.920. Năm N+1 doanh thu dự kiến tăng 15%; công ty hoạt động hết công suất, tài sản và nợ tự phát sinh tăng theo tỷ lệ doanh thu; vay và vốn góp giữ nguyên; lợi nhuận biên 4%, tỷ lệ chi trả cổ tức 30%.",
"p": [
[
"a",
"Tổng tài sản dự kiến cuối năm N+1",
2.5,
"triệu đồng",
7923.5,
1.0
],
[
"b",
"Tổng nợ tự phát sinh cuối năm N+1",
2.5,
"triệu đồng",
1345.5,
0.5
],
[
"c",
"LN chưa phân phối cuối năm N+1",
2.5,
"triệu đồng",
2338.6,
0.5
],
[
"d",
"Nhu cầu tài trợ tăng thêm (AFN)",
2.5,
"triệu đồng",
439.4,
1.0
]
]
},
{
"n": 54,
"t": "Tăng trưởng tối đa không cần tài trợ ngoài",
"s": "Công ty CP Bán lẻ Bình An có doanh thu năm N là 11.000 triệu đồng. Tài sản gắn với doanh thu bằng 50% doanh thu; nợ tự phát sinh bằng 10% doanh thu; lợi nhuận biên 5%; tỷ lệ chi trả cổ tức 40%. Công ty hoạt động hết công suất, các thông số không đổi.",
"p": [
[
"a",
"AFN nếu doanh thu năm N+1 tăng 20%",
3.33,
"triệu đồng",
484.0,
1.0
],
[
"b",
"Tốc độ tăng trưởng doanh thu tối đa không cần tài trợ từ bên ngoài (%)",
3.33,
"%",
8.11,
0.05
],
[
"c",
"Doanh thu tối đa năm N+1 tương ứng",
3.34,
"triệu đồng",
11891.89,
2.0
]
]
},
{
"n": 55,
"t": "AFN khi còn công suất dư",
"s": "Công ty CP Xuất nhập khẩu Hồng Hà có doanh thu năm N là 14.000 triệu đồng, TSCĐ ròng 6.600 triệu đồng nhưng mới sử dụng 90% công suất. Năm N+1 doanh thu dự kiến tăng 20%. Tài sản ngắn hạn bằng 25% doanh thu; nợ tự phát sinh bằng 10% doanh thu; lợi nhuận biên 4%; tỷ lệ chi trả cổ tức 30%. Khi vượt công suất, TSCĐ cần thêm theo tỷ lệ TSCĐ/doanh thu tối đa hiện có.",
"p": [
[
"a",
"Doanh thu tối đa với TSCĐ hiện có",
3.33,
"triệu đồng",
15555.56,
1.0
],
[
"b",
"TSCĐ cần đầu tư thêm năm N+1",
3.33,
"triệu đồng",
528.0,
1.0
],
[
"c",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
3.34,
"triệu đồng",
477.6,
2.0
]
]
},
{
"n": 56,
"t": "Phản hồi tài trợ",
"s": "Khi lập dự toán BCTC năm N+1, Công ty CP Thương mại Quế Lâm xác định AFN lần 1 là 2.370 triệu đồng và quyết định tài trợ toàn bộ bằng vay dài hạn với lãi suất 11%/năm (lãi tính đủ năm). Thuế suất thuế TNDN 20%, tỷ lệ chi trả cổ tức 30%. Xét hiệu ứng phản hồi tài trợ.",
"p": [
[
"a",
"Chi phí lãi vay tăng thêm do khoản vay mới",
2.5,
"triệu đồng",
260.7,
0.05
],
[
"b",
"LNST giảm đi",
2.5,
"triệu đồng",
208.56,
0.05
],
[
"c",
"Lợi nhuận để lại giảm đi (nhu cầu vay bổ sung vòng 2)",
2.5,
"triệu đồng",
145.99,
0.05
],
[
"d",
"Tổng nhu cầu vay khi lặp đến hội tụ",
2.5,
"triệu đồng",
2525.58,
0.5
]
]
},
{
"n": 57,
"t": "Các yếu tố ảnh hưởng đến AFN",
"s": "Công ty CP Thương mại dịch vụ Ngân Hà có doanh thu năm N 14.000 triệu đồng, dự kiến năm N+1 tăng 20%. Tài sản gắn với doanh thu 50% doanh thu, nợ tự phát sinh 13% doanh thu, lợi nhuận biên 3%, tỷ lệ chi trả cổ tức 60%; công ty hoạt động hết công suất. Mỗi ý b, c, d xét riêng một thay đổi, các thông số khác như ban đầu.",
"p": [
[
"a",
"AFN theo các thông số ban đầu",
2.5,
"triệu đồng",
834.4,
1.0
],
[
"b",
"AFN nếu lợi nhuận biên tăng thêm 2 điểm % (lên 5%)",
2.5,
"triệu đồng",
700.0,
1.0
],
[
"c",
"AFN nếu công ty không chia cổ tức",
2.5,
"triệu đồng",
532.0,
1.0
],
[
"d",
"AFN nếu nợ tự phát sinh tăng lên 15% doanh thu",
2.5,
"triệu đồng",
778.4,
1.0
]
]
},
{
"n": 58,
"t": "Phân tích thông số quá khứ",
"s": "Công ty CP Phân phối An Thịnh có số liệu 2 năm gần nhất (triệu đồng): doanh thu năm N−1 8.000, năm N 8.800; hàng tồn kho cuối năm N−1 1.800, cuối năm N 2.156; phải thu khách hàng cuối năm N−1 1.280, cuối năm N 1.320. Năm N+1 doanh thu dự kiến tăng 20% so với năm N. Công ty dùng tỷ lệ % trên doanh thu BÌNH QUÂN 2 năm để dự toán.",
"p": [
[
"a",
"Tỷ lệ hàng tồn kho/doanh thu bình quân (%)",
2.5,
"%",
23.5,
0.05
],
[
"b",
"Hàng tồn kho dự kiến cuối năm N+1",
2.5,
"triệu đồng",
2481.6,
1.0
],
[
"c",
"Phải thu khách hàng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
1636.8,
1.0
],
[
"d",
"Vốn cần tăng thêm cho tồn kho và phải thu so với cuối năm N",
2.5,
"triệu đồng",
642.4,
2.0
]
]
},
{
"n": 59,
"t": "Bổ sung nguồn vốn",
"s": "Dự toán năm N+1 của Công ty CP Bán lẻ Thuận An cho thấy: tài sản cần tăng 3.900 triệu đồng, nợ tự phát sinh tăng 340 triệu đồng, lợi nhuận để lại tăng 450 triệu đồng. Công ty tài trợ phần thiếu như sau: 60% bằng vay ngắn hạn, phần còn lại phát hành cổ phiếu thường với giá 25.000 đ/CP, chi phí phát hành 2% giá phát hành (bỏ qua phản hồi tài trợ).",
"p": [
[
"a",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
3110.0,
0.5
],
[
"b",
"Số vay ngắn hạn bổ sung",
2.5,
"triệu đồng",
1866.0,
0.5
],
[
"c",
"Số vốn cần huy động qua phát hành cổ phiếu",
2.5,
"triệu đồng",
1244.0,
0.5
],
[
"d",
"Số cổ phiếu cần phát hành (cổ phiếu)",
2.5,
"cổ phiếu",
50775.51,
253.87755
]
]
},
{
"n": 60,
"t": "Khấu hao theo % TSCĐ",
"s": "Công ty CP Xuất nhập khẩu Sông Đà có doanh thu năm N 27.000 triệu đồng, TSCĐ ròng cuối năm N 8.000 triệu đồng; công ty hoạt động hết công suất nên tỷ lệ TSCĐ/doanh thu giữ nguyên. Năm N+1 doanh thu tăng 20%. Giá vốn hàng bán (chưa gồm khấu hao) 72% doanh thu; chi phí bán hàng và QLDN (chưa gồm khấu hao) 9% doanh thu; khấu hao tính bằng 12% TSCĐ ròng cuối năm; lãi vay 420 triệu đồng; thuế TNDN 20%; chi trả cổ tức 30% LNST.",
"p": [
[
"a",
"TSCĐ ròng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
9600.0,
0.5
],
[
"b",
"Chi phí khấu hao năm N+1",
2.5,
"triệu đồng",
1152.0,
0.5
],
[
"c",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
3667.2,
1.0
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
2567.04,
1.0
]
]
},
{
"n": 61,
"t": "AFN theo công thức",
"s": "Công ty CP Thương mại Đại Dương có doanh thu năm N là 14.500 triệu đồng, dự kiến năm N+1 tăng 15%. Công ty đang hoạt động hết công suất; tài sản gắn với doanh thu bằng 60% doanh thu, nợ tự phát sinh bằng 13% doanh thu, lợi nhuận biên (LNST/doanh thu) 7%, tỷ lệ chi trả cổ tức 60%. Các thông số không đổi.",
"p": [
[
"a",
"Lượng tài sản cần tăng thêm năm N+1",
2.5,
"triệu đồng",
1305.0,
0.5
],
[
"b",
"Lượng nợ tự phát sinh tăng thêm",
2.5,
"triệu đồng",
282.75,
0.5
],
[
"c",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
466.9,
0.5
],
[
"d",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
555.35,
1.0
]
]
},
{
"n": 62,
"t": "Dự toán báo cáo KQKD",
"s": "Năm N, Công ty CP Thương mại dịch vụ An Bình có doanh thu thuần 14.000 triệu đồng; giá vốn hàng bán bằng 78% doanh thu; chi phí bán hàng và chi phí quản lý doanh nghiệp bằng 8% doanh thu; chi phí lãi vay 100 triệu đồng. Năm N+1 doanh thu dự kiến tăng 15%; các tỷ lệ chi phí trên doanh thu giữ nguyên, lãi vay tạm giữ như năm N; thuế suất thuế TNDN 20%; tỷ lệ chi trả cổ tức 40% LNST. Lập dự toán báo cáo KQKD năm N+1.",
"p": [
[
"a",
"Lợi nhuận trước lãi vay và thuế (EBIT) năm N+1",
2.5,
"triệu đồng",
2254.0,
0.5
],
[
"b",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
1723.2,
0.5
],
[
"c",
"Cổ tức chi trả năm N+1",
2.5,
"triệu đồng",
689.28,
0.5
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
1033.92,
0.5
]
]
},
{
"n": 63,
"t": "Dự toán BCĐKT và AFN",
"s": "Công ty CP Phân phối Kim Đô (doanh thu năm N: 29.000 triệu đồng) có BCĐKT ngày 31/12/N (triệu đồng): tiền 1.160; phải thu khách hàng 3.770; hàng tồn kho 5.800; TSCĐ ròng 8.120; phải trả người bán 2.030; phải trả khác (lương, thuế) 290; vay ngắn hạn 1.900; nợ dài hạn 800; vốn góp chủ sở hữu 4.000; LN chưa phân phối 9.830. Năm N+1 doanh thu dự kiến tăng 15%; công ty hoạt động hết công suất, tài sản và nợ tự phát sinh tăng theo tỷ lệ doanh thu; vay và vốn góp giữ nguyên; lợi nhuận biên 5%, tỷ lệ chi trả cổ tức 40%.",
"p": [
[
"a",
"Tổng tài sản dự kiến cuối năm N+1",
2.5,
"triệu đồng",
21677.5,
1.0
],
[
"b",
"Tổng nợ tự phát sinh cuối năm N+1",
2.5,
"triệu đồng",
2668.0,
0.5
],
[
"c",
"LN chưa phân phối cuối năm N+1",
2.5,
"triệu đồng",
10830.5,
0.5
],
[
"d",
"Nhu cầu tài trợ tăng thêm (AFN)",
2.5,
"triệu đồng",
1479.0,
1.0
]
]
},
{
"n": 64,
"t": "Tăng trưởng tối đa không cần tài trợ ngoài",
"s": "Công ty CP Bán lẻ Hưng Thịnh có doanh thu năm N là 5.500 triệu đồng. Tài sản gắn với doanh thu bằng 50% doanh thu; nợ tự phát sinh bằng 11% doanh thu; lợi nhuận biên 8%; tỷ lệ chi trả cổ tức 20%. Công ty hoạt động hết công suất, các thông số không đổi.",
"p": [
[
"a",
"AFN nếu doanh thu năm N+1 tăng 20%",
3.33,
"triệu đồng",
6.6,
1.0
],
[
"b",
"Tốc độ tăng trưởng doanh thu tối đa không cần tài trợ từ bên ngoài (%)",
3.33,
"%",
19.63,
0.05
],
[
"c",
"Doanh thu tối đa năm N+1 tương ứng",
3.34,
"triệu đồng",
6579.75,
2.0
]
]
},
{
"n": 65,
"t": "AFN khi còn công suất dư",
"s": "Công ty CP Xuất nhập khẩu Việt Long có doanh thu năm N là 9.000 triệu đồng, TSCĐ ròng 7.200 triệu đồng nhưng mới sử dụng 85% công suất. Năm N+1 doanh thu dự kiến tăng 23%. Tài sản ngắn hạn bằng 45% doanh thu; nợ tự phát sinh bằng 13% doanh thu; lợi nhuận biên 5%; tỷ lệ chi trả cổ tức 50%. Khi vượt công suất, TSCĐ cần thêm theo tỷ lệ TSCĐ/doanh thu tối đa hiện có.",
"p": [
[
"a",
"Doanh thu tối đa với TSCĐ hiện có",
3.33,
"triệu đồng",
10588.24,
1.0
],
[
"b",
"TSCĐ cần đầu tư thêm năm N+1",
3.33,
"triệu đồng",
327.6,
1.0
],
[
"c",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
3.34,
"triệu đồng",
713.25,
2.0
]
]
},
{
"n": 66,
"t": "Phản hồi tài trợ",
"s": "Khi lập dự toán BCTC năm N+1, Công ty CP Thương mại Tân Hưng xác định AFN lần 1 là 2.360 triệu đồng và quyết định tài trợ toàn bộ bằng vay dài hạn với lãi suất 13%/năm (lãi tính đủ năm). Thuế suất thuế TNDN 20%, tỷ lệ chi trả cổ tức 60%. Xét hiệu ứng phản hồi tài trợ.",
"p": [
[
"a",
"Chi phí lãi vay tăng thêm do khoản vay mới",
2.5,
"triệu đồng",
306.8,
0.05
],
[
"b",
"LNST giảm đi",
2.5,
"triệu đồng",
245.44,
0.05
],
[
"c",
"Lợi nhuận để lại giảm đi (nhu cầu vay bổ sung vòng 2)",
2.5,
"triệu đồng",
98.18,
0.05
],
[
"d",
"Tổng nhu cầu vay khi lặp đến hội tụ",
2.5,
"triệu đồng",
2462.44,
0.5
]
]
},
{
"n": 67,
"t": "Các yếu tố ảnh hưởng đến AFN",
"s": "Công ty CP Thương mại dịch vụ Nam Thịnh có doanh thu năm N 13.500 triệu đồng, dự kiến năm N+1 tăng 20%. Tài sản gắn với doanh thu 50% doanh thu, nợ tự phát sinh 9% doanh thu, lợi nhuận biên 4%, tỷ lệ chi trả cổ tức 60%; công ty hoạt động hết công suất. Mỗi ý b, c, d xét riêng một thay đổi, các thông số khác như ban đầu.",
"p": [
[
"a",
"AFN theo các thông số ban đầu",
2.5,
"triệu đồng",
847.8,
1.0
],
[
"b",
"AFN nếu lợi nhuận biên tăng thêm 1 điểm % (lên 5%)",
2.5,
"triệu đồng",
783.0,
1.0
],
[
"c",
"AFN nếu công ty không chia cổ tức",
2.5,
"triệu đồng",
459.0,
1.0
],
[
"d",
"AFN nếu nợ tự phát sinh tăng lên 12% doanh thu",
2.5,
"triệu đồng",
766.8,
1.0
]
]
},
{
"n": 68,
"t": "Phân tích thông số quá khứ",
"s": "Công ty CP Phân phối Đại Phát có số liệu 2 năm gần nhất (triệu đồng): doanh thu năm N−1 8.000, năm N 10.400; hàng tồn kho cuối năm N−1 1.200, cuối năm N 1.768; phải thu khách hàng cuối năm N−1 1.120, cuối năm N 1.508. Năm N+1 doanh thu dự kiến tăng 15% so với năm N. Công ty dùng tỷ lệ % trên doanh thu BÌNH QUÂN 2 năm để dự toán.",
"p": [
[
"a",
"Tỷ lệ hàng tồn kho/doanh thu bình quân (%)",
2.5,
"%",
16.0,
0.05
],
[
"b",
"Hàng tồn kho dự kiến cuối năm N+1",
2.5,
"triệu đồng",
1913.6,
1.0
],
[
"c",
"Phải thu khách hàng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
1704.3,
1.0
],
[
"d",
"Vốn cần tăng thêm cho tồn kho và phải thu so với cuối năm N",
2.5,
"triệu đồng",
341.9,
2.0
]
]
},
{
"n": 69,
"t": "Bổ sung nguồn vốn",
"s": "Dự toán năm N+1 của Công ty CP Bán lẻ Tuệ Minh cho thấy: tài sản cần tăng 3.600 triệu đồng, nợ tự phát sinh tăng 290 triệu đồng, lợi nhuận để lại tăng 850 triệu đồng. Công ty tài trợ phần thiếu như sau: 50% bằng vay ngắn hạn, phần còn lại phát hành cổ phiếu thường với giá 25.000 đ/CP, chi phí phát hành 2% giá phát hành (bỏ qua phản hồi tài trợ).",
"p": [
[
"a",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
2460.0,
0.5
],
[
"b",
"Số vay ngắn hạn bổ sung",
2.5,
"triệu đồng",
1230.0,
0.5
],
[
"c",
"Số vốn cần huy động qua phát hành cổ phiếu",
2.5,
"triệu đồng",
1230.0,
0.5
],
[
"d",
"Số cổ phiếu cần phát hành (cổ phiếu)",
2.5,
"cổ phiếu",
50204.08,
251.0204
]
]
},
{
"n": 70,
"t": "Khấu hao theo % TSCĐ",
"s": "Công ty CP Xuất nhập khẩu Bảo An có doanh thu năm N 23.000 triệu đồng, TSCĐ ròng cuối năm N 5.600 triệu đồng; công ty hoạt động hết công suất nên tỷ lệ TSCĐ/doanh thu giữ nguyên. Năm N+1 doanh thu tăng 10%. Giá vốn hàng bán (chưa gồm khấu hao) 77% doanh thu; chi phí bán hàng và QLDN (chưa gồm khấu hao) 7% doanh thu; khấu hao tính bằng 12% TSCĐ ròng cuối năm; lãi vay 380 triệu đồng; thuế TNDN 20%; chi trả cổ tức 40% LNST.",
"p": [
[
"a",
"TSCĐ ròng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
6160.0,
0.5
],
[
"b",
"Chi phí khấu hao năm N+1",
2.5,
"triệu đồng",
739.2,
0.5
],
[
"c",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
2343.04,
1.0
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
1405.82,
1.0
]
]
},
{
"n": 71,
"t": "AFN theo công thức",
"s": "Công ty CP Thương mại Sao Việt có doanh thu năm N là 6.000 triệu đồng, dự kiến năm N+1 tăng 25%. Công ty đang hoạt động hết công suất; tài sản gắn với doanh thu bằng 70% doanh thu, nợ tự phát sinh bằng 15% doanh thu, lợi nhuận biên (LNST/doanh thu) 6%, tỷ lệ chi trả cổ tức 60%. Các thông số không đổi.",
"p": [
[
"a",
"Lượng tài sản cần tăng thêm năm N+1",
2.5,
"triệu đồng",
1050.0,
0.5
],
[
"b",
"Lượng nợ tự phát sinh tăng thêm",
2.5,
"triệu đồng",
225.0,
0.5
],
[
"c",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
180.0,
0.5
],
[
"d",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
645.0,
1.0
]
]
},
{
"n": 72,
"t": "Dự toán báo cáo KQKD",
"s": "Năm N, Công ty CP Thương mại dịch vụ Văn Hiến có doanh thu thuần 17.000 triệu đồng; giá vốn hàng bán bằng 71% doanh thu; chi phí bán hàng và chi phí quản lý doanh nghiệp bằng 9% doanh thu; chi phí lãi vay 500 triệu đồng. Năm N+1 doanh thu dự kiến tăng 15%; các tỷ lệ chi phí trên doanh thu giữ nguyên, lãi vay tạm giữ như năm N; thuế suất thuế TNDN 20%; tỷ lệ chi trả cổ tức 40% LNST. Lập dự toán báo cáo KQKD năm N+1.",
"p": [
[
"a",
"Lợi nhuận trước lãi vay và thuế (EBIT) năm N+1",
2.5,
"triệu đồng",
3910.0,
0.5
],
[
"b",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
2728.0,
0.5
],
[
"c",
"Cổ tức chi trả năm N+1",
2.5,
"triệu đồng",
1091.2,
0.5
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
1636.8,
0.5
]
]
},
{
"n": 73,
"t": "Dự toán BCĐKT và AFN",
"s": "Công ty CP Phân phối Tâm An (doanh thu năm N: 29.000 triệu đồng) có BCĐKT ngày 31/12/N (triệu đồng): tiền 1.450; phải thu khách hàng 4.060; hàng tồn kho 4.060; TSCĐ ròng 6.380; phải trả người bán 1.740; phải trả khác (lương, thuế) 870; vay ngắn hạn 2.800; nợ dài hạn 1.200; vốn góp chủ sở hữu 3.500; LN chưa phân phối 5.840. Năm N+1 doanh thu dự kiến tăng 20%; công ty hoạt động hết công suất, tài sản và nợ tự phát sinh tăng theo tỷ lệ doanh thu; vay và vốn góp giữ nguyên; lợi nhuận biên 5%, tỷ lệ chi trả cổ tức 40%.",
"p": [
[
"a",
"Tổng tài sản dự kiến cuối năm N+1",
2.5,
"triệu đồng",
19140.0,
1.0
],
[
"b",
"Tổng nợ tự phát sinh cuối năm N+1",
2.5,
"triệu đồng",
3132.0,
0.5
],
[
"c",
"LN chưa phân phối cuối năm N+1",
2.5,
"triệu đồng",
6884.0,
0.5
],
[
"d",
"Nhu cầu tài trợ tăng thêm (AFN)",
2.5,
"triệu đồng",
1624.0,
1.0
]
]
},
{
"n": 74,
"t": "Tăng trưởng tối đa không cần tài trợ ngoài",
"s": "Công ty CP Bán lẻ Hưng Việt có doanh thu năm N là 10.500 triệu đồng. Tài sản gắn với doanh thu bằng 40% doanh thu; nợ tự phát sinh bằng 11% doanh thu; lợi nhuận biên 8%; tỷ lệ chi trả cổ tức 50%. Công ty hoạt động hết công suất, các thông số không đổi.",
"p": [
[
"a",
"AFN nếu doanh thu năm N+1 tăng 15%",
3.33,
"triệu đồng",
-26.25,
1.0
],
[
"b",
"Tốc độ tăng trưởng doanh thu tối đa không cần tài trợ từ bên ngoài (%)",
3.33,
"%",
16.0,
0.05
],
[
"c",
"Doanh thu tối đa năm N+1 tương ứng",
3.34,
"triệu đồng",
12180.0,
2.0
]
]
},
{
"n": 75,
"t": "AFN khi còn công suất dư",
"s": "Công ty CP Xuất nhập khẩu Hải Phong có doanh thu năm N là 8.000 triệu đồng, TSCĐ ròng 4.100 triệu đồng nhưng mới sử dụng 85% công suất. Năm N+1 doanh thu dự kiến tăng 28%. Tài sản ngắn hạn bằng 34% doanh thu; nợ tự phát sinh bằng 14% doanh thu; lợi nhuận biên 4%; tỷ lệ chi trả cổ tức 50%. Khi vượt công suất, TSCĐ cần thêm theo tỷ lệ TSCĐ/doanh thu tối đa hiện có.",
"p": [
[
"a",
"Doanh thu tối đa với TSCĐ hiện có",
3.33,
"triệu đồng",
9411.76,
1.0
],
[
"b",
"TSCĐ cần đầu tư thêm năm N+1",
3.33,
"triệu đồng",
360.8,
1.0
],
[
"c",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
3.34,
"triệu đồng",
604.0,
2.0
]
]
},
{
"n": 76,
"t": "Phản hồi tài trợ",
"s": "Khi lập dự toán BCTC năm N+1, Công ty CP Thương mại Á Châu xác định AFN lần 1 là 310 triệu đồng và quyết định tài trợ toàn bộ bằng vay dài hạn với lãi suất 12%/năm (lãi tính đủ năm). Thuế suất thuế TNDN 20%, tỷ lệ chi trả cổ tức 40%. Xét hiệu ứng phản hồi tài trợ.",
"p": [
[
"a",
"Chi phí lãi vay tăng thêm do khoản vay mới",
2.5,
"triệu đồng",
37.2,
0.05
],
[
"b",
"LNST giảm đi",
2.5,
"triệu đồng",
29.76,
0.05
],
[
"c",
"Lợi nhuận để lại giảm đi (nhu cầu vay bổ sung vòng 2)",
2.5,
"triệu đồng",
17.86,
0.05
],
[
"d",
"Tổng nhu cầu vay khi lặp đến hội tụ",
2.5,
"triệu đồng",
328.95,
0.5
]
]
},
{
"n": 77,
"t": "Các yếu tố ảnh hưởng đến AFN",
"s": "Công ty CP Thương mại dịch vụ Minh Khang có doanh thu năm N 11.000 triệu đồng, dự kiến năm N+1 tăng 20%. Tài sản gắn với doanh thu 60% doanh thu, nợ tự phát sinh 13% doanh thu, lợi nhuận biên 3%, tỷ lệ chi trả cổ tức 60%; công ty hoạt động hết công suất. Mỗi ý b, c, d xét riêng một thay đổi, các thông số khác như ban đầu.",
"p": [
[
"a",
"AFN theo các thông số ban đầu",
2.5,
"triệu đồng",
875.6,
1.0
],
[
"b",
"AFN nếu lợi nhuận biên tăng thêm 2 điểm % (lên 5%)",
2.5,
"triệu đồng",
770.0,
1.0
],
[
"c",
"AFN nếu công ty không chia cổ tức",
2.5,
"triệu đồng",
638.0,
1.0
],
[
"d",
"AFN nếu nợ tự phát sinh tăng lên 15% doanh thu",
2.5,
"triệu đồng",
831.6,
1.0
]
]
},
{
"n": 78,
"t": "Phân tích thông số quá khứ",
"s": "Công ty CP Phân phối Hòa Phát Lộc có số liệu 2 năm gần nhất (triệu đồng): doanh thu năm N−1 8.500, năm N 9.000; hàng tồn kho cuối năm N−1 1.275, cuối năm N 1.170; phải thu khách hàng cuối năm N−1 1.020, cuối năm N 1.035. Năm N+1 doanh thu dự kiến tăng 20% so với năm N. Công ty dùng tỷ lệ % trên doanh thu BÌNH QUÂN 2 năm để dự toán.",
"p": [
[
"a",
"Tỷ lệ hàng tồn kho/doanh thu bình quân (%)",
2.5,
"%",
14.0,
0.05
],
[
"b",
"Hàng tồn kho dự kiến cuối năm N+1",
2.5,
"triệu đồng",
1512.0,
1.0
],
[
"c",
"Phải thu khách hàng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
1269.0,
1.0
],
[
"d",
"Vốn cần tăng thêm cho tồn kho và phải thu so với cuối năm N",
2.5,
"triệu đồng",
576.0,
2.0
]
]
},
{
"n": 79,
"t": "Bổ sung nguồn vốn",
"s": "Dự toán năm N+1 của Công ty CP Bán lẻ Quang Huy cho thấy: tài sản cần tăng 3.500 triệu đồng, nợ tự phát sinh tăng 300 triệu đồng, lợi nhuận để lại tăng 570 triệu đồng. Công ty tài trợ phần thiếu như sau: 50% bằng vay ngắn hạn, phần còn lại phát hành cổ phiếu thường với giá 35.000 đ/CP, chi phí phát hành 3% giá phát hành (bỏ qua phản hồi tài trợ).",
"p": [
[
"a",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
2630.0,
0.5
],
[
"b",
"Số vay ngắn hạn bổ sung",
2.5,
"triệu đồng",
1315.0,
0.5
],
[
"c",
"Số vốn cần huy động qua phát hành cổ phiếu",
2.5,
"triệu đồng",
1315.0,
0.5
],
[
"d",
"Số cổ phiếu cần phát hành (cổ phiếu)",
2.5,
"cổ phiếu",
38733.43,
193.66715
]
]
},
{
"n": 80,
"t": "Khấu hao theo % TSCĐ",
"s": "Công ty CP Xuất nhập khẩu Ngọc Phát có doanh thu năm N 30.000 triệu đồng, TSCĐ ròng cuối năm N 5.100 triệu đồng; công ty hoạt động hết công suất nên tỷ lệ TSCĐ/doanh thu giữ nguyên. Năm N+1 doanh thu tăng 20%. Giá vốn hàng bán (chưa gồm khấu hao) 74% doanh thu; chi phí bán hàng và QLDN (chưa gồm khấu hao) 10% doanh thu; khấu hao tính bằng 10% TSCĐ ròng cuối năm; lãi vay 220 triệu đồng; thuế TNDN 20%; chi trả cổ tức 30% LNST.",
"p": [
[
"a",
"TSCĐ ròng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
6120.0,
0.5
],
[
"b",
"Chi phí khấu hao năm N+1",
2.5,
"triệu đồng",
612.0,
0.5
],
[
"c",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
3942.4,
1.0
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
2759.68,
1.0
]
]
},
{
"n": 81,
"t": "AFN theo công thức",
"s": "Công ty CP Thương mại Hoàng Phát có doanh thu năm N là 17.000 triệu đồng, dự kiến năm N+1 tăng 30%. Công ty đang hoạt động hết công suất; tài sản gắn với doanh thu bằng 60% doanh thu, nợ tự phát sinh bằng 12% doanh thu, lợi nhuận biên (LNST/doanh thu) 6%, tỷ lệ chi trả cổ tức 30%. Các thông số không đổi.",
"p": [
[
"a",
"Lượng tài sản cần tăng thêm năm N+1",
2.5,
"triệu đồng",
3060.0,
0.5
],
[
"b",
"Lượng nợ tự phát sinh tăng thêm",
2.5,
"triệu đồng",
612.0,
0.5
],
[
"c",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
928.2,
0.5
],
[
"d",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
1519.8,
1.0
]
]
},
{
"n": 82,
"t": "Dự toán báo cáo KQKD",
"s": "Năm N, Công ty CP Thương mại dịch vụ Cao Nguyên có doanh thu thuần 9.000 triệu đồng; giá vốn hàng bán bằng 72% doanh thu; chi phí bán hàng và chi phí quản lý doanh nghiệp bằng 10% doanh thu; chi phí lãi vay 500 triệu đồng. Năm N+1 doanh thu dự kiến tăng 25%; các tỷ lệ chi phí trên doanh thu giữ nguyên, lãi vay tạm giữ như năm N; thuế suất thuế TNDN 20%; tỷ lệ chi trả cổ tức 40% LNST. Lập dự toán báo cáo KQKD năm N+1.",
"p": [
[
"a",
"Lợi nhuận trước lãi vay và thuế (EBIT) năm N+1",
2.5,
"triệu đồng",
2025.0,
0.5
],
[
"b",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
1220.0,
0.5
],
[
"c",
"Cổ tức chi trả năm N+1",
2.5,
"triệu đồng",
488.0,
0.5
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
732.0,
0.5
]
]
},
{
"n": 83,
"t": "Dự toán BCĐKT và AFN",
"s": "Công ty CP Phân phối Việt Phát (doanh thu năm N: 17.000 triệu đồng) có BCĐKT ngày 31/12/N (triệu đồng): tiền 510; phải thu khách hàng 2.720; hàng tồn kho 2.890; TSCĐ ròng 5.100; phải trả người bán 1.360; phải trả khác (lương, thuế) 170; vay ngắn hạn 2.100; nợ dài hạn 500; vốn góp chủ sở hữu 3.000; LN chưa phân phối 4.090. Năm N+1 doanh thu dự kiến tăng 20%; công ty hoạt động hết công suất, tài sản và nợ tự phát sinh tăng theo tỷ lệ doanh thu; vay và vốn góp giữ nguyên; lợi nhuận biên 6%, tỷ lệ chi trả cổ tức 30%.",
"p": [
[
"a",
"Tổng tài sản dự kiến cuối năm N+1",
2.5,
"triệu đồng",
13464.0,
1.0
],
[
"b",
"Tổng nợ tự phát sinh cuối năm N+1",
2.5,
"triệu đồng",
1836.0,
0.5
],
[
"c",
"LN chưa phân phối cuối năm N+1",
2.5,
"triệu đồng",
4946.8,
0.5
],
[
"d",
"Nhu cầu tài trợ tăng thêm (AFN)",
2.5,
"triệu đồng",
1081.2,
1.0
]
]
},
{
"n": 84,
"t": "Tăng trưởng tối đa không cần tài trợ ngoài",
"s": "Công ty CP Bán lẻ Sơn Thủy có doanh thu năm N là 10.500 triệu đồng. Tài sản gắn với doanh thu bằng 40% doanh thu; nợ tự phát sinh bằng 10% doanh thu; lợi nhuận biên 7%; tỷ lệ chi trả cổ tức 40%. Công ty hoạt động hết công suất, các thông số không đổi.",
"p": [
[
"a",
"AFN nếu doanh thu năm N+1 tăng 25%",
3.33,
"triệu đồng",
236.25,
1.0
],
[
"b",
"Tốc độ tăng trưởng doanh thu tối đa không cần tài trợ từ bên ngoài (%)",
3.33,
"%",
16.28,
0.05
],
[
"c",
"Doanh thu tối đa năm N+1 tương ứng",
3.34,
"triệu đồng",
12209.3,
2.0
]
]
},
{
"n": 85,
"t": "AFN khi còn công suất dư",
"s": "Công ty CP Xuất nhập khẩu Phương Nam có doanh thu năm N là 19.000 triệu đồng, TSCĐ ròng 5.500 triệu đồng nhưng mới sử dụng 80% công suất. Năm N+1 doanh thu dự kiến tăng 35%. Tài sản ngắn hạn bằng 39% doanh thu; nợ tự phát sinh bằng 13% doanh thu; lợi nhuận biên 5%; tỷ lệ chi trả cổ tức 30%. Khi vượt công suất, TSCĐ cần thêm theo tỷ lệ TSCĐ/doanh thu tối đa hiện có.",
"p": [
[
"a",
"Doanh thu tối đa với TSCĐ hiện có",
3.33,
"triệu đồng",
23750.0,
1.0
],
[
"b",
"TSCĐ cần đầu tư thêm năm N+1",
3.33,
"triệu đồng",
440.0,
1.0
],
[
"c",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
3.34,
"triệu đồng",
1271.25,
2.0
]
]
},
{
"n": 86,
"t": "Phản hồi tài trợ",
"s": "Khi lập dự toán BCTC năm N+1, Công ty CP Thương mại Kim Hoàn xác định AFN lần 1 là 1.950 triệu đồng và quyết định tài trợ toàn bộ bằng vay dài hạn với lãi suất 12%/năm (lãi tính đủ năm). Thuế suất thuế TNDN 20%, tỷ lệ chi trả cổ tức 50%. Xét hiệu ứng phản hồi tài trợ.",
"p": [
[
"a",
"Chi phí lãi vay tăng thêm do khoản vay mới",
2.5,
"triệu đồng",
234.0,
0.05
],
[
"b",
"LNST giảm đi",
2.5,
"triệu đồng",
187.2,
0.05
],
[
"c",
"Lợi nhuận để lại giảm đi (nhu cầu vay bổ sung vòng 2)",
2.5,
"triệu đồng",
93.6,
0.05
],
[
"d",
"Tổng nhu cầu vay khi lặp đến hội tụ",
2.5,
"triệu đồng",
2048.32,
0.5
]
]
},
{
"n": 87,
"t": "Các yếu tố ảnh hưởng đến AFN",
"s": "Công ty CP Thương mại dịch vụ Hồng Lam có doanh thu năm N 15.000 triệu đồng, dự kiến năm N+1 tăng 20%. Tài sản gắn với doanh thu 70% doanh thu, nợ tự phát sinh 12% doanh thu, lợi nhuận biên 4%, tỷ lệ chi trả cổ tức 40%; công ty hoạt động hết công suất. Mỗi ý b, c, d xét riêng một thay đổi, các thông số khác như ban đầu.",
"p": [
[
"a",
"AFN theo các thông số ban đầu",
2.5,
"triệu đồng",
1308.0,
1.0
],
[
"b",
"AFN nếu lợi nhuận biên tăng thêm 2 điểm % (lên 6%)",
2.5,
"triệu đồng",
1092.0,
1.0
],
[
"c",
"AFN nếu công ty không chia cổ tức",
2.5,
"triệu đồng",
1020.0,
1.0
],
[
"d",
"AFN nếu nợ tự phát sinh tăng lên 15% doanh thu",
2.5,
"triệu đồng",
1218.0,
1.0
]
]
},
{
"n": 88,
"t": "Phân tích thông số quá khứ",
"s": "Công ty CP Phân phối Hà Long có số liệu 2 năm gần nhất (triệu đồng): doanh thu năm N−1 18.500, năm N 20.500; hàng tồn kho cuối năm N−1 3.515, cuối năm N 3.587,5; phải thu khách hàng cuối năm N−1 2.590, cuối năm N 3.075. Năm N+1 doanh thu dự kiến tăng 20% so với năm N. Công ty dùng tỷ lệ % trên doanh thu BÌNH QUÂN 2 năm để dự toán.",
"p": [
[
"a",
"Tỷ lệ hàng tồn kho/doanh thu bình quân (%)",
2.5,
"%",
18.25,
0.05
],
[
"b",
"Hàng tồn kho dự kiến cuối năm N+1",
2.5,
"triệu đồng",
4489.5,
1.0
],
[
"c",
"Phải thu khách hàng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
3567.0,
1.0
],
[
"d",
"Vốn cần tăng thêm cho tồn kho và phải thu so với cuối năm N",
2.5,
"triệu đồng",
1394.0,
2.0
]
]
},
{
"n": 89,
"t": "Bổ sung nguồn vốn",
"s": "Dự toán năm N+1 của Công ty CP Bán lẻ Thiên Ân cho thấy: tài sản cần tăng 3.000 triệu đồng, nợ tự phát sinh tăng 610 triệu đồng, lợi nhuận để lại tăng 440 triệu đồng. Công ty tài trợ phần thiếu như sau: 50% bằng vay ngắn hạn, phần còn lại phát hành cổ phiếu thường với giá 35.000 đ/CP, chi phí phát hành 4% giá phát hành (bỏ qua phản hồi tài trợ).",
"p": [
[
"a",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
1950.0,
0.5
],
[
"b",
"Số vay ngắn hạn bổ sung",
2.5,
"triệu đồng",
975.0,
0.5
],
[
"c",
"Số vốn cần huy động qua phát hành cổ phiếu",
2.5,
"triệu đồng",
975.0,
0.5
],
[
"d",
"Số cổ phiếu cần phát hành (cổ phiếu)",
2.5,
"cổ phiếu",
29017.86,
145.0893
]
]
},
{
"n": 90,
"t": "Khấu hao theo % TSCĐ",
"s": "Công ty CP Xuất nhập khẩu Yên Phú có doanh thu năm N 16.000 triệu đồng, TSCĐ ròng cuối năm N 8.500 triệu đồng; công ty hoạt động hết công suất nên tỷ lệ TSCĐ/doanh thu giữ nguyên. Năm N+1 doanh thu tăng 10%. Giá vốn hàng bán (chưa gồm khấu hao) 78% doanh thu; chi phí bán hàng và QLDN (chưa gồm khấu hao) 7% doanh thu; khấu hao tính bằng 10% TSCĐ ròng cuối năm; lãi vay 480 triệu đồng; thuế TNDN 20%; chi trả cổ tức 50% LNST.",
"p": [
[
"a",
"TSCĐ ròng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
9350.0,
0.5
],
[
"b",
"Chi phí khấu hao năm N+1",
2.5,
"triệu đồng",
935.0,
0.5
],
[
"c",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
980.0,
1.0
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
490.0,
1.0
]
]
},
{
"n": 91,
"t": "AFN theo công thức",
"s": "Công ty CP Thương mại Lộc Thịnh có doanh thu năm N là 18.500 triệu đồng, dự kiến năm N+1 tăng 20%. Công ty đang hoạt động hết công suất; tài sản gắn với doanh thu bằng 70% doanh thu, nợ tự phát sinh bằng 8% doanh thu, lợi nhuận biên (LNST/doanh thu) 4%, tỷ lệ chi trả cổ tức 50%. Các thông số không đổi.",
"p": [
[
"a",
"Lượng tài sản cần tăng thêm năm N+1",
2.5,
"triệu đồng",
2590.0,
0.5
],
[
"b",
"Lượng nợ tự phát sinh tăng thêm",
2.5,
"triệu đồng",
296.0,
0.5
],
[
"c",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
444.0,
0.5
],
[
"d",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
1850.0,
1.0
]
]
},
{
"n": 92,
"t": "Dự toán báo cáo KQKD",
"s": "Năm N, Công ty CP Thương mại dịch vụ Bắc Việt có doanh thu thuần 25.000 triệu đồng; giá vốn hàng bán bằng 73% doanh thu; chi phí bán hàng và chi phí quản lý doanh nghiệp bằng 10% doanh thu; chi phí lãi vay 160 triệu đồng. Năm N+1 doanh thu dự kiến tăng 12%; các tỷ lệ chi phí trên doanh thu giữ nguyên, lãi vay tạm giữ như năm N; thuế suất thuế TNDN 20%; tỷ lệ chi trả cổ tức 50% LNST. Lập dự toán báo cáo KQKD năm N+1.",
"p": [
[
"a",
"Lợi nhuận trước lãi vay và thuế (EBIT) năm N+1",
2.5,
"triệu đồng",
4760.0,
0.5
],
[
"b",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
3680.0,
0.5
],
[
"c",
"Cổ tức chi trả năm N+1",
2.5,
"triệu đồng",
1840.0,
0.5
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
1840.0,
0.5
]
]
},
{
"n": 93,
"t": "Dự toán BCĐKT và AFN",
"s": "Công ty CP Phân phối Xuân Lộc (doanh thu năm N: 20.000 triệu đồng) có BCĐKT ngày 31/12/N (triệu đồng): tiền 400; phải thu khách hàng 2.800; hàng tồn kho 2.800; TSCĐ ròng 6.200; phải trả người bán 1.600; phải trả khác (lương, thuế) 200; vay ngắn hạn 1.400; nợ dài hạn 2.300; vốn góp chủ sở hữu 4.000; LN chưa phân phối 2.700. Năm N+1 doanh thu dự kiến tăng 20%; công ty hoạt động hết công suất, tài sản và nợ tự phát sinh tăng theo tỷ lệ doanh thu; vay và vốn góp giữ nguyên; lợi nhuận biên 6%, tỷ lệ chi trả cổ tức 30%.",
"p": [
[
"a",
"Tổng tài sản dự kiến cuối năm N+1",
2.5,
"triệu đồng",
14640.0,
1.0
],
[
"b",
"Tổng nợ tự phát sinh cuối năm N+1",
2.5,
"triệu đồng",
2160.0,
0.5
],
[
"c",
"LN chưa phân phối cuối năm N+1",
2.5,
"triệu đồng",
3708.0,
0.5
],
[
"d",
"Nhu cầu tài trợ tăng thêm (AFN)",
2.5,
"triệu đồng",
1072.0,
1.0
]
]
},
{
"n": 94,
"t": "Tăng trưởng tối đa không cần tài trợ ngoài",
"s": "Công ty CP Bán lẻ Đông Phong có doanh thu năm N là 10.500 triệu đồng. Tài sản gắn với doanh thu bằng 40% doanh thu; nợ tự phát sinh bằng 9% doanh thu; lợi nhuận biên 8%; tỷ lệ chi trả cổ tức 40%. Công ty hoạt động hết công suất, các thông số không đổi.",
"p": [
[
"a",
"AFN nếu doanh thu năm N+1 tăng 15%",
3.33,
"triệu đồng",
-91.35,
1.0
],
[
"b",
"Tốc độ tăng trưởng doanh thu tối đa không cần tài trợ từ bên ngoài (%)",
3.33,
"%",
18.32,
0.05
],
[
"c",
"Doanh thu tối đa năm N+1 tương ứng",
3.34,
"triệu đồng",
12423.66,
2.0
]
]
},
{
"n": 95,
"t": "AFN khi còn công suất dư",
"s": "Công ty CP Xuất nhập khẩu Trí Đức có doanh thu năm N là 23.000 triệu đồng, TSCĐ ròng 6.100 triệu đồng nhưng mới sử dụng 80% công suất. Năm N+1 doanh thu dự kiến tăng 33%. Tài sản ngắn hạn bằng 35% doanh thu; nợ tự phát sinh bằng 13% doanh thu; lợi nhuận biên 5%; tỷ lệ chi trả cổ tức 40%. Khi vượt công suất, TSCĐ cần thêm theo tỷ lệ TSCĐ/doanh thu tối đa hiện có.",
"p": [
[
"a",
"Doanh thu tối đa với TSCĐ hiện có",
3.33,
"triệu đồng",
28750.0,
1.0
],
[
"b",
"TSCĐ cần đầu tư thêm năm N+1",
3.33,
"triệu đồng",
390.4,
1.0
],
[
"c",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
3.34,
"triệu đồng",
1142.5,
2.0
]
]
},
{
"n": 96,
"t": "Phản hồi tài trợ",
"s": "Khi lập dự toán BCTC năm N+1, Công ty CP Thương mại Khôi Nguyên xác định AFN lần 1 là 1.800 triệu đồng và quyết định tài trợ toàn bộ bằng vay dài hạn với lãi suất 12%/năm (lãi tính đủ năm). Thuế suất thuế TNDN 20%, tỷ lệ chi trả cổ tức 60%. Xét hiệu ứng phản hồi tài trợ.",
"p": [
[
"a",
"Chi phí lãi vay tăng thêm do khoản vay mới",
2.5,
"triệu đồng",
216.0,
0.05
],
[
"b",
"LNST giảm đi",
2.5,
"triệu đồng",
172.8,
0.05
],
[
"c",
"Lợi nhuận để lại giảm đi (nhu cầu vay bổ sung vòng 2)",
2.5,
"triệu đồng",
69.12,
0.05
],
[
"d",
"Tổng nhu cầu vay khi lặp đến hội tụ",
2.5,
"triệu đồng",
1871.88,
0.5
]
]
},
{
"n": 97,
"t": "Các yếu tố ảnh hưởng đến AFN",
"s": "Công ty CP Thương mại dịch vụ Nam Hải có doanh thu năm N 15.000 triệu đồng, dự kiến năm N+1 tăng 20%. Tài sản gắn với doanh thu 60% doanh thu, nợ tự phát sinh 10% doanh thu, lợi nhuận biên 4%, tỷ lệ chi trả cổ tức 50%; công ty hoạt động hết công suất. Mỗi ý b, c, d xét riêng một thay đổi, các thông số khác như ban đầu.",
"p": [
[
"a",
"AFN theo các thông số ban đầu",
2.5,
"triệu đồng",
1140.0,
1.0
],
[
"b",
"AFN nếu lợi nhuận biên tăng thêm 2 điểm % (lên 6%)",
2.5,
"triệu đồng",
960.0,
1.0
],
[
"c",
"AFN nếu công ty không chia cổ tức",
2.5,
"triệu đồng",
780.0,
1.0
],
[
"d",
"AFN nếu nợ tự phát sinh tăng lên 12% doanh thu",
2.5,
"triệu đồng",
1080.0,
1.0
]
]
},
{
"n": 98,
"t": "Phân tích thông số quá khứ",
"s": "Công ty CP Phân phối Sơn Long có số liệu 2 năm gần nhất (triệu đồng): doanh thu năm N−1 16.500, năm N 19.200; hàng tồn kho cuối năm N−1 3.630, cuối năm N 4.512; phải thu khách hàng cuối năm N−1 2.805, cuối năm N 3.360. Năm N+1 doanh thu dự kiến tăng 20% so với năm N. Công ty dùng tỷ lệ % trên doanh thu BÌNH QUÂN 2 năm để dự toán.",
"p": [
[
"a",
"Tỷ lệ hàng tồn kho/doanh thu bình quân (%)",
2.5,
"%",
22.75,
0.05
],
[
"b",
"Hàng tồn kho dự kiến cuối năm N+1",
2.5,
"triệu đồng",
5241.6,
1.0
],
[
"c",
"Phải thu khách hàng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
3974.4,
1.0
],
[
"d",
"Vốn cần tăng thêm cho tồn kho và phải thu so với cuối năm N",
2.5,
"triệu đồng",
1344.0,
2.0
]
]
},
{
"n": 99,
"t": "Bổ sung nguồn vốn",
"s": "Dự toán năm N+1 của Công ty CP Bán lẻ Minh Đức cho thấy: tài sản cần tăng 3.200 triệu đồng, nợ tự phát sinh tăng 510 triệu đồng, lợi nhuận để lại tăng 960 triệu đồng. Công ty tài trợ phần thiếu như sau: 30% bằng vay ngắn hạn, phần còn lại phát hành cổ phiếu thường với giá 25.000 đ/CP, chi phí phát hành 2% giá phát hành (bỏ qua phản hồi tài trợ).",
"p": [
[
"a",
"Nhu cầu tài trợ từ bên ngoài (AFN)",
2.5,
"triệu đồng",
1730.0,
0.5
],
[
"b",
"Số vay ngắn hạn bổ sung",
2.5,
"triệu đồng",
519.0,
0.5
],
[
"c",
"Số vốn cần huy động qua phát hành cổ phiếu",
2.5,
"triệu đồng",
1211.0,
0.5
],
[
"d",
"Số cổ phiếu cần phát hành (cổ phiếu)",
2.5,
"cổ phiếu",
49428.57,
247.14285
]
]
},
{
"n": 100,
"t": "Khấu hao theo % TSCĐ",
"s": "Công ty CP Xuất nhập khẩu Tân Việt có doanh thu năm N 27.000 triệu đồng, TSCĐ ròng cuối năm N 5.400 triệu đồng; công ty hoạt động hết công suất nên tỷ lệ TSCĐ/doanh thu giữ nguyên. Năm N+1 doanh thu tăng 20%. Giá vốn hàng bán (chưa gồm khấu hao) 72% doanh thu; chi phí bán hàng và QLDN (chưa gồm khấu hao) 8% doanh thu; khấu hao tính bằng 12% TSCĐ ròng cuối năm; lãi vay 420 triệu đồng; thuế TNDN 20%; chi trả cổ tức 40% LNST.",
"p": [
[
"a",
"TSCĐ ròng dự kiến cuối năm N+1",
2.5,
"triệu đồng",
6480.0,
0.5
],
[
"b",
"Chi phí khấu hao năm N+1",
2.5,
"triệu đồng",
777.6,
0.5
],
[
"c",
"Lợi nhuận sau thuế năm N+1",
2.5,
"triệu đồng",
4225.92,
1.0
],
[
"d",
"Lợi nhuận để lại tăng thêm năm N+1",
2.5,
"triệu đồng",
2535.55,
1.0
]
]
}
];
