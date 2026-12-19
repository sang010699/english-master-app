import { lesson, vw, ph, mcq, fill, ws, ww, dq } from './helpers.js';

export default [
  /* ===================== LEVEL 0 ===================== */
  lesson({
    id: 'l0-1', level: 0, title: 'Chữ cái A – M',
    summary: 'Học 13 chữ cái đầu và 8 từ đầu tiên.',
    theory: [
      { h: 'Bảng chữ cái tiếng Anh có 26 chữ', p: 'Tiếng Anh dùng chữ cái Latin giống tiếng Việt nhưng KHÔNG có dấu và cách đọc tên chữ khác. Bạn cần nhớ tên chữ cái để đánh vần từ.' },
      { h: 'A – M: tên chữ và phiên âm', rows: [['Chữ', 'Đọc là', 'Ví dụ'], ['A a', 'ây', 'apple'], ['B b', 'bi', 'banana'], ['C c', 'xi', 'cat'], ['D d', 'đi', 'dog'], ['E e', 'i', 'egg'], ['F f', 'ép', 'fish'], ['G g', 'dzi', 'goat'], ['H h', 'ây-ch', 'hat'], ['I i', 'ai', 'ice'], ['J j', 'dzây', 'jam'], ['K k', 'kây', 'kite'], ['L l', 'eo', 'lemon'], ['M m', 'em', 'milk']] },
      { h: 'Nguyên âm và phụ âm', p: 'Năm chữ A, E, I, O, U là NGUYÊN ÂM. Các chữ còn lại là PHỤ ÂM. Biết điều này giúp bạn chọn "a" hay "an" sau này: "an apple", "a cat".' },
    ],
    vocab: [vw('apple', 'ép-pồ', 'quả táo'), vw('banana', 'bờ-na-nờ', 'quả chuối'), vw('cat', 'két', 'con mèo'), vw('dog', 'đóc', 'con chó'), vw('egg', 'éc', 'quả trứng'), vw('fish', 'phíchs', 'con cá'), vw('goat', 'gâu-t', 'con dê'), vw('hat', 'hát', 'cái mũ')],
    phrases: [ph('A is for apple.', 'ây íz pho ép-pồ', 'A là chữ cái đầu của từ apple.'), ph('B is for banana.', 'bi íz pho bờ-na-nờ', 'B là chữ cái đầu của từ banana.'), ph('C is for cat.', 'xi íz pho két', 'C là chữ cái đầu của từ cat.'), ph('D is for dog.', 'đi íz pho đóc', 'D là chữ cái đầu của từ dog.'), ph('This is a cat.', 'đíc íz ơ két', 'Đây là một con mèo.')],
    dialogue: {
      lines: [['Teacher', 'Letter A. A is for apple.'], ['Student', 'B is for banana.'], ['Teacher', 'Very good! C is for cat.'], ['Student', 'D is for dog.']],
      vi: 'Giáo viên: Chữ A. A là của apple. / Học sinh: B là của banana. / Giáo viên: Rất tốt! C là của cat. / Học sinh: D là của dog.',
      qs: [dq('Chữ B đi với từ nào?', ['banana (chuối)', 'apple (táo)', 'cat (mèo)', 'dog (chó)'], 'Học sinh nói "B is for banana".'), dq('Giáo viên nói chữ C đi với từ nào?', ['cat (mèo)', 'banana (chuối)', 'dog (chó)', 'egg (trứng)'], 'Giáo viên nói "C is for cat".')],
    },
    reading: {
      title: 'Chữ cái và từ đầu tiên', text: 'A is for apple. B is for banana. C is for cat. D is for dog. E is for egg.',
      vi: 'A là của apple (táo). B là của banana (chuối). C là của cat (mèo). D là của dog (chó). E là của egg (trứng).',
      gloss: [['is for', 'là chữ cái đầu của'], ['apple', 'quả táo'], ['egg', 'quả trứng']],
      qs: [mcq('Chữ E đi với từ nào?', ['egg', 'apple', 'cat', 'dog'], '"E is for egg".'), mcq('Từ nào bắt đầu bằng chữ D?', ['dog', 'cat', 'egg', 'banana'], 'dog bắt đầu bằng chữ D.'), mcq('Từ "cat" nghĩa là gì?', ['con mèo', 'con chó', 'quả trứng', 'quả chuối'], 'cat = con mèo.'), fill('A is for ___.', ['apple'], '"A is for apple".'), fill('B is for ___.', ['banana'], '"B is for banana".')],
    },
    writing: [ww('Viết từ tiếng Anh nghĩa là "con mèo".', ['cat'], 'cat = con mèo (c-a-t).'), ww('Viết từ tiếng Anh nghĩa là "quả táo".', ['apple'], 'apple = quả táo (a-p-p-l-e, hai chữ p).'), ww('Viết từ tiếng Anh nghĩa là "con chó".', ['dog'], 'dog = con chó (d-o-g).'), ws('Viết câu: "D là chữ cái đầu của từ dog."', ['D is for dog.'], 'Mẫu câu: [Chữ] is for [từ]. Nhớ viết hoa chữ đầu câu và có dấu chấm.', 'Mẫu: ... is for ...')],
  }),

  lesson({
    id: 'l0-2', level: 0, title: 'Chữ cái N – Z và âm cơ bản',
    summary: 'Hoàn thành bảng chữ cái và học các cặp âm sh, ch, th.',
    theory: [
      { h: 'N – Z: tên chữ và phiên âm', rows: [['Chữ', 'Đọc là', 'Ví dụ'], ['N n', 'en', 'nose'], ['O o', 'âu', 'orange'], ['P p', 'pi', 'pen'], ['Q q', 'kiu', 'queen'], ['R r', 'a', 'rice'], ['S s', 'ét', 'sun'], ['T t', 'ti', 'tea'], ['U u', 'diu', 'umbrella'], ['V v', 'vi', 'van'], ['W w', 'đấp-bồ-diu', 'water'], ['X x', 'ếch-x', 'box'], ['Y y', 'quai', 'yes'], ['Z z', 'di (Mỹ) / dét (Anh)', 'zoo']] },
      { h: 'Các cặp âm hay gặp', rows: [['Âm', 'Ví dụ', 'Cách đọc'], ['sh', 'ship', 'shíp — giống "s" nhưng cong lưỡi, hơi gió'], ['ch', 'chair', 'chéo — giống "ch" tiếng Việt'], ['th', 'think', 'thinh-k — đặt đầu lưỡi giữa hai hàm răng, thổi nhẹ']] },
      { h: 'Mẹo phát âm', p: 'Âm cuối rất quan trọng trong tiếng Anh: "cat" phải nghe rõ âm /t/ ở cuối, "pen" phải nghe rõ âm /n/. Người Việt thường bỏ âm cuối nên hãy đọc chậm và rõ.' },
    ],
    vocab: [vw('nose', 'nâu-z', 'cái mũi'), vw('orange', 'o-rinh', 'quả cam'), vw('pen', 'pen', 'cái bút'), vw('queen', 'quin', 'nữ hoàng'), vw('rice', 'rai-s', 'cơm / gạo'), vw('sun', 'xân', 'mặt trời'), vw('tea', 'ti', 'trà'), vw('umbrella', 'âm-brê-lờ', 'cái ô / dù')],
    phrases: [ph('N is for nose.', 'en íz pho nâu-z', 'N là chữ cái đầu của từ nose.'), ph('S is for sun.', 'ét íz pho xân', 'S là chữ cái đầu của từ sun.'), ph('R is for rice.', 'a íz pho rai-s', 'R là chữ cái đầu của từ rice.'), ph('I like tea.', 'ai lai-k ti', 'Tôi thích trà.'), ph('This is a pen.', 'đíc íz ơ pen', 'Đây là một cái bút.')],
    dialogue: {
      lines: [['Teacher', 'What is this?'], ['Student', 'This is a pen.'], ['Teacher', 'Is it an orange?'], ['Student', 'No, it is a pen.']],
      vi: 'Giáo viên: Đây là gì? / Học sinh: Đây là một cái bút. / Giáo viên: Nó là quả cam à? / Học sinh: Không, nó là cái bút.',
      qs: [dq('Học sinh nói đây là gì?', ['cái bút', 'quả cam', 'cái ô', 'con mèo'], 'Học sinh nói "This is a pen".'), dq('Giáo viên hỏi "Is it an orange?" Học sinh trả lời thế nào?', ['Không, đó là cái bút', 'Vâng, đó là quả cam', 'Không, đó là cái ô', 'Vâng, đó là cái bút'], 'Học sinh trả lời "No, it is a pen".')],
    },
    reading: {
      title: 'Trà, cơm và mặt trời', text: 'S is for sun. T is for tea. U is for umbrella. R is for rice. I like tea and rice.',
      vi: 'S là của sun (mặt trời). T là của tea (trà). U là của umbrella (ô). R là của rice (cơm). Tôi thích trà và cơm.',
      gloss: [['sun', 'mặt trời'], ['tea', 'trà'], ['umbrella', 'cái ô'], ['rice', 'cơm / gạo'], ['like', 'thích']],
      qs: [mcq('Người viết thích gì?', ['Trà và cơm', 'Cam và táo', 'Mèo và chó', 'Sữa và trứng'], '"I like tea and rice".'), mcq('U đi với từ nào?', ['umbrella', 'sun', 'tea', 'rice'], '"U is for umbrella".'), mcq('Từ "sun" nghĩa là gì?', ['mặt trời', 'cái ô', 'trà', 'cơm'], 'sun = mặt trời.'), fill('T is for ___.', ['tea'], '"T is for tea".'), fill('I like tea and ___.', ['rice'], '"I like tea and rice".')],
    },
    writing: [ww('Viết từ tiếng Anh nghĩa là "mặt trời".', ['sun'], 'sun = mặt trời.'), ww('Viết từ tiếng Anh nghĩa là "cái ô".', ['umbrella'], 'umbrella = cái ô (u-m-b-r-e-l-l-a).'), ws('Viết: "Tôi thích trà."', ['I like tea.'], 'I like + danh từ = Tôi thích ... Luôn viết hoa "I".'), ws('Viết: "Đây là một cái bút."', ['This is a pen.'], 'This is a + danh từ số ít = Đây là một ...')],
  }),

  /* ===================== LEVEL 1 ===================== */
  lesson({
    id: 'l1-1', level: 1, title: 'Chào hỏi và số đếm 1–10',
    summary: 'Chào hỏi, giới thiệu tên, cảm ơn, xin lỗi, đếm 1–10.',
    theory: [
      { h: 'Các câu chào hỏi cơ bản', rows: [['Tiếng Anh', 'Phiên âm', 'Nghĩa'], ['Hello / Hi', 'hơ-lâu / hai', 'Xin chào'], ['Good morning', 'gút mo-ninh', 'Chào buổi sáng'], ['Goodbye', 'gút-bai', 'Tạm biệt'], ['Thank you', 'thanh-kiu', 'Cảm ơn'], ['Sorry', 'xo-ri', 'Xin lỗi']] },
      { h: 'Số đếm 1–10', rows: [['Số', 'Tiếng Anh', 'Phiên âm'], ['1', 'one', 'oăn'], ['2', 'two', 'tu'], ['3', 'three', 'thri'], ['4', 'four', 'pho'], ['5', 'five', 'phai-v'], ['6', 'six', 'xích-x'], ['7', 'seven', 'xe-vần'], ['8', 'eight', 'ây-t'], ['9', 'nine', 'nai-n'], ['10', 'ten', 'ten']] },
      { h: 'Giới thiệu tên', p: 'Dùng mẫu: "My name is + tên." (Tên tôi là ...). Có thể nói ngắn hơn: "I am + tên."' },
    ],
    vocab: [vw('hello', 'hơ-lâu', 'xin chào'), vw('goodbye', 'gút-bai', 'tạm biệt'), vw('sorry', 'xo-ri', 'xin lỗi'), vw('please', 'pli-z', 'làm ơn'), vw('yes', 'dzét', 'vâng / có'), vw('one', 'oăn', 'số một'), vw('two', 'tu', 'số hai'), vw('three', 'thri', 'số ba')],
    phrases: [ph('Hello, my name is Anna.', 'hơ-lâu, mai nêm íz ê-nơ', 'Xin chào, tên tôi là Anna.'), ph('Nice to meet you.', 'nai-s tu mít diu', 'Rất vui được gặp bạn.'), ph('Thank you very much.', 'thanh-kiu ve-ri mắt-ch', 'Cảm ơn bạn rất nhiều.'), ph('Good morning.', 'gút mo-ninh', 'Chào buổi sáng.'), ph('Goodbye, see you tomorrow.', 'gút-bai, xi diu tơ-mo-râu', 'Tạm biệt, hẹn gặp bạn ngày mai.')],
    dialogue: {
      lines: [['Anna', 'Hello! My name is Anna.'], ['Tom', 'Hi, Anna. I am Tom.'], ['Anna', 'Nice to meet you, Tom.'], ['Tom', 'Nice to meet you too.']],
      vi: 'Anna: Xin chào! Tên tôi là Anna. / Tom: Chào Anna. Tôi là Tom. / Anna: Rất vui được gặp bạn, Tom. / Tom: Tôi cũng rất vui được gặp bạn.',
      qs: [dq('Tên của cô gái là gì?', ['Anna', 'Tom', 'Lan', 'Mai'], 'Cô gái nói "My name is Anna".'), dq('Hai người đang làm gì?', ['Chào hỏi làm quen', 'Tạm biệt nhau', 'Mua đồ', 'Hỏi đường'], 'Họ nói "Hello", "Nice to meet you" – chào hỏi làm quen.')],
    },
    reading: {
      title: 'Xin chào, tôi là Mai', text: 'Hello! My name is Mai. I am from Vietnam. I have two books and three pens. Nice to meet you!',
      vi: 'Xin chào! Tên tôi là Mai. Tôi đến từ Việt Nam. Tôi có hai quyển sách và ba cây bút. Rất vui được gặp bạn!',
      gloss: [['from', 'từ / đến từ'], ['have', 'có'], ['book', 'quyển sách'], ['pen', 'cây bút']],
      qs: [mcq('Mai đến từ đâu?', ['Vietnam', 'England', 'America', 'Canada'], '"I am from Vietnam".'), mcq('Mai có mấy quyển sách?', ['2', '3', '1', '5'], '"two books" = 2 quyển sách.'), mcq('Mai có mấy cây bút?', ['3', '2', '1', '4'], '"three pens" = 3 cây bút.'), fill('My name is ___.', ['Mai'], 'Tên là Mai.'), fill('I have ___ books.', ['two', '2'], '"two books".')],
    },
    writing: [ws('Viết: "Xin chào."', ['Hello.', 'Hi.'], '"Hello." là lời chào chuẩn. Viết hoa chữ đầu câu.'), ws('Viết: "Cảm ơn bạn."', ['Thank you.'], '"Thank you" gồm HAI từ tách rời.'), ws('Viết: "Tên tôi là Lan."', ['My name is Lan.'], 'Mẫu: My name is + tên. Tên riêng phải viết hoa.'), ww('Viết số 5 bằng chữ tiếng Anh.', ['five'], '5 = five (f-i-v-e).')],
  }),

  lesson({
    id: 'l1-2', level: 1, title: 'Gia đình, đồ vật và màu sắc',
    summary: 'Từ vựng về người thân, đồ dùng và các màu cơ bản.',
    theory: [
      { h: 'Người trong gia đình', rows: [['Tiếng Anh', 'Phiên âm', 'Nghĩa'], ['mother', 'ma-đờ', 'mẹ'], ['father', 'pha-đờ', 'bố'], ['brother', 'brá-đờ', 'anh / em trai'], ['sister', 'xít-tờ', 'chị / em gái'], ['family', 'phem-mơ-li', 'gia đình']] },
      { h: 'Màu sắc', rows: [['Tiếng Anh', 'Phiên âm', 'Nghĩa'], ['red', 'rét', 'đỏ'], ['blue', 'blu', 'xanh dương'], ['green', 'grin', 'xanh lá'], ['yellow', 'dzê-lâu', 'vàng'], ['black', 'blék', 'đen'], ['white', 'oai-t', 'trắng']] },
      { h: 'Mạo từ a / an / the', p: '"a" đứng trước danh từ số ít bắt đầu bằng phụ âm (a book). "an" trước nguyên âm (an egg). "the" dùng khi người nghe đã biết rõ vật đó (the book = quyển sách ấy).' },
    ],
    vocab: [vw('mother', 'ma-đờ', 'mẹ'), vw('father', 'pha-đờ', 'bố'), vw('brother', 'brá-đờ', 'anh / em trai'), vw('sister', 'xít-tờ', 'chị / em gái'), vw('book', 'búc', 'quyển sách'), vw('red', 'rét', 'màu đỏ'), vw('blue', 'blu', 'màu xanh dương'), vw('green', 'grin', 'màu xanh lá')],
    phrases: [ph('This is my mother.', 'đíc íz mai ma-đờ', 'Đây là mẹ của tôi.'), ph('This is my father.', 'đíc íz mai pha-đờ', 'Đây là bố của tôi.'), ph('I have a brother.', 'ai hép ơ brá-đờ', 'Tôi có một anh trai.'), ph('The book is red.', 'đờ búc íz rét', 'Quyển sách màu đỏ.'), ph('I like green.', 'ai lai-k grin', 'Tôi thích màu xanh lá.')],
    dialogue: {
      lines: [['Ben', 'Who is this?'], ['Lisa', 'This is my sister.'], ['Ben', 'What color is her bag?'], ['Lisa', 'It is blue.']],
      vi: 'Ben: Đây là ai? / Lisa: Đây là chị gái tôi. / Ben: Túi của chị ấy màu gì? / Lisa: Nó màu xanh dương.',
      qs: [dq('Người trong ảnh là ai?', ['chị / em gái của Lisa', 'mẹ của Lisa', 'bố của Lisa', 'anh trai của Lisa'], 'Lisa nói "This is my sister".'), dq('Túi màu gì?', ['xanh dương', 'đỏ', 'xanh lá', 'đen'], 'Lisa nói "It is blue".')],
    },
    reading: {
      title: 'Gia đình nhỏ của tôi', text: 'I have a small family. This is my father. This is my mother. I have a brother and a sister. My book is red.',
      vi: 'Tôi có một gia đình nhỏ. Đây là bố tôi. Đây là mẹ tôi. Tôi có một anh/em trai và một chị/em gái. Sách của tôi màu đỏ.',
      gloss: [['small', 'nhỏ'], ['family', 'gia đình'], ['my', 'của tôi']],
      qs: [mcq('Quyển sách màu gì?', ['red (đỏ)', 'blue (xanh dương)', 'green (xanh lá)', 'black (đen)'], '"My book is red".'), mcq('Người viết có anh/em trai không?', ['Có', 'Không', 'Không biết', 'Chỉ có chị gái'], '"I have a brother and a sister".'), mcq('"small family" nghĩa là gì?', ['gia đình nhỏ', 'gia đình lớn', 'bạn bè', 'trường học'], 'small = nhỏ.'), fill('I have a brother and a ___.', ['sister'], '"a brother and a sister".'), fill('My book is ___.', ['red'], '"My book is red".')],
    },
    writing: [ww('Viết từ tiếng Anh nghĩa là "màu xanh lá".', ['green'], 'green = xanh lá.'), ws('Viết: "Đây là mẹ của tôi."', ['This is my mother.'], 'Mẫu: This is my + danh từ.'), ws('Viết: "Tôi có một anh trai."', ['I have a brother.'], 'have = có. "a" đứng trước danh từ số ít.'), ws('Viết: "Quyển sách màu đỏ."', ['The book is red.'], 'The + danh từ + is + màu sắc.')],
  }),

  /* ===================== LEVEL 2 ===================== */
  lesson({
    id: 'l2-1', level: 2, title: 'Đại từ nhân xưng',
    summary: 'I, you, he, she, it, we, they và cách dùng.',
    theory: [
      { h: 'Đại từ nhân xưng làm chủ ngữ', rows: [['Đại từ', 'Phiên âm', 'Nghĩa'], ['I', 'ai', 'tôi'], ['you', 'diu', 'bạn / các bạn'], ['he', 'hi', 'anh ấy, ông ấy'], ['she', 'shi', 'cô ấy, bà ấy'], ['it', 'ít', 'nó (đồ vật, con vật)'], ['we', 'uy', 'chúng tôi / chúng ta'], ['they', 'đây', 'họ, chúng nó']] },
      { h: 'Cách chọn đại từ', p: 'Một người nam → he. Một người nữ → she. Đồ vật, con vật → it. Nhiều người → they. Có cả mình trong đó → we.' },
      { h: 'Lưu ý', p: '"I" luôn viết hoa dù ở giữa câu. "You" dùng cho cả số ít lẫn số nhiều.' },
    ],
    vocab: [vw('I', 'ai', 'tôi'), vw('you', 'diu', 'bạn'), vw('he', 'hi', 'anh ấy'), vw('she', 'shi', 'cô ấy'), vw('we', 'uy', 'chúng tôi'), vw('they', 'đây', 'họ'), vw('student', 'xtiu-đần-t', 'học sinh'), vw('teacher', 'ti-chờ', 'giáo viên')],
    phrases: [ph('I am a student.', 'ai em ơ xtiu-đần-t', 'Tôi là học sinh.'), ph('You are a teacher.', 'diu a ơ ti-chờ', 'Bạn là giáo viên.'), ph('He is my brother.', 'hi íz mai brá-đờ', 'Anh ấy là anh trai tôi.'), ph('She is my sister.', 'shi íz mai xít-tờ', 'Cô ấy là chị gái tôi.'), ph('We are students.', 'uy a xtiu-đần-ts', 'Chúng tôi là học sinh.')],
    dialogue: {
      lines: [['Ann', 'Who is he?'], ['Bob', 'He is my brother.'], ['Ann', 'And who is she?'], ['Bob', 'She is my sister. We are students.']],
      vi: 'Ann: Anh ấy là ai? / Bob: Anh ấy là anh trai tôi. / Ann: Còn cô ấy là ai? / Bob: Cô ấy là chị gái tôi. Chúng tôi là học sinh.',
      qs: [dq('"He" là ai?', ['anh trai của Bob', 'giáo viên', 'bố của Bob', 'bạn của Ann'], 'Bob: "He is my brother".'), dq('Bob và anh chị em của mình là ai?', ['học sinh', 'giáo viên', 'bác sĩ', 'y tá'], '"We are students".')],
    },
    reading: {
      title: 'Nam và bạn bè', text: 'My name is Nam. I am a student. This is my friend Lan. She is a student too. Mr. Brown is our teacher. He is from England. We are happy.',
      vi: 'Tên tôi là Nam. Tôi là học sinh. Đây là bạn tôi, Lan. Cô ấy cũng là học sinh. Thầy Brown là giáo viên của chúng tôi. Thầy ấy đến từ nước Anh. Chúng tôi vui.',
      gloss: [['friend', 'bạn bè'], ['too', 'cũng'], ['our', 'của chúng tôi'], ['England', 'nước Anh'], ['happy', 'vui']],
      qs: [mcq('Nam là ai?', ['học sinh', 'giáo viên', 'bác sĩ', 'y tá'], '"I am a student".'), mcq('Lan là ai?', ['bạn của Nam', 'chị của Nam', 'giáo viên', 'mẹ của Nam'], '"my friend Lan".'), mcq('Thầy Brown đến từ đâu?', ['England', 'Vietnam', 'Canada', 'America'], '"He is from England".'), fill('Lan is a ___ too.', ['student'], '"She is a student too".'), fill('Mr. Brown is ___ teacher.', ['our'], '"our teacher" = giáo viên của chúng tôi.')],
    },
    writing: [ws('Viết: "Tôi là học sinh."', ['I am a student.'], 'I + am + a + danh từ.'), ws('Viết: "Cô ấy là giáo viên."', ['She is a teacher.'], 'she đi với is.'), ws('Viết: "Họ là học sinh."', ['They are students.'], 'they đi với are; danh từ số nhiều thêm -s, không dùng "a".'), ww('Viết từ tiếng Anh nghĩa là "chúng tôi".', ['we'], 'we = chúng tôi.')],
  }),

  lesson({
    id: 'l2-2', level: 2, title: 'Động từ To Be: am / is / are',
    summary: 'Chia động từ To Be đúng với từng chủ ngữ.',
    theory: [
      { h: 'To Be nghĩa là "thì, là, ở"', rows: [['Chủ ngữ', 'To Be', 'Rút gọn', 'Ví dụ'], ['I', 'am', "I'm", 'I am happy.'], ['he / she / it', 'is', "he's / she's / it's", 'She is tall.'], ['you / we / they', 'are', "you're / we're / they're", 'They are tired.']] },
      { h: 'Ghi nhớ nhanh', p: 'I → am (chỉ một mình "I"). He/She/It → is. You/We/They → are. Tên một người → is (Tom is...). Hai người trở lên → are (Tom and Anna are...).' },
      { h: 'Tính từ chỉ trạng thái', p: 'Sau To Be thường là tính từ: happy (vui), sad (buồn), tall (cao), tired (mệt), hungry (đói), busy (bận).' },
    ],
    vocab: [vw('happy', 'hép-pi', 'vui'), vw('sad', 'xét', 'buồn'), vw('tall', 'to-l', 'cao'), vw('short', 'sho-t', 'thấp / ngắn'), vw('hungry', 'háng-gri', 'đói'), vw('tired', 'thai-ợd', 'mệt'), vw('good', 'gút', 'tốt'), vw('busy', 'bí-di', 'bận')],
    phrases: [ph('I am happy.', 'ai em hép-pi', 'Tôi vui.'), ph('He is tall.', 'hi íz to-l', 'Anh ấy cao.'), ph('She is busy.', 'shi íz bí-di', 'Cô ấy bận.'), ph('They are tired.', 'đây a thai-ợd', 'Họ mệt.'), ph('We are hungry.', 'uy a háng-gri', 'Chúng tôi đói.')],
    dialogue: {
      lines: [['Amy', 'How are you?'], ['Ben', 'I am fine, thank you. And you?'], ['Amy', 'I am tired.'], ['Ben', 'Oh, I am sorry to hear that.']],
      vi: 'Amy: Bạn khỏe không? / Ben: Tôi khỏe, cảm ơn. Còn bạn? / Amy: Tôi mệt. / Ben: Ồ, tôi tiếc khi nghe điều đó.',
      qs: [dq('Ben cảm thấy thế nào?', ['khỏe', 'mệt', 'buồn', 'đói'], 'Ben: "I am fine".'), dq('Amy cảm thấy thế nào?', ['mệt', 'khỏe', 'vui', 'bận'], 'Amy: "I am tired".')],
    },
    reading: {
      title: 'Một ngày thứ Sáu', text: 'Tom and Anna are at school. Tom is tall. Anna is short. They are happy because it is Friday. The teacher is busy. The students are hungry.',
      vi: 'Tom và Anna ở trường. Tom cao. Anna thấp. Họ vui vì hôm nay là thứ Sáu. Giáo viên bận. Các học sinh đói.',
      gloss: [['at school', 'ở trường'], ['because', 'bởi vì'], ['Friday', 'thứ Sáu'], ['busy', 'bận']],
      qs: [mcq('Ai cao?', ['Tom', 'Anna', 'The teacher', 'The students'], '"Tom is tall".'), mcq('Vì sao họ vui?', ['Vì hôm nay là thứ Sáu', 'Vì họ đói', 'Vì họ bận', 'Vì giáo viên nghỉ'], '"because it is Friday".'), mcq('Ai bận?', ['The teacher', 'Tom', 'Anna', 'The students'], '"The teacher is busy".'), fill('Anna is ___.', ['short'], '"Anna is short".'), fill('The students are ___.', ['hungry'], '"The students are hungry".')],
    },
    writing: [ws('Viết: "Tôi vui."', ['I am happy.'], 'I đi với am.'), ws('Viết: "Anh ấy cao."', ['He is tall.'], 'he đi với is.'), ws('Viết: "Chúng tôi đói."', ['We are hungry.'], 'we đi với are.'), ws('Viết: "Cô ấy bận."', ['She is busy.'], 'she đi với is.')],
  }),
];
