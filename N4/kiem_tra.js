// Bài N4 - tự kiểm.  Chạy trong thư mục N4:  node kiem_tra.js
// Kiểm tệp khác:  node kiem_tra.js duong/dan/script.js
'use strict';
const path = require('path');
let K;
try { K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js')); } catch (e) {
  console.log('Không thấy cong_cu/kiem.js. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const tep = K.tepBaiLam(__dirname, path.join('starter', 'script.js'));
const k = K.taoBaiKiem('N4', 'Hàm soát yêu cầu theo khung bốn phần - kiểm ' + path.basename(tep));
K.kiemMaNen(k, K.docTep(tep), '4b6773ea028fd56e');
const { mod, loi } = K.napModule(tep);
if (!k.muc('Tệp chạy được và xuất hàm reviewRequest', mod && typeof mod.reviewRequest === 'function',
  loi ? K.tenLoi(loi) : 'module.exports chưa có reviewRequest.')) { k.ketLuan(); return; }

const P = ['Mục tiêu', 'Bối cảnh', 'Ràng buộc', 'Tiêu chí hoàn thành'];
const du = (o = {}) => [
  `Mục tiêu: ${o.mt ?? 'Thêm phần "Việc chưa giao" vào cuối báo cáo, để chiều thứ Sáu chị Linh giao việc trong buổi họp.'}`,
  `Bối cảnh: ${o.bc ?? 'Chị Linh dán báo cáo vào bảng tính; bảng tính đọc dòng Quá hạn.'}`,
  `Ràng buộc: ${o.rb ?? 'Chỉ sửa src/report.js, không sửa test.'}`,
  `Tiêu chí hoàn thành: ${o.tc ?? 'npm test ra # fail 0; node src/app.js 2026-12-11 có dòng "- Cập nhật thư viện · 10/12".'}`,
].join('\n');
const ket = (missing, weak) => ({ missing, weak, ready: missing.length === 0 && weak.length === 0 });
const ca = [
  ['Yêu cầu theo khung của Lesson 02 (framedRequest): đủ, đạt', mod.framedRequest, ket([], [])],
  ['Đoạn ba câu của Nam (draftRequest): không có nhãn nào', mod.draftRequest, ket(P, [])],
  ['Một dòng "Ràng buộc: Đừng sửa linh tinh."', 'Ràng buộc: Đừng sửa linh tinh.', ket(['Mục tiêu', 'Bối cảnh', 'Tiêu chí hoàn thành'], ['Ràng buộc'])],
  ['Đủ bốn phần, ngắn gọn trên bốn dòng', du(), ket([], [])],
  ['Mục tiêu không có lý do', du({ mt: 'Thêm phần "Việc chưa giao" vào cuối báo cáo.' }), ket([], ['Mục tiêu'])],
  ['Mục tiêu bắt đầu bằng "Để" viết hoa', du({ mt: 'Để chị Linh giao việc trong buổi họp, thêm phần "Việc chưa giao".' }), ket([], [])],
  ['Từ "để" đứng sát dấu ngoặc: "(để họp thứ Sáu)"', du({ mt: 'Thêm phần "Việc chưa giao" (để họp thứ Sáu).' }), ket([], [])],
  ['Mục tiêu có chữ "Đề" (khác "để") vẫn chưa có lý do', du({ mt: 'Đề nghị thêm phần "Việc chưa giao" vào báo cáo.' }), ket([], ['Mục tiêu'])],
  ['Ràng buộc không gọi tên tệp nào', du({ rb: 'Không đổi những gì đang chạy đúng.' }), ket([], ['Ràng buộc'])],
  ['Ràng buộc có tên tệp nhưng vẫn dặn "cẩn thận"', du({ rb: 'Chỉ sửa src/report.js, nhớ cẩn thận với package.json.' }), ket([], ['Ràng buộc'])],
  ['Tiêu chí chỉ là câu mô tả', du({ tc: 'Báo cáo hiện các việc chưa giao, đúng ý chị Linh.' }), ket([], ['Tiêu chí hoàn thành'])],
  ['Tiêu chí viết ở các dòng sau nhãn', du({ tc: '\n- npm test: # fail 0\n- git status --short test/: không in gì' }), ket([], [])],
  ['Nhãn có mà không có chữ nào ("Bối cảnh:" trống)', du({ bc: '' }), ket(['Bối cảnh'], [])],
  ['Nhãn có khoảng trắng ở đầu dòng, xuống dòng kiểu Windows', du().split('\n').map(d => '  ' + d).join('\r\n'), ket([], [])],
  ['Chữ "Ràng buộc:" giữa dòng không phải nhãn', du({ tc: 'npm test ra # fail 0 (Ràng buộc: không sửa test).' }).split('\n').filter(d => !d.startsWith('Ràng buộc:')).join('\n'),
    ket(['Ràng buộc'], [])],
];
for (const [ten, text, mong] of ca) {
  const r = K.goi(mod.reviewRequest, text);
  const thuc = r.kq && { missing: r.kq.missing, weak: r.kq.weak, ready: r.kq.ready };
  k.muc(ten, !r.loi && JSON.stringify(thuc) === JSON.stringify(mong), r.loi ? K.tenLoi(r.loi) : `Mong đợi ${JSON.stringify(mong)}\nThực tế  ${JSON.stringify(thuc)}`);
}
k.ketLuan();
