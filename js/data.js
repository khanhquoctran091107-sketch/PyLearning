/* ===== NỘI DUNG TRANG WEB – chỉnh sửa/thêm mới tại đây ===== */

const LEVELS = { 'co-ban': 'Cơ bản', 'trung-cap': 'Trung cấp', 'nang-cao': 'Nâng cao' };

/* ---------- BÀI GIẢNG ----------
   html: nội dung bài. Chỗ nào muốn có ô code chạy thử thì chèn
   <div class="try" data-i="0"></div> (số 0 là vị trí trong mảng examples). */
const LESSONS = [
  {
    id: 'bai01', level: 'co-ban', title: 'Bài 1. Biến và kiểu dữ liệu',
    html: `
      <p><b>Mục tiêu:</b> hiểu biến, các kiểu dữ liệu cơ bản và các phép toán.</p>
      <h3>1. Biến</h3>
      <p>Biến là "chiếc hộp" có tên dùng để lưu dữ liệu. Python tự nhận biết kiểu dữ liệu: <code>int</code> (số nguyên), <code>float</code> (số thực), <code>str</code> (chuỗi), <code>bool</code> (đúng/sai).</p>
      <div class="try" data-i="0"></div>
      <h3>2. Các phép toán số học</h3>
      <div class="try" data-i="1"></div>
      <h3>Lỗi thường gặp</h3>
      <ul>
        <li>Dùng biến chưa gán giá trị → <code>NameError</code>.</li>
        <li>Cộng chuỗi với số (<code>"a" + 1</code>) → <code>TypeError</code>.</li>
      </ul>
      <p><b>Tóm tắt:</b> biến lưu dữ liệu; <code>type()</code> cho biết kiểu; <code>//</code> chia lấy nguyên, <code>%</code> chia lấy dư.</p>`,
    examples: [
      'ten = "An"\ntuoi = 20\nprint("Xin chào", ten)\nprint(type(tuoi))',
      'a = 7\nb = 2\nprint(a + b, a - b, a * b)\nprint(a / b)   # chia thường\nprint(a // b)  # chia lấy phần nguyên\nprint(a % b)   # chia lấy dư\nprint(a ** b)  # lũy thừa'
    ]
  },
  {
    id: 'bai02', level: 'co-ban', title: 'Bài 2. Vòng lặp for và while',
    html: `
      <p><b>Mục tiêu:</b> lặp lại công việc bằng <code>for</code> và <code>while</code>.</p>
      <h3>1. Vòng lặp for</h3>
      <p><code>range(1, 6)</code> sinh các số 1, 2, 3, 4, 5 (không gồm 6).</p>
      <div class="try" data-i="0"></div>
      <h3>2. Duyệt danh sách và cộng dồn</h3>
      <div class="try" data-i="1"></div>
      <h3>3. Vòng lặp while</h3>
      <p>Lặp khi điều kiện còn đúng. Cẩn thận quên cập nhật biến sẽ gây lặp vô hạn!</p>
      <div class="try" data-i="2"></div>
      <p><b>Lưu ý:</b> Python dùng <b>thụt lề</b> để xác định khối lệnh.</p>`,
    examples: [
      'for i in range(1, 6):\n    print("Lần", i)',
      'tong = 0\nfor so in [3, 8, 5]:\n    tong += so\nprint("Tổng =", tong)',
      'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Xong!")'
    ]
  },
  {
    id: 'bai03', level: 'trung-cap', title: 'Bài 3. Hàm và list comprehension',
    html: `
      <p><b>Mục tiêu:</b> viết hàm có tham số, giá trị trả về; làm quen list comprehension.</p>
      <h3>1. Định nghĩa hàm</h3>
      <div class="try" data-i="0"></div>
      <h3>2. List comprehension (cách viết gọn)</h3>
      <p>Cú pháp: <code>[biểu_thức for x in dãy if điều_kiện]</code>.</p>
      <div class="try" data-i="1"></div>
      <p><b>Tóm tắt:</b> <code>def</code> tạo hàm, <code>return</code> trả kết quả; comprehension giúp tạo list ngắn gọn.</p>`,
    examples: [
      'def chao(ten):\n    return "Xin chào " + ten\n\nprint(chao("Lan"))',
      'def binh_phuong_chan(ds):\n    return [x**2 for x in ds if x % 2 == 0]\n\nprint(binh_phuong_chan([1, 2, 3, 4]))'
    ]
  }
];

/* ---------- BÀI TẬP (tự chấm) ----------
   tests: call = lời gọi hàm; expected = kết quả dạng repr() của Python
   (chuỗi có dấu nháy đơn: "'abc'", số: "6", list: "[1, 4]") */
