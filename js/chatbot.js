/* ===== Trợ lý ảo =====
   - Để AI_ENDPOINT trống: trợ lý chạy offline (từ khóa + giải thích lỗi).
   - Điền địa chỉ Cloudflare Worker (xem thư mục ai-proxy/) để dùng AI thật.
   KHÔNG BAO GIỜ đặt API key trong file này – ai cũng xem được mã nguồn. */
const AI_ENDPOINT = '';

const chatLog = $('#chatLog');

function addMsg(who, text, lessonId) {
  const m = el('div', 'msg ' + who);
  m.append(el('div', '', text));
  if (lessonId) {
    const b = el('button', 'btn small', '📖 Mở bài giảng liên quan');
    b.onclick = () => openLesson(lessonId);
    m.append(b);
  }
  chatLog.append(m);
  chatLog.scrollTop = chatLog.scrollHeight;
  return m;
}

function offlineReply(message, ctx) {
  const errText = (ctx && ctx.error) || '';
  const all = message + ' ' + errText;
  const found = /(\w+error)/i.exec(all);
  if (found) {
    const h = ERROR_HELP[found[1].toLowerCase()];
    if (h) return { text: 'Lỗi ' + found[1] + ': ' + h + '\n\nMẹo: đọc dòng CUỐI của thông báo lỗi trước, rồi nhìn số dòng ("line N") để biết sửa ở đâu.' };
  }
  if (ctx && ctx.code) {
    return { text: 'Code của bạn chưa báo lỗi cú pháp. Hãy bấm "Chấm bài", xem test nào sai và so sánh kết quả của bạn với kết quả mong đợi. Thêm print() vào từng bước để kiểm tra giá trị biến nhé. Mình sẽ không đưa đáp án luôn – bạn thử trước đã!' };
  }
  const text = message.toLowerCase();
  let best = null, score = 0;
  FAQ.forEach(f => {
    const s = f.keys.filter(k => text.includes(k)).length;
    if (s > score) { score = s; best = f; }
  });
  if (best) return { text: best.answer, lessonId: best.lesson };
  return { text: 'Mình chưa hiểu rõ câu hỏi. Bạn thử hỏi về: biến, vòng lặp, hàm, list, hoặc dán thông báo lỗi (ví dụ NameError) để mình giải thích nhé.' };
}

async function askAssistant(message, ctx) {
  showTab('assistant');
  addMsg('user', message);
  const wait = addMsg('bot', '…');
  let r = null;
  if (AI_ENDPOINT) {
    try {
      const res = await fetch(AI_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, code: (ctx && ctx.code) || '', error: (ctx && ctx.error) || '' })
      });
      const d = await res.json();
      if (d.reply) r = { text: d.reply };
    } catch (e) { /* lỗi mạng: chuyển sang chế độ offline */ }
  }
  if (!r) r = offlineReply(message, ctx);
  wait.remove();
  addMsg('bot', r.text, r.lessonId);
}

$('#chatForm').onsubmit = e => {
  e.preventDefault();
  const input = $('#chatInput');
  const m = input.value.trim();
  if (!m) return;
  input.value = '';
  askAssistant(m);
};

addMsg('bot', 'Xin chào! Mình là trợ lý Python. Bạn có thể hỏi khái niệm (biến, vòng lặp, hàm…) hoặc dán thông báo lỗi để mình giải thích. Trong mục Thực hành, bấm "🤖 Hỏi trợ lý" để mình xem code của bạn.');
