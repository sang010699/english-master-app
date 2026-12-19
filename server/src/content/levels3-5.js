import { lesson, vw, ph, mcq, fill, ws, ww, dq } from './helpers.js';

export default [
  /* ===================== LEVEL 3 ===================== */
  lesson({
    id: 'l3-1', level: 3, title: 'Câu khẳng định và phủ định với To Be',
    summary: 'Nói "là / không là" với am/is/are và not.',
    theory: [
      { h: 'Câu khẳng định', p: 'Cấu trúc: Chủ ngữ + am/is/are + ...\nVí dụ: She is a nurse. (Cô ấy là y tá.)' },
      { h: 'Câu phủ định', p: 'Thêm "not" sau To Be: Chủ ngữ + am/is/are + NOT + ...\nVí dụ: She is not late. (Cô ấy không trễ.)' },
      { h: 'Dạng rút gọn', rows: [['Đầy đủ', 'Rút gọn'], ['is not', "isn't"], ['are not', "aren't"], ['I am not', "I'm not (KHÔNG có amn't)"]] },
    ],
    vocab: [vw('doctor', 'đóc-tờ', 'bác sĩ'), vw('nurse', 'nớt-s', 'y tá'), vw('late', 'lêy-t', 'trễ, muộn'), vw('ready', 're-đi', 'sẵn sàng'), vw('cold', 'côu-ld', 'lạnh'), vw('hot', 'hót', 'nóng'), vw('home', 'hôm', 'nhà'), vw('school', 'xcu-l', 'trường học')],
    phrases: [ph('I am not a doctor.', 'ai em nót ơ đóc-tờ', 'Tôi không phải là bác sĩ.'), ph('She is not late.', 'shi íz nót lêy-t', 'Cô ấy không trễ.'), ph('He is a nurse.', 'hi íz ơ nớt-s', 'Anh ấy là y tá.'), ph('They are not at home.', 'đây a nót ét hôm', 'Họ không ở nhà.'), ph('It is not cold today.', 'ít íz nót côu-ld tờ-đây', 'Hôm nay trời không lạnh.')],
    dialogue: {
      lines: [['Lan', 'My father is a doctor. My mother is not a doctor. She is a nurse.'], ['Ben', 'Wow! My parents are not doctors. They are teachers.']],
      vi: 'Lan: Bố mình là bác sĩ. Mẹ mình không phải bác sĩ. Mẹ là y tá. / Ben: Chà! Bố mẹ mình không phải bác sĩ. Họ là giáo viên.',
      qs: [dq('Mẹ của Lan làm nghề gì?', ['y tá', 'bác sĩ', 'giáo viên', 'học sinh'], '"She is a nurse".'), dq('Bố mẹ của Ben làm nghề gì?', ['giáo viên', 'bác sĩ', 'y tá', 'học sinh'], '"They are teachers".')],
    },
    reading: {
      title: 'Sáng thứ Hai', text: 'It is Monday morning. I am not late today. My brother is late. He is not ready. It is cold, but his coat is at home.',
      vi: 'Sáng thứ Hai. Hôm nay tôi không trễ. Anh trai tôi thì trễ. Anh ấy chưa sẵn sàng. Trời lạnh, nhưng áo khoác của anh ấy ở nhà.',
      gloss: [['coat', 'áo khoác'], ['but', 'nhưng'], ['today', 'hôm nay'], ['ready', 'sẵn sàng']],
      qs: [mcq('Ai trễ?', ['My brother', 'I', 'My mother', 'The teacher'], '"My brother is late".'), mcq('Người viết có trễ không?', ['Không', 'Có', 'Không biết', 'Đôi khi'], '"I am not late today".'), mcq('Thời tiết thế nào?', ['lạnh', 'nóng', 'mưa', 'nắng'], '"It is cold".'), fill('I am not ___ today.', ['late'], '"I am not late today".'), fill('His coat is at ___.', ['home'], '"His coat is at home".')],
    },
    writing: [ws('Viết: "Tôi không phải là bác sĩ."', ['I am not a doctor.'], 'I am not + a + danh từ.'), ws('Viết: "Cô ấy không trễ."', ['She is not late.'], 'is + not + tính từ. Có thể viết "isn\'t".'), ws('Viết: "Anh ấy là y tá."', ['He is a nurse.'], 'He is a + nghề nghiệp.'), ws('Viết: "Hôm nay trời không lạnh."', ['It is not cold today.'], 'It is not + tính từ + today.')],
  }),

  lesson({
    id: 'l3-2', level: 3, title: 'Câu nghi vấn với To Be',
    summary: 'Hỏi Yes/No và các từ hỏi What, Where, How old.',
    theory: [
      { h: 'Câu hỏi Yes/No', p: 'Đảo To Be lên trước chủ ngữ: Am/Is/Are + chủ ngữ + ...?\nAre you a student? → Yes, I am. / No, I am not.' },
      { h: 'Từ để hỏi (Wh-)', rows: [['Từ hỏi', 'Nghĩa', 'Ví dụ'], ['What', 'cái gì', 'What is your name?'], ['Who', 'ai', 'Who is he?'], ['Where', 'ở đâu', 'Where are you from?'], ['How old', 'bao nhiêu tuổi', 'How old are you?']] },
      { h: 'Cấu trúc', p: 'Từ hỏi + To Be + chủ ngữ ...?\nLuôn kết thúc bằng dấu "?".' },
    ],
    vocab: [vw('what', 'oát', 'cái gì'), vw('who', 'hu', 'ai'), vw('where', 'we-ơ', 'ở đâu'), vw('how', 'hao', 'như thế nào'), vw('old', 'âu-ld', 'già / tuổi'), vw('from', 'phờ-rom', 'từ'), vw('city', 'xít-ti', 'thành phố'), vw('friend', 'phren-d', 'bạn bè')],
    phrases: [ph('Are you a student?', 'a diu ơ xtiu-đần-t', 'Bạn là học sinh phải không?'), ph('What is your name?', 'oát íz yo nêm', 'Tên bạn là gì?'), ph('Where are you from?', 'we-ơ a diu phờ-rom', 'Bạn đến từ đâu?'), ph('How old are you?', 'hao âu-ld a diu', 'Bạn bao nhiêu tuổi?'), ph('Is she your teacher?', 'íz shi yo ti-chờ', 'Cô ấy là giáo viên của bạn phải không?')],
    dialogue: {
      lines: [['Sam', 'Hello! What is your name?'], ['Linh', 'My name is Linh.'], ['Sam', 'Where are you from, Linh?'], ['Linh', 'I am from Hanoi.'], ['Sam', 'How old are you?'], ['Linh', 'I am twelve.']],
      vi: 'Sam: Xin chào! Tên bạn là gì? / Linh: Tên mình là Linh. / Sam: Bạn đến từ đâu? / Linh: Mình đến từ Hà Nội. / Sam: Bạn bao nhiêu tuổi? / Linh: Mình mười hai tuổi.',
      qs: [dq('Linh đến từ đâu?', ['Hà Nội', 'Đà Nẵng', 'Huế', 'Sài Gòn'], '"I am from Hanoi".'), dq('Linh bao nhiêu tuổi?', ['12', '10', '11', '13'], '"I am twelve" = 12 tuổi.')],
    },
    reading: {
      title: 'Học sinh mới', text: 'Anna is a new student. The teacher asks, "Where are you from?" Anna says, "I am from Canada." "How old are you?" "I am eleven." "Are you hungry?" "No, I am not."',
      vi: 'Anna là học sinh mới. Giáo viên hỏi: "Em đến từ đâu?" Anna nói: "Em đến từ Canada." "Em bao nhiêu tuổi?" "Em mười một tuổi." "Em có đói không?" "Không ạ."',
      gloss: [['new', 'mới'], ['asks', 'hỏi'], ['says', 'nói'], ['Canada', 'Ca-na-đa']],
      qs: [mcq('Anna đến từ đâu?', ['Canada', 'England', 'Vietnam', 'America'], '"I am from Canada".'), mcq('Anna bao nhiêu tuổi?', ['11', '12', '10', '13'], '"I am eleven".'), mcq('Anna có đói không?', ['Không', 'Có', 'Hơi đói', 'Không biết'], '"No, I am not".'), fill('How ___ are you?', ['old'], 'How old = bao nhiêu tuổi.'), fill('___ are you from?', ['Where'], 'Where = ở đâu.')],
    },
    writing: [ws('Viết câu hỏi: "Bạn là học sinh phải không?"', ['Are you a student?'], 'Đảo To Be lên trước chủ ngữ: Are + you ...?'), ws('Viết câu hỏi: "Tên bạn là gì?"', ['What is your name?'], 'What + is + your name?'), ws('Viết câu hỏi: "Bạn đến từ đâu?"', ['Where are you from?'], 'Where + are + you + from?'), ws('Viết câu hỏi: "Cô ấy bao nhiêu tuổi?"', ['How old is she?'], 'How old + is + she?')],
  }),

  /* ===================== LEVEL 4 ===================== */
  lesson({
    id: 'l4-1', level: 4, title: 'Hiện tại đơn: câu khẳng định',
    summary: 'Nói về thói quen hằng ngày và sự thật.',
    theory: [
      { h: 'Khi nào dùng?', p: 'Thì hiện tại đơn diễn tả THÓI QUEN (I wake up at six) và SỰ THẬT (The sun rises in the east). Dấu hiệu: every day, always, usually, on Sundays.' },
      { h: 'Cấu trúc', p: 'I / you / we / they + V (nguyên mẫu)\nHe / she / it + V-s / V-es\nVí dụ: I eat. → She eats.' },
      { h: 'Quy tắc thêm -s / -es', rows: [['Động từ', 'Ngôi 3 số ít', 'Quy tắc'], ['work', 'works', 'thêm -s'], ['watch', 'watches', 'tận cùng ch, sh, s, x → thêm -es'], ['go', 'goes', 'tận cùng o → thêm -es'], ['study', 'studies', 'phụ âm + y → bỏ y thêm -ies'], ['have', 'has', 'bất quy tắc']] },
    ],
    vocab: [vw('wake up', 'uêch ấp', 'thức dậy'), vw('eat', 'it', 'ăn'), vw('drink', 'đrinh-k', 'uống'), vw('go', 'gâu', 'đi'), vw('work', 'uơ-k', 'làm việc'), vw('study', 'xtá-đi', 'học'), vw('play', 'plây', 'chơi'), vw('breakfast', 'brếch-phợt', 'bữa sáng')],
    phrases: [ph('I wake up at six.', 'ai uêch ấp ét xích-x', 'Tôi thức dậy lúc sáu giờ.'), ph('She eats breakfast at seven.', 'shi it-s brếch-phợt ét xe-vần', 'Cô ấy ăn sáng lúc bảy giờ.'), ph('He works in a bank.', 'hi uơ-k-s in ơ bánh-k', 'Anh ấy làm việc ở ngân hàng.'), ph('They play football on Sunday.', 'đây plây phút-bo-l on xân-đây', 'Họ chơi bóng đá vào Chủ nhật.'), ph('We study English every day.', 'uy xtá-đi inh-glích ép-ri đây', 'Chúng tôi học tiếng Anh mỗi ngày.')],
    dialogue: {
      lines: [['Mai', 'I wake up at six every day.'], ['Ben', 'I wake up at seven. I eat breakfast and go to school.'], ['Mai', 'My sister studies English at night.']],
      vi: 'Mai: Mình thức dậy lúc sáu giờ mỗi ngày. / Ben: Mình thức dậy lúc bảy giờ. Mình ăn sáng rồi đi học. / Mai: Chị gái mình học tiếng Anh vào buổi tối.',
      qs: [dq('Mai thức dậy lúc mấy giờ?', ['6 giờ', '7 giờ', '8 giờ', '5 giờ'], '"I wake up at six".'), dq('Chị gái của Mai học gì vào buổi tối?', ['tiếng Anh', 'toán', 'âm nhạc', 'lịch sử'], '"My sister studies English at night".')],
    },
    reading: {
      title: 'Một ngày của Tom', text: 'Tom is a student. He wakes up at six every day. He eats breakfast at seven and goes to school at eight. He studies English and math. In the evening, he plays football with his friends.',
      vi: 'Tom là học sinh. Cậu ấy thức dậy lúc sáu giờ mỗi ngày. Cậu ăn sáng lúc bảy giờ và đi học lúc tám giờ. Cậu học tiếng Anh và toán. Buổi tối, cậu chơi bóng đá với bạn.',
      gloss: [['every day', 'mỗi ngày'], ['math', 'môn toán'], ['evening', 'buổi tối'], ['with', 'cùng với']],
      qs: [mcq('Tom thức dậy lúc mấy giờ?', ['6', '7', '8', '5'], '"wakes up at six".'), mcq('Tom làm gì vào buổi tối?', ['chơi bóng đá', 'học toán', 'ngủ', 'nấu ăn'], '"plays football".'), mcq('Tom đi học lúc mấy giờ?', ['8', '6', '7', '9'], '"goes to school at eight".'), fill('He ___ breakfast at seven.', ['eats'], 'He + eats (thêm -s).'), fill('Tom ___ to school at eight.', ['goes'], 'go → goes (thêm -es).')],
    },
    writing: [ws('Viết: "Tôi thức dậy lúc sáu giờ."', ['I wake up at six.', 'I wake up at 6.'], 'I + V nguyên mẫu (wake up), không thêm -s.'), ws('Viết: "Cô ấy ăn sáng lúc bảy giờ."', ['She eats breakfast at seven.', 'She eats breakfast at 7.'], 'She + eats: ngôi thứ 3 số ít phải thêm -s.'), ws('Viết: "Anh ấy làm việc ở ngân hàng."', ['He works in a bank.'], 'He + works (thêm -s). "in a bank" = ở ngân hàng.'), ws('Viết: "Chúng tôi học tiếng Anh mỗi ngày."', ['We study English every day.'], 'We + study (không thêm -s). English phải viết hoa.')],
  }),

  lesson({
    id: 'l4-2', level: 4, title: 'Hiện tại đơn: phủ định và nghi vấn',
    summary: 'Dùng do / does để phủ định và đặt câu hỏi.',
    theory: [
      { h: 'Phủ định', p: 'I / you / we / they + do not (don\'t) + V\nHe / she / it + does not (doesn\'t) + V\nSau does not, động từ KHÔNG thêm -s: She does not like tea.' },
      { h: 'Nghi vấn', p: 'Do + I / you / we / they + V ...?\nDoes + he / she / it + V ...?\nDoes he go to school? → Yes, he does. / No, he does not.' },
      { h: 'Trạng từ tần suất', rows: [['Từ', 'Nghĩa', 'Vị trí'], ['always', 'luôn luôn', 'trước động từ thường'], ['usually', 'thường xuyên', 'trước động từ thường'], ['never', 'không bao giờ', 'trước động từ thường']] },
    ],
    vocab: [vw('always', 'ôl-uêy-z', 'luôn luôn'), vw('usually', 'diu-giơ-ờ-li', 'thường'), vw('never', 'ne-vờ', 'không bao giờ'), vw('milk', 'mil-k', 'sữa'), vw('coffee', 'có-phi', 'cà phê'), vw('bus', 'bắt-s', 'xe buýt'), vw('music', 'miu-zích', 'âm nhạc'), vw('like', 'lai-k', 'thích')],
    phrases: [ph('I do not like coffee.', 'ai đu nót lai-k có-phi', 'Tôi không thích cà phê.'), ph('She does not drink milk.', 'shi đắz nót đrinh-k mil-k', 'Cô ấy không uống sữa.'), ph('Do you like music?', 'đu diu lai-k miu-zích', 'Bạn có thích âm nhạc không?'), ph('Does he go to school by bus?', 'đắz hi gâu tu xcu-l bai bắt-s', 'Anh ấy đi học bằng xe buýt phải không?'), ph('They never eat breakfast.', 'đây ne-vờ it brếch-phợt', 'Họ không bao giờ ăn sáng.')],
    dialogue: {
      lines: [['Ann', 'Do you like coffee?'], ['Bob', 'No, I do not. I drink milk every morning.'], ['Ann', 'Does your brother drink milk?'], ['Bob', 'No, he does not. He drinks tea.']],
      vi: 'Ann: Bạn có thích cà phê không? / Bob: Không. Mình uống sữa mỗi sáng. / Ann: Anh trai bạn có uống sữa không? / Bob: Không. Anh ấy uống trà.',
      qs: [dq('Bob uống gì mỗi sáng?', ['sữa', 'cà phê', 'trà', 'nước'], '"I drink milk every morning".'), dq('Anh trai của Bob uống gì?', ['trà', 'sữa', 'cà phê', 'nước'], '"He drinks tea".')],
    },
    reading: {
      title: 'Thói quen buổi sáng', text: 'Lan does not like coffee. She always drinks tea in the morning. Her brother does not drink tea. He drinks milk. They never eat breakfast at home. They eat at school.',
      vi: 'Lan không thích cà phê. Cô ấy luôn uống trà vào buổi sáng. Anh trai cô không uống trà. Anh ấy uống sữa. Họ không bao giờ ăn sáng ở nhà. Họ ăn ở trường.',
      gloss: [['in the morning', 'vào buổi sáng'], ['at home', 'ở nhà'], ['at school', 'ở trường']],
      qs: [mcq('Lan có thích cà phê không?', ['Không', 'Có', 'Đôi khi', 'Rất thích'], '"Lan does not like coffee".'), mcq('Ai uống sữa?', ['Anh trai của Lan', 'Lan', 'Bố của Lan', 'Mẹ của Lan'], '"He drinks milk" (her brother).'), mcq('Họ ăn sáng ở đâu?', ['ở trường', 'ở nhà', 'ở công viên', 'ở quán'], '"They eat at school".'), fill('Lan ___ not like coffee.', ['does'], 'Ngôi thứ 3 số ít dùng does not.'), fill('They ___ eat breakfast at home.', ['never'], 'never = không bao giờ.')],
    },
    writing: [ws('Viết: "Tôi không thích cà phê."', ['I do not like coffee.'], 'I + do not + V nguyên mẫu. Có thể viết "don\'t".'), ws('Viết: "Cô ấy không uống sữa."', ['She does not drink milk.'], 'She + does not + V (drink, không thêm -s).'), ws('Viết câu hỏi: "Bạn có thích âm nhạc không?"', ['Do you like music?'], 'Do + you + V ...?'), ws('Viết câu hỏi: "Anh ấy có đi học bằng xe buýt không?"', ['Does he go to school by bus?'], 'Does + he + go (nguyên mẫu) ...?')],
  }),

  /* ===================== LEVEL 5 ===================== */
  lesson({
    id: 'l5-1', level: 5, title: 'Hiện tại tiếp diễn: câu khẳng định',
    summary: 'Nói về việc đang xảy ra: am/is/are + V-ing.',
    theory: [
      { h: 'Khi nào dùng?', p: 'Diễn tả hành động ĐANG diễn ra ngay lúc nói. Dấu hiệu: now, at the moment, right now, Look!, Listen!' },
      { h: 'Cấu trúc', p: 'Chủ ngữ + am / is / are + V-ing\nI am reading. She is cooking. They are running.' },
      { h: 'Quy tắc thêm -ing', rows: [['Quy tắc', 'Ví dụ'], ['Thêm -ing', 'read → reading'], ['Bỏ e rồi thêm -ing', 'make → making'], ['Gấp đôi phụ âm cuối (1 nguyên âm + 1 phụ âm)', 'run → running, sit → sitting']] },
    ],
    vocab: [vw('now', 'nao', 'bây giờ'), vw('read', 'rít', 'đọc'), vw('write', 'rai-t', 'viết'), vw('cook', 'cúc', 'nấu ăn'), vw('sleep', 'xlíp', 'ngủ'), vw('listen', 'lít-xần', 'nghe'), vw('run', 'răn', 'chạy'), vw('rain', 'rên', 'mưa')],
    phrases: [ph('I am reading a book now.', 'ai em ri-đinh ơ búc nao', 'Bây giờ tôi đang đọc sách.'), ph('She is cooking dinner.', 'shi íz cúc-king đi-nờ', 'Cô ấy đang nấu bữa tối.'), ph('They are running in the park.', 'đây a răn-ning in đờ pác-k', 'Họ đang chạy trong công viên.'), ph('He is sleeping.', 'hi íz xlíp-ping', 'Anh ấy đang ngủ.'), ph('We are listening to music.', 'uy a lít-xần-ning tu miu-zích', 'Chúng tôi đang nghe nhạc.')],
    dialogue: {
      lines: [['Kid', 'Where is Dad?'], ['Mom', 'He is cooking in the kitchen.'], ['Kid', 'And where are you?'], ['Mom', 'I am reading a book in the living room.']],
      vi: 'Con: Bố đâu rồi ạ? / Mẹ: Bố đang nấu ăn trong bếp. / Con: Còn mẹ ở đâu? / Mẹ: Mẹ đang đọc sách trong phòng khách.',
      qs: [dq('Bố đang làm gì?', ['nấu ăn', 'đọc sách', 'ngủ', 'chạy'], '"He is cooking".'), dq('Mẹ đang ở đâu?', ['phòng khách', 'nhà bếp', 'công viên', 'trường học'], '"in the living room".')],
    },
    reading: {
      title: 'Chiều Chủ nhật', text: 'It is Sunday afternoon. My father is cooking dinner. My mother is reading a book. My brother is sleeping on the sofa. I am writing a letter to my friend. It is raining outside.',
      vi: 'Chiều Chủ nhật. Bố tôi đang nấu bữa tối. Mẹ tôi đang đọc sách. Anh trai tôi đang ngủ trên ghế sofa. Tôi đang viết thư cho bạn. Bên ngoài trời đang mưa.',
      gloss: [['afternoon', 'buổi chiều'], ['letter', 'bức thư'], ['outside', 'bên ngoài'], ['sofa', 'ghế sô-pha']],
      qs: [mcq('Ai đang ngủ?', ['My brother', 'My father', 'My mother', 'I'], '"My brother is sleeping".'), mcq('Người viết đang làm gì?', ['viết thư', 'đọc sách', 'nấu ăn', 'nghe nhạc'], '"I am writing a letter".'), mcq('Thời tiết bên ngoài thế nào?', ['đang mưa', 'đang nắng', 'đang tuyết', 'đang gió'], '"It is raining outside".'), fill('My father is ___ dinner.', ['cooking'], 'cook + ing = cooking.'), fill('My mother is ___ a book.', ['reading'], 'read + ing = reading.')],
    },
    writing: [ws('Viết: "Tôi đang đọc sách."', ['I am reading a book.'], 'I + am + V-ing.'), ws('Viết: "Cô ấy đang nấu bữa tối."', ['She is cooking dinner.'], 'She + is + cooking.'), ws('Viết: "Họ đang chạy trong công viên."', ['They are running in the park.'], 'run → running (gấp đôi n).'), ws('Viết: "Anh ấy đang ngủ."', ['He is sleeping.'], 'He + is + sleeping.')],
  }),

  lesson({
    id: 'l5-2', level: 5, title: 'Hiện tại tiếp diễn: phủ định và nghi vấn',
    summary: 'Is / Are ... V-ing? và am / is / are not V-ing.',
    theory: [
      { h: 'Phủ định', p: 'Chủ ngữ + am / is / are + NOT + V-ing\nI am not watching TV. She is not singing.' },
      { h: 'Nghi vấn', p: 'Am / Is / Are + chủ ngữ + V-ing ...?\nAre you listening? → Yes, I am. / No, I am not.' },
      { h: 'Câu hỏi với What', p: 'What + am / is / are + chủ ngữ + doing?\nWhat are you doing? → I am watching TV.' },
    ],
    vocab: [vw('watch', 'uót-ch', 'xem'), vw('TV', 'ti-vi', 'ti vi'), vw('talk', 'to-k', 'nói chuyện'), vw('sing', 'xinh', 'hát'), vw('dance', 'đan-s', 'nhảy múa'), vw('swim', 'xuym', 'bơi'), vw('wait', 'uêt', 'chờ'), vw('doing', 'đu-inh', 'đang làm')],
    phrases: [ph('I am not watching TV.', 'ai em nót uót-ching ti-vi', 'Tôi đang không xem TV.'), ph('She is not singing.', 'shi íz nót xinh-ging', 'Cô ấy đang không hát.'), ph('Are you listening?', 'a diu lít-xần-ning', 'Bạn đang nghe phải không?'), ph('Is he swimming?', 'íz hi xuym-minh', 'Anh ấy đang bơi phải không?'), ph('What are you doing?', 'oát a diu đu-inh', 'Bạn đang làm gì vậy?')],
    dialogue: {
      lines: [['Mia', 'What are you doing?'], ['Tim', 'I am watching TV.'], ['Mia', 'Are your parents watching TV too?'], ['Tim', 'No, they are not. They are talking in the kitchen.']],
      vi: 'Mia: Bạn đang làm gì thế? / Tim: Mình đang xem TV. / Mia: Bố mẹ bạn cũng đang xem TV à? / Tim: Không. Họ đang nói chuyện trong bếp.',
      qs: [dq('Tim đang làm gì?', ['xem TV', 'nấu ăn', 'bơi', 'hát'], '"I am watching TV".'), dq('Bố mẹ của Tim đang làm gì?', ['nói chuyện trong bếp', 'xem TV', 'ngủ', 'chạy bộ'], '"They are talking in the kitchen".')],
    },
    reading: {
      title: 'Lúc này ở nhà Linh', text: 'At the moment, Linh is not studying. She is dancing in her room. Her brother is not dancing. He is swimming in the pool. Their parents are waiting in the car.',
      vi: 'Lúc này Linh không học bài. Cô ấy đang nhảy trong phòng. Anh trai cô không nhảy. Anh ấy đang bơi ở hồ bơi. Bố mẹ họ đang chờ trong xe.',
      gloss: [['at the moment', 'lúc này'], ['pool', 'hồ bơi'], ['parents', 'bố mẹ'], ['car', 'xe hơi']],
      qs: [mcq('Linh có đang học không?', ['Không', 'Có', 'Đang ngủ', 'Đang bơi'], '"Linh is not studying".'), mcq('Anh trai Linh đang bơi ở đâu?', ['ở hồ bơi', 'ở nhà', 'ở trường', 'ở biển'], '"swimming in the pool".'), mcq('Ai đang chờ trong xe?', ['Bố mẹ của họ', 'Linh', 'Anh trai Linh', 'Giáo viên'], '"Their parents are waiting in the car".'), fill('Linh is ___ in her room.', ['dancing'], 'dance → dancing (bỏ e).'), fill('Her brother is not ___.', ['dancing'], 'is not + V-ing.')],
    },
    writing: [ws('Viết: "Tôi đang không xem TV."', ['I am not watching TV.'], 'I am not + V-ing.'), ws('Viết: "Cô ấy đang không hát."', ['She is not singing.'], 'She is not + singing.'), ws('Viết câu hỏi: "Bạn đang nghe phải không?"', ['Are you listening?'], 'Are + you + V-ing?'), ws('Viết câu hỏi: "Anh ấy đang bơi phải không?"', ['Is he swimming?'], 'Is + he + swimming? (swim → swimming, gấp đôi m)')],
  }),
];