const EXERCISES = [
  {
    id: 'bt01', level: 'co-ban', title: 'Tổng các số chẵn',
    description: 'Viết hàm tong_chan(ds) trả về tổng các số chẵn trong danh sách ds.',
    starter: 'def tong_chan(ds):\n    # viết code ở đây\n    pass\n',
    tests: [
      { call: 'tong_chan([1,2,3,4])', expected: '6' },
      { call: 'tong_chan([])', expected: '0' },
      { call: 'tong_chan([7,9])', expected: '0' }
    ],
    hint: 'Duyệt từng số trong ds, nếu số % 2 == 0 thì cộng vào biến tổng.',
    solution: 'def tong_chan(ds):\n    tong = 0\n    for x in ds:\n        if x % 2 == 0:\n            tong += x\n    return tong'
  },
  {
    id: 'bt02', level: 'co-ban', title: 'Đếm nguyên âm',
    description: 'Viết hàm dem_nguyen_am(s) trả về số nguyên âm (a, e, i, o, u – không phân biệt hoa thường) trong chuỗi s.',
    starter: 'def dem_nguyen_am(s):\n    pass\n',
    tests: [
      { call: 'dem_nguyen_am("Python")', expected: '1' },
      { call: 'dem_nguyen_am("Hello World")', expected: '3' },
      { call: 'dem_nguyen_am("")', expected: '0' }
    ],
    hint: 'Đổi chuỗi về chữ thường bằng s.lower(), rồi đếm ký tự nằm trong "aeiou".',
    solution: 'def dem_nguyen_am(s):\n    return sum(1 for c in s.lower() if c in "aeiou")'
  },
  {
    id: 'bt03', level: 'trung-cap', title: 'Giai thừa',
    description: 'Viết hàm giai_thua(n) trả về n! (0! = 1). Thử viết bằng vòng lặp, sau đó thử bằng đệ quy.',
    starter: 'def giai_thua(n):\n    pass\n',
    tests: [
      { call: 'giai_thua(0)', expected: '1' },
      { call: 'giai_thua(5)', expected: '120' },
      { call: 'giai_thua(10)', expected: '3628800' }
    ],
    hint: 'n! = 1 × 2 × … × n. Bắt đầu với kq = 1 rồi nhân dần. Hoặc đệ quy: n! = n × (n-1)!',
    solution: 'def giai_thua(n):\n    kq = 1\n    for i in range(2, n + 1):\n        kq *= i\n    return kq'
  }
];

/* ---------- TRẮC NGHIỆM (ans = vị trí đáp án đúng, bắt đầu từ 0) ---------- */
const QUIZ = [
  { id: 'q1', q: 'Kết quả của print(7 // 2) là gì?', opts: ['3.5', '3', '4', '1'], ans: 1, exp: '// là chia lấy phần nguyên: 7 // 2 = 3.' },
  { id: 'q2', q: 'Kiểu dữ liệu của giá trị 3.0 là gì?', opts: ['int', 'float', 'str', 'bool'], ans: 1, exp: 'Số có phần thập phân là float.' },
  { id: 'q3', q: 'Cách khai báo hàm đúng trong Python?', opts: ['def f(x):', 'function f(x)', 'fun f(x)', 'define f(x)'], ans: 0, exp: 'Python dùng từ khóa def.' },
  { id: 'q4', q: 'len([1, 2, 3]) trả về?', opts: ['2', '3', '4', 'Lỗi'], ans: 1, exp: 'len trả về số phần tử của list.' },
  { id: 'q5', q: 'range(3) sinh ra các số nào?', opts: ['1, 2, 3', '0, 1, 2, 3', '0, 1, 2', '1, 2'], ans: 2, exp: 'range(n) bắt đầu từ 0 và dừng trước n.' },
  { id: 'q6', q: 'Python dùng gì để xác định một khối lệnh?', opts: ['Dấu ngoặc nhọn { }', 'Từ khóa begin/end', 'Thụt lề', 'Dấu chấm phẩy'], ans: 2, exp: 'Thụt lề (indent) là bắt buộc trong Python.' }
];

/* ---------- FLASHCARD ---------- */
const FLASH = [
  { q: 'type(x) dùng để làm gì?', a: 'Cho biết kiểu dữ liệu của x.' },
  { q: 'Cú pháp vòng lặp for qua list ds?', a: 'for x in ds:\n    ...' },
  { q: 'Khác nhau giữa / và // ?', a: '/ chia ra số thực; // chia lấy phần nguyên.' },
  { q: 'Cú pháp định nghĩa hàm?', a: 'def ten_ham(tham_so):\n    return ket_qua' },
  { q: 'List comprehension bình phương các số trong ds?', a: '[x**2 for x in ds]' },
  { q: 'Làm sao biết một chuỗi s có chứa "a" không?', a: '"a" in s' }
];

