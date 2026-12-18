// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Hai yêu cầu của Nam ở Lesson 02 (minh họa), để chạy thử: node script.js
const draftRequest = `Thêm phần việc sắp đến hạn vào báo cáo tuần, để chiều thứ Sáu
chị Linh nhắc người phụ trách trước khi trễ.
Chỉ tính việc chưa xong, hạn từ thứ Bảy đến hết thứ Hai.
Mỗi dòng ghi tên việc, người phụ trách và ngày hạn.`;
const framedRequest = `Mục tiêu: Thêm phần "Sắp đến hạn" vào báo cáo tuần, để chiều thứ Sáu
chị Linh nhắc người phụ trách trước khi trễ. Chỉ tính việc chưa xong,
hạn từ thứ Bảy 12/12 đến hết thứ Hai 14/12; mỗi dòng: tên việc ·
người phụ trách · ngày hạn.
Bối cảnh: Báo cáo do src/report.js tạo. Chị Linh dán báo cáo vào bảng
tính; bảng tính đọc số sau dấu hai chấm ở các dòng Tổng số việc,
Đã xong, Quá hạn.
Ràng buộc: Chỉ sửa src/report.js. Giữ nguyên bốn dòng đầu (bảng tính
đọc chúng). Không sửa test/report.test.js, không cài thêm gói.
Tiêu chí hoàn thành:
- node src/app.js 2026-12-11: phần "Sắp đến hạn" đúng một dòng
  "- Chuẩn bị demo · Bình · 14/12"; bốn dòng đầu vẫn là "Báo cáo tuần
  đến 11/12/2026", "Tổng số việc: 7", "Đã xong: 1", "Quá hạn: 4".
- npm test: # pass 4, # fail 0.
- git status --short test/: không in gì.`;
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: N4. Soát yêu cầu theo khung bốn phần =====
// reviewRequest(text)
//   Đầu vào: text - đoạn yêu cầu, mỗi phần bắt đầu bằng nhãn ở đầu dòng ("Mục tiêu:", "Bối cảnh:", ...).
//   Đầu ra:  { missing, weak, ready } theo quy tắc trong đề.
const SECTIONS = ['Mục tiêu', 'Bối cảnh', 'Ràng buộc', 'Tiêu chí hoàn thành'];

function parseSections(text) {
  const parts = {};
  if (typeof text !== 'string') {
    return parts;
  }
  const lines = text.split(/\r?\n/);
  let currentLabel = null;
  for (const line of lines) {
    const trimmed = line.trimStart();
    const label = SECTIONS.find((name) => trimmed.startsWith(name + ':'));
    if (label) {
      currentLabel = label;
      if (!parts[currentLabel]) {
        parts[currentLabel] = [];
      }
      parts[currentLabel].push(trimmed.slice(label.length + 1));
    } else if (currentLabel) {
      parts[currentLabel].push(line);
    }
  }
  return parts;
}

function isWeakSection(label, content) {
  const normalized = content.normalize('NFC');
  if (label === 'Mục tiêu') {
    return !/(?<![\p{L}\p{N}_])để(?![\p{L}\p{N}_])/iu.test(normalized);
  }
  if (label === 'Ràng buộc') {
    const hasFile = /[\p{L}\p{N}_-]+(?:\.[\p{L}\p{N}_-]+)*\.(?:js|json)(?![\p{L}\p{N}_])/iu.test(normalized);
    const hasVague = /(?<![\p{L}\p{N}_])(?:linh tinh|cẩn thận|cho đẹp)(?![\p{L}\p{N}_])/iu.test(normalized);
    return !hasFile || hasVague;
  }
  if (label === 'Tiêu chí hoàn thành') {
    return !/(?:^|[^\w-])(?:node|npm|git)[ \t]+\S/.test(normalized);
  }
  return false;
}

function reviewRequest(text) {
  const parts = parseSections(text);
  const missing = [];
  const weak = [];

  for (const label of SECTIONS) {
    if (!parts[label]) {
      missing.push(label);
      continue;
    }
    const content = parts[label].join('\n');
    if (content.trim().length === 0) {
      missing.push(label);
      continue;
    }
    if (isWeakSection(label, content)) {
      weak.push(label);
    }
  }

  return {
    missing,
    weak,
    ready: missing.length === 0 && weak.length === 0,
  };
}

module.exports = { draftRequest, framedRequest, reviewRequest };

if (require.main === module) {
  console.log(reviewRequest(draftRequest));
  console.log(reviewRequest(framedRequest));
}
