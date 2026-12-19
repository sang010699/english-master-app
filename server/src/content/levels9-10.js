import { lesson, vw, ph, mcq, fill, ws, wf, dq } from './helpers.js';

export default [
  /* ===================== LEVEL 9 ===================== */
  lesson({
    id: 'l9-1', level: 9, title: 'Đọc và viết: giới thiệu bản thân',
    summary: 'Viết đoạn văn ngắn 3–4 câu giới thiệu bản thân.',
    theory: [
      { h: 'Cấu trúc một đoạn văn ngắn', p: 'Câu mở đầu (giới thiệu chủ đề) → 2–3 câu triển khai (thông tin chi tiết) → câu kết (cảm nghĩ).\nMỗi câu bắt đầu bằng chữ HOA và kết thúc bằng dấu chấm.' },
      { h: 'Từ nối cơ bản', rows: [['Từ nối', 'Nghĩa', 'Ví dụ'], ['and', 'và', 'I like tea and coffee.'], ['but', 'nhưng', 'I am busy, but I am happy.'], ['because', 'bởi vì', 'I like English because it is useful.'], ['also', 'cũng', 'I also like music.']] },
      { h: 'Dàn ý giới thiệu bản thân', p: '1) Tên: My name is ...\n2) Tuổi: I am ... years old.\n3) Nơi ở: I live in ...\n4) Sở thích: My hobby is ... / I like ...' },
    ],
    vocab: [vw('introduce', 'in-trờ-diu-s', 'giới thiệu'), vw('family', 'phem-mơ-li', 'gia đình'), vw('hobby', 'hó-bi', 'sở thích'), vw('because', 'bi-cóz', 'bởi vì'), vw('but', 'bắt', 'nhưng'), vw('also', 'ôl-xâu', 'cũng'), vw('live', 'liv', 'sống'), vw('useful', 'diu-s-phồ', 'hữu ích')],
    phrases: [ph('Let me introduce myself.', 'lét mi in-trờ-diu-s mai-xelf', 'Để tôi giới thiệu về bản thân.'), ph('I live in Hanoi with my family.', 'ai liv in ha-nôi uýt mai phem-mơ-li', 'Tôi sống ở Hà Nội cùng gia đình.'), ph('My hobby is reading books.', 'mai hó-bi íz ri-đinh búc-s', 'Sở thích của tôi là đọc sách.'), ph('I like English because it is useful.', 'ai lai-k inh-glích bi-cóz ít íz diu-s-phồ', 'Tôi thích tiếng Anh vì nó hữu ích.'), ph('I am busy, but I am happy.', 'ai em bí-di, bắt ai em hép-pi', 'Tôi bận nhưng tôi vui.')],
    dialogue: {
      lines: [['Teacher', 'Tell me about yourself.'], ['Hoa', 'My name is Hoa. I am twenty years old. I live in Hue with my family.'], ['Teacher', 'What is your hobby?'], ['Hoa', 'I like reading books because they are interesting.']],
      vi: 'Giáo viên: Hãy kể về em. / Hoa: Em tên là Hoa. Em hai mươi tuổi. Em sống ở Huế cùng gia đình. / Giáo viên: Sở thích của em là gì? / Hoa: Em thích đọc sách vì sách rất thú vị.',
      qs: [dq('Hoa sống ở đâu?', ['Huế', 'Hà Nội', 'Đà Nẵng', 'Sài Gòn'], '"I live in Hue".'), dq('Vì sao Hoa thích đọc sách?', ['vì sách thú vị', 'vì sách rẻ', 'vì sách nhẹ', 'vì giáo viên bảo'], '"because they are interesting".')],
    },
    reading: {
      title: 'Xin chào, tôi là Minh', text: 'Hello, my name is Minh. I am fifteen years old. I live in Da Nang with my parents and my sister. I am a student at Nguyen Hue School. My favorite subject is English because it is interesting. In my free time, I play football with my friends. I am happy because I have a good life.',
      vi: 'Xin chào, tên tôi là Minh. Tôi mười lăm tuổi. Tôi sống ở Đà Nẵng cùng bố mẹ và chị gái. Tôi là học sinh trường Nguyễn Huệ. Môn học yêu thích của tôi là tiếng Anh vì nó thú vị. Lúc rảnh, tôi chơi bóng đá với bạn. Tôi hạnh phúc vì có một cuộc sống tốt.',
      gloss: [['favorite', 'yêu thích'], ['subject', 'môn học'], ['interesting', 'thú vị'], ['free time', 'thời gian rảnh'], ['life', 'cuộc sống']],
      qs: [mcq('Minh bao nhiêu tuổi?', ['15', '12', '16', '20'], '"fifteen years old" = 15 tuổi.'), mcq('Minh sống cùng ai?', ['bố mẹ và chị gái', 'ông bà', 'bạn bè', 'một mình'], '"with my parents and my sister".'), mcq('Vì sao Minh thích tiếng Anh?', ['vì nó thú vị', 'vì nó dễ', 'vì giáo viên giỏi', 'vì nó ngắn'], '"because it is interesting".'), mcq('Minh làm gì lúc rảnh?', ['chơi bóng đá', 'xem TV', 'đọc sách', 'đi bơi'], '"I play football with my friends".'), fill('Minh lives in ___.', ['Da Nang'], '"I live in Da Nang".'), fill('He is a ___ at Nguyen Hue School.', ['student'], '"I am a student".')],
    },
    writing: [
      ws('Viết: "Tôi sống ở Hà Nội cùng gia đình."', ['I live in Hanoi with my family.', 'I live in Ha Noi with my family.'], 'live in + nơi chốn; with + người. Tên thành phố viết hoa.'),
      ws('Viết: "Sở thích của tôi là đọc sách."', ['My hobby is reading books.', 'My hobby is reading.'], 'My hobby is + V-ing.'),
      wf('Viết đoạn văn 3–4 câu giới thiệu bản thân: nêu tên, tuổi và nơi bạn sống.', {
        minSentences: 3, minWords: 12,
        requires: [
          { re: "(my name is|i am|i'm) [a-z]+", msg: 'Hãy giới thiệu tên của bạn, ví dụ: My name is Lan.' },
          { re: "(years? old|\\b\\d{1,2}\\b|\\b(ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty)\\b)", msg: 'Hãy nói tuổi của bạn, ví dụ: I am 20 years old.' },
          { re: '\\b(live|lives|from)\\b', msg: 'Hãy nói nơi bạn sống, ví dụ: I live in Hanoi.' },
        ],
        sample: 'My name is Lan. I am twenty years old. I live in Hanoi with my family. I like reading books.',
      }, 'Đoạn văn cần: mỗi câu viết hoa chữ đầu, kết thúc bằng dấu chấm, đúng chính tả và đủ ý (tên – tuổi – nơi sống).', 'Mẫu: My name is ... I am ... years old. I live in ...'),
    ],
  }),

  lesson({
    id: 'l9-2', level: 9, title: 'Đọc và viết: kể về một ngày',
    summary: 'Kể trình tự việc đã làm bằng First, Then, After that, Finally.',
    theory: [
      { h: 'Từ chỉ trình tự', rows: [['Từ', 'Nghĩa', 'Ví dụ'], ['First,', 'Đầu tiên,', 'First, I woke up at six.'], ['Then', 'Sau đó', 'Then I ate breakfast.'], ['After that,', 'Sau đó nữa,', 'After that, I went to school.'], ['Finally,', 'Cuối cùng,', 'Finally, I went to bed.']] },
      { h: 'Kể chuyện bằng quá khứ đơn', p: 'Dùng quá khứ đơn để kể việc đã xảy ra: woke up, ate, went, played, watched, did.\nNhớ: động từ bất quy tắc phải đúng dạng (go → went, eat → ate).' },
      { h: 'Chỉ buổi trong ngày', p: 'in the morning (buổi sáng), in the afternoon (buổi chiều), in the evening (buổi tối), at night (ban đêm).' },
    ],
    vocab: [vw('first', 'phớt-s-t', 'đầu tiên'), vw('then', 'đen', 'sau đó'), vw('after that', 'áp-tờ đát', 'sau đó nữa'), vw('finally', 'phai-nơ-li', 'cuối cùng'), vw('morning', 'mo-ninh', 'buổi sáng'), vw('afternoon', 'áp-tờ-nun', 'buổi chiều'), vw('evening', 'ịt-vờ-ninh', 'buổi tối'), vw('homework', 'hôm-uơ-k', 'bài tập về nhà')],
    phrases: [ph('First, I woke up at six.', 'phớt-s-t, ai uâu-k ấp ét xích-x', 'Đầu tiên, tôi thức dậy lúc sáu giờ.'), ph('Then I ate breakfast with my family.', 'đen ai ết brếch-phợt uýt mai phem-mơ-li', 'Sau đó tôi ăn sáng cùng gia đình.'), ph('After that, I went to school.', 'áp-tờ đát, ai uen-t tu xcu-l', 'Sau đó, tôi đi học.'), ph('In the evening, I did my homework.', 'in đi ịt-vờ-ninh, ai đít mai hôm-uơ-k', 'Buổi tối, tôi làm bài tập.'), ph('Finally, I went to bed at ten.', 'phai-nơ-li, ai uen-t tu bét ét ten', 'Cuối cùng, tôi đi ngủ lúc mười giờ.')],
    dialogue: {
      lines: [['Amy', 'How was your Saturday?'], ['Ben', 'It was great! First, I played football with friends.'], ['Ben', 'Then we ate lunch together. In the evening, I watched a movie.']],
      vi: 'Amy: Thứ Bảy của bạn thế nào? / Ben: Tuyệt lắm! Đầu tiên mình chơi bóng đá với bạn. Sau đó chúng mình ăn trưa cùng nhau. Buổi tối mình xem phim.',
      qs: [dq('Ben làm gì đầu tiên?', ['chơi bóng đá với bạn', 'ăn trưa', 'xem phim', 'đi ngủ'], '"First, I played football with friends".'), dq('Buổi tối Ben làm gì?', ['xem phim', 'chơi bóng đá', 'nấu ăn', 'học bài'], '"In the evening, I watched a movie".')],
    },
    reading: {
      title: 'Một ngày thứ Bảy tuyệt vời', text: 'Last Saturday was a great day. First, I woke up at seven and ate breakfast. Then I went to the park with my friends. We played games and had a picnic. After that, we visited a museum. In the evening, I cooked dinner for my family. Finally, I went to bed at ten, tired but happy.',
      vi: 'Thứ Bảy tuần trước là một ngày tuyệt vời. Đầu tiên, tôi dậy lúc bảy giờ và ăn sáng. Sau đó tôi đến công viên cùng bạn bè. Chúng tôi chơi trò chơi và đi dã ngoại. Sau đó chúng tôi thăm bảo tàng. Buổi tối tôi nấu bữa tối cho gia đình. Cuối cùng tôi đi ngủ lúc mười giờ, mệt nhưng vui.',
      gloss: [['picnic', 'buổi dã ngoại'], ['museum', 'bảo tàng'], ['great', 'tuyệt vời'], ['tired', 'mệt']],
      qs: [mcq('Người viết thức dậy lúc mấy giờ?', ['7', '6', '8', '9'], '"woke up at seven".'), mcq('Họ đã đi đâu cùng bạn bè?', ['công viên', 'bảo tàng', 'chợ', 'rạp phim'], '"went to the park with my friends".'), mcq('Buổi tối người viết làm gì?', ['nấu bữa tối cho gia đình', 'xem phim', 'chơi bóng đá', 'học bài'], '"cooked dinner for my family".'), mcq('Người viết đi ngủ lúc mấy giờ?', ['10', '9', '11', '8'], '"went to bed at ten".'), fill('First, I ___ up at seven.', ['woke'], 'wake up → woke up.'), fill('After that, we ___ a museum.', ['visited'], 'visit → visited.')],
    },
    writing: [
      ws('Viết: "Đầu tiên, tôi thức dậy lúc sáu giờ."', ['First, I woke up at six.', 'First I woke up at six.', 'First, I woke up at 6.'], 'wake up → woke up (quá khứ bất quy tắc). Sau First có dấu phẩy.'),
      ws('Viết: "Buổi tối, tôi đã làm bài tập về nhà."', ['In the evening, I did my homework.', 'In the evening I did my homework.'], 'do → did. in the evening = vào buổi tối.'),
      wf('Viết 3–4 câu kể về ngày hôm qua của bạn. Dùng First, Then, Finally và động từ quá khứ.', {
        minSentences: 3, minWords: 15,
        requires: [
          { re: '\\bfirst\\b', msg: 'Hãy dùng từ "First" để bắt đầu.' },
          { re: '\\bthen\\b', msg: 'Hãy dùng từ "Then" để nối việc tiếp theo.' },
          { re: '\\bfinally\\b', msg: 'Hãy dùng từ "Finally" cho việc cuối cùng.' },
          { re: '\\b(went|ate|woke|played|watched|did|had|saw|made|cooked|visited|studied|walked|cleaned|worked|was|were)\\b', msg: 'Hãy dùng động từ ở thì quá khứ (went, ate, played, watched...).' },
        ],
        sample: 'First, I woke up at six. Then I went to school. Finally, I played football with my friends.',
      }, 'Đoạn kể chuyện: dùng quá khứ đơn, có First – Then – Finally, mỗi câu viết hoa và có dấu chấm.', 'Mẫu: First, I woke up at six. Then I ... Finally, I ...'),
    ],
  }),

  /* ===================== LEVEL 10 ===================== */
  lesson({
    id: 'l10-1', level: 10, title: 'Giao tiếp nâng cao: nêu ý kiến',
    summary: 'Bày tỏ ý kiến, đồng ý, không đồng ý, giải thích lý do.',
    theory: [
      { h: 'Nêu ý kiến', rows: [['Tiếng Anh', 'Nghĩa'], ['In my opinion, ...', 'Theo ý kiến của tôi, ...'], ['I think (that) ...', 'Tôi nghĩ rằng ...'], ['I believe ...', 'Tôi tin rằng ...']] },
      { h: 'Đồng ý / không đồng ý', rows: [['Tiếng Anh', 'Nghĩa'], ['I agree with you.', 'Tôi đồng ý với bạn.'], ['You are right.', 'Bạn nói đúng.'], ['I do not agree.', 'Tôi không đồng ý.'], ['I see your point, but ...', 'Tôi hiểu ý bạn, nhưng ...']] },
      { h: 'Giải thích lý do', p: 'Dùng because (vì) + mệnh đề: I think English is important because it helps us find good jobs.' },
    ],
    vocab: [vw('opinion', 'ơ-pin-nhần', 'ý kiến'), vw('agree', 'ơ-gri', 'đồng ý'), vw('disagree', 'đít-xơ-gri', 'không đồng ý'), vw('think', 'thinh-k', 'nghĩ'), vw('important', 'im-po-tần-t', 'quan trọng'), vw('interesting', 'in-trờ-xtinh', 'thú vị'), vw('better', 'be-tờ', 'tốt hơn'), vw('prefer', 'prì-phơ', 'thích hơn')],
    phrases: [ph('In my opinion, English is important.', 'in mai ơ-pin-nhần, inh-glích íz im-po-tần-t', 'Theo ý kiến của tôi, tiếng Anh rất quan trọng.'), ph('I think you are right.', 'ai thinh-k diu a rai-t', 'Tôi nghĩ bạn đúng.'), ph('I agree with you.', 'ai ơ-gri uýt diu', 'Tôi đồng ý với bạn.'), ph('I do not agree with that.', 'ai đu nót ơ-gri uýt đát', 'Tôi không đồng ý với điều đó.'), ph('I prefer studying with a teacher.', 'ai prì-phơ xtá-đi-inh uýt ơ ti-chờ', 'Tôi thích học với giáo viên hơn.')],
    dialogue: {
      lines: [['Amy', 'I think learning English is important.'], ['Ben', 'I agree. It helps us find good jobs.'], ['Amy', 'Do you think online classes are better?'], ['Ben', 'In my opinion, classes with a teacher are better because we can ask questions.']],
      vi: 'Amy: Mình nghĩ học tiếng Anh rất quan trọng. / Ben: Mình đồng ý. Nó giúp chúng ta tìm việc tốt. / Amy: Bạn nghĩ lớp học online tốt hơn không? / Ben: Theo mình, lớp có giáo viên tốt hơn vì chúng ta có thể đặt câu hỏi.',
      qs: [dq('Ben nghĩ loại lớp nào tốt hơn?', ['lớp có giáo viên', 'lớp online', 'tự học', 'học qua video'], '"classes with a teacher are better".'), dq('Tiếng Anh giúp chúng ta điều gì?', ['tìm việc tốt', 'đi chơi', 'nấu ăn', 'ngủ ngon'], '"It helps us find good jobs".')],
    },
    reading: {
      title: 'Học online hay học ở lớp?', text: 'Some people think learning online is the best. They can study at home and save money. Other people disagree. In their opinion, a real classroom is better because students can talk with teachers and friends. I think both ways are useful, but I prefer a real classroom.',
      vi: 'Một số người nghĩ học online là tốt nhất. Họ có thể học ở nhà và tiết kiệm tiền. Những người khác không đồng ý. Theo họ, lớp học thật tốt hơn vì học sinh có thể trò chuyện với giáo viên và bạn bè. Tôi nghĩ cả hai cách đều hữu ích, nhưng tôi thích lớp học thật hơn.',
      gloss: [['save money', 'tiết kiệm tiền'], ['classroom', 'lớp học'], ['both', 'cả hai'], ['prefer', 'thích hơn']],
      qs: [mcq('Vì sao một số người thích học online?', ['học ở nhà và tiết kiệm tiền', 'có nhiều bạn', 'dễ hơn', 'không phải làm bài'], '"study at home and save money".'), mcq('Những người khác nghĩ gì?', ['lớp học thật tốt hơn', 'online tốt hơn', 'không cần học', 'học một mình'], '"a real classroom is better".'), mcq('Người viết thích cách nào hơn?', ['lớp học thật', 'học online', 'tự học', 'không thích cách nào'], '"I prefer a real classroom".'), fill('Online students can save ___.', ['money'], '"save money" = tiết kiệm tiền.'), fill('I ___ both ways are useful.', ['think'], '"I think both ways are useful".')],
    },
    writing: [
      ws('Viết: "Theo ý kiến của tôi, tiếng Anh rất quan trọng."', ['In my opinion, English is important.', 'In my opinion, English is very important.'], 'In my opinion, + mệnh đề. Có dấu phẩy sau cụm mở đầu; English viết hoa.'),
      ws('Viết: "Tôi đồng ý với bạn."', ['I agree with you.'], 'agree with + người.'),
      wf('Viết 3–4 câu nêu ý kiến của bạn về việc học tiếng Anh. Dùng "In my opinion" hoặc "I think", và có "because".', {
        minSentences: 3, minWords: 15,
        requires: [
          { re: "(in my opinion|i think|i believe)", msg: 'Hãy nêu ý kiến bằng "In my opinion," / "I think" / "I believe".' },
          { re: '\\bbecause\\b', msg: 'Hãy giải thích lý do bằng "because".' },
          { re: '\\benglish\\b', msg: 'Hãy nhắc đến "English" trong đoạn văn.' },
        ],
        sample: 'In my opinion, English is important. I think it helps us find good jobs because many companies use English. I also like English because it is interesting.',
      }, 'Đoạn nêu ý kiến: cần có ý kiến (In my opinion / I think), lý do (because), đúng chính tả và dấu câu.', 'Mẫu: In my opinion, English is ... because ...'),
    ],
  }),

  lesson({
    id: 'l10-2', level: 10, title: 'Giao tiếp nâng cao: điện thoại và hẹn gặp',
    summary: 'Gọi điện, để lại lời nhắn, mời và hẹn gặp.',
    theory: [
      { h: 'Gọi điện thoại', rows: [['Tiếng Anh', 'Nghĩa'], ['Hello, this is Anna speaking.', 'Xin chào, Anna đang nghe máy.'], ['Can I speak to Mr. Brown, please?', 'Cho tôi nói chuyện với ông Brown.'], ['I am sorry, he is not available.', 'Xin lỗi, ông ấy đang bận / không có mặt.'], ['Can I leave a message?', 'Tôi có thể để lại lời nhắn không?']] },
      { h: 'Mời và hẹn gặp', rows: [['Tiếng Anh', 'Nghĩa'], ['Are you free on Saturday?', 'Thứ Bảy bạn rảnh không?'], ["Let's meet at the cafe at five.", 'Mình gặp ở quán cà phê lúc năm giờ nhé.'], ['I cannot come. Sorry!', 'Mình không đến được. Xin lỗi!']] },
      { h: 'Viết tin nhắn ngắn', p: 'Tin nhắn mời cần có: lời mời (Are you free...? / Let\'s ...), thời gian (on Saturday, at five), địa điểm (at the cafe, in the park).' },
    ],
    vocab: [vw('call', 'co-l', 'gọi điện'), vw('message', 'me-xịt-dz', 'lời nhắn / tin nhắn'), vw('meeting', 'mi-tinh', 'cuộc họp'), vw('available', 'ơ-vêy-lơ-bồ', 'rảnh, có mặt'), vw('invite', 'in-vai-t', 'mời'), vw('free', 'phri', 'rảnh rỗi'), vw('cafe', 'ca-phê', 'quán cà phê'), vw('moment', 'mâu-mần-t', 'một lát')],
    phrases: [ph('Hello, this is Anna speaking.', 'hơ-lâu, đíc íz ê-nơ xpi-king', 'Xin chào, Anna đang nghe máy.'), ph('Can I speak to Mr. Brown, please?', 'kén ai xpíc tu mít-xtờ brao-n, plíz', 'Cho tôi nói chuyện với ông Brown được không?'), ph('I am sorry, he is not available now.', 'ai em xo-ri, hi íz nót ơ-vêy-lơ-bồ nao', 'Xin lỗi, bây giờ ông ấy không rảnh.'), ph('Can I leave a message?', 'kén ai lí-v ơ me-xịt-dz', 'Tôi có thể để lại lời nhắn không?'), ph('Let us meet at the cafe at five.', 'lét át mít ét đờ ca-phê ét phai-v', 'Chúng ta hãy gặp nhau ở quán cà phê lúc năm giờ.')],
    dialogue: {
      lines: [['Anna', 'Hello, can I speak to Mr. Brown, please?'], ['Secretary', 'I am sorry, he is in a meeting. Can I take a message?'], ['Anna', 'Yes, please. I would like to meet him tomorrow.'], ['Secretary', 'Sure. I will tell him.']],
      vi: 'Anna: Xin chào, cho tôi nói chuyện với ông Brown được không? / Thư ký: Xin lỗi, ông ấy đang họp. Tôi nhận lời nhắn nhé? / Anna: Vâng. Tôi muốn gặp ông ấy vào ngày mai. / Thư ký: Được ạ. Tôi sẽ báo lại với ông ấy.',
      qs: [dq('Vì sao ông Brown không nghe máy?', ['ông ấy đang họp', 'ông ấy đang ngủ', 'ông ấy đi du lịch', 'ông ấy đang ăn'], '"he is in a meeting".'), dq('Anna muốn làm gì?', ['gặp ông Brown vào ngày mai', 'gọi lại tối nay', 'mua đồ', 'hủy cuộc hẹn'], '"I would like to meet him tomorrow".')],
    },
    reading: {
      title: 'Tin nhắn của Anna', text: 'Hi Tom, I hope you are well. Are you free on Saturday? Let us meet at the cafe near the park at five o\'clock. After that, we can walk in the park and talk. Please send me a message if you cannot come. See you soon! Anna',
      vi: 'Chào Tom, mình hy vọng bạn khỏe. Thứ Bảy bạn rảnh không? Mình gặp nhau ở quán cà phê gần công viên lúc năm giờ nhé. Sau đó chúng ta có thể đi dạo trong công viên và trò chuyện. Nếu không đến được, hãy nhắn cho mình. Hẹn gặp bạn sớm! Anna',
      gloss: [['hope', 'hy vọng'], ['free', 'rảnh'], ['near', 'gần'], ['send', 'gửi']],
      qs: [mcq('Họ sẽ gặp nhau ở đâu?', ['quán cà phê gần công viên', 'công viên', 'nhà Tom', 'trường học'], '"at the cafe near the park".'), mcq('Họ sẽ gặp lúc mấy giờ?', ['5 giờ', '4 giờ', '6 giờ', '7 giờ'], '"at five o\'clock".'), mcq('Nếu không đến được, Tom nên làm gì?', ['nhắn tin cho Anna', 'gọi cho giáo viên', 'đến muộn', 'không làm gì'], '"send me a message".'), fill('Are you ___ on Saturday?', ['free'], 'free = rảnh.'), fill('Please send me a ___.', ['message'], 'send me a message = nhắn cho tôi.')],
    },
    writing: [
      ws('Viết câu hỏi lịch sự: "Tôi có thể nói chuyện với ông Brown được không?"', ['Can I speak to Mr. Brown, please?', 'Can I speak to Mr Brown, please?', 'Can I speak with Mr. Brown, please?'], 'Can I speak to ..., please? Mr. là viết tắt của Mister, viết hoa.'),
      ws('Viết câu hỏi: "Tôi có thể để lại lời nhắn không?"', ['Can I leave a message?'], 'leave a message = để lại lời nhắn.'),
      wf('Viết tin nhắn ngắn (3–4 câu) mời bạn đi chơi cuối tuần: có lời mời, thời gian và địa điểm.', {
        minSentences: 3, minWords: 12,
        requires: [
          { re: "(let us|let's|are you free|can you|will you|would you|do you want)", msg: 'Hãy có lời mời, ví dụ: Are you free on Saturday? / Let us meet ...' },
          { re: "\\b(saturday|sunday|weekend|tomorrow|tonight|monday|friday)\\b", msg: 'Hãy nêu thời gian (on Saturday, tomorrow...).' },
          { re: '\\b(park|cafe|cinema|restaurant|home|beach|museum|school|mall|market|library)\\b', msg: 'Hãy nêu địa điểm (at the cafe, in the park...).' },
        ],
        sample: 'Hi Lan. Are you free on Saturday? Let us meet at the cinema at six o\'clock. See you soon!',
      }, 'Tin nhắn mời: cần lời mời + thời gian + địa điểm, viết hoa đầu câu, có dấu câu, đúng chính tả.', 'Mẫu: Hi ... Are you free on ...? Let us meet at ...'),
    ],
  }),
];
