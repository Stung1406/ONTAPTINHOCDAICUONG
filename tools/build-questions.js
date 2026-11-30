// Chuyển file Markdown ngân hàng câu hỏi thành js/questions.js
// Chạy: node tools/build-questions.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = path.join(root, 'ng_n_h_ng_c_u_h_i_tr_c_nghi_m_tin_h_c_i_c_ng_c_p_n.md');
const out = path.join(root, 'js', 'questions.js');

const lines = fs.readFileSync(src, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/);
const topics = [];
let topic = null, q = null;

function pushQ() {
  if (q && topic) {
    q.question = q.question.trim();
    if (q.note) q.note = q.note.trim();
    topic.questions.push(q);
  }
  q = null;
}

for (const raw of lines) {
  const line = raw.trim();
  let m;
  if ((m = line.match(/^##\s+(.*)$/))) {
    pushQ();
    let title = m[1].replace(/^CHUYÊN ĐỀ\s*\d+\s*:\s*/i, '').trim().toLocaleLowerCase('vi');
    title = title.charAt(0).toLocaleUpperCase('vi') + title.slice(1);
    title = title.replace(/excel/g, 'Excel').replace(/windows/g, 'Windows').replace(/microsoft word/g, 'Microsoft Word')
      .replace(/text functions/g, 'Text Functions').replace(/chương (\d+) - (.)/gi, (_, n, c) => `Chương ${n} - ${c.toLocaleUpperCase('vi')}`);
    topic = { title, questions: [] };
    topics.push(topic);
  } else if ((m = line.match(/^\*\*Câu\s*(\d+)\s*:?\*\*\s*:?\s*(.*)$/))) {
    pushQ();
    q = { question: m[2], options: [], answer: -1, note: '' };
  } else if (q && (m = line.match(/^(\*)?([A-D])\.\s*(.*)$/))) {
    if (m[1]) q.answer = q.options.length;
    q.options.push(m[3]);
  } else if (q && /^\*\(.*\)\*$/.test(line)) {
    q.note += line.replace(/^\*\(/, '').replace(/\)\*$/, '').replace(/\)\.?$/, '') + ' ';
  } else if (q && line && line !== '---' && !line.startsWith('#') && q.options.length === 0) {
    q.question += '\n' + line;
  }
}
pushQ();

let total = 0;
for (const t of topics) for (const x of t.questions) {
  total++;
  if (x.answer < 0 || x.options.length < 2) console.warn('Câu lỗi:', t.title, x.question.slice(0, 60));
}
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, '// File tự sinh từ tools/build-questions.js\nwindow.QUIZ_DATA = ' + JSON.stringify(topics, null, 1) + ';\n', 'utf8');
console.log('Đã tạo', out, '-', topics.length, 'chuyên đề,', total, 'câu hỏi');
