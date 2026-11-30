/* ===== NỘI DUNG BỔ SUNG – file này được nạp ngay sau data.js ===== */

/* ---------- 3 BÀI GIẢNG MỚI ---------- */
LESSONS.push(
  {
    id: 'bai04', level: 'trung-cap', title: 'Bài 4. List và dict',
    html: `
      <p><b>Mục tiêu:</b> lưu nhiều dữ liệu cùng lúc bằng list và dict.</p>
      <h3>1. List – danh sách có thứ tự</h3>
      <p>Phần tử đánh số từ 0. <code>ds[-1]</code> là phần tử cuối. Một số thao tác hay dùng: <code>append</code> (thêm), <code>sort</code> (sắp xếp), <code>len</code> (đếm).</p>
      <div class="try" data-i="0"></div>
      <h3>2. Dict – lưu theo cặp khóa : giá trị</h3>
      <p>Tra cứu bằng khóa thay vì vị trí, giống như tra từ điển.</p>
      <div class="try" data-i="1"></div>
      <h3>Lỗi thường gặp</h3>
      <ul>
        <li>Truy cập vị trí không có trong list → <code>IndexError</code>.</li>
        <li>Truy cập khóa không có trong dict → <code>KeyError</code> (dùng <code>d.get("khoa")</code> để an toàn).</li>
      </ul>
      <p><b>Tóm tắt:</b> list dùng <code>[ ]</code>, dict dùng <code>{ }</code>; list tra theo vị trí, dict tra theo khóa.</p>`,
    examples: [
      'ds = [5, 2, 9]\nds.append(7)\nprint(ds)\nprint(len(ds), ds[0], ds[-1])\nds.sort()\nprint(ds)',
      'sv = {"ten": "Lan", "tuoi": 19}\nsv["lop"] = "CNTT"\nprint(sv["ten"])\nfor khoa, gia_tri in sv.items():\n    print(khoa, "=", gia_tri)'
    ]
  },
  {
    id: 'bai05', level: 'trung-cap', title: 'Bài 5. Xử lý lỗi với try/except',
    html: `
      <p><b>Mục tiêu:</b> giúp chương trình không bị "chết" khi gặp lỗi.</p>
      <h3>1. Cấu trúc try / except</h3>
      <p>Code có thể gây lỗi đặt trong <code>try</code>. Nếu lỗi xảy ra, Python nhảy sang <code>except</code> thay vì dừng chương trình.</p>
      <div class="try" data-i="0"></div>
      <h3>2. Dùng trong hàm</h3>
      <div class="try" data-i="1"></div>
      <p><b>Lưu ý:</b> nên chỉ rõ loại lỗi cần bắt (<code>ValueError</code>, <code>ZeroDivisionError</code>…) thay vì bắt tất cả, để không giấu mất lỗi thật.</p>`,
    examples: [
      'try:\n    so = int("abc")\nexcept ValueError:\n    print("Bạn phải nhập số!")\nprint("Chương trình vẫn chạy tiếp")',
      'def chia(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Không chia được cho 0"\n\nprint(chia(10, 2))\nprint(chia(5, 0))'
    ]
  },
  {
    id: 'bai06', level: 'nang-cao', title: 'Bài 6. Lập trình hướng đối tượng (class)',
    html: `
      <p><b>Mục tiêu:</b> gom dữ liệu và hành động liên quan vào một "khuôn mẫu" gọi là class.</p>
      <h3>1. Class và đối tượng</h3>
      <p><code>class</code> là khuôn mẫu; mỗi đối tượng tạo từ class có dữ liệu riêng. <code>__init__</code> chạy khi tạo đối tượng; <code>self</code> là chính đối tượng đó.</p>
      <div class="try" data-i="0"></div>
      <h3>2. Nhiều đối tượng từ một class</h3>
      <div class="try" data-i="1"></div>
      <p><b>Tóm tắt:</b> class gồm thuộc tính (dữ liệu) và phương thức (hàm bên trong class); phương thức luôn có tham số đầu tiên là <code>self</code>.</p>`,
    examples: [
      'class SinhVien:\n    def __init__(self, ten, diem):\n        self.ten = ten\n        self.diem = diem\n\n    def xep_loai(self):\n        return "Giỏi" if self.diem >= 8 else "Khá"\n\nsv = SinhVien("An", 8.5)\nprint(sv.ten, "-", sv.xep_loai())',
      'class TaiKhoan:\n    def __init__(self, so_du=0):\n        self.so_du = so_du\n\n    def nap(self, tien):\n        self.so_du += tien\n\na = TaiKhoan()\nb = TaiKhoan(100)\na.nap(50)\nprint(a.so_du, b.so_du)'
    ]
  }
);

