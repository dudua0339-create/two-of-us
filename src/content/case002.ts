import type { CaseData, L } from './types';

// CASE 002 – THE MUSIC BOX. Canon source: this file (written blind for the product owner).
// SPOILER WARNING: this file contains the full solution.

const t = (vi: string, en: string): L => ({ vi, en });

export const case002: CaseData = {
  id: 'case002',
  title: t('Chiếc Hộp Nhạc', 'The Music Box'),
  duration: t('20–30 phút', '20–30 min'),
  cover: 'lanternhouse',
  subtitle: t('Hồ sơ 002 · Nhà cổ Phúc An, Hội An', 'Case 002 · Phuc An House, Hoi An'),
  tagline: t(
    'Đêm rằm, phố cổ tắt đèn. Khi đèn sáng lại, chiếc hộp nhạc đã biến mất khỏi tủ kính còn nguyên khóa.',
    'Full-moon night, the old town turns its lights off. When they come back on, the music box is gone from a case that is still locked.',
  ),
  nudge: t(
    'Một tài liệu cũ và một đoạn ghi hình có thể đang nói về cùng một giai điệu.',
    'An old document and a recording may be describing the same tune.',
  ),
  briefing: t(
    'Đêm rằm 20/02. Như mọi đêm rằm, phố cổ Hội An tắt đèn điện từ 21:30, chỉ còn đèn lồng.\n\nNhà cổ Phúc An mở cửa đến 22:00. Món quý nhất ở đây là một chiếc hộp nhạc Đông Dương thế kỷ 19, đặt trong tủ kính trên lầu. Sáng mai, chủ nhà là bà Tôn Nữ Diệp sẽ ký bán nó cho một nhà sưu tầm.\n\nLúc 21:45, bà Diệp lên lầu và thấy tủ kính trống. Tủ vẫn khóa. Không vết cạy. Không ai rời khỏi nhà.\n\nHai điều tra viên được gọi đến trước khi đèn phố sáng lại. Hãy tìm ra chiếc hộp đã đi đâu, và ai đã lấy nó.',
    'Full-moon night, 20 February. As on every full moon, Hoi An\'s old town turns off its electric lights at 21:30 and lives by lantern light.\n\nThe Phuc An heritage house stays open until 22:00. Its finest piece is a 19th-century Indochinese music box kept in a glass case upstairs. Tomorrow morning the owner, Mrs Ton Nu Diep, will sign it over to a collector.\n\nAt 21:45 Mrs Diep goes upstairs and finds the case empty. The case is still locked. No marks. Nobody has left the house.\n\nTwo investigators are called in before the street lights return. Find out where the box went, and who took it.',
  ),
  roles: {
    p1: {
      name: t('Analyst', 'Analyst'),
      brief: t(
        'Bạn đọc dữ liệu: sổ ghi chép, mốc giờ, hóa đơn, giấy tờ giao nhận. Những gì bạn tìm thấy, cộng sự không nhìn thấy – trừ khi bạn gửi cho họ.',
        'You read the records: logbooks, timestamps, invoices, receipts. What you find stays hidden from your partner – unless you send it.',
      ),
    },
    p2: {
      name: t('Observer', 'Observer'),
      brief: t(
        'Bạn đọc con người và đồ vật: ảnh chụp, thư từ, hiện vật, lời kể. Những gì bạn tìm thấy, cộng sự không nhìn thấy – trừ khi bạn gửi cho họ.',
        'You read people and objects: photos, letters, artefacts, accounts. What you find stays hidden from your partner – unless you send it.',
      ),
    },
  },

  evidence: [
    // ---------- shared files ----------
    {
      id: 'R01', code: 'R01', holder: 'shared', art: 'folder',
      title: t('Biên bản sự việc', 'Incident report'),
      summary: t('Tủ kính trống lúc 21:45, khóa còn nguyên.', 'Case found empty at 21:45, lock intact.'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        'Thời điểm phát hiện: 21:45, 20/02, do bà Tôn Nữ Diệp (chủ nhà).\nHiện vật: hộp nhạc Đông Dương, thế kỷ 19, nắp khảm xà cừ.\nTình trạng tủ: đóng, khóa, không vết cạy, kính nguyên.\nCửa chính có người trực suốt buổi tối. Theo bà Diệp, không khách nào rời nhà sau 21:30.',
        'Discovered: 21:45, 20 Feb, by Mrs Ton Nu Diep (owner).\nItem: Indochinese music box, 19th century, mother-of-pearl lid.\nCase: closed, locked, no pry marks, glass intact.\nThe front door was staffed all evening. According to Mrs Diep, no visitor left the house after 21:30.',
      ),
    },
    {
      id: 'R02', code: 'R02', holder: 'shared', art: 'clipboard',
      title: t('Những người có mặt', 'Who was there'),
      summary: t('Năm người trong nhà; đèn điện tắt 21:30–22:30.', 'Five people in the house; power off 21:30–22:30.'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        'Có mặt tối 20/02:\n• Bà Tôn Nữ Diệp, 68 – chủ nhà, ngồi quầy dưới nhà cả tối\n• Lâm Quốc Bảo, 34 – cháu bà Diệp\n• Đinh Thảo Vy, 27 – hướng dẫn viên, giữ chìa tủ kính\n• Hồ Văn Tài, 52 – thợ phục chế, đến kiểm tra hiện vật trước buổi ký\n• Lê Hoàng Yến, 40 – đại diện bên mua\n\nTheo lệ đêm rằm, đèn điện trong nhà tắt từ 21:30 đến 22:30.',
        'Present on 20 Feb:\n• Mrs Ton Nu Diep, 68 – owner, at the front desk all evening\n• Lam Quoc Bao, 34 – her nephew\n• Dinh Thao Vy, 27 – guide, keeps the case key\n• Ho Van Tai, 52 – restorer, checking the piece before the signing\n• Le Hoang Yen, 40 – the buyer\'s representative\n\nBy full-moon custom, the electric lights are off from 21:30 to 22:30.',
      ),
    },
    // ---------- Analyst start ----------
    {
      id: 'P1A', code: 'A-01', holder: 'p1', art: 'guestbook',
      title: t('Sổ cầu thang', 'Stair logbook'),
      summary: t('Ai lên lầu, lúc nào – do bà Diệp ghi.', 'Who went upstairs, and when – kept by Mrs Diep.'),
      kind: t('Sổ ghi chép', 'Logbook'),
      text: t(
        'Cầu thang lên lầu đi ngang quầy. Bà Diệp ghi lại mọi lượt lên:\n20:10 – chị Yến (xuống 20:25)\n20:40 – Bảo (xuống 20:50)\n21:05 – Thảo Vy, đóng cửa sổ (xuống 21:08)\n21:15 – chị Yến (xuống 21:22)\n21:32 – ông Tài, "kiểm tra độ ẩm" (xuống 21:36)\n21:38 – Bảo (xuống 21:41)\n21:45 – tôi lên, tủ trống.',
        'The stairs pass the front desk. Mrs Diep noted every trip up:\n20:10 – Ms Yen (down 20:25)\n20:40 – Bao (down 20:50)\n21:05 – Thao Vy, closing windows (down 21:08)\n21:15 – Ms Yen (down 21:22)\n21:32 – Mr Tai, "checking humidity" (down 21:36)\n21:38 – Bao (down 21:41)\n21:45 – I went up, the case was empty.',
      ),
    },
    {
      id: 'P1B', code: 'A-02', holder: 'p1', art: 'wrench',
      title: t('Nhật ký tu sửa', 'Restoration log'),
      summary: t('Hộp ở xưởng ông Tài từ 10/01 đến 24/01.', "The box was at Mr Tai's workshop 10–24 Jan."),
      kind: t('Sổ ghi chép', 'Logbook'),
      text: t(
        '10/01 – Giao hộp nhạc cho xưởng Hồ Văn Tài để làm sạch trước khi bán.\n24/01 – Nhận lại. Người giao: H.V. Tài. Ghi chú của xưởng: "Đã làm sạch, thay lò xo, chỉnh cơ."',
        '10 Jan – Music box handed to Ho Van Tai\'s workshop for cleaning before the sale.\n24 Jan – Returned. Delivered by: H.V. Tai. Workshop note: "Cleaned, spring replaced, mechanism adjusted."',
      ),
    },
    // ---------- Observer start ----------
    {
      id: 'P2A', code: 'O-01', holder: 'p2', art: 'catalogue',
      title: t('Danh mục hiện vật 2019', '2019 museum catalogue'),
      summary: t('Hộp gốc có một răng lược gãy: giai điệu hụt một nốt.', 'The original has a broken comb tooth: the tune skips a note.'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        'Mục 14 – Hộp nhạc Đông Dương.\n"Lược đồng 18 răng, răng thứ 7 gãy từ trước năm 1950. Khi phát bài Au clair de la lune, giai điệu hụt một nốt ở ô nhịp thứ hai. Gia đình chủ trương không sửa, để giữ nguyên trạng."',
        'Item 14 – Indochinese music box.\n"18-tooth brass comb; the 7th tooth broke before 1950. Playing Au clair de la lune, the tune skips one note in the second bar. The family chose not to repair it, to keep it as it is."',
      ),
    },
    {
      id: 'P2B', code: 'O-02', holder: 'p2', art: 'diary',
      title: t('Sổ tay bà Diệp', "Mrs Diep's notebook"),
      summary: t('"Từ khi ông Tài trả về, hộp kêu trong như mới."', '"Since Mr Tai brought it back, it sounds as good as new."'),
      kind: t('Ghi chép tay', 'Handwritten notes'),
      text: t(
        '25/01: "Từ khi ông Tài trả về, hộp kêu trong như mới. Ông ấy khéo thật."\n18/02: "Bảo vẫn giận chuyện bán. Mai bên mua cho chuyên gia đến nghe thử rồi mới ký."',
        '25 Jan: "Since Mr Tai brought it back, it sounds as good as new. He has a gift."\n18 Feb: "Bao is still angry about the sale. Tomorrow the buyer\'s expert comes to listen to it before we sign."',
      ),
    },
    // ---------- Chapter 1 ----------
    {
      id: 'C01', code: 'C01', holder: 'shared', art: 'glasscase',
      title: t('Tủ kính', 'The glass case'),
      summary: t('Khóa nguyên, không trầy; nệm nhung trống.', 'Lock untouched, no scratches; the velvet bed is empty.'),
      kind: t('Hiện trường', 'Scene'),
      text: t(
        'Ổ khóa đồng cổ không một vết trầy, kính không nứt. Ai đó đã mở bằng chìa rồi khóa lại cẩn thận. Trên nệm nhung chỉ còn vết hằn hình chữ nhật của đế hộp.',
        'The old brass lock has not a scratch and the glass is whole. Someone opened it with a key and locked it again with care. The velvet bed keeps only the rectangular print of the box\'s base.',
      ),
    },
    {
      id: 'C02', code: 'C02', holder: 'shared', art: 'window',
      title: t('Cửa sổ lầu', 'Upstairs window'),
      summary: t('Chốt từ bên trong; bậu cửa phủ bụi nguyên.', 'Latched from inside; the sill dust is untouched.'),
      kind: t('Hiện trường', 'Scene'),
      text: t(
        'Thảo Vy đã chốt cửa sổ lúc 21:05. Chốt vẫn cài từ bên trong, bậu cửa phủ bụi mịn không dấu tay. Không ai vào hay ra lối này.',
        'Thao Vy latched the window at 21:05. The latch is still set from inside and the sill carries fine, unbroken dust. Nobody came in or out this way.',
      ),
    },
    {
      id: 'C03', code: 'C03', holder: 'p2', art: 'folder',
      title: t('Ngăn kéo trưng bày', 'Display drawer'),
      summary: t('Bìa hợp đồng bán vẫn còn, ruột thì mất.', 'The sale contract folder is there, but empty.'),
      kind: t('Hiện trường', 'Scene'),
      text: t(
        'Ngăn kéo dưới tủ kính giữ hồ sơ bán hộp nhạc. Bìa còn đó, nhưng bản hợp đồng đã ký sẵn của bên mua không còn.',
        'The drawer under the case holds the sale papers. The folder is there, but the contract already signed by the buyer is gone.',
      ),
    },
    {
      id: 'C04', code: 'C04', holder: 'p1', art: 'keyhook',
      title: t('Móc chìa khóa', 'Key hook'),
      summary: t('Chìa tủ kính treo ở quầy cả tối, ngay cạnh bà Diệp.', 'The case key hung at the desk all evening, right next to Mrs Diep.'),
      kind: t('Hiện trường', 'Scene'),
      text: t(
        'Móc chìa khóa ở ngay sau lưng ghế bà Diệp. Chìa tủ kính (chùm có tua đỏ) treo đó từ 19:00. Bà Diệp khẳng định không ai chạm vào nó cả tối. Chìa dự phòng nằm trong két sắt, két chưa mở từ Tết.',
        'The key hook sits right behind Mrs Diep\'s chair. The case key (on a red-tasselled ring) has hung there since 19:00. Mrs Diep is certain nobody touched it all evening. The spare is in the safe, which has not been opened since Tet.',
      ),
    },
    {
      id: 'C05', code: 'C05', holder: 'p2', art: 'cameraphoto',
      title: t('Ảnh cuối của chị Yến', "Ms Yen's last photo"),
      summary: t('21:20: hộp nhạc vẫn nằm trong tủ.', '21:20: the music box is still in the case.'),
      kind: t('Ảnh chụp', 'Photo'),
      text: t(
        'Ảnh trên máy của chị Yến, chụp 21:20:14. Hộp nhạc nằm trong tủ kính, nắp đóng. Đây là ảnh cuối cùng có chiếc hộp.',
        'A photo on Ms Yen\'s camera, taken at 21:20:14. The music box sits in the case, lid closed. It is the last picture of the box.',
      ),
    },
    // ---------- Chapter 2-3 ----------
    {
      id: 'C06', code: 'C06', holder: 'p1', art: 'tickets',
      title: t('Cuống vé', 'Ticket stubs'),
      summary: t('40 vé tour đèn lồng không có trong sổ.', '40 lantern-tour tickets missing from the books.'),
      kind: t('Hồ sơ', 'Records'),
      text: t(
        'Trong ngăn bàn của Thảo Vy: 40 cuống vé tour đèn lồng tối nay, không có trong sổ thu của nhà. Ai đó đã bán vé ngoài sổ.',
        'In Thao Vy\'s desk drawer: 40 stubs from tonight\'s lantern tour, none of them in the house accounts. Someone sold tickets off the books.',
      ),
    },
    {
      id: 'C07', code: 'C07', holder: 'p2', art: 'backpack',
      title: t('Ba lô của Bảo', "Bao's backpack"),
      summary: t('Bản hợp đồng bán, gấp đôi, nằm trong ba lô.', 'The sale contract, folded in two, inside his bag.'),
      kind: t('Vật chứng', 'Seized item'),
      text: t(
        'Ba lô để ở phòng nghỉ phía sau. Bên trong: bản hợp đồng bán hộp nhạc bị gấp đôi vội vàng. Không có gì khác đáng chú ý – không hộp, không dụng cụ.',
        'The backpack was left in the back room. Inside: the music box sale contract, hastily folded in two. Nothing else of note – no box, no tools.',
      ),
    },
    {
      id: 'C08', code: 'C08', holder: 'shared', art: 'video',
      title: t('Video 20:15', 'Video, 20:15'),
      summary: t('Hộp phát trọn giai điệu, không hụt nốt nào.', 'The box plays the whole tune, no note missing.'),
      kind: t('Ghi hình', 'Recording'),
      text: t(
        'Chị Yến quay lúc 20:15 cho khách của mình. Bà Diệp lên dây, nắp mở, hộp phát Au clair de la lune. Giai điệu tròn trịa, đủ từng nốt, không hụt chỗ nào.',
        'Ms Yen filmed it at 20:15 for her client. Mrs Diep winds it, the lid opens, and the box plays Au clair de la lune. The tune is clean and whole, every note there, nothing skipped.',
      ),
    },
    {
      id: 'C10', code: 'C10', holder: 'shared', art: 'invoice',
      title: t('Hợp đồng bảo hiểm', 'Insurance policy'),
      summary: t('Mức bảo hiểm hộp nhạc tăng gấp ba từ tháng 12.', "The box's insured value tripled in December."),
      kind: t('Hồ sơ', 'Records'),
      text: t(
        'Hợp đồng bảo hiểm hiện vật, điều chỉnh 15/12: giá trị hộp nhạc tăng từ 300 lên 900 triệu đồng. Ghi chú của công ty bảo hiểm: "Theo yêu cầu bắt buộc trước giao dịch chuyển nhượng."',
        'Collection insurance, amended 15 Dec: the music box\'s value raised from 300 to 900 million VND. Insurer\'s note: "Required before any transfer of ownership."',
      ),
    },
    // ---------- Chapter 4-5 ----------
    {
      id: 'W01', code: 'W01', holder: 'p1', art: 'invoice',
      title: t('Hóa đơn vật tư 05/01', 'Supplies invoice, 5 Jan'),
      summary: t('Lược đồng 18 răng và gỗ lạng – mua trước khi nhận hộp.', 'An 18-tooth brass comb and veneer – bought before the box arrived.'),
      kind: t('Hồ sơ', 'Records'),
      text: t(
        'Xưởng Hồ Văn Tài, hóa đơn ngày 05/01:\n• 1 lược đồng 18 răng, cỡ hộp nhạc cổ\n• Gỗ óc chó lạng, 2 tấm\n• Bộ lò xo và ốc đồng\n\nHộp nhạc chỉ được giao đến xưởng ngày 10/01.',
        'Ho Van Tai workshop, invoice dated 5 Jan:\n• 1 brass comb, 18 teeth, antique music-box size\n• Walnut veneer, 2 sheets\n• Spring and brass screw set\n\nThe music box only reached the workshop on 10 Jan.',
      ),
    },
    {
      id: 'W02', code: 'W02', holder: 'p2', art: 'key',
      title: t('Biên nhận thợ khóa', "Locksmith's receipt"),
      summary: t('12/01: sao một chìa tủ kính kiểu cổ.', '12 Jan: one antique case key copied.'),
      kind: t('Hồ sơ', 'Records'),
      text: t(
        'Tiệm khóa Minh Phát, 12/01: "Sao 1 chìa tủ kính kiểu cổ, có mẫu chìa gốc. Khách: H.V. Tài."\nGhi chú: chìa gốc đi kèm hộp nhạc khi giao đi tu sửa.',
        'Minh Phat locksmith, 12 Jan: "1 antique display-case key copied from the original. Customer: H.V. Tai."\nNote: the original key travelled with the music box to the workshop.',
      ),
    },
    {
      id: 'W03', code: 'W03', holder: 'shared', art: 'mold',
      title: t('Khuôn silicon', 'Silicone mould'),
      summary: t('Khuôn hoa văn nắp hộp, còn dính bột khảm.', 'A mould of the lid pattern, with inlay powder still on it.'),
      kind: t('Vật chứng', 'Physical evidence'),
      text: t(
        'Trên kệ xưởng: một khuôn silicon in hoa văn nắp hộp nhạc – từng đường khảm xà cừ. Mép khuôn còn dính bột khảm giả.',
        'On a workshop shelf: a silicone mould of the music box lid, every line of its inlay. Its edges still carry imitation mother-of-pearl powder.',
      ),
    },
    {
      id: 'W04', code: 'W04', holder: 'shared', art: 'boat',
      title: t('Lời kể người chèo đò', "The boatwoman's account"),
      summary: t('21:50: một người thả hộp gỗ từ cầu An Hội.', '21:50: someone dropped a wooden box off An Hoi bridge.'),
      kind: t('Lời khai', 'Testimony'),
      text: t(
        'Bà Sáu, chèo đò thả đèn: "Khoảng 9 giờ 50, có ông mặc áo tối, đeo túi máy ảnh, đứng trên cầu An Hội rồi thả một cái hộp gỗ xuống sông. Tôi tưởng ai thả đèn hoa đăng kiểu mới. Tôi vớt được nó đây."',
        'Mrs Sau, who rows lantern boats: "Around ten to ten, a man in a dark jacket with a camera bag stood on An Hoi bridge and dropped a wooden box into the river. I thought it was some new kind of lantern. I fished it out – here."',
      ),
    },
    {
      id: 'W05', code: 'W05', holder: 'shared', art: 'musicbox',
      title: t('Chiếc hộp vớt từ sông', 'The box from the river'),
      summary: t('Lược 18 răng nguyên vẹn, ốc đồng mới, gỗ dán lạng.', 'An intact 18-tooth comb, new brass screws, veneered wood.'),
      kind: t('Vật chứng', 'Physical evidence'),
      text: t(
        'Hộp nhạc ướt sũng, nắp khảm giống hệt ảnh. Nhưng gỗ chỉ là lớp lạng dán trên thân gỗ mới, ốc đồng còn sáng. Lược đồng 18 răng – đủ cả 18, không răng nào gãy.',
        'A soaked music box with the same inlaid lid as the photos. But the wood is veneer glued over new timber and the brass screws are still bright. The comb has 18 teeth – all 18 of them, none broken.',
      ),
    },
    {
      id: 'W06', code: 'W06', holder: 'p2', art: 'bag',
      title: t('Túi máy ảnh của ông Tài', "Mr Tai's camera bag"),
      summary: t('Lót túi ẩm, còn mạt gỗ và một sợi rong sông.', 'Damp lining, wood shavings and a strand of river weed.'),
      kind: t('Vật chứng', 'Physical evidence'),
      text: t(
        'Túi máy ảnh để ở quầy. Ngăn chính trống, rộng vừa một chiếc hộp nhạc. Lót túi còn ẩm, có mạt gỗ và một sợi rong nước ngọt.',
        'The camera bag left at the desk. The main compartment is empty and just wide enough for a music box. The lining is damp, with wood shavings and a strand of freshwater weed.',
      ),
    },
    {
      id: 'W07', code: 'W07', holder: 'p2', art: 'letter',
      title: t('Lá thư trong lót túi', 'Letter in the lining'),
      summary: t('900 triệu "cho bản gốc, không cần giấy tờ".', '900 million "for the original, no papers needed".'),
      kind: t('Thư từ', 'Letter'),
      text: t(
        'Gấp nhỏ trong lớp lót túi máy ảnh: "Gửi ông Tài. Như đã bàn, 900 triệu cho bản gốc, không cần giấy tờ. 300 trả trước khi nhận hàng. – K.T."',
        'Folded small inside the bag lining: "To Mr Tai. As agreed, 900 million for the original, no papers needed. 300 paid on receipt of the goods. – K.T."',
      ),
    },
    {
      id: 'W08', code: 'W08', holder: 'p1', art: 'parcel',
      title: t('Phiếu gửi hàng 02/02', 'Shipping slip, 2 Feb'),
      summary: t('Một "hộp gỗ trang trí" gửi đi Singapore.', 'A "decorative wooden box" sent to Singapore.'),
      kind: t('Hồ sơ', 'Records'),
      text: t(
        'Phiếu gửi quốc tế, 02/02. Người gửi: H.V. Tài. Hàng: "hộp gỗ trang trí", khai giá 2 triệu đồng. Người nhận: K.T. Collection, Singapore.',
        'International shipping slip, 2 Feb. Sender: H.V. Tai. Contents: "decorative wooden box", declared at 2 million VND. Recipient: K.T. Collection, Singapore.',
      ),
    },
    {
      id: 'W09', code: 'W09', holder: 'p1', art: 'bank',
      title: t('Sao kê tài khoản', 'Bank statement'),
      summary: t('03/02: nhận 300 triệu từ K.T. Collection.', '3 Feb: 300 million received from K.T. Collection.'),
      kind: t('Hồ sơ', 'Records'),
      text: t(
        'Tài khoản Hồ Văn Tài, 03/02: nhận 300.000.000 đồng từ K.T. Collection Pte. Nội dung: "Dat coc".',
        'Ho Van Tai\'s account, 3 Feb: 300,000,000 VND received from K.T. Collection Pte. Reference: "Deposit".',
      ),
    },
  ],

  startingEvidence: {
    p1: ['R01', 'R02', 'P1A', 'P1B'],
    p2: ['R01', 'R02', 'P2A', 'P2B'],
  },

  locations: [
    { id: 'gallery', minChapter: 1, name: t('Phòng trưng bày trên lầu', 'Upstairs gallery'), desc: t('Nơi đặt tủ kính. Chỉ có ánh đèn lồng hắt qua cửa sổ.', 'Where the glass case stands. Only lantern light through the windows.') },
    { id: 'frontdesk', minChapter: 1, name: t('Quầy và văn phòng', 'Front desk and office'), desc: t('Bà Diệp ngồi đây cả tối, ngay chân cầu thang.', 'Mrs Diep sat here all evening, at the foot of the stairs.') },
    { id: 'courtyard', minChapter: 1, name: t('Sân đèn lồng', 'Lantern courtyard'), desc: t('Khách tụ tập ngắm đèn. Chị Yến chụp ảnh ở đây.', 'Visitors gather under the lanterns. Ms Yen takes pictures here.') },
    { id: 'backroom', minChapter: 3, name: t('Phòng nghỉ phía sau', 'Back room'), desc: t('Nơi khách và người nhà để đồ.', 'Where guests and family leave their things.') },
    { id: 'workshop', minChapter: 4, name: t('Xưởng của ông Tài', "Mr Tai's workshop"), desc: t('Cách hai con phố. Có lệnh khám xét.', 'Two streets away. A search warrant has been issued.') },
    { id: 'river', minChapter: 4, name: t('Bến sông Hoài', 'Hoai river bank'), desc: t('Cầu An Hội, thuyền thả đèn hoa đăng.', 'An Hoi bridge and the lantern boats.') },
  ],

  hotspots: [
    { id: 'g_case', location: 'gallery', minChapter: 1, label: t('Tủ kính', 'The glass case'), reveals: ['C01'], text: t('Bạn soi đèn pin vào ổ khóa.', 'You shine a torch on the lock.') },
    { id: 'g_window', location: 'gallery', minChapter: 1, label: t('Cửa sổ', 'The window'), reveals: ['C02'], text: t('Ánh đèn lồng hắt vào qua khung gỗ.', 'Lantern light falls through the wooden frame.') },
    { id: 'g_drawer', location: 'gallery', minChapter: 1, examiner: 'p2', label: t('Ngăn kéo dưới tủ', 'Drawer under the case'), reveals: ['C03'], text: t('Ngăn kéo không khóa, kéo ra nhẹ tênh.', 'The drawer is unlocked and slides out too easily.') },
    { id: 'f_hook', location: 'frontdesk', minChapter: 1, examiner: 'p1', label: t('Móc chìa khóa sau quầy', 'Key hook behind the desk'), reveals: ['C04'], text: t('Bà Diệp chỉ tay ra sau lưng.', 'Mrs Diep points behind her chair.') },
    { id: 'f_insurance', location: 'frontdesk', minChapter: 2, label: t('Tủ hồ sơ văn phòng', 'Office filing cabinet'), reveals: ['C10'], text: t('Hồ sơ hiện vật xếp theo năm.', 'Collection files, filed by year.') },
    { id: 'f_tickets', location: 'frontdesk', minChapter: 2, examiner: 'p1', label: t('Ngăn bàn hướng dẫn viên', "Guide's desk drawer"), reveals: ['C06'], text: t('Một xấp giấy được kẹp cẩn thận.', 'A carefully clipped stack of paper.') },
    { id: 'c_camera', location: 'courtyard', minChapter: 1, examiner: 'p2', label: t('Máy ảnh của chị Yến', "Ms Yen's camera"), reveals: ['C05'], text: t('Chị Yến đưa máy, cho xem lại ảnh.', 'Ms Yen hands over her camera to scroll back.') },
    { id: 'c_lanterns', location: 'courtyard', minChapter: 1, label: t('Dãy đèn lồng', 'Row of lanterns'), text: t('Đèn lồng đủ màu, đủ sáng để nhìn mặt người cách vài bước. Trên lầu thì tối hơn nhiều.', 'Lanterns of every colour, bright enough to see a face a few steps away. Upstairs is much darker.') },
    { id: 'b_bag', location: 'backroom', minChapter: 3, examiner: 'p2', label: t('Ba lô đen trên ghế', 'Black backpack on a chair'), reveals: ['C07'], text: t('Trên quai đeo có thẻ tên: L.Q. Bảo.', 'A name tag on the strap: L.Q. Bao.') },
    { id: 'b_coats', location: 'backroom', minChapter: 3, label: t('Móc áo khoác', 'Coat hooks'), text: t('Một chiếc áo khoác tối màu treo lệch, vai áo còn lấm tấm nước.', 'A dark jacket hangs crooked, its shoulders flecked with water.') },
    { id: 'w_desk', location: 'workshop', minChapter: 4, examiner: 'p1', label: t('Bàn giấy của xưởng', 'Workshop desk'), reveals: ['W01'], text: t('Hóa đơn xếp theo tháng.', 'Invoices filed by month.') },
    { id: 'w_drawer', location: 'workshop', minChapter: 4, examiner: 'p2', label: t('Ngăn kéo dụng cụ', 'Tool drawer'), reveals: ['W02'], text: t('Dưới đáy ngăn kéo là một mảnh giấy nhỏ.', 'At the bottom of the drawer, a small slip of paper.') },
    { id: 'w_shelf', location: 'workshop', minChapter: 4, label: t('Kệ khuôn mẫu', 'Mould shelf'), reveals: ['W03'], text: t('Hàng chục khuôn mẫu, một cái trông còn mới.', 'Dozens of moulds, one of them looks new.') },
    { id: 'w_post', location: 'workshop', minChapter: 5, examiner: 'p1', label: t('Hộc thư ở cửa', 'Letter rack by the door'), reveals: ['W08', 'W09'], text: t('Giấy tờ giao nhận và thư ngân hàng.', 'Shipping papers and bank letters.') },
    { id: 'r_boat', location: 'river', minChapter: 4, advancesTo: 5, label: t('Thuyền của bà Sáu', "Mrs Sau's boat"), reveals: ['W04', 'W05'], text: t('Bà Sáu vẫy bạn lại gần, tay ôm một vật ướt sũng.', 'Mrs Sau waves you over, holding something soaked.') },
    { id: 'f_bag', location: 'frontdesk', minChapter: 5, examiner: 'p2', label: t('Túi máy ảnh để ở quầy', 'Camera bag at the desk'), reveals: ['W06', 'W07'], text: t('Túi của ông Tài. Ông ấy để lại khi ra sân hóng gió.', 'Mr Tai\'s bag. He left it here when he stepped out for air.') },
  ],

  suspects: [
    {
      id: 'bao', name: 'Lâm Quốc Bảo', age: 34,
      role: t('Cháu bà Diệp', "Mrs Diep's nephew"),
      bio: t('Lớn lên trong ngôi nhà này. Phản đối việc bán hộp nhạc.', 'Grew up in this house. Against selling the music box.'),
      questions: [
        { id: 'b1', level: 1, minChapter: 2, q: t('Anh nghĩ gì về việc bán chiếc hộp?', 'What do you think of the sale?'), a: t('"Đó là đồ của ông bà tôi. Bán cho người lạ là sai."', '"It belonged to my grandparents. Selling it to strangers is wrong."') },
        { id: 'b2', level: 1, minChapter: 2, q: t('Tối nay anh lên lầu mấy lần?', 'How many times did you go upstairs tonight?'), a: t('"Một lần, khoảng 8 giờ 40."', '"Once, around 8:40."') },
        { id: 'b3', level: 2, minChapter: 2, requires: ['P1A'], q: t('Sổ cầu thang ghi anh lên lần hai lúc 21:38.', 'The stair log has you going up again at 21:38.'), a: t('"...Được rồi. Tôi lên lấy bản hợp đồng. Không có nó, sáng mai không ký được."', '"...All right. I went up for the contract. Without it, nobody signs tomorrow."') },
        { id: 'b4', level: 2, minChapter: 2, requires: ['C03'], q: t('Bản hợp đồng biến mất khỏi ngăn kéo.', 'The contract is missing from the drawer.'), a: t('"Tôi chỉ muốn cô tôi có thêm thời gian nghĩ lại."', '"I just wanted my aunt to have more time to think."') },
        { id: 'b5', level: 3, minChapter: 5, requires: ['C07'], q: t('Lúc 21:38, chiếc hộp còn trong tủ không?', 'At 21:38, was the box still in the case?'), a: t('"Tối om, chỉ có ánh đèn lồng ngoài cửa sổ. Tôi không nhìn vào tủ. Tôi thề tôi không đụng vào nó."', '"Pitch dark, only lantern light from outside. I didn\'t look at the case. I swear I never touched it."') },
      ],
    },
    {
      id: 'yen', name: 'Lê Hoàng Yến', age: 40,
      role: t('Đại diện bên mua', "Buyer's representative"),
      bio: t('Đến từ Sài Gòn, thay mặt nhà sưu tầm sẽ ký mua sáng mai.', 'Up from Saigon, representing the collector who signs tomorrow.'),
      questions: [
        { id: 'y1', level: 1, minChapter: 2, q: t('Chị đến đây làm gì?', 'Why are you here?'), a: t('"Chụp ảnh, ghi hình cho khách của tôi trước buổi thẩm định sáng mai."', '"To photograph and film the piece for my client before tomorrow\'s appraisal."') },
        { id: 'y2', level: 1, minChapter: 2, q: t('Tin nhắn "Đã sẵn sàng, mai chuyển" là gì?', 'What does the message "All set, transfer tomorrow" mean?'), a: t('"Tiền đặt cọc. Khách tôi chỉ chuyển sau khi chuyên gia xác nhận đồ thật."', '"The deposit. My client only pays once the expert confirms it\'s genuine."') },
        { id: 'y3', level: 2, minChapter: 2, requires: ['C05'], grants: ['C08'], q: t('Chị có quay video hộp phát nhạc không?', 'Did you film the box playing?'), a: t('"Có, lúc 20:15. Bà Diệp lên dây cho tôi quay. Đây, anh chị xem."', '"Yes, at 20:15. Mrs Diep wound it for me. Here, have a look."') },
        { id: 'y4', level: 3, minChapter: 5, requires: ['P2A'], q: t('Chị có biết hộp gốc phải hụt một nốt?', 'Did you know the original should skip a note?'), a: t('"Không. Nếu biết, tôi đã báo khách dừng giao dịch ngay từ tối nay."', '"No. Had I known, I\'d have told my client to stop the deal tonight."') },
      ],
    },
    {
      id: 'tai', name: 'Hồ Văn Tài', age: 52,
      role: t('Thợ phục chế, thẩm định', 'Restorer and appraiser'),
      bio: t('Thợ phục chế đồ cổ có tiếng ở phố cổ. Từng tu sửa chiếc hộp tháng trước.', 'A well-known antiques restorer in the old town. Restored the box last month.'),
      questions: [
        { id: 't1', level: 1, minChapter: 2, q: t('Ông lên lầu lúc 21:32 làm gì?', 'What were you doing upstairs at 21:32?'), a: t('"Kiểm tra độ ẩm. Đèn tắt thì máy hút ẩm cũng tắt, tôi lo cho lớp gỗ."', '"Checking the humidity. When the lights go off the dehumidifier goes off too, and I worry about the wood."') },
        { id: 't2', level: 1, minChapter: 2, q: t('Ông đã làm gì với chiếc hộp tháng trước?', 'What did you do to the box last month?'), a: t('"Làm sạch, thay lò xo. Việc nhỏ thôi. Bà Diệp rất hài lòng."', '"Cleaned it, replaced the spring. Small job. Mrs Diep was very pleased."') },
        { id: 't3', level: 2, minChapter: 2, requires: ['C08'], q: t('Video 20:15: hộp phát trọn giai điệu.', 'The 20:15 video: the box plays the whole tune.'), a: t('"Thì tôi chỉnh lại lược cho êm. Ai lại muốn một món đồ kêu hụt nốt?"', '"I adjusted the comb so it sings properly. Who wants a piece that skips a note?"') },
        { id: 't4', level: 2, minChapter: 3, requires: ['P2A'], q: t('Danh mục ghi: "không sửa, để giữ nguyên trạng".', 'The catalogue says: "not repaired, to keep it as it is".'), a: t('"Bà Diệp không hề dặn tôi chuyện đó."', '"Mrs Diep never told me that."') },
        { id: 't5', level: 3, minChapter: 5, requires: ['W01', 'W02'], q: t('Ông mua lược 18 răng trước khi nhận hộp, và sao chìa tủ kính.', 'You bought an 18-tooth comb before the box arrived, and copied the case key.'), a: t('(Im lặng.) "Tôi làm mẫu để học kỹ thuật. Chìa... để tiện bảo dưỡng về sau."', '(Silence.) "I make study copies to learn the craft. The key... for maintenance later on."') },
        { id: 't6', level: 3, minChapter: 5, requires: ['W04', 'W06'], q: t('Người chèo đò, và túi máy ảnh ẩm của ông.', 'The boatwoman, and your damp camera bag.'), a: t('"Tôi muốn nói chuyện với luật sư."', '"I want to speak to a lawyer."') },
        { id: 't7', level: 3, minChapter: 5, requires: ['W08'], q: t('Phiếu gửi "hộp gỗ trang trí" đi Singapore ngày 02/02.', 'The slip for a "decorative wooden box" to Singapore on 2 Feb.'), a: t('"Họ chỉ là khách. Tôi chưa bao giờ gặp mặt. Họ chỉ để lại một dấu hiệu trên thư."', '"They\'re just clients. I\'ve never met them. They only leave a mark on their letters."') },
      ],
    },
    {
      id: 'thaovy', name: 'Đinh Thảo Vy', age: 27,
      role: t('Hướng dẫn viên', 'Guide'),
      bio: t('Làm ở nhà cổ ba năm. Người giữ chìa tủ kính.', 'Three years at the house. Keeper of the case key.'),
      questions: [
        { id: 'v1', level: 1, minChapter: 2, q: t('Chìa tủ kính ở đâu tối nay?', 'Where was the case key tonight?'), a: t('"Trên móc ở quầy, như mọi tối. Em dẫn tour đèn lồng ngoài phố từ 21:15 đến 22:00."', '"On the hook at the desk, as every night. I led the lantern tour outside from 21:15 to 22:00."') },
        { id: 'v2', level: 1, minChapter: 2, q: t('Ai có thể mở tủ?', 'Who could open the case?'), a: t('"Chỉ chìa của em. Bà Diệp giữ chìa còn lại trong két, két chưa mở từ Tết."', '"Only my key. Mrs Diep keeps the other one in the safe, and the safe hasn\'t been opened since Tet."') },
        { id: 'v3', level: 2, minChapter: 2, requires: ['C06'], q: t('40 cuống vé không có trong sổ.', '40 ticket stubs missing from the books.'), a: t('"Em... bán thêm vé tour, giữ lại tiền. Em sẽ trả. Nhưng em không lấy hộp nhạc."', '"I... sold extra tour tickets and kept the money. I\'ll pay it back. But I didn\'t take the music box."') },
        { id: 'v4', level: 3, minChapter: 5, requires: ['C04'], q: t('Bà Diệp ngồi cạnh móc chìa cả tối.', 'Mrs Diep sat beside the key hook all evening.'), a: t('"Vậy chìa của em chưa hề rời móc. Ai đó phải có một chìa khác."', '"Then my key never left the hook. Someone must have another one."') },
      ],
    },
  ],

  links: [
    { id: 'L_WINDOW', minChapter: 1, question: t('Tủ kính bị mở trong khoảng thời gian nào?', 'When could the case have been opened?'), requires: ['C05', 'R01'], result: t('Giữa 21:20 (ảnh cuối có hộp) và 21:45 (tủ trống).', 'Between 21:20 (last photo with the box) and 21:45 (case empty).') },
    { id: 'L_TWIST', minChapter: 3, question: t('Chiếc hộp trong tủ tối nay có phải bản gốc không?', "Was the box in the case tonight the original?"), requires: ['P2A', 'C08'], result: t('Bản gốc phải hụt một nốt. Chiếc hộp tối nay hát trọn bài. Nó không phải bản gốc.', 'The original must skip a note. Tonight\'s box sang the whole tune. It was not the original.') },
    { id: 'L_KEY', minChapter: 3, question: t('Tủ kính được mở bằng cách nào?', 'How was the case opened?'), requires: ['C01', 'C04'], result: t('Không cạy, và chìa duy nhất chưa rời móc. Phải có một chìa thứ ba.', 'No forcing, and the only key never left its hook. A third key must exist.') },
    { id: 'L_BAO', minChapter: 3, question: t('Bảo lên lầu lần hai để làm gì?', 'Why did Bao go upstairs a second time?'), requires: ['P1A', 'C07'], result: t('Để lấy bản hợp đồng bán – và chỉ có thế.', 'To take the sale contract – and nothing else.') },
    { id: 'L_REPLICA', minChapter: 4, question: t('Chiếc hộp dưới sông từ đâu ra?', 'Where did the box in the river come from?'), requires: ['W05', 'W01'], result: t('Một bản sao làm từ vật tư mua ngày 05/01, trước cả khi bản gốc đến xưởng.', 'A copy made from supplies bought on 5 Jan, before the original even reached the workshop.') },
    { id: 'L_BRIDGE', minChapter: 5, question: t('Ai đã ra cầu An Hội lúc 21:50?', 'Who went to An Hoi bridge at 21:50?'), requires: ['W04', 'W06'], result: t('Áo tối, túi máy ảnh, lót túi còn ướt và dính rong sông.', 'Dark jacket, camera bag, a lining still damp with river weed.') },
  ],

  gates: [
    { from: 0, ready: true },
    { from: 1, links: ['L_WINDOW'], orAfterMinutes: 6 },
    { from: 2, suspectsQuestioned: 3 },
    { from: 3, links: ['L_TWIST'], anyOf: ['L_KEY', 'L_BAO'] },
    { from: 5, ready: true },
  ],

  chapters: [
    { id: 0, title: t('Chương 0 · Đêm rằm', 'Chapter 0 · Full Moon'), objective: t('Đọc hồ sơ và thẻ riêng. Khi sẵn sàng, lên lầu.', 'Read the file and your private cards. When ready, go upstairs.') },
    { id: 1, title: t('Chương 1 · Tủ kính trống', 'Chapter 1 · The Empty Case'), objective: t('Xem tủ kính, quầy và sân đèn lồng. Thu hẹp khoảng thời gian tủ bị mở.', 'Look at the case, the desk and the courtyard. Narrow down when the case was opened.') },
    { id: 2, title: t('Chương 2 · Bốn người khách', 'Chapter 2 · Four Guests'), objective: t('Hỏi chuyện mọi người. Nói chuyện với ít nhất ba người để đi tiếp.', 'Talk to everyone. Speak to at least three people to move on.') },
    { id: 3, title: t('Chương 3 · Nốt nhạc bị thiếu', 'Chapter 3 · The Missing Note'), objective: t('Có gì đó không khớp với chiếc hộp. Hãy nghe kỹ.', 'Something about the box does not fit. Listen closely.') },
    { id: 4, title: t('Chương 4 · Bên kia cây cầu', 'Chapter 4 · Across the Bridge'), objective: t('Xưởng phục chế và bến sông đã mở. Lần theo chiếc hộp.', 'The workshop and the river bank are open. Follow the box.') },
    { id: 5, title: t('Chương 5 · Đèn phố sáng lại', 'Chapter 5 · Lights Back On'), objective: t('Đối chất những mâu thuẫn, rồi cùng xác nhận sẵn sàng kết luận.', 'Confront the contradictions, then both confirm you are ready to conclude.') },
    { id: 6, title: t('Chương 6 · Kết luận', 'Chapter 6 · Conclusion'), objective: t('Cùng thống nhất chuyện gì đã xảy ra và ba trụ chứng cứ.', 'Agree on what happened and its three pillars of evidence.') },
  ],

  hints: {
    '1': [
      t('Chiếc hộp được nhìn thấy lần cuối khi nào?', 'When was the box last seen?'),
      t('Một người khách có thói quen chụp ảnh. Đối chiếu ảnh đó với biên bản.', 'One guest likes taking pictures. Compare her photo with the report.'),
      t('Trên Bảng ghim, ghim C05 (ảnh cuối) và R01 (biên bản) vào câu hỏi về thời gian.', 'On the Pin board, pin C05 (last photo) and R01 (report) on the timing question.'),
    ],
    '2': [
      t('Mỗi người khách đều giấu một điều nhỏ.', 'Every guest is hiding something small.'),
      t('Một số câu hỏi chỉ mở khi bạn có bằng chứng phù hợp. Hãy gửi bằng chứng cho nhau.', 'Some questions only open with the right evidence. Send evidence to each other.'),
      t('Vào tab Thẩm vấn, hỏi ít nhất 3 trong 4 người. Hỏi chị Yến về video sau khi có ảnh của chị ấy.', 'In the Interrogation tab, talk to at least 3 of the 4 people. Ask Ms Yen about video once you have her photo.'),
    ],
    '3': [
      t('Chiếc hộp tối nay hát như thế nào?', 'How did tonight\'s box sound?'),
      t('Danh mục cũ mô tả một khuyết điểm. Đoạn video có khuyết điểm đó không?', 'The old catalogue describes a flaw. Does the video have it?'),
      t('Ghim O-01 (danh mục 2019) và C08 (video 20:15). Rồi trả lời thêm một câu: C01 + C04, hoặc A-01 + C07.', 'Pin O-01 (2019 catalogue) and C08 (20:15 video). Then answer one more: C01 + C04, or A-01 + C07.'),
    ],
    '4': [
      t('Một chiếc hộp đã rời khỏi nhà tối nay. Nó đi đâu?', 'A box left the house tonight. Where did it go?'),
      t('Phố cổ có một dòng sông và những chiếc thuyền thả đèn.', 'The old town has a river and lantern boats.'),
      t('Vào Hiện trường → Bến sông Hoài → Thuyền của bà Sáu.', 'Go to Scene → Hoai river bank → Mrs Sau\'s boat.'),
    ],
    '5': [
      t('Đừng chỉ hỏi "tối nay ai lên lầu". Hãy hỏi "bản gốc rời khỏi nhà từ khi nào".', 'Don\'t only ask who went upstairs tonight. Ask when the original left the house.'),
      t('Một hóa đơn và một biên nhận đều có ngày tháng trước buổi tối hôm nay rất lâu.', 'An invoice and a receipt are dated long before tonight.'),
      t('Ghim W05 + W01 và W04 + W06. Rồi đối chiếu nhật ký tu sửa A-02 với ngày trên hóa đơn và biên nhận thợ khóa.', 'Pin W05 + W01 and W04 + W06. Then check the restoration log A-02 against the dates on the invoice and the locksmith\'s receipt.'),
    ],
  },

  accusation: {
    labels: {
      culprit: t('Ai đã lấy chiếc hộp nhạc?', 'Who took the music box?'),
      weapon: t('Tủ kính được mở bằng gì?', 'How was the case opened?'),
      time: t('Bản gốc rời khỏi nhà khi nào?', 'When did the original leave the house?'),
      route: t('Chiếc hộp trong tủ tối nay đã đi đâu?', 'Where did tonight\'s box go?'),
      motive: t('Vì sao?', 'Why?'),
    },
    culprit: [
      { id: 'bao', label: t('Lâm Quốc Bảo', 'Lam Quoc Bao') },
      { id: 'yen', label: t('Lê Hoàng Yến', 'Le Hoang Yen') },
      { id: 'tai', label: t('Hồ Văn Tài', 'Ho Van Tai') },
      { id: 'thaovy', label: t('Đinh Thảo Vy', 'Dinh Thao Vy') },
      { id: 'diep', label: t('Bà Tôn Nữ Diệp', 'Mrs Ton Nu Diep') },
      { id: 'none', label: t('Chưa đủ căn cứ để kết luận', 'Not enough grounds to conclude') },
    ],
    weapon: [
      { id: 'copykey', label: t('Một chìa sao làm từ trước', 'A key copied beforehand') },
      { id: 'hookkey', label: t('Chìa của Thảo Vy trên móc', "Thao Vy's key from the hook") },
      { id: 'forced', label: t('Cạy khóa bằng dụng cụ', 'Picked with tools') },
      { id: 'safekey', label: t('Chìa dự phòng trong két', 'The spare key from the safe') },
    ],
    time: [
      { id: 'tonight', label: t('Tối nay, khoảng 21:20–21:45', 'Tonight, around 21:20–21:45') },
      { id: 'jan', label: t('Ngày 10/01, khi đi tu sửa', 'On 10 Jan, when it went for restoration') },
      { id: 'evening', label: t('Lúc 20:15, sau khi quay video', 'At 20:15, after the video') },
      { id: 'morning', label: t('Sáng nay', 'This morning') },
    ],
    route: [
      { id: 'river', label: t('Một bản sao, bị ném xuống sông', 'A copy, thrown into the river') },
      { id: 'house', label: t('Bản gốc, giấu đâu đó trong nhà', 'The original, hidden in the house') },
      { id: 'backpack', label: t('Nằm trong ba lô của Bảo', "In Bao's backpack") },
      { id: 'safe', label: t('Bà Diệp cất vào két', 'Mrs Diep put it in the safe') },
    ],
    motive: [
      { id: 'collector', label: t('Bán bản gốc cho một nhà sưu tầm tư nhân', 'To sell the original to a private collector') },
      { id: 'inherit', label: t('Ngăn vụ bán để giữ của thừa kế', 'To stop the sale and keep the inheritance') },
      { id: 'insurance', label: t('Lấy tiền bảo hiểm', 'To claim the insurance') },
      { id: 'debt', label: t('Trả nợ vé bán ngoài sổ', 'To cover the off-book tickets') },
    ],
    pillars: [
      { id: 'opportunity', label: t('Cơ hội', 'Opportunity'), valid: ['W02', 'P1B', 'P1A'] },
      { id: 'physical', label: t('Vật chứng', 'Physical evidence'), valid: ['W05', 'W01', 'W06', 'W03'] },
      { id: 'motive', label: t('Động cơ', 'Motive'), valid: ['W07', 'W09'] },
    ],
    answer: { culprit: 'tai', weapon: 'copykey', time: 'jan', route: 'river', motive: 'collector' },
    wrongEndings: { bao: 'B', thaovy: 'C', yen: 'F', diep: 'G' },
    bonus: { ending: 'E', found: ['W08'], team: ['W09'], askedAny: ['t7'] },
  },

  endings: [
    {
      id: 'A', title: t('Nốt nhạc lên tiếng', 'The Note Speaks'),
      text: t(
        'Hồ Văn Tài bị đưa đi trước khi đèn phố sáng lại.\n\nChiếc hộp bị đánh cắp không phải tối nay, mà từ tháng Giêng, trong chính xưởng của ông. Thứ nằm trong tủ kính suốt một tháng qua là bản sao. Tối nay ông chỉ quay lại để xóa dấu vết trước khi chuyên gia bên mua kịp lắng nghe nó.\n\nMột nốt nhạc bị thiếu đã giữ chiếc hộp thật trong ký ức của ngôi nhà. Và chính sự hoàn hảo của bản sao đã tố cáo nó.',
        'Ho Van Tai is taken away before the street lights come back on.\n\nThe box was not stolen tonight but in January, in his own workshop. For a month, the case held a copy. Tonight he only came back to erase it before the buyer\'s expert could listen.\n\nOne missing note kept the real box in the house\'s memory. And the copy\'s perfection gave it away.',
      ),
    },
    {
      id: 'E', title: t('Dấu hiệu trên lá thư', 'The Mark on the Letter'),
      text: t(
        'Hồ Văn Tài bị bắt. Nhưng hai người đi xa hơn một bước.\n\nPhiếu gửi hàng và khoản tiền cọc dẫn về cùng một cái tên: K.T. Collection, Singapore. Chiếc hộp thật đã rời Việt Nam từ ngày 02/02, khai là "hộp gỗ trang trí".\n\nỞ góc lá thư gửi ông Tài, cảnh sát soi đèn thấy một dấu in chìm mà ông nói là "dấu hiệu của khách": một chiếc la bàn tám cánh.\n\nĐây không còn là lần đầu tiên bạn nhìn thấy nó.',
        'Ho Van Tai is arrested. But the two of you went one step further.\n\nThe shipping slip and the deposit lead to the same name: K.T. Collection, Singapore. The real box left Vietnam on 2 Feb, declared as a "decorative wooden box".\n\nIn the corner of the letter to Mr Tai, under the lamp, the police find the watermark he called "the client\'s mark": an eight-pointed compass.\n\nThis is not the first time you have seen it.',
      ),
    },
    {
      id: 'B', title: t('Người cháu nổi giận', 'The Angry Nephew'),
      text: t(
        'Lâm Quốc Bảo bị giữ lại. Anh ta đã nói dối và giấu bản hợp đồng – nhưng chỉ có thế.\n\nKhông ai giải thích được vì sao chiếc hộp trong tủ lại hát trọn bài, hay ai đã đứng trên cầu An Hội lúc 21:50.\n\nVụ mua bán đổ vỡ. Chiếc hộp thật vẫn biệt tăm.',
        'Lam Quoc Bao is held. He lied and hid the contract – but that is all he did.\n\nNobody can explain why the box in the case sang the whole tune, or who stood on An Hoi bridge at 21:50.\n\nThe sale collapses. The real box is still gone.',
      ),
    },
    {
      id: 'C', title: t('Người giữ chìa', 'The Keyholder'),
      text: t(
        'Đinh Thảo Vy mất việc vì những tấm vé bán ngoài sổ, và vì chiếc chìa cô giữ.\n\nNhưng chìa của cô chưa từng rời móc, ngay sau lưng bà Diệp.\n\nChiếc hộp thật vẫn biệt tăm.',
        'Dinh Thao Vy loses her job over the off-book tickets, and over the key she kept.\n\nBut her key never left its hook, right behind Mrs Diep.\n\nThe real box is still gone.',
      ),
    },
    {
      id: 'F', title: t('Người mua vội vã', 'The Eager Buyer'),
      text: t(
        'Lê Hoàng Yến bị thẩm vấn đến sáng. Chính đoạn video của chị lại là bằng chứng quan trọng nhất – và nó không chỉ về phía chị.\n\nChiếc hộp thật vẫn biệt tăm.',
        'Le Hoang Yen is questioned until dawn. Her own video was the most important evidence – and it never pointed at her.\n\nThe real box is still gone.',
      ),
    },
    {
      id: 'G', title: t('Bà chủ nhà', 'The Lady of the House'),
      text: t(
        'Bà Tôn Nữ Diệp bị nghi dàn dựng để lấy tiền bảo hiểm. Nhưng mức bảo hiểm được tăng theo yêu cầu bắt buộc của chính công ty bảo hiểm, và bà ngồi dưới quầy suốt buổi tối.\n\nMột bà cụ mất đi món đồ của gia đình, rồi mất cả sự tin tưởng. Chiếc hộp thật vẫn biệt tăm.',
        'Mrs Ton Nu Diep is suspected of staging it for the insurance. But the insurer itself required the higher value, and she sat at the desk all evening.\n\nAn old woman loses her family heirloom, and then everyone\'s trust. The real box is still gone.',
      ),
    },
    {
      id: 'D', title: t('Hồ sơ còn dang dở', 'The Unfinished Case'),
      text: t(
        'Kết luận chưa đủ căn cứ. Một vài mắt xích vẫn còn thiếu hoặc chưa khớp.\n\nHồ sơ được giữ ở trạng thái mở.',
        'The conclusion lacks grounds. Some links are still missing or don\'t fit.\n\nThe case stays open.',
      ),
    },
  ],

  truth: t(
    'Tháng 12, Hồ Văn Tài nhận lời một nhà sưu tầm ở Singapore ký tên K.T.: 900 triệu cho chiếc hộp gốc, không cần giấy tờ.\n\nNgày 05/01 ông mua sẵn lược đồng 18 răng và gỗ lạng. Ngày 10/01 chiếc hộp đến xưởng cùng chìa tủ kính; ngày 12/01 ông sao một chìa. Ông dựng bản sao theo khuôn nắp hộp, nhưng làm lược đủ 18 răng – ông không biết răng thứ 7 của bản gốc phải gãy. Ngày 24/01 ông trả bản sao về. Ngày 02/02 bản gốc được gửi đi Singapore dưới tên "hộp gỗ trang trí", và ngày 03/02 ông nhận 300 triệu tiền cọc.\n\nSáng 21/02, chuyên gia bên mua sẽ đến nghe thử. Bản sao có thể bị lộ, nên tối rằm ông quay lại. Lúc 21:32, trong bóng tối, ông dùng chìa sao mở tủ, cho bản sao vào túi máy ảnh rồi khóa lại. Lúc 21:50 ông ra cầu An Hội ném nó xuống sông Hoài, rồi quay về như chưa có gì xảy ra.\n\nÔng không biết rằng 20:15 tối đó, chị Yến đã quay lại chiếc hộp đang hát – trọn vẹn từng nốt.\n\nBảo chỉ lấy bản hợp đồng. Thảo Vy chỉ giấu những tấm vé. Chị Yến và bà Diệp không làm gì sai.',
    'In December, Ho Van Tai accepted an offer from a Singapore collector signing as K.T.: 900 million for the original box, no papers needed.\n\nOn 5 Jan he bought an 18-tooth brass comb and veneer. On 10 Jan the box reached his workshop together with the case key; on 12 Jan he had the key copied. He built a copy from a mould of the lid, but gave its comb all 18 teeth – he never knew the original\'s 7th tooth had to be broken. On 24 Jan he returned the copy. On 2 Feb the original was shipped to Singapore as a "decorative wooden box", and on 3 Feb he received a 300 million deposit.\n\nOn the morning of 21 Feb the buyer\'s expert would come to listen. The copy might be exposed, so on the full-moon night he came back. At 21:32, in the dark, he opened the case with the copied key, slipped the copy into his camera bag and locked it again. At 21:50 he walked to An Hoi bridge and dropped it into the Hoai river, then came back as if nothing had happened.\n\nHe did not know that at 20:15 that evening, Ms Yen had filmed the box singing – every single note.\n\nBao only took the contract. Thao Vy only hid the tickets. Ms Yen and Mrs Diep did nothing wrong.',
  ),
};
