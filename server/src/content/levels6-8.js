import { lesson, vw, ph, mcq, fill, ws, ww, dq } from './helpers.js';

export default [
  /* ===================== LEVEL 6 ===================== */
  lesson({
    id: 'l6-1', level: 6, title: 'Quá khứ đơn: was/were và động từ có quy tắc',
    summary: 'Kể chuyện đã xảy ra với was/were và V-ed.',
    theory: [
      { h: 'Khi nào dùng?', p: 'Diễn tả hành động ĐÃ XẢY RA và kết thúc. Dấu hiệu: yesterday, last night, last week, in 2020, ... ago.' },
      { h: 'To Be quá khứ', rows: [['Chủ ngữ', 'To Be quá khứ', 'Ví dụ'], ['I / he / she / it', 'was', 'I was at home.'], ['you / we / they', 'were', 'They were tired.']] },
      { h: 'Động từ có quy tắc: thêm -ed', rows: [['Quy tắc', 'Ví dụ'], ['Thêm -ed', 'walk → walked, play → played'], ['Tận cùng e → thêm -d', 'live → lived'], ['phụ âm + y → ied', 'study → studied']] },
    ],
    vocab: [vw('yesterday', 'dzét-xtờ-đây', 'hôm qua'), vw('walked', 'uóc-kt', 'đã đi bộ'), vw('played', 'plây-d', 'đã chơi'), vw('watched', 'uót-cht', 'đã xem'), vw('cleaned', 'clin-d', 'đã dọn dẹp'), vw('visited', 'vi-zít-tịt', 'đã thăm'), vw('worked', 'uơ-kt', 'đã làm việc'), vw('were', 'uơ', 'thì / là (quá khứ số nhiều)')],
    phrases: [ph('I was at home yesterday.', 'ai uóz ét hôm dzét-xtờ-đây', 'Hôm qua tôi ở nhà.'), ph('They were tired last night.', 'đây uơ thai-ợd lát nai-t', 'Tối qua họ mệt.'), ph('She watched TV yesterday.', 'shi uót-cht ti-vi dzét-xtờ-đây', 'Hôm qua cô ấy đã xem TV.'), ph('We played football on Sunday.', 'uy plây-d phút-bo-l on xân-đây', 'Chúng tôi đã chơi bóng đá vào Chủ nhật.'), ph('He visited his grandmother.', 'hi vi-zít-tịt híz gren-ma-đờ', 'Anh ấy đã thăm bà của mình.')],
    dialogue: {
      lines: [['Amy', 'Where were you yesterday?'], ['Ben', 'I was at home. I cleaned my room and watched TV.'], ['Amy', 'Was your brother at home?'], ['Ben', 'No, he was at school.']],
      vi: 'Amy: Hôm qua bạn ở đâu? / Ben: Mình ở nhà. Mình dọn phòng và xem TV. / Amy: Anh trai bạn có ở nhà không? / Ben: Không, anh ấy ở trường.',
      qs: [dq('Ben đã làm gì hôm qua?', ['dọn phòng và xem TV', 'đi chợ', 'chơi bóng đá', 'đi bơi'], '"I cleaned my room and watched TV".'), dq('Anh trai của Ben ở đâu?', ['ở trường', 'ở nhà', 'ở công viên', 'ở chợ'], '"he was at school".')],
    },
    reading: {
      title: 'Chủ nhật ở nhà bà', text: 'Last Sunday, my family visited my grandmother. We walked in her garden and played games. My father worked in the garden. We watched TV in the evening. We were very happy.',
      vi: 'Chủ nhật tuần trước, gia đình tôi đã thăm bà. Chúng tôi đi dạo trong vườn và chơi trò chơi. Bố tôi làm việc trong vườn. Buổi tối chúng tôi xem TV. Chúng tôi rất vui.',
      gloss: [['last Sunday', 'Chủ nhật tuần trước'], ['garden', 'khu vườn'], ['games', 'trò chơi'], ['grandmother', 'bà']],
      qs: [mcq('Gia đình đã thăm ai?', ['bà', 'ông', 'cô giáo', 'bạn bè'], '"visited my grandmother".'), mcq('Bố đã làm gì?', ['làm việc trong vườn', 'xem TV', 'chơi trò chơi', 'nấu ăn'], '"My father worked in the garden".'), mcq('Họ cảm thấy thế nào?', ['rất vui', 'rất mệt', 'rất buồn', 'rất đói'], '"We were very happy".'), fill('We ___ TV in the evening.', ['watched'], 'watch → watched.'), fill('We ___ very happy.', ['were'], 'we đi với were.')],
    },
    writing: [ws('Viết: "Hôm qua tôi ở nhà."', ['I was at home yesterday.', 'Yesterday I was at home.', 'Yesterday, I was at home.'], 'I đi với was (quá khứ của am).'), ws('Viết: "Tối qua họ mệt."', ['They were tired last night.', 'Last night they were tired.', 'Last night, they were tired.'], 'they đi với were.'), ws('Viết: "Hôm qua cô ấy đã xem TV."', ['She watched TV yesterday.', 'Yesterday she watched TV.', 'Yesterday, she watched TV.'], 'watch + ed = watched.'), ws('Viết: "Chúng tôi đã chơi bóng đá vào Chủ nhật."', ['We played football on Sunday.', 'On Sunday we played football.', 'On Sunday, we played football.'], 'play + ed = played. Thứ trong tuần viết hoa: Sunday.')],
  }),

  lesson({
    id: 'l6-2', level: 6, title: 'Quá khứ đơn: bất quy tắc, phủ định, nghi vấn',
    summary: 'Học went, ate, saw, bought... và did / did not.',
    theory: [
      { h: 'Động từ bất quy tắc', rows: [['Nguyên mẫu', 'Quá khứ', 'Nghĩa'], ['go', 'went', 'đi'], ['eat', 'ate', 'ăn'], ['see', 'saw', 'thấy'], ['buy', 'bought', 'mua'], ['have', 'had', 'có'], ['make', 'made', 'làm / tạo']] },
      { h: 'Phủ định', p: 'Chủ ngữ + did not (didn\'t) + V nguyên mẫu\nHe did not go to school. (KHÔNG viết "did not went")' },
      { h: 'Nghi vấn', p: 'Did + chủ ngữ + V nguyên mẫu ...?\nDid you see the movie? → Yes, I did. / No, I did not.' },
    ],
    vocab: [vw('went', 'uen-t', 'đã đi'), vw('ate', 'ết', 'đã ăn'), vw('saw', 'xo', 'đã thấy'), vw('bought', 'bo-t', 'đã mua'), vw('had', 'hát', 'đã có'), vw('made', 'mêy-đ', 'đã làm'), vw('did', 'đít', 'đã (trợ động từ)'), vw('market', 'mác-kịt', 'cái chợ')],
    phrases: [ph('I went to the market yesterday.', 'ai uen-t tu đờ mác-kịt dzét-xtờ-đây', 'Hôm qua tôi đã đi chợ.'), ph('She bought a new bag.', 'shi bo-t ơ niu bég', 'Cô ấy đã mua một cái túi mới.'), ph('We ate rice for dinner.', 'uy ết rai-s pho đi-nờ', 'Chúng tôi đã ăn cơm vào bữa tối.'), ph('He did not go to school.', 'hi đít nót gâu tu xcu-l', 'Anh ấy đã không đi học.'), ph('Did you see the movie?', 'đít diu xi đờ mu-vi', 'Bạn đã xem bộ phim chưa?')],
    dialogue: {
      lines: [['Ann', 'Did you go to the party last night?'], ['Bob', 'Yes, I did. I saw many friends.'], ['Ann', 'Did you eat cake?'], ['Bob', 'Yes, I did. I ate two pieces!']],
      vi: 'Ann: Tối qua bạn có đi dự tiệc không? / Bob: Có. Mình gặp nhiều bạn. / Ann: Bạn có ăn bánh không? / Bob: Có. Mình ăn hai miếng!',
      qs: [dq('Bob đã thấy ai ở bữa tiệc?', ['nhiều bạn bè', 'giáo viên', 'gia đình', 'không ai cả'], '"I saw many friends".'), dq('Bob đã ăn mấy miếng bánh?', ['2', '1', '3', '4'], '"I ate two pieces".')],
    },
    reading: {
      title: 'Đi chợ cùng mẹ', text: 'Yesterday, Mai went to the market with her mother. They bought fruit and vegetables. Mai did not buy sweets. At home, she made a salad. Her family ate dinner at seven.',
      vi: 'Hôm qua, Mai đã đi chợ cùng mẹ. Họ mua trái cây và rau. Mai không mua kẹo. Ở nhà, cô làm món salad. Gia đình cô ăn tối lúc bảy giờ.',
      gloss: [['fruit', 'trái cây'], ['vegetables', 'rau củ'], ['sweets', 'kẹo'], ['salad', 'món salad']],
      qs: [mcq('Mai đã đi đâu?', ['the market', 'the school', 'the park', 'the cinema'], '"went to the market".'), mcq('Mai có mua kẹo không?', ['Không', 'Có', 'Mua nhiều', 'Không biết'], '"Mai did not buy sweets".'), mcq('Ở nhà Mai đã làm gì?', ['làm món salad', 'xem TV', 'ngủ', 'học bài'], '"she made a salad".'), fill('Mai ___ to the market.', ['went'], 'go → went.'), fill('Her family ___ dinner at seven.', ['ate'], 'eat → ate.')],
    },
    writing: [ws('Viết: "Hôm qua tôi đã đi chợ."', ['I went to the market yesterday.', 'Yesterday I went to the market.', 'Yesterday, I went to the market.'], 'go → went (bất quy tắc).'), ws('Viết: "Cô ấy đã mua một cái túi mới."', ['She bought a new bag.'], 'buy → bought (bất quy tắc).'), ws('Viết: "Anh ấy đã không đi học."', ['He did not go to school.'], 'did not + V NGUYÊN MẪU (go), không dùng went.'), ws('Viết câu hỏi: "Bạn đã xem bộ phim chưa?"', ['Did you see the movie?'], 'Did + you + see (nguyên mẫu) ...?')],
  }),

  /* ===================== LEVEL 7 ===================== */
  lesson({
    id: 'l7-1', level: 7, title: 'Tương lai đơn: câu khẳng định',
    summary: 'Nói về kế hoạch và dự đoán với will.',
    theory: [
      { h: 'Khi nào dùng?', p: 'Diễn tả việc SẼ xảy ra, quyết định tức thời hoặc dự đoán. Dấu hiệu: tomorrow, next week, tonight, soon, in the future.' },
      { h: 'Cấu trúc', p: 'Chủ ngữ + will + V nguyên mẫu (mọi chủ ngữ đều giống nhau)\nI will call you. She will visit. It will rain.\nRút gọn: I\'ll, she\'ll, we\'ll...' },
      { h: 'Lưu ý', p: 'Sau will luôn dùng động từ nguyên mẫu, KHÔNG thêm -s hay -ing: He will go (không phải "He will goes").' },
    ],
    vocab: [vw('tomorrow', 'tơ-mo-râu', 'ngày mai'), vw('tonight', 'tơ-nai-t', 'tối nay'), vw('next week', 'nếch-x-t uík', 'tuần tới'), vw('will', 'uồ', 'sẽ'), vw('travel', 'tra-vồ', 'du lịch'), vw('soon', 'xun', 'sớm, chẳng bao lâu'), vw('weekend', 'uík-end', 'cuối tuần'), vw('holiday', 'hó-lờ-đây', 'kỳ nghỉ')],
    phrases: [ph('I will call you tomorrow.', 'ai uồ co-l diu tơ-mo-râu', 'Ngày mai tôi sẽ gọi bạn.'), ph('She will visit her grandmother next week.', 'shi uồ vi-zít hơ gren-ma-đờ nếch-x-t uík', 'Tuần tới cô ấy sẽ thăm bà.'), ph('We will travel to Da Nang.', 'uy uồ tra-vồ tu đa nang', 'Chúng tôi sẽ đi du lịch Đà Nẵng.'), ph('It will be sunny tomorrow.', 'ít uồ bi xân-ni tơ-mo-râu', 'Ngày mai trời sẽ nắng.'), ph('They will come soon.', 'đây uồ cam xun', 'Họ sẽ đến sớm thôi.')],
    dialogue: {
      lines: [['Amy', 'What will you do this weekend?'], ['Ben', 'I will visit my grandparents.'], ['Amy', 'I will stay at home and read a book.'], ['Ben', 'It will rain on Sunday, so that is a good plan.']],
      vi: 'Amy: Cuối tuần này bạn sẽ làm gì? / Ben: Mình sẽ thăm ông bà. / Amy: Mình sẽ ở nhà đọc sách. / Ben: Chủ nhật trời sẽ mưa nên đó là kế hoạch tốt.',
      qs: [dq('Ben sẽ làm gì vào cuối tuần?', ['thăm ông bà', 'ở nhà đọc sách', 'đi bơi', 'đi du lịch'], '"I will visit my grandparents".'), dq('Thời tiết Chủ nhật thế nào?', ['sẽ mưa', 'sẽ nắng', 'sẽ lạnh', 'sẽ có tuyết'], '"It will rain on Sunday".')],
    },
    reading: {
      title: 'Tuần tới bận rộn', text: 'Next week will be busy. On Monday, I will meet my teacher. On Wednesday, we will visit a museum. At the weekend, my family will travel to Da Lat. It will be cool there. I will take many photos.',
      vi: 'Tuần tới sẽ bận. Thứ Hai tôi sẽ gặp giáo viên. Thứ Tư chúng tôi sẽ thăm bảo tàng. Cuối tuần gia đình tôi sẽ đi Đà Lạt. Ở đó trời sẽ mát. Tôi sẽ chụp nhiều ảnh.',
      gloss: [['museum', 'bảo tàng'], ['cool', 'mát mẻ'], ['photo', 'bức ảnh'], ['meet', 'gặp']],
      qs: [mcq('Họ sẽ thăm bảo tàng khi nào?', ['Wednesday', 'Monday', 'Friday', 'Sunday'], '"On Wednesday, we will visit a museum".'), mcq('Gia đình sẽ đi du lịch ở đâu?', ['Da Lat', 'Da Nang', 'Hanoi', 'Hue'], '"travel to Da Lat".'), mcq('Thời tiết ở đó sẽ thế nào?', ['mát', 'nóng', 'mưa', 'lạnh buốt'], '"It will be cool there".'), fill('I will ___ my teacher on Monday.', ['meet'], 'will + V nguyên mẫu.'), fill('I will take many ___.', ['photos'], 'photos = những bức ảnh.')],
    },
    writing: [ws('Viết: "Ngày mai tôi sẽ gọi bạn."', ['I will call you tomorrow.', 'Tomorrow I will call you.', 'Tomorrow, I will call you.'], 'I + will + call (nguyên mẫu). Có thể viết "I\'ll".'), ws('Viết: "Tuần tới cô ấy sẽ thăm bà."', ['She will visit her grandmother next week.', 'Next week she will visit her grandmother.', 'Next week, she will visit her grandmother.'], 'She + will + visit (không thêm -s).'), ws('Viết: "Chúng tôi sẽ đi du lịch Đà Nẵng."', ['We will travel to Da Nang.'], 'Tên địa danh viết hoa: Da Nang.'), ws('Viết: "Ngày mai trời sẽ nắng."', ['It will be sunny tomorrow.', 'Tomorrow it will be sunny.', 'Tomorrow, it will be sunny.'], 'It will be + tính từ.')],
  }),

  lesson({
    id: 'l7-2', level: 7, title: 'Tương lai đơn: phủ định và nghi vấn',
    summary: 'will not (won\'t) và Will ...?',
    theory: [
      { h: 'Phủ định', p: 'Chủ ngữ + will not (won\'t) + V nguyên mẫu\nI will not be late. She won\'t come.' },
      { h: 'Nghi vấn', p: 'Will + chủ ngữ + V nguyên mẫu ...?\nWill you help me? → Yes, I will. / No, I will not.' },
      { h: 'Mẫu câu hữu ích', rows: [['Tiếng Anh', 'Nghĩa'], ['Maybe...', 'Có lẽ...'], ['I think it will...', 'Tôi nghĩ nó sẽ...'], ['Will you help me?', 'Bạn sẽ giúp tôi chứ?']] },
    ],
    vocab: [vw('maybe', 'mêy-bi', 'có lẽ'), vw('party', 'pa-ti', 'bữa tiệc'), vw('exam', 'ích-đzem', 'kỳ thi'), vw('pass', 'pát-s', 'vượt qua / đỗ'), vw('win', 'uyn', 'thắng'), vw('help', 'help', 'giúp đỡ'), vw('bring', 'brinh', 'mang theo'), vw('cake', 'kêy-k', 'bánh ngọt')],
    phrases: [ph('I will not be late.', 'ai uồ nót bi lêy-t', 'Tôi sẽ không trễ.'), ph('She will not come to the party.', 'shi uồ nót cam tu đờ pa-ti', 'Cô ấy sẽ không đến bữa tiệc.'), ph('Will you help me?', 'uồ diu help mi', 'Bạn sẽ giúp tôi chứ?'), ph('Will it rain tomorrow?', 'uồ ít rên tơ-mo-râu', 'Ngày mai trời sẽ mưa phải không?'), ph('He will pass the exam.', 'hi uồ pát-s đi ích-đzem', 'Anh ấy sẽ đỗ kỳ thi.')],
    dialogue: {
      lines: [['Amy', 'Will you come to my party tomorrow?'], ['Ben', 'Yes, I will. I will bring a cake.'], ['Amy', 'Will your brother come too?'], ['Ben', 'No, he will not. He will study for an exam.']],
      vi: 'Amy: Ngày mai bạn sẽ đến tiệc của mình chứ? / Ben: Có. Mình sẽ mang bánh. / Amy: Anh trai bạn cũng đến chứ? / Ben: Không. Anh ấy sẽ học cho kỳ thi.',
      qs: [dq('Ben sẽ mang gì đến bữa tiệc?', ['bánh', 'hoa', 'sách', 'nước'], '"I will bring a cake".'), dq('Anh trai của Ben sẽ làm gì?', ['học cho kỳ thi', 'đến bữa tiệc', 'đi du lịch', 'đi chợ'], '"He will study for an exam".')],
    },
    reading: {
      title: 'Sinh nhật của Lan', text: 'Tomorrow is Lan\'s birthday. She will have a party at home. Her friends will come at six. Her brother will not come because he will study for an exam. Maybe it will rain, but the party will be fun.',
      vi: 'Ngày mai là sinh nhật của Lan. Cô sẽ tổ chức tiệc ở nhà. Bạn bè sẽ đến lúc sáu giờ. Anh trai cô sẽ không đến vì anh sẽ học cho kỳ thi. Có thể trời sẽ mưa, nhưng bữa tiệc sẽ vui.',
      gloss: [['birthday', 'sinh nhật'], ['fun', 'vui vẻ'], ['maybe', 'có lẽ'], ['exam', 'kỳ thi']],
      qs: [mcq('Bạn bè sẽ đến lúc mấy giờ?', ['six', 'five', 'seven', 'eight'], '"Her friends will come at six".'), mcq('Anh trai của Lan có đến không?', ['Không', 'Có', 'Có thể', 'Đến muộn'], '"will not come".'), mcq('Vì sao anh trai không đến?', ['Vì anh ấy sẽ học cho kỳ thi', 'Vì anh ấy bị ốm', 'Vì trời mưa', 'Vì anh ấy đi du lịch'], '"because he will study for an exam".'), fill('Lan will have a ___ at home.', ['party'], '"She will have a party at home".'), fill('Her brother ___ not come.', ['will'], 'will not come = sẽ không đến.')],
    },
    writing: [ws('Viết: "Tôi sẽ không trễ."', ['I will not be late.'], 'will not + be + tính từ. Có thể viết "won\'t".'), ws('Viết: "Cô ấy sẽ không đến bữa tiệc."', ['She will not come to the party.'], 'will not + V nguyên mẫu (come).'), ws('Viết câu hỏi: "Bạn sẽ giúp tôi chứ?"', ['Will you help me?'], 'Will + you + help ...?'), ws('Viết câu hỏi: "Ngày mai trời sẽ mưa phải không?"', ['Will it rain tomorrow?'], 'Will + it + rain ...? Kết thúc bằng dấu ?.')],
  }),

  /* ===================== LEVEL 8 ===================== */
  lesson({
    id: 'l8-1', level: 8, title: 'Giao tiếp: mua sắm và nhà hàng',
    summary: 'Hỏi giá, gọi món, thanh toán.',
    theory: [
      { h: 'Mẫu câu khi mua sắm', rows: [['Tiếng Anh', 'Nghĩa'], ['How much is this shirt?', 'Cái áo này giá bao nhiêu?'], ['It is too expensive.', 'Nó quá đắt.'], ['Can I pay by card?', 'Tôi trả bằng thẻ được không?'], ['It is cheap.', 'Nó rẻ.']] },
      { h: 'Mẫu câu ở nhà hàng', rows: [['Tiếng Anh', 'Nghĩa'], ['Can I have the menu, please?', 'Cho tôi xem thực đơn.'], ['I would like a glass of water.', 'Tôi muốn một ly nước.'], ['The bill, please.', 'Cho tôi tính tiền.']] },
      { h: 'Lịch sự', p: '"Can I ...?" và "I would like ..." lịch sự hơn "I want ...". Thêm "please" khi nhờ vả.' },
    ],
    vocab: [vw('menu', 'men-diu', 'thực đơn'), vw('water', 'uó-tờ', 'nước'), vw('price', 'prai-s', 'giá'), vw('expensive', 'ích-xpen-xịp', 'đắt'), vw('cheap', 'chíp', 'rẻ'), vw('pay', 'pây', 'trả tiền'), vw('waiter', 'uêy-tờ', 'người phục vụ'), vw('bill', 'bil', 'hóa đơn')],
    phrases: [ph('How much is this shirt?', 'hao mắt-ch íz đít shớt', 'Cái áo này giá bao nhiêu?'), ph('Can I have the menu, please?', 'kén ai hép đờ men-diu, plíz', 'Cho tôi xem thực đơn được không?'), ph('I would like a glass of water.', 'ai uút lai-k ơ glát-s ốp uó-tờ', 'Tôi muốn một ly nước.'), ph('It is too expensive.', 'ít íz tu ích-xpen-xịp', 'Cái này quá đắt.'), ph('Can I pay by card?', 'kén ai pây bai các-đ', 'Tôi trả bằng thẻ được không?')],
    dialogue: {
      lines: [['Waiter', 'Good evening. Can I help you?'], ['Guest', 'Yes, I would like a pizza and a glass of water.'], ['Waiter', 'Anything else?'], ['Guest', 'No, thank you. How much is it?'], ['Waiter', 'It is ten dollars.']],
      vi: 'Phục vụ: Chào buổi tối. Tôi giúp gì được ạ? / Khách: Vâng, tôi muốn một cái pizza và một ly nước. / Phục vụ: Còn gì nữa không ạ? / Khách: Không, cảm ơn. Giá bao nhiêu vậy? / Phục vụ: Mười đô la ạ.',
      qs: [dq('Khách gọi món gì?', ['pizza và một ly nước', 'cơm và trà', 'bánh mì và sữa', 'salad và cà phê'], '"a pizza and a glass of water".'), dq('Giá là bao nhiêu?', ['10 đô la', '5 đô la', '20 đô la', '15 đô la'], '"It is ten dollars".')],
    },
    reading: {
      title: 'Ở cửa hàng nhỏ', text: 'Mai goes to a small shop. A shirt is twenty dollars. A hat is five dollars. The shirt is too expensive, so she buys the hat. She pays by card and says thank you.',
      vi: 'Mai đến một cửa hàng nhỏ. Cái áo giá hai mươi đô. Cái mũ giá năm đô. Cái áo quá đắt nên cô mua cái mũ. Cô trả bằng thẻ và nói cảm ơn.',
      gloss: [['shop', 'cửa hàng'], ['shirt', 'áo sơ mi'], ['hat', 'cái mũ'], ['so', 'vì vậy']],
      qs: [mcq('Cái mũ giá bao nhiêu?', ['5 đô', '20 đô', '10 đô', '15 đô'], '"A hat is five dollars".'), mcq('Vì sao Mai không mua cái áo?', ['Vì nó quá đắt', 'Vì nó nhỏ', 'Vì nó cũ', 'Vì cô không thích màu'], '"The shirt is too expensive".'), mcq('Mai trả tiền bằng cách nào?', ['bằng thẻ', 'bằng tiền mặt', 'chuyển khoản', 'không trả'], '"She pays by card".'), fill('A shirt is ___ dollars.', ['twenty', '20'], 'twenty = hai mươi.'), fill('The shirt is too ___.', ['expensive'], 'too expensive = quá đắt.')],
    },
    writing: [ws('Viết câu hỏi: "Cái áo này giá bao nhiêu?"', ['How much is this shirt?'], 'How much + is + this + danh từ?'), ws('Viết câu hỏi lịch sự: "Tôi có thể xem thực đơn được không?"', ['Can I have the menu, please?', 'Can I see the menu, please?'], 'Can I have ..., please? là mẫu lịch sự.'), ws('Viết: "Cái này quá đắt."', ['It is too expensive.'], 'too + tính từ = quá ...'), ws('Viết câu hỏi: "Tôi trả bằng thẻ được không?"', ['Can I pay by card?'], 'Can + I + pay + by card?')],
  }),

  lesson({
    id: 'l8-2', level: 8, title: 'Giao tiếp: hỏi đường và giờ giấc',
    summary: 'Hỏi đường, chỉ đường, nói giờ.',
    theory: [
      { h: 'Chỉ đường', rows: [['Tiếng Anh', 'Nghĩa'], ['Go straight.', 'Đi thẳng.'], ['Turn left / right.', 'Rẽ trái / phải.'], ['It is near / far.', 'Nó gần / xa.'], ['It is next to the bank.', 'Nó ở cạnh ngân hàng.']] },
      { h: 'Nói giờ', rows: [['Giờ', 'Tiếng Anh'], ['3:00', "It is three o'clock."], ['3:15', 'It is a quarter past three.'], ['3:30', 'It is half past three / three thirty.'], ['3:45', 'It is a quarter to four.']] },
      { h: 'Hỏi giờ', p: 'What time is it? → It is ... Có thể nói gọn "It is three thirty."' },
    ],
    vocab: [vw('left', 'left', 'bên trái'), vw('right', 'rai-t', 'bên phải'), vw('straight', 'xtrêy-t', 'thẳng'), vw('turn', 'tơn', 'rẽ'), vw('near', 'ni-ờ', 'gần'), vw('station', 'xtêy-shần', 'nhà ga'), vw('bank', 'bánh-k', 'ngân hàng'), vw('minutes', 'mi-nịt-s', 'phút')],
    phrases: [ph('Where is the station?', 'we-ơ íz đờ xtêy-shần', 'Nhà ga ở đâu?'), ph('Turn left at the bank.', 'tơn left ét đờ bánh-k', 'Rẽ trái ở ngân hàng.'), ph('Go straight and turn right.', 'gâu xtrêy-t en tơn rai-t', 'Đi thẳng rồi rẽ phải.'), ph('What time is it?', 'oát tai-m íz ít', 'Mấy giờ rồi?'), ph('It is half past three.', 'ít íz hap pát-s thri', 'Bây giờ là ba giờ rưỡi.')],
    dialogue: {
      lines: [['Tourist', 'Excuse me, where is the station?'], ['Local', 'Go straight and turn left at the bank.'], ['Tourist', 'Is it far?'], ['Local', 'No, it is near. About five minutes.']],
      vi: 'Khách: Xin lỗi, nhà ga ở đâu ạ? / Người địa phương: Đi thẳng rồi rẽ trái ở ngân hàng. / Khách: Có xa không? / Người địa phương: Không, gần thôi. Khoảng năm phút.',
      qs: [dq('Phải rẽ ở đâu?', ['rẽ trái ở ngân hàng', 'rẽ phải ở ngân hàng', 'rẽ trái ở công viên', 'đi thẳng mãi'], '"turn left at the bank".'), dq('Đi mất bao lâu?', ['khoảng 5 phút', 'khoảng 10 phút', 'khoảng 15 phút', 'khoảng 1 giờ'], '"About five minutes".')],
    },
    reading: {
      title: 'Đường đến trường', text: 'My school is near the park. From my house, go straight for two blocks, then turn right. The school starts at eight o\'clock. I leave home at seven thirty. The walk takes about fifteen minutes.',
      vi: 'Trường tôi ở gần công viên. Từ nhà tôi, đi thẳng hai dãy phố rồi rẽ phải. Trường bắt đầu lúc tám giờ. Tôi rời nhà lúc bảy giờ ba mươi. Đi bộ mất khoảng mười lăm phút.',
      gloss: [['block', 'dãy phố'], ['starts', 'bắt đầu'], ['leave', 'rời đi'], ['takes', 'mất (thời gian)']],
      qs: [mcq('Trường học bắt đầu lúc mấy giờ?', ['eight o\'clock', 'seven o\'clock', 'nine o\'clock', 'seven thirty'], '"starts at eight o\'clock".'), mcq('Trường ở đâu?', ['gần công viên', 'gần ngân hàng', 'gần nhà ga', 'gần chợ'], '"near the park".'), mcq('Đi bộ mất bao lâu?', ['khoảng 15 phút', 'khoảng 5 phút', 'khoảng 30 phút', 'khoảng 1 giờ'], '"about fifteen minutes".'), fill('Go straight, then turn ___.', ['right'], '"then turn right".'), fill('I leave home at seven ___.', ['thirty'], '"seven thirty" = 7:30.')],
    },
    writing: [ws('Viết câu hỏi: "Nhà ga ở đâu?"', ['Where is the station?'], 'Where + is + the + danh từ?'), ws('Viết: "Rẽ trái ở ngân hàng."', ['Turn left at the bank.'], 'Câu mệnh lệnh bắt đầu bằng động từ: Turn ...'), ws('Viết câu hỏi: "Mấy giờ rồi?"', ['What time is it?'], 'What time is it? là cách hỏi giờ chuẩn.'), ws('Viết: "Bây giờ là ba giờ rưỡi."', ['It is half past three.', 'It is three thirty.', 'It is 3:30.'], 'half past three = 3 giờ rưỡi (half = một nửa).')],
  }),
];