/* ---------- 4 BÀI TẬP MỚI ---------- */
EXERCISES.push(
  {
    id: 'bt04', level: 'co-ban', title: 'Số chẵn hay lẻ',
    description: 'Viết hàm la_so_chan(n) trả về True nếu n là số chẵn, ngược lại trả về False.',
    starter: 'def la_so_chan(n):\n    pass\n',
    tests: [
      { call: 'la_so_chan(4)', expected: 'True' },
      { call: 'la_so_chan(7)', expected: 'False' },
      { call: 'la_so_chan(0)', expected: 'True' }
    ],
    hint: 'Số chẵn chia 2 dư 0. Biểu thức n % 2 == 0 đã cho ra True hoặc False.',
    solution: 'def la_so_chan(n):\n    return n % 2 == 0'
  },
  {
    id: 'bt05', level: 'trung-cap', title: 'Đảo ngược chuỗi',
    description: 'Viết hàm dao_chuoi(s) trả về chuỗi s viết ngược lại. Ví dụ "abc" → "cba".',
    starter: 'def dao_chuoi(s):\n    pass\n',
    tests: [
      { call: 'dao_chuoi("Python")', expected: "'nohtyP'" },
      { call: 'dao_chuoi("abc")', expected: "'cba'" },
      { call: 'dao_chuoi("")', expected: "''" }
    ],
    hint: 'Có thể duyệt từng ký tự rồi ghép ngược lại, hoặc dùng cắt chuỗi s[::-1].',
    solution: 'def dao_chuoi(s):\n    return s[::-1]'
  },
  {
    id: 'bt06', level: 'trung-cap', title: 'Chia an toàn',
    description: 'Viết hàm chia_an_toan(a, b) trả về a / b. Nếu b bằng 0 thì trả về None (dùng try/except).',
    starter: 'def chia_an_toan(a, b):\n    pass\n',
    tests: [
      { call: 'chia_an_toan(10, 2)', expected: '5.0' },
      { call: 'chia_an_toan(5, 0)', expected: 'None' },
      { call: 'chia_an_toan(1, 4)', expected: '0.25' }
    ],
    hint: 'Đặt phép chia trong try, bắt lỗi ZeroDivisionError ở except rồi return None.',
    solution: 'def chia_an_toan(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None'
  },
  {
    id: 'bt07', level: 'nang-cao', title: 'Dãy Fibonacci',
    description: 'Viết hàm fibonacci(n) trả về list n số Fibonacci đầu tiên, bắt đầu 0, 1, 1, 2, 3, … Ví dụ fibonacci(5) → [0, 1, 1, 2, 3].',
    starter: 'def fibonacci(n):\n    pass\n',
    tests: [
      { call: 'fibonacci(5)', expected: '[0, 1, 1, 2, 3]' },
      { call: 'fibonacci(1)', expected: '[0]' },
      { call: 'fibonacci(0)', expected: '[]' },
      { call: 'fibonacci(8)', expected: '[0, 1, 1, 2, 3, 5, 8, 13]' }
    ],
    hint: 'Mỗi số bằng tổng hai số liền trước. Giữ hai biến a, b rồi cập nhật: a, b = b, a + b.',
    solution: 'def fibonacci(n):\n    kq = []\n    a, b = 0, 1\n    for _ in range(n):\n        kq.append(a)\n        a, b = b, a + b\n    return kq'
  }
);

/* ---------- 5 CÂU TRẮC NGHIỆM MỚI ---------- */
QUIZ.push(
  { id: 'q7', q: 'len({"a": 1, "b": 2}) trả về?', opts: ['1', '2', '3', 'Lỗi'], ans: 1, exp: 'len đếm số cặp khóa : giá trị trong dict, ở đây có 2 cặp.' },
  { id: 'q8', q: 'Lệnh nào thêm phần tử x vào cuối list ds?', opts: ['ds.add(x)', 'ds.append(x)', 'ds.insert(x)', 'ds.push(x)'], ans: 1, exp: 'append thêm phần tử vào cuối list.' },
  { id: 'q9', q: 'Cấu trúc nào dùng để bắt lỗi chia cho 0?', opts: ['try ... except ZeroDivisionError', 'if ... else', 'for ... in', 'def ... return'], ans: 0, exp: 'try/except cho phép xử lý lỗi mà không làm dừng chương trình.' },
  { id: 'q10', q: 'Trong một class, tham số đầu tiên của phương thức thông thường là gì?', opts: ['this', 'self', 'me', 'obj'], ans: 1, exp: 'Quy ước của Python là self, đại diện cho chính đối tượng đang gọi phương thức.' },
  { id: 'q11', q: 'Kết quả của print(10 % 3)?', opts: ['1', '3', '0', '3.33'], ans: 0, exp: '% là phép chia lấy dư: 10 chia 3 được 3 dư 1.' }
);

/* ---------- THÊM CÂU TRẢ LỜI CHO TRỢ LÝ ẢO ---------- */
FAQ.push(
  { keys: ['dict', 'từ điển', 'tu dien', 'khóa', 'key'], lesson: 'bai04',
    answer: 'Dict lưu dữ liệu theo cặp khóa : giá trị, ví dụ sv = {"ten": "Lan"}. Lấy giá trị: sv["ten"]. Dùng sv.get("lop") nếu không chắc khóa có tồn tại.' },
  { keys: ['try', 'except', 'bắt lỗi', 'bat loi', 'ngoại lệ', 'exception'], lesson: 'bai05',
    answer: 'try/except giúp chương trình không bị dừng khi có lỗi: đặt code dễ lỗi trong try, rồi xử lý ở except ZeroDivisionError (hoặc loại lỗi khác).' },
  { keys: ['class', 'lớp', 'đối tượng', 'oop', 'hướng đối tượng', 'self', 'init'], lesson: 'bai06',
    answer: 'Class là khuôn mẫu tạo đối tượng. __init__ chạy khi tạo đối tượng, self đại diện cho chính đối tượng đó. Ví dụ: class A: def __init__(self, x): self.x = x' }
);