/* ---------- TRỢ LÝ ẢO (chế độ offline): từ khóa → câu trả lời ---------- */
const FAQ = [
  { keys: ['biến', 'bien', 'kiểu dữ liệu', 'variable', 'type'], lesson: 'bai01',
    answer: 'Biến là tên dùng để lưu dữ liệu, ví dụ x = 5. Các kiểu cơ bản: int, float, str, bool. Dùng type(x) để xem kiểu.' },
  { keys: ['vòng lặp', 'vong lap', 'for', 'while', 'lặp'], lesson: 'bai02',
    answer: 'for dùng khi biết số lần lặp hoặc duyệt một dãy (for i in range(5)). while lặp khi điều kiện còn đúng – nhớ cập nhật biến để tránh lặp vô hạn.' },
  { keys: ['hàm', 'ham', 'def', 'return', 'function'], lesson: 'bai03',
    answer: 'Hàm khai báo bằng def, nhận tham số và trả kết quả bằng return. Ví dụ: def cong(a, b): return a + b' },
  { keys: ['list', 'danh sách', 'danh sach', 'mảng', 'append'], lesson: 'bai02',
    answer: 'List là dãy phần tử có thứ tự: ds = [1, 2, 3]. Thêm phần tử: ds.append(4). Truy cập: ds[0]. Độ dài: len(ds).' },
  { keys: ['comprehension', 'rút gọn'], lesson: 'bai03',
    answer: 'List comprehension tạo list ngắn gọn: [x**2 for x in ds if x % 2 == 0].' },
  { keys: ['lỗi', 'loi', 'error', 'bug', 'không chạy'],
    answer: 'Hãy dán nguyên thông báo lỗi vào đây (ví dụ có chữ NameError, TypeError…), mình sẽ giải thích nghĩa và cách sửa. Mẹo: đọc dòng cuối của thông báo lỗi trước.' },
  { keys: ['cài', 'cai dat', 'install', 'tải python'], 
    answer: 'Tải Python tại python.org, nhớ tick "Add Python to PATH" khi cài. Hoặc cứ chạy code ngay trên trang web này, không cần cài đặt.' },
  { keys: ['input', 'nhập', 'nhap'],
    answer: 'input() đọc dữ liệu người dùng nhập, luôn trả về chuỗi. Muốn số thì ép kiểu: n = int(input()).' },
  { keys: ['lộ trình', 'lo trinh', 'bắt đầu', 'học thế nào', 'hoc nhu the nao'], lesson: 'bai01',
    answer: 'Gợi ý lộ trình: Bài giảng cơ bản → làm bài tập tương ứng → ôn trắc nghiệm → lên trung cấp (hàm, OOP) → nâng cao. Mỗi ngày code ít nhất 30 phút.' },
  { keys: ['xin chào', 'chào', 'hello', 'hi'],
    answer: 'Chào bạn! Bạn muốn hỏi về biến, vòng lặp, hàm hay cần giải thích một thông báo lỗi?' }
];

/* ---------- GIẢI THÍCH LỖI (khóa viết thường) ---------- */
const ERROR_HELP = {
  nameerror: 'Python không biết tên bạn vừa dùng. Thường do gõ sai chính tả tên biến/hàm, hoặc dùng trước khi gán giá trị. Hãy kiểm tra lại tên.',
  syntaxerror: 'Câu lệnh viết sai cú pháp. Kiểm tra: thiếu dấu hai chấm ":" sau if/for/def, thiếu đóng ngoặc/dấu nháy, hoặc gõ sai từ khóa.',
  indentationerror: 'Thụt lề sai. Các dòng trong cùng một khối phải thụt lề bằng nhau (nên dùng 4 dấu cách), và sau dòng kết thúc bằng ":" phải thụt vào.',
  typeerror: 'Dùng sai kiểu dữ liệu, ví dụ cộng chuỗi với số ("a" + 1) hoặc gọi hàm thiếu/thừa tham số. Hãy kiểm tra kiểu bằng type() và số tham số.',
  zerodivisionerror: 'Bạn đang chia cho 0. Hãy kiểm tra mẫu số trước khi chia (if b != 0).',
  indexerror: 'Truy cập vị trí không tồn tại trong list/chuỗi. Chỉ số hợp lệ từ 0 đến len(ds)-1.',
  keyerror: 'Khóa không có trong dict. Dùng d.get(khoa) hoặc kiểm tra "khoa in d" trước khi truy cập.',
  valueerror: 'Giá trị đúng kiểu nhưng không hợp lệ, ví dụ int("abc"). Hãy kiểm tra dữ liệu đầu vào.',
  attributeerror: 'Đối tượng không có thuộc tính/phương thức bạn gọi (ví dụ gõ sai tên phương thức, hoặc biến là None). Dùng dir(x) để xem các phương thức có sẵn.'
};
