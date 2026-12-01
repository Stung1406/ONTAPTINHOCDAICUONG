// Gộp các file giải thích topicN.json thành js/explanations.js
// Chạy: node tools/build-explanations.js <thư-mục-chứa-topicN.json>
const fs = require('fs');
const path = require('path');
const dir = process.argv[2] || path.join(__dirname, 'explanations');
const out = path.join(__dirname, '..', 'js', 'explanations.js');
const map = {};
let total = 0;
for (let t = 0; ; t++) {
  const f = path.join(dir, `topic${t}.json`);
  if (!fs.existsSync(f)) break;
  const arr = JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''));
  arr.forEach((s, i) => { map[`${t}-${i}`] = s; total++; });
}
fs.writeFileSync(out, '// Giải thích đáp án — khóa "chuyênđề-câu" (bắt đầu từ 0)\nwindow.QUIZ_EXPLAIN = ' + JSON.stringify(map, null, 1) + ';\n', 'utf8');
console.log('Đã tạo', out, '-', total, 'lời giải thích');
