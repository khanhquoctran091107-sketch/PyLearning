// Cloudflare Worker: lớp trung gian giữ API key bí mật.
// Biến môi trường cần đặt trong Cloudflare (Settings → Variables, dạng Secret):
//   ANTHROPIC_API_KEY  = khóa API của bạn
//   ALLOWED_ORIGIN     = https://<tên-tài-khoản>.github.io   (chỉ cho phép trang của bạn gọi)

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });

    let body;
    try { body = await request.json(); } catch (e) { return new Response('Bad request', { status: 400, headers: cors }); }
    const message = String(body.message || '').slice(0, 2000);
    const code = String(body.code || '').slice(0, 4000);
    const error = String(body.error || '').slice(0, 2000);

    const system =
      'Bạn là trợ lý dạy Python cho học sinh, sinh viên Việt Nam. Trả lời bằng tiếng Việt, ngắn gọn, dễ hiểu. ' +
      'Khi giải thích lỗi: nói lỗi nghĩa là gì, chỉ ra vị trí nghi ngờ và gợi ý hướng sửa từng bước. ' +
      'Với bài tập, KHÔNG đưa luôn đáp án hoàn chỉnh; hãy gợi ý để người học tự làm.';

    let user = message;
    if (code) user += '\n\nCode của người học:\n' + code;
    if (error) user += '\n\nThông báo lỗi:\n' + error;

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-5-5',
        max_tokens: 600,
        system,
        messages: [{ role: 'user', content: user }]
      })
    });
    const data = await r.json();
    const reply = (data.content && data.content[0] && data.content[0].text) || 'Xin lỗi, trợ lý đang bận. Bạn thử lại sau nhé.';
    return new Response(JSON.stringify({ reply }), { headers: { ...cors, 'Content-Type': 'application/json' } });
  }
};
