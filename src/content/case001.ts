import type { CaseData, L } from './types';

// CASE 001 – THE LAST NIGHT. Canon source: Case Content Pack v0.2.
// SPOILER WARNING: this file contains the full solution.

const t = (vi: string, en: string): L => ({ vi, en });

export const case001: CaseData = {
  id: 'case001',
  title: t('Đêm Cuối Cùng', 'The Last Night'),
  duration: t('30–45 phút', '30–45 min'),
  photos: true,
  cover: 'cover',
  nudge: t('Hồ sơ của hai người có thể đang mô tả cùng một chuyến đi.', 'Your two files may be describing the same trip.'),
  gates: [
    { from: 0, ready: true },
    { from: 1, links: ['L_TIME'], orAfterMinutes: 7 },
    { from: 2, suspectsQuestioned: 3 },
    { from: 3, links: ['L_ROUTE'], anyOf: ['L_LIGHT', 'L_SHIFT'] },
    { from: 5, ready: true },
  ],
  subtitle: t('Hồ sơ 001 · Khách sạn Mộc Miên', 'Case 001 · Moc Mien Hotel'),
  tagline: t(
    'Một đêm mưa. Một người biến mất. Bốn người đều có lý do để nói dối.',
    'A rainy night. One woman vanished. Four people, each with a reason to lie.',
  ),
  briefing: t(
    'Đêm 17/10, mưa lớn và mất điện cục bộ tại khách sạn cổ Mộc Miên trên vùng đồi.\n\nVũ An Vy, 29 tuổi, nhân viên phụ trách lưu trữ hồ sơ, không xuất hiện tại cuộc hẹn lúc 22:30. Điện thoại không liên lạc được. Lúc 23:00, vụ mất tích được trình báo.\n\nPhòng lưu trữ nơi cô làm việc có dấu hiệu xáo trộn. Bốn người có mặt tại khách sạn đêm đó.\n\nHai điều tra viên được cử đến. Nhiệm vụ: tái dựng những giờ cuối cùng của An Vy, và tìm ra sự thật.',
    'On the night of 17 October, heavy rain and a partial power cut hit the old Moc Mien Hotel in the hills.\n\nVu An Vy, 29, the hotel archivist, never showed up for a 22:30 meeting. Her phone went unanswered. At 23:00 she was reported missing.\n\nThe archive room where she worked shows signs of a struggle. Four people were at the hotel that night.\n\nTwo investigators are sent in. Your task: reconstruct An Vy\'s last hours, and find the truth.',
  ),
  roles: {
    p1: {
      name: t('Analyst', 'Analyst'),
      brief: t(
        'Bạn đọc dữ liệu: camera, nhật ký thiết bị, khóa từ, mốc thời gian. Những gì bạn tìm thấy, cộng sự không nhìn thấy – trừ khi bạn gửi cho họ.',
        'You read the data: cameras, device logs, keycards, timestamps. What you find stays hidden from your partner – unless you send it.',
      ),
    },
    p2: {
      name: t('Observer', 'Observer'),
      brief: t(
        'Bạn đọc con người: lời khai, giấy tờ, dấu vết hiện trường, những điều viết tay. Những gì bạn tìm thấy, cộng sự không nhìn thấy – trừ khi bạn gửi cho họ.',
        'You read people: statements, papers, traces at the scene, handwritten notes. What you find stays hidden from your partner – unless you send it.',
      ),
    },
  },

  evidence: [
    // ---------- shared files ----------
    {
      id: 'DOC01', code: 'DOC01', holder: 'shared',
      title: t('Biên bản tiếp nhận', 'Incident report'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        'Người mất tích: Vũ An Vy, 29 tuổi, nhân viên lưu trữ.\nLần cuối được biết có mặt: khách sạn Mộc Miên, tối 17/10.\nNgười trình báo: Lê Thanh Mai, quản lý khách sạn, lúc 23:00.\n\nGhi chú: An Vy không đến cuộc hẹn 22:30. Điện thoại không liên lạc được. Phòng lưu trữ có dấu hiệu xáo trộn.',
        'Missing person: Vu An Vy, 29, archivist.\nLast known location: Moc Mien Hotel, evening of 17 Oct.\nReported by: Le Thanh Mai, hotel manager, at 23:00.\n\nNotes: An Vy missed a 22:30 meeting. Phone unreachable. The archive room shows signs of disturbance.',
      ),
    },
    {
      id: 'DOC02', code: 'DOC02', holder: 'shared',
      title: t('Danh sách ca đêm 17/10', 'Night shift roster, 17 Oct'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        'Ca đêm (từ 20:45):\n• Lê Thanh Mai – Quản lý (giữ thẻ master duy nhất)\n• Nguyễn Quốc Khải – Kỹ thuật (B1, hành lang)\n• Vũ An Vy – Lưu trữ\n• Đỗ Minh Tâm – Lễ tân (sảnh)\n\nBuồng phòng & giặt là: hết ca lúc 20:45, không có người trực đêm.\n\nKhách có mặt trong tối: Trần Minh Duy (cố vấn tài chính thương vụ chuyển nhượng), Phạm Thu Hà (khách phòng 204).',
        'Night shift (from 20:45):\n• Le Thanh Mai – Manager (holds the only master keycard)\n• Nguyen Quoc Khai – Technician (B1, corridors)\n• Vu An Vy – Archivist\n• Do Minh Tam – Front desk (lobby)\n\nHousekeeping & laundry: shift ended at 20:45, nobody on night duty.\n\nVisitors that evening: Tran Minh Duy (financial adviser on the hotel sale), Pham Thu Ha (guest, room 204).',
      ),
    },
    // ---------- Analyst private cards ----------
    {
      id: 'CAMLOBBY', code: 'P1-01', holder: 'p1',
      title: t('Camera sảnh chính', 'Lobby camera log'),
      kind: t('Dữ liệu camera', 'Camera data'),
      text: t(
        'Camera sảnh hoạt động suốt đêm. Các lượt ghi nhận:\n20:35 – Trần Minh Duy rời khách sạn\n21:02 – Phạm Thu Hà vào sảnh\n21:09 – Phạm Thu Hà rời khách sạn\n21:11 – Lê Thanh Mai đi từ sảnh vào hành lang chính\n21:36 – Lê Thanh Mai xuất hiện tại quầy lễ tân, đi ra từ phía cửa dịch vụ\n21:42 – Trần Minh Duy vào sảnh\n21:50 – Trần Minh Duy rời khách sạn\n\nGhi chú: camera sảnh không nhìn thấy hành lang phụ, cửa dịch vụ hay thang tải hàng.',
        'The lobby camera ran all night. Recorded movements:\n20:35 – Tran Minh Duy leaves the hotel\n21:02 – Pham Thu Ha enters the lobby\n21:09 – Pham Thu Ha leaves the hotel\n21:11 – Le Thanh Mai walks from the lobby into the main corridor\n21:36 – Le Thanh Mai appears at the front desk, coming from the service door side\n21:42 – Tran Minh Duy enters the lobby\n21:50 – Tran Minh Duy leaves the hotel\n\nNote: the lobby camera cannot see the service corridor, service door or freight lift.',
      ),
    },
    {
      id: 'E15', code: 'E15', holder: 'p1',
      title: t('Nhật ký thang tải hàng', 'Freight lift log'),
      kind: t('Dữ liệu thiết bị', 'Device data'),
      text: t(
        'Thang tải hàng dịch vụ (mạch điện riêng, không bị mất điện).\n17/10:\n21:25 – Tầng 1 → B1\n21:30 – B1 → Tầng 1\n\nKhông có phiếu xuất đồ vải tương ứng.\nGhi chú hệ thống: hai lượt này bị loại khỏi báo cáo tổng hợp "theo yêu cầu của quản lý".',
        'Service freight lift (separate circuit, unaffected by the outage).\n17 Oct:\n21:25 – Floor 1 → B1\n21:30 – B1 → Floor 1\n\nNo matching linen dispatch slip.\nSystem note: both trips were removed from the summary report "at the manager\'s request".',
      ),
    },
    {
      id: 'DOC03', code: 'DOC03', holder: 'p1',
      title: t('Lịch bảo trì camera', 'Camera maintenance schedule'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        'Khu vực: hành lang phụ tầng 1.\nThời gian: 17/10, 20:48–21:28.\nNgười thực hiện: Nguyễn Quốc Khải.\nNội dung: kiểm tra nguồn và đầu ghi.\nNgười phê duyệt: Lê Thanh Mai.\nNgày phê duyệt: 14/10.',
        'Area: floor 1 service corridor.\nWindow: 17 Oct, 20:48–21:28.\nTechnician: Nguyen Quoc Khai.\nWork: power and recorder check.\nApproved by: Le Thanh Mai.\nApproval date: 14 Oct.',
      ),
    },
    // ---------- Observer private cards ----------
    {
      id: 'E10', code: 'E10', holder: 'p2',
      title: t('Sổ cái đỏ', 'The red ledger'),
      kind: t('Ghi chép tay', 'Handwritten notes'),
      text: t(
        'Sổ ghi chép riêng của An Vy, bìa đỏ:\n\n"Các khoản sửa chữa khu B1 không khớp biên bản nghiệm thu."\n"Ba hóa đơn cùng một nhà cung cấp, cùng mô tả nhưng khác mã thanh toán."\n"M.T. đã ký xác nhận cả ba lần."\n"Cần kiểm tra bản gốc trước khi bàn giao."',
        'An Vy\'s private notebook, red cover:\n\n"B1 repair payments don\'t match the acceptance records."\n"Three invoices, same supplier, same description, different payment codes."\n"M.T. signed off all three times."\n"Check the originals before handing over."',
      ),
    },
    {
      id: 'DOC04', code: 'DOC04', holder: 'p2',
      title: t('Nhật ký của An Vy', 'An Vy\'s diary'),
      kind: t('Ghi chép tay', 'Handwritten notes'),
      text: t(
        '16/10: "Mình đã tìm thấy bản đối chiếu. Nếu không báo cáo ngày mai, mọi thứ sẽ tiếp tục bị xóa."\n\n17/10, chiều: "Mai biết mình đang kiểm tra. Không chắc chị ấy sẽ phản ứng thế nào. Mình sẽ để máy ghi âm dưới kệ hồ sơ, phòng khi cần."',
        '16 Oct: "I found the reconciliation. If I don\'t report it tomorrow, it will all keep being erased."\n\n17 Oct, afternoon: "Mai knows I\'m checking. Not sure how she\'ll react. I\'ll leave the recorder under the file shelf, just in case."',
      ),
    },
    {
      id: 'UNIFORM', code: 'P2-03', holder: 'p2',
      title: t('Phiếu sửa đồng phục', 'Uniform repair slip'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        'Phiếu số 0312, ngày 03/10.\nHạng mục: blazer quản lý, size S.\nNgười sử dụng: Lê Thanh Mai.\nNội dung: khâu lại viền cổ tay trái bị sờn.\nVật tư: chỉ khâu sửa màu đỏ sẫm, loại sợi xoắn đôi (khác chỉ may gốc).',
        'Slip no. 0312, 3 Oct.\nItem: manager\'s blazer, size S.\nWorn by: Le Thanh Mai.\nWork: re-stitch frayed left cuff band.\nMaterial: dark-red repair thread, double-twist (differs from the original thread).',
      ),
    },
    // ---------- Chapter 1: the scene ----------
    {
      id: 'E01', code: 'E01', holder: 'shared',
      title: t('Vệt máu', 'The red stain'),
      kind: t('Hiện trường', 'Crime scene'),
      text: t(
        'Vệt máu trên nền gạch cạnh bàn làm việc, gần chỗ chiếc chặn giấy thường đặt. Mép vệt có dấu khăn lau kéo dài, như ai đó đã cố lau nhưng bỏ dở. Lượng máu cho thấy thương tích nghiêm trọng.',
        'A bloodstain on the tiles beside the desk, near where the paperweight usually sat. Long wipe marks run from its edge, as if someone started cleaning and gave up. The amount of blood suggests a serious injury.',
      ),
    },
    {
      id: 'E02', code: 'E02', holder: 'shared',
      title: t('Đồng hồ vỡ', 'The broken watch'),
      kind: t('Hiện vật', 'Object'),
      text: t(
        'Đồng hồ bỏ túi của An Vy, mặt kính vỡ, kim dừng ở 21:17. Một mốc thời gian – nhưng đồng hồ có thể dừng vì nhiều lý do. Cần một nguồn thứ hai.',
        'An Vy\'s pocket watch, glass shattered, hands stopped at 21:17. A timestamp – but a watch can stop for many reasons. It needs a second source.',
      ),
    },
    {
      id: 'E03', code: 'E03', holder: 'p2',
      title: t('Chặn giấy biến mất', 'The missing paperweight'),
      kind: t('Hiện trường', 'Crime scene'),
      text: t(
        'Ảnh kiểm kê tháng 9: trên bàn An Vy có một chặn giấy bằng đồng hình chim én. Hôm nay vị trí đó trống – chỉ còn một vòng tròn sạch giữa lớp bụi.',
        'September inventory photo: a brass paperweight shaped like a swallow sat on An Vy\'s desk. Today the spot is empty – just a clean circle in the dust.',
      ),
    },
    {
      id: 'E04', code: 'E04', holder: 'shared',
      title: t('Cửa sổ mở', 'The open window'),
      kind: t('Hiện trường', 'Crime scene'),
      text: t(
        'Cửa sổ mở, rèm ướt sũng nước mưa. Nhưng bệ cửa vẫn nguyên lớp bụi mỏng: không dấu tay, không dấu giày, không vết bùn. Không ai leo qua cửa sổ này.',
        'The window is open, the curtain soaked with rain. Yet the sill still carries a thin, unbroken layer of dust: no handprints, no shoe marks, no mud. Nobody climbed through this window.',
      ),
    },
    {
      id: 'E05A', code: 'E05-A', holder: 'p2',
      title: t('Ghi âm 21:16', 'Recording, 21:16'),
      kind: t('Ghi âm', 'Audio'),
      text: t(
        'Máy ghi âm kích hoạt bằng giọng nói, tìm thấy dưới gầm kệ hồ sơ.\n\n[21:16:41] An Vy: "...em đã đối chiếu đủ rồi. Sáng mai em gửi bản gốc."\n(Giọng nữ thứ hai, nhiễu nặng, không nhận rõ): "...em nghĩ mọi chuyện đơn giản vậy sao?"\nAn Vy: "Chị đã ký cả ba lần. Em không thể tiếp tục im lặng."\n[Tiếng ghế kéo mạnh] [Một tiếng va đập] [Máy lăn đi, âm thanh tắt]\n[21:17:04]',
        'Voice-activated recorder, found under the file shelf.\n\n[21:16:41] An Vy: "...I\'ve cross-checked everything. Tomorrow morning I send the originals."\n(A second woman\'s voice, heavy static, unidentifiable): "...you think it\'s that simple?"\nAn Vy: "You signed all three times. I can\'t stay silent any more."\n[A chair scraped hard] [A single impact] [The device rolls away, sound cuts]\n[21:17:04]',
      ),
    },
    {
      id: 'E05B', code: 'E05-B', holder: 'p2', hiddenOn: ['hard'],
      title: t('Ghi âm 21:46', 'Recording, 21:46'),
      kind: t('Ghi âm', 'Audio'),
      text: t(
        'Đoạn thứ hai trên cùng máy ghi âm.\n\n[21:46:10] Tiếng cửa mở. Một giọng nam, thì thầm: "Trời ơi..."\nTiếng giấy sột soạt, ngăn kéo kéo vội. Bước chân rời đi rất nhanh.\n[21:46:52]',
        'A second segment on the same recorder.\n\n[21:46:10] A door opens. A man\'s voice, whispering: "Oh God..."\nPapers rustling, a drawer yanked open. Footsteps leaving fast.\n[21:46:52]',
      ),
    },
    {
      id: 'E06', code: 'E06', holder: 'p2',
      title: t('Dấu bánh xe', 'Wheel marks'),
      kind: t('Hiện trường', 'Crime scene'),
      text: t(
        'Hai vệt bánh xe song song in trên lớp sáp sàn còn mới ở hành lang phụ, chạy từ cửa phòng lưu trữ về phía thang tải hàng. Khoảng cách hai vệt khớp với xe đẩy đồ vải của khách sạn. Chỉ có một lượt vệt.',
        'Two parallel wheel tracks pressed into the fresh floor wax of the service corridor, running from the archive door toward the freight lift. Their spacing matches the hotel\'s linen cart. Only one set of tracks.',
      ),
    },
    {
      id: 'RECEPT', code: 'T01', holder: 'shared',
      title: t('Lời khai lễ tân', 'Front desk statement'),
      kind: t('Lời khai', 'Testimony'),
      text: t(
        'Đỗ Minh Tâm, lễ tân:\n"Khoảng 20:05 tôi nghe anh Duy và chị An Vy to tiếng ở hành lang. Khoảng 21:05, chị Hà và chị An Vy cũng cãi nhau, tôi nghe chị Hà khóc. Chị Mai đi về phía phòng lưu trữ lúc hơn 9 giờ một chút, rồi tầm 21:35 quay lại quầy, bảo vừa xuống B1 kiểm tra điện."',
        'Do Minh Tam, front desk:\n"Around 20:05 I heard Mr Duy and An Vy arguing in the corridor. Around 21:05 Ms Ha and An Vy argued too – I heard Ms Ha crying. Ms Mai walked toward the archive a little after nine, then came back to the desk around 21:35 saying she\'d been down in B1 checking the power."',
      ),
    },
    // ---------- Chapter 2-3 ----------
    {
      id: 'E09', code: 'E09', holder: 'p1',
      title: t('Dữ liệu kỹ thuật camera', 'Camera system data'),
      kind: t('Dữ liệu thiết bị', 'Device data'),
      text: t(
        'Đầu ghi camera:\n• Hành lang phụ mất tín hiệu 20:48:00–21:28:00 (bảo trì theo lịch).\n• Camera sảnh không gián đoạn.\n• Bảng điều khiển kỹ thuật B1: tài khoản Khải thao tác liên tục 20:55–21:28, khoảng nghỉ dài nhất 1 phút 40 giây.\n• Cảnh báo: một bộ nguồn không đúng chuẩn kết nối lúc 20:56.',
        'Camera recorder:\n• Service corridor feed down 20:48:00–21:28:00 (scheduled maintenance).\n• Lobby camera uninterrupted.\n• B1 technical console: Khai\'s account active continuously 20:55–21:28, longest idle gap 1 min 40 s.\n• Warning: a non-standard power unit connected at 20:56.',
      ),
    },
    {
      id: 'DOC07', code: 'DOC07', holder: 'p1',
      title: t('Nhật ký buồng phòng', 'Housekeeping log'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        '20:40 – Lau và đánh sáp sàn hành lang phụ.\n20:45 – Kết thúc ca. Toàn bộ nhân viên buồng phòng & giặt là ra về.',
        '20:40 – Service corridor floor mopped and waxed.\n20:45 – Shift ends. All housekeeping & laundry staff leave.',
      ),
    },
    {
      id: 'BARRIER', code: 'P1-04', holder: 'p1',
      title: t('Nhật ký barie bãi xe', 'Car park barrier log'),
      kind: t('Dữ liệu thiết bị', 'Device data'),
      text: t(
        'Xe của Trần Minh Duy:\nRa 20:37 · Vào 21:41 · Ra 21:52\n\nKhông có xe nào khác ra vào từ 20:40 đến 21:40.',
        'Tran Minh Duy\'s car:\nOut 20:37 · In 21:41 · Out 21:52\n\nNo other vehicle in or out between 20:40 and 21:40.',
      ),
    },
    {
      id: 'E18', code: 'E18', holder: 'p1',
      title: t('Khóa từ cửa dịch vụ', 'Service door keycard log'),
      kind: t('Dữ liệu thiết bị', 'Device data'),
      text: t(
        'Từ 21:00, cửa dịch vụ chỉ mở bằng thẻ nhân viên.\nLượt mở sau 21:00: 22:12 – thẻ kỹ thuật (Khải).\nKhông có lượt mở bằng thẻ khách, không có lượt mở cưỡng bức.',
        'From 21:00 the service door opens with staff cards only.\nOpenings after 21:00: 22:12 – technician card (Khai).\nNo guest-card openings, no forced entry.',
      ),
    },
    {
      id: 'PHONE', code: 'P1-05', holder: 'p1',
      title: t('Nhật ký tổng đài', 'Switchboard log'),
      kind: t('Dữ liệu thiết bị', 'Device data'),
      text: t(
        '22:40 – Cuộc gọi đến từ số di động của Phạm Thu Hà. Thời lượng 1 phút 12 giây. Máy lẻ quầy quản lý nhận.',
        '22:40 – Incoming call from Pham Thu Ha\'s mobile. Duration 1 min 12 s. Answered at the manager\'s desk extension.',
      ),
    },
    {
      id: 'E07', code: 'E07', holder: 'p1',
      title: t('Nhật ký xe đẩy đồ vải', 'Linen cart log'),
      kind: t('Dữ liệu thiết bị', 'Device data'),
      text: t(
        'Cảm biến đế xe đẩy:\n20:30 – Xe tại đế\n21:20 – Xe rời đế\n21:35 – Xe về đế\n\nDòng viết tay trên sổ vệ sinh: "22:00 vệ sinh xe – LTM".',
        'Cart dock sensor:\n20:30 – Cart docked\n21:20 – Cart leaves dock\n21:35 – Cart back on dock\n\nHandwritten line in the cleaning book: "22:00 cart cleaned – LTM".',
      ),
    },
    {
      id: 'E16', code: 'E16', holder: 'p1',
      title: t('Ảnh camera 21:31', 'Camera still, 21:31'),
      kind: t('Dữ liệu camera', 'Camera data'),
      text: t(
        'Ảnh trích camera hành lang phụ 21:31:14, chế độ hồng ngoại (đen trắng): một xe đẩy đồ vải rỗng đi về phía khu dịch vụ. Người đẩy nằm ngoài khung hình; chỉ thấy một ống tay áo khoác có viền cổ tay sáng màu. Không xác định được màu áo.',
        'Service corridor still at 21:31:14, infrared mode (black and white): an empty linen cart heading toward the service area. The person pushing it is out of frame; only a jacket sleeve with a pale cuff band is visible. The colour cannot be determined.',
      ),
    },
    {
      id: 'E11', code: 'E11', holder: 'p2',
      title: t('Ba hóa đơn sửa chữa', 'Three repair invoices'),
      kind: t('Hồ sơ tài chính', 'Financial records'),
      text: t(
        'Nhà cung cấp: Công ty TNHH Kỹ thuật Ánh Dương.\nA – Thay hệ thống chiếu sáng kho giặt cũ B1: 64 triệu đồng.\nB – Sửa hệ thống thông gió tầng B1: 58 triệu đồng.\nC – Bảo trì hệ thống khóa điện tử: 64 triệu đồng.\n\nCả ba: biên bản nghiệm thu bỏ trống phần vật tư thực tế. Dòng cuối mỗi hóa đơn: "Phê duyệt tài vụ: Lê Thanh Mai".',
        'Supplier: Anh Duong Engineering Co., Ltd.\nA – Replace lighting in the old B1 laundry room: 64 million VND.\nB – Repair B1 ventilation: 58 million VND.\nC – Maintain electronic locks: 64 million VND.\n\nAll three: acceptance forms leave the "materials used" section blank. Last line of each: "Finance approval: Le Thanh Mai".',
      ),
    },
    {
      id: 'E12', code: 'E12', holder: 'p1',
      title: t('Sao kê thanh toán', 'Payment records'),
      kind: t('Hồ sơ tài chính', 'Financial records'),
      text: t(
        'Ba khoản chi tháng 8–9 cho "Kỹ thuật Ánh Dương", tổng 186 triệu đồng, đều chuyển đến tài khoản cá nhân đứng tên Lê Văn Thành.\nMã số thuế của nhà cung cấp không tồn tại trên cổng tra cứu.',
        'Three payments in Aug–Sep to "Anh Duong Engineering", 186 million VND in total, all wired to a personal account held by Le Van Thanh.\nThe supplier\'s tax code does not exist in the public registry.',
      ),
    },
    {
      id: 'DOC08', code: 'DOC08', holder: 'shared',
      title: t('Thông báo niêm phong', 'Sealing notice'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        '"Kho giặt cũ tầng B1 tạm niêm phong từ 15/10 để thay hệ thống chiếu sáng. Không phận sự miễn vào."\nKý: Lê Thanh Mai.',
        '"The old B1 laundry room is sealed from 15 Oct for lighting replacement. Authorised staff only."\nSigned: Le Thanh Mai.',
      ),
    },
    {
      id: 'DOC09', code: 'DOC09', holder: 'shared',
      title: t('Quy định trang phục', 'Dress code'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        'Nhân viên: đồng phục xám, tay áo trơn.\nQuản lý: blazer đỏ sẫm, có viền cổ tay.\n\nĐêm 17/10 chỉ một người mặc blazer quản lý.',
        'Staff: grey uniform, plain sleeves.\nManager: dark-red blazer with cuff bands.\n\nOn the night of 17 Oct only one person wore the manager\'s blazer.',
      ),
    },
    {
      id: 'DOC05', code: 'DOC05', holder: 'p2',
      title: t('Cặp tài liệu của Duy', 'Duy\'s briefcase'),
      kind: t('Vật chứng', 'Seized item'),
      text: t(
        'Thu giữ từ xe của Trần Minh Duy:\n• Bản đối chiếu tài chính thương vụ chuyển nhượng, nhiều số liệu sửa tay so với bản gốc.\n• Hóa đơn trạm xăng Đèo Gió (cách khách sạn 8 km), thanh toán lúc 21:05.',
        'Seized from Tran Minh Duy\'s car:\n• The sale reconciliation, with many figures hand-altered from the original.\n• A receipt from Deo Gio petrol station (8 km from the hotel), paid at 21:05.',
      ),
    },
    {
      id: 'DOC06', code: 'DOC06', holder: 'p2',
      title: t('Đồ đạc của Hà', 'Ha\'s belongings'),
      kind: t('Tài liệu', 'Document'),
      text: t(
        '• Lá thư cũ An Vy gửi Hà: "Có những chuyện chúng ta tưởng đã kết thúc, nhưng thực ra chỉ là chưa ai đủ can đảm nhắc lại."\n• Biên lai ứng dụng gọi xe: đón tại cổng khách sạn 21:14, trả khách tại trung tâm 21:38.\n• Tin nhắn cuối An Vy gửi Hà, 18:02: "22:30 quán Gió Đồi nhé. Mình nói nốt."',
        '• An old letter from An Vy to Ha: "Some things we think are over were only waiting for one of us to be brave enough to bring them up."\n• Ride-hailing receipt: picked up at the hotel gate 21:14, dropped in town 21:38.\n• Last message from An Vy to Ha, 18:02: "22:30 at Gio Doi café. Let\'s finish talking."',
      ),
    },
    // ---------- Chapter 4-5 ----------
    {
      id: 'BODY', code: 'E00', holder: 'shared',
      title: t('Thi thể Vũ An Vy', 'The body of Vu An Vy'),
      kind: t('Hiện trường', 'Crime scene'),
      text: t(
        'Thi thể được tìm thấy tại kho giặt cũ tầng B1, phủ dưới đồ vải cũ. Vết thương vùng đầu do vật cùn. Giám định sơ bộ: tử vong trong khoảng 21:00–21:30.\n\nVụ mất tích đã trở thành vụ án mạng.',
        'Found in the old B1 laundry room, covered with old linen. Blunt-force injury to the head. Preliminary examination: death between 21:00 and 21:30.\n\nThe missing-person case is now a murder.',
      ),
    },
    {
      id: 'LIGHTS', code: 'E19', holder: 'shared',
      title: t('Đèn kho giặt', 'Laundry room lights'),
      kind: t('Hiện trường', 'Crime scene'),
      text: t(
        'Bóng huỳnh quang cũ phủ bụi, một bóng đã cháy. Tem bảo trì gần nhất: 03/2023. Không có dấu hiệu thi công gần đây.',
        'Old fluorescent tubes under thick dust, one burnt out. Latest maintenance sticker: 03/2023. No sign of any recent work.',
      ),
    },
    {
      id: 'E13', code: 'E13', holder: 'shared',
      title: t('Chặn giấy bằng đồng', 'The brass paperweight'),
      kind: t('Vật chứng', 'Physical evidence'),
      text: t(
        'Trong kho dụng cụ B1, sau dãy thùng sơn: một vật bọc trong khăn ăn thêu logo văn phòng quản lý. Bên trong là chặn giấy bằng đồng hình chim én, một góc bị mẻ, còn vết máu khô.',
        'In the B1 tool store, behind a row of paint tins: something wrapped in a napkin embroidered with the manager\'s office logo. Inside, a brass swallow paperweight, one corner chipped, dried blood on it.',
      ),
    },
    {
      id: 'E17', code: 'E17', holder: 'p1',
      title: t('Khóa từ kho dụng cụ', 'Tool store keycard log'),
      kind: t('Dữ liệu thiết bị', 'Device data'),
      text: t(
        '17/10, 21:29:30 – Mở bằng thẻ master quản lý.\nCùng thời điểm, thẻ kỹ thuật (Khải) đang đăng nhập bảng điều khiển tại phòng máy B1.',
        '17 Oct, 21:29:30 – Opened with the manager\'s master card.\nAt that moment the technician card (Khai) was logged in at the B1 machine room console.',
      ),
    },
    {
      id: 'E14', code: 'E14', holder: 'p2',
      title: t('Sợi chỉ đỏ sẫm', 'Dark-red thread'),
      kind: t('Vật chứng', 'Physical evidence'),
      text: t(
        'Kiểm tra kỹ xe đẩy đồ vải: một đoạn chỉ đỏ sẫm, sợi xoắn đôi, mắc ở bản lề nắp xe. Đầu chỉ còn mới, chưa bám bụi – dù xe đã được lau lúc 22:00.',
        'A close look at the linen cart: a length of dark-red, double-twist thread caught in the lid hinge. The end is fresh, no dust – even though the cart was wiped at 22:00.',
      ),
    },
    {
      id: 'E08', code: 'T02', holder: 'shared',
      title: t('Lời khai của Khải', 'Khai\'s statement'),
      kind: t('Lời khai', 'Testimony'),
      text: t(
        'Khoảng 21:26, từ phòng máy B1, Khải thấy một xe đẩy đồ vải đi qua chiếu nghỉ thang tải. Đèn dự phòng mờ do mất điện cục bộ; người đẩy quay lưng, mặc áo khoác tối màu. Anh không nhận ra là ai.\n\nGhi chú thoại của Khải lúc 21:26: "Có xe đẩy vừa đi qua, chắc nhân viên chuyển đồ xuống kho."',
        'Around 21:26, from the B1 machine room, Khai saw a linen cart pass the freight-lift landing. The backup lights were dim because of the outage; the person pushing had their back to him and wore a dark jacket. He could not tell who it was.\n\nKhai\'s voice memo at 21:26: "A cart just went past, probably staff taking linen down."',
      ),
    },
    {
      id: 'BLAZER', code: 'E20', holder: 'p2',
      title: t('Blazer của Mai', 'Mai\'s blazer'),
      kind: t('Vật chứng', 'Physical evidence'),
      text: t(
        'Blazer quản lý của Lê Thanh Mai: viền cổ tay trái có đường chỉ sửa màu đỏ sẫm, sợi xoắn đôi. Một đoạn vừa bị giật đứt, đầu sợi còn xơ.',
        'Le Thanh Mai\'s manager blazer: the left cuff band carries a dark-red, double-twist repair stitch. One section has just been torn off; the thread end is still frayed.',
      ),
    },
  ],

  startingEvidence: {
    p1: ['DOC01', 'DOC02', 'CAMLOBBY', 'E15', 'DOC03'],
    p2: ['DOC01', 'DOC02', 'E10', 'DOC04', 'UNIFORM'],
  },

  locations: [
    { id: 'archive', minChapter: 1, name: t('Phòng lưu trữ', 'Archive room'), desc: t('Nơi An Vy làm việc. Hiện trường chính.', 'Where An Vy worked. The primary scene.') },
    { id: 'corridor', minChapter: 1, name: t('Hành lang phụ', 'Service corridor'), desc: t('Lối dịch vụ nối phòng lưu trữ, cửa dịch vụ và thang tải hàng.', 'Service passage linking the archive, the service door and the freight lift.') },
    { id: 'lobby', minChapter: 1, name: t('Sảnh & lễ tân', 'Lobby & front desk'), desc: t('Camera luôn bật. Lễ tân trực suốt đêm.', 'Camera always on. The desk was staffed all night.') },
    { id: 'security', minChapter: 2, name: t('Phòng an ninh', 'Security office'), desc: t('Đầu ghi camera, nhật ký thiết bị, barie bãi xe.', 'Camera recorder, device logs, car park barrier.') },
    { id: 'office', minChapter: 2, name: t('Văn phòng quản lý', 'Manager\'s office'), desc: t('Mai mở cửa và sẵn lòng hỗ trợ.', 'Mai unlocks it and offers to help.') },
    { id: 'floor2', minChapter: 3, name: t('Tầng 2 – phòng khách', 'Floor 2 – guest rooms'), desc: t('Phòng 204 của Phạm Thu Hà.', 'Room 204, Pham Thu Ha\'s room.') },
    { id: 'b1', minChapter: 4, name: t('Tầng B1 – khu kỹ thuật', 'B1 – technical level'), desc: t('Phòng máy, kho dụng cụ, kho giặt cũ. Đèn dự phòng mờ.', 'Machine room, tool store, old laundry room. Dim backup lights.') },
  ],

  hotspots: [
    // archive
    { id: 'h_blood', location: 'archive', minChapter: 1, label: t('Nền gạch cạnh bàn', 'Floor by the desk'), reveals: ['E01'], text: t('Bạn cúi xuống sát nền gạch.', 'You crouch down by the tiles.') },
    { id: 'h_watch', location: 'archive', minChapter: 1, label: t('Vật kim loại dưới ghế', 'Metal object under the chair'), reveals: ['E02'], text: t('Một chiếc đồng hồ bỏ túi nằm úp.', 'A pocket watch lies face down.') },
    { id: 'h_desk', location: 'archive', minChapter: 1, examiner: 'p2', label: t('Mặt bàn làm việc', 'The desk surface'), reveals: ['E03'], text: t('Có gì đó thiếu trên mặt bàn này.', 'Something is missing from this desk.') },
    { id: 'h_window', location: 'archive', minChapter: 1, label: t('Cửa sổ', 'The window'), reveals: ['E04'], text: t('Mưa vẫn hắt vào.', 'Rain is still blowing in.') },
    { id: 'h_guestbook', location: 'archive', minChapter: 1, label: t('Bản sao sổ khách', 'Guestbook copy'), text: t('Trang của tối 17/10 bị xé gọn sát gáy. Mép xé thẳng, không vội vàng. Ai đó muốn người ta nghĩ có một vị khách cần giấu tên.', 'The page for 17 Oct is torn neatly at the spine. A straight, unhurried tear. Someone wanted it to look like a visitor needed to stay anonymous.') },
    { id: 'h_shelf', location: 'archive', minChapter: 1, examiner: 'p2', label: t('Gầm kệ hồ sơ', 'Under the file shelf'), reveals: ['E05A'], text: t('Một đèn đỏ nhỏ nhấp nháy dưới gầm kệ.', 'A small red light blinks under the shelf.') },
    { id: 'h_recorder2', location: 'archive', minChapter: 3, examiner: 'p2', hiddenOn: ['hard'], label: t('Máy ghi âm – đoạn còn lại', 'Recorder – remaining files'), reveals: ['E05B'], text: t('Bộ nhớ máy còn một tệp thứ hai.', 'The memory holds a second file.') },
    // corridor
    { id: 'h_floor', location: 'corridor', minChapter: 1, examiner: 'p2', label: t('Sàn hành lang', 'Corridor floor'), reveals: ['E06'], text: t('Ánh đèn quét ngang để lộ những vệt mờ trên lớp sáp.', 'Raking light shows faint marks in the wax.') },
    { id: 'h_lift', location: 'corridor', minChapter: 1, label: t('Thang tải hàng', 'Freight lift'), text: t('Đủ rộng cho một xe đẩy. Chỉ có hai điểm dừng: tầng 1 và B1. Lối xuống B1 đang bị phong tỏa – cần thêm căn cứ để mở.', 'Wide enough for a cart. Only two stops: floor 1 and B1. B1 is cordoned off – you need grounds to open it.') },
    { id: 'h_servicedoor', location: 'corridor', minChapter: 2, examiner: 'p1', label: t('Đầu đọc thẻ cửa dịch vụ', 'Service door card reader'), reveals: ['E18'], text: t('Bạn kết xuất nhật ký đầu đọc.', 'You export the reader log.') },
    { id: 'h_cartstation', location: 'corridor', minChapter: 3, examiner: 'p1', label: t('Trạm xe đẩy đồ vải', 'Linen cart station'), reveals: ['E07'], text: t('Đế xe có cảm biến, bên cạnh là sổ vệ sinh.', 'The dock has a sensor; the cleaning book hangs beside it.') },
    { id: 'h_hinge', location: 'corridor', minChapter: 4, examiner: 'p2', label: t('Bản lề xe đẩy', 'Cart lid hinge'), reveals: ['E14'], text: t('Bạn soi đèn vào từng khe của xe đẩy.', 'You shine a torch into every gap of the cart.') },
    // lobby
    { id: 'h_desk_staff', location: 'lobby', minChapter: 1, label: t('Lễ tân trực đêm', 'Night receptionist'), reveals: ['RECEPT'], text: t('Đỗ Minh Tâm kể lại những gì anh nghe thấy.', 'Do Minh Tam tells you what he heard.') },
    { id: 'h_switchboard', location: 'lobby', minChapter: 2, examiner: 'p1', label: t('Tổng đài', 'Switchboard'), reveals: ['PHONE'], text: t('Bạn kiểm tra lịch sử cuộc gọi đến.', 'You check the incoming call history.') },
    { id: 'h_seized', location: 'lobby', minChapter: 3, examiner: 'p2', label: t('Thùng đồ thu giữ', 'Seized items box'), reveals: ['DOC05'], text: t('Cặp tài liệu lấy từ xe của Duy.', 'The briefcase taken from Duy\'s car.') },
    // security
    { id: 'h_dvr', location: 'security', minChapter: 2, examiner: 'p1', label: t('Đầu ghi camera', 'Camera recorder'), reveals: ['E09'], text: t('Bạn tải nhật ký đầu ghi và bảng điều khiển.', 'You pull the recorder and console logs.') },
    { id: 'h_housekeeping', location: 'security', minChapter: 2, examiner: 'p1', label: t('Nhật ký buồng phòng', 'Housekeeping log'), reveals: ['DOC07'], text: t('Bảng lịch ca dán trên tường.', 'The shift board on the wall.') },
    { id: 'h_barrier', location: 'security', minChapter: 2, examiner: 'p1', label: t('Máy tính barie', 'Barrier terminal'), reveals: ['BARRIER'], text: t('Biển số được ghi tự động.', 'Plates are logged automatically.') },
    { id: 'h_still', location: 'security', minChapter: 3, examiner: 'p1', label: t('Khung hình sau 21:28', 'Footage after 21:28'), reveals: ['E16'], text: t('Bạn tua từng khung hình ngay sau khi camera bật lại.', 'You step through the frames right after the camera comes back.') },
    // office
    { id: 'h_invoices', location: 'office', minChapter: 3, examiner: 'p2', label: t('Tủ hồ sơ chứng từ', 'Invoice cabinet'), reveals: ['E11'], text: t('Hồ sơ sửa chữa khu B1, tháng 8–9.', 'B1 repair files, August–September.') },
    { id: 'h_payments', location: 'office', minChapter: 3, examiner: 'p1', label: t('Phần mềm kế toán', 'Accounting software'), reveals: ['E12'], text: t('Bạn lọc các khoản chi theo nhà cung cấp.', 'You filter payments by supplier.') },
    { id: 'h_notice', location: 'office', minChapter: 3, label: t('Bảng thông báo', 'Notice board'), reveals: ['DOC08'], text: t('Một thông báo còn mới được ghim ngay giữa bảng.', 'A recent notice pinned in the middle of the board.') },
    { id: 'h_dresscode', location: 'office', minChapter: 3, label: t('Sổ tay nhân viên', 'Staff handbook'), reveals: ['DOC09'], text: t('Mục quy định trang phục.', 'The dress code section.') },
    { id: 'h_blazer', location: 'office', minChapter: 5, examiner: 'p2', label: t('Móc áo sau cửa', 'Coat hook behind the door'), reveals: ['BLAZER'], text: t('Chiếc blazer đỏ sẫm Mai cởi ra khi xuống B1.', 'The dark-red blazer Mai took off before going down to B1.') },
    // floor 2
    { id: 'h_room204', location: 'floor2', minChapter: 3, examiner: 'p2', label: t('Phòng 204', 'Room 204'), reveals: ['DOC06'], text: t('Hà đồng ý cho bạn xem đồ đạc.', 'Ha lets you look through her things.') },
    // b1
    { id: 'h_machine', location: 'b1', minChapter: 4, label: t('Phòng máy', 'Machine room'), text: t('Bảng điều khiển của Khải. Từ đây nhìn thẳng ra chiếu nghỉ thang tải.', 'Khai\'s console. It looks straight out onto the lift landing.') },
    { id: 'h_laundry', location: 'b1', minChapter: 4, advancesTo: 5, label: t('Kho giặt cũ', 'Old laundry room'), reveals: ['BODY', 'LIGHTS'], text: t('Niêm phong đã bị cắt rồi dán lại bằng băng keo khác màu. Bạn đẩy cửa.', 'The seal has been cut and re-taped with tape of a different colour. You push the door open.') },
    { id: 'h_tools', location: 'b1', minChapter: 4, label: t('Kho dụng cụ', 'Tool store'), reveals: ['E13'], text: t('Mùi sơn và dầu máy. Có gì đó không thuộc về nơi này.', 'Paint and machine oil. Something here does not belong.') },
    { id: 'h_toolreader', location: 'b1', minChapter: 4, examiner: 'p1', label: t('Đầu đọc thẻ kho dụng cụ', 'Tool store card reader'), reveals: ['E17'], text: t('Bạn kết xuất nhật ký đầu đọc.', 'You export the reader log.') },
  ],

  suspects: [
    {
      id: 'duy', name: 'Trần Minh Duy', age: 32,
      role: t('Cố vấn tài chính', 'Financial adviser'),
      bio: t('Cố vấn cho thương vụ chuyển nhượng khách sạn. Người yêu cũ của An Vy. Lịch thiệp, luôn có lời giải thích.', 'Adviser on the hotel sale. An Vy\'s ex-boyfriend. Polished, always has an explanation.'),
      questions: [
        { id: 'd1', level: 1, minChapter: 2, q: t('Anh rời khách sạn lúc nào?', 'When did you leave the hotel?'), a: t('"Trước 9 giờ. Tôi về thẳng, không quay lại."', '"Before nine. I went straight home, didn\'t come back."') },
        { id: 'd2', level: 1, minChapter: 2, q: t('Anh và An Vy tranh cãi chuyện gì?', 'What did you and An Vy argue about?'), a: t('"Bất đồng về tài liệu công việc. Chuyện bình thường giữa tư vấn và bên lưu trữ."', '"A disagreement over work documents. Normal between an adviser and the archive."') },
        { id: 'd3', level: 2, minChapter: 2, requiresAny: ['CAMLOBBY', 'BARRIER'], q: t('Camera và barie ghi nhận anh quay lại lúc 21:41–21:42.', 'The camera and barrier show you returned at 21:41–21:42.'), a: t('"...Được rồi. Tôi quay lại lấy một tập hồ sơ để quên. Không liên quan gì đến An Vy."', '"...All right. I came back for a file I\'d forgotten. Nothing to do with An Vy."') },
        { id: 'd4', level: 2, minChapter: 2, requires: ['E10'], q: t('Ghi chú "M.T. đã ký cả ba lần". M.T. – Minh Trần?', 'The note says "M.T. signed all three times". M.T. – Minh Tran?'), a: t('"Tôi không ký chứng từ nào của khách sạn. Tôi là tư vấn bên mua, không có thẩm quyền đó."', '"I don\'t sign any hotel documents. I advise the buyer – I have no such authority."') },
        { id: 'd5', level: 3, minChapter: 5, requires: ['E05B'], q: t('Đoạn ghi âm 21:46: "Trời ơi..."', 'The 21:46 recording: "Oh God..."'), a: t('"Tôi thấy máu. Tôi sợ. Nếu báo, người ta sẽ hỏi tôi vào phòng đó làm gì."', '"I saw the blood. I panicked. If I reported it, they\'d ask what I was doing in that room."') },
        { id: 'd6', level: 3, minChapter: 5, requires: ['DOC05'], q: t('Bản đối chiếu sửa tay, và hóa đơn trạm xăng lúc 21:05.', 'The hand-altered reconciliation, and the petrol receipt at 21:05.'), a: t('"Tôi sửa số liệu thương vụ, tôi thừa nhận. Nhưng tôi không giết ai. Lúc 9 giờ tôi đang đổ xăng ở Đèo Gió."', '"I altered the sale figures, I admit it. But I didn\'t kill anyone. At nine I was filling up at Deo Gio."') },
      ],
    },
    {
      id: 'ha', name: 'Phạm Thu Hà', age: 30,
      role: t('Khách lưu trú, bạn thân cũ', 'Guest, old friend'),
      bio: t('Bạn thân cũ của An Vy. Đến khách sạn để trả lại một lá thư.', 'An Vy\'s former best friend. Came to the hotel to return a letter.'),
      questions: [
        { id: 'h1', level: 1, minChapter: 2, q: t('Chị gặp An Vy để làm gì?', 'Why did you meet An Vy?'), a: t('"Trả lại một lá thư cũ. Chúng tôi nói chuyện bình thường."', '"To give back an old letter. We just talked."') },
        { id: 'h2', level: 1, minChapter: 2, q: t('Chị rời khách sạn lúc nào?', 'When did you leave the hotel?'), a: t('"Khoảng 9 giờ 10. Tôi gọi xe ở cổng."', '"About ten past nine. I called a car at the gate."') },
        { id: 'h3', level: 2, minChapter: 2, requires: ['RECEPT'], q: t('Lễ tân nghe hai người cãi nhau, và chị khóc.', 'The receptionist heard you argue, and heard you crying.'), a: t('"Có tranh cãi. Chuyện riêng của hai chúng tôi, không liên quan đến công việc của cô ấy."', '"We argued. It was between the two of us, nothing to do with her work."') },
        { id: 'h4', level: 2, minChapter: 2, requires: ['PHONE'], q: t('22:40 chị gọi về khách sạn.', 'At 22:40 you called the hotel.'), a: t('"Chúng tôi hẹn nói nốt lúc 22:30 ở quán Gió Đồi. Cô ấy không đến. Tôi gọi về, chị Mai nghe máy, bảo An Vy về rồi."', '"We\'d agreed to finish talking at 22:30 at Gio Doi café. She didn\'t come. I called the hotel – Ms Mai answered and said An Vy had already left."') },
        { id: 'h5', level: 3, minChapter: 5, requires: ['DOC06'], q: t('Lá thư, và biên lai gọi xe lúc 21:14.', 'The letter, and the ride receipt at 21:14.'), a: t('"Đó là chuyện của chúng tôi từ năm năm trước. Xin đừng đưa vào hồ sơ. Lúc 21:14 tôi đã ở trên xe về trung tâm."', '"That\'s something between us from five years ago. Please keep it out of the file. At 21:14 I was already in a car heading into town."') },
      ],
    },
    {
      id: 'mai', name: 'Lê Thanh Mai', age: 35,
      role: t('Quản lý khách sạn', 'Hotel manager'),
      bio: t('Đồng nghiệp lâu năm, người An Vy tin tưởng. Hiểu khách sạn hơn ai hết. Chủ động hỗ trợ điều tra.', 'A long-time colleague An Vy trusted. Knows the hotel better than anyone. Eager to help the investigation.'),
      questions: [
        { id: 'm1', level: 1, minChapter: 2, q: t('Chị có gặp An Vy tối đó không?', 'Did you see An Vy that evening?'), a: t('"Có. Khoảng 9 giờ tôi ghé phòng lưu trữ, trao đổi vài hồ sơ. Vài phút thôi, rồi tôi xuống B1 kiểm tra điện."', '"Yes. Around nine I stopped by the archive to go over some files. Just a few minutes, then I went down to B1 to check the power."') },
        { id: 'm2', level: 1, minChapter: 2, q: t('Chị ở đâu từ 21:15 đến 21:35?', 'Where were you from 21:15 to 21:35?'), a: t('"Dưới B1. Mất điện cục bộ, tôi phải kiểm tra tủ điện và các kho. Khải cũng ở dưới đó."', '"Down in B1. With the outage I had to check the fuse boards and the store rooms. Khai was down there too."') },
        { id: 'm3', level: 1, minChapter: 2, q: t('Chị nghĩ An Vy đã đi đâu?', 'Where do you think An Vy went?'), a: t('"Có thể cô ấy rời đi vì việc riêng – cô ấy có hẹn tối nay. Tôi sẽ giúp các anh chị mọi thứ có thể."', '"Maybe she left for personal reasons – she had a meeting tonight. I\'ll help you with anything I can."') },
        { id: 'm4', level: 2, minChapter: 2, requires: ['E05A'], q: t('Đoạn ghi âm nhắc: "Chị đã ký cả ba lần."', 'The recording says: "You signed all three times."'), a: t('"Trong khách sạn có nhiều người An Vy gọi là chị. Còn giọng thứ hai đó... có nhận ra được ai đâu."', '"An Vy called a lot of people here \'chị\'. And that second voice... you can\'t make out anyone."') },
        { id: 'm5', level: 2, minChapter: 3, requires: ['E11'], q: t('Chị phê duyệt ba hóa đơn sửa chữa này?', 'You approved these three repair invoices?'), a: t('"Tôi ký hàng trăm chứng từ mỗi tháng. Kế toán chịu trách nhiệm kiểm tra chi tiết."', '"I sign hundreds of documents a month. Accounts is responsible for checking the details."') },
        { id: 'm6', level: 2, minChapter: 3, requires: ['E07'], q: t('Ai dùng xe đẩy đồ vải lúc 21:20?', 'Who used the linen cart at 21:20?'), a: t('"Nhân viên vẫn dùng khi cần. Tôi không theo dõi từng lần."', '"Staff use it when they need to. I don\'t track every trip."') },
        { id: 'm7', level: 2, minChapter: 2, requires: ['E15'], q: t('Hai lượt thang tải bị loại khỏi báo cáo theo yêu cầu quản lý.', 'Two lift trips were removed from the report at the manager\'s request.'), a: t('"Đó là lượt kiểm tra kỹ thuật, không cần đưa vào báo cáo. Quy trình bình thường thôi."', '"Those were technical checks, they don\'t belong in the report. Standard procedure."') },
        { id: 'm8', level: 3, minChapter: 5, requires: ['DOC02', 'E07'], q: t('Ca đêm không có nhân viên giặt là, và dòng vệ sinh xe lúc 22:00 ký "LTM".', 'No laundry staff were on shift, and the 22:00 cart cleaning is signed "LTM".'), a: t('"Tôi... thấy xe bẩn nên tự lau. Quản lý thì làm mọi việc."', '"I... saw the cart was dirty, so I wiped it myself. A manager does everything."') },
        { id: 'm9', level: 3, minChapter: 5, requires: ['DOC08', 'LIGHTS'], q: t('Kho giặt "đang thay đèn" từ 15/10, nhưng đèn vẫn là đèn cũ từ 2023.', 'The laundry room was "having its lights replaced" since 15 Oct, but the tubes date from 2023.'), a: t('"Nhà thầu chưa thi công. Tôi sẽ kiểm tra lại hợp đồng."', '"The contractor hasn\'t started yet. I\'ll check the contract."') },
        { id: 'm10', level: 3, minChapter: 5, requires: ['E16', 'E14'], q: t('Ống tay áo trong ảnh 21:31, và sợi chỉ trên bản lề xe đẩy.', 'The sleeve in the 21:31 still, and the thread on the cart hinge.'), a: t('(Im lặng rất lâu.) "Tôi muốn nói chuyện với luật sư."', '(A long silence.) "I want to speak to a lawyer."') },
      ],
    },
    {
      id: 'khai', name: 'Nguyễn Quốc Khải', age: 28,
      role: t('Nhân viên kỹ thuật', 'Technician'),
      bio: t('Phụ trách bảo trì camera đêm đó. Vụng về khi giao tiếp, hay né tránh rắc rối.', 'Ran the camera maintenance that night. Awkward with people, keen to avoid trouble.'),
      questions: [
        { id: 'k1', level: 1, minChapter: 2, q: t('Anh có tự ý tắt camera không?', 'Did you switch the camera off on your own?'), a: t('"Không. Tôi bảo trì theo lịch đã được duyệt."', '"No. I followed the approved maintenance schedule."') },
        { id: 'k2', level: 1, minChapter: 2, q: t('Ai duyệt lịch bảo trì?', 'Who approved the schedule?'), a: t('"Chị Mai duyệt hôm 14."', '"Ms Mai approved it on the 14th."') },
        { id: 'k3', level: 1, minChapter: 2, q: t('Từ 21:00 đến 21:30 anh ở đâu?', 'Where were you from 21:00 to 21:30?'), a: t('"Ở phòng máy B1, ngồi trước bảng điều khiển. Có log đăng nhập hết."', '"In the B1 machine room, at the console. It\'s all in the login records."') },
        { id: 'k4', level: 2, minChapter: 2, requiresAny: ['DOC03', 'E06'], grants: ['E08'], q: t('Trong lúc camera tắt, anh có thấy gì không?', 'While the camera was down, did you see anything?'), a: t('"Có... khoảng 21:26, một xe đẩy đồ vải đi qua chiếu nghỉ thang tải dưới B1. Đèn dự phòng mờ, người đẩy quay lưng, mặc áo khoác tối màu. Tôi tưởng nhân viên chuyển đồ nên không để ý."', '"Well... around 21:26 a linen cart went past the lift landing in B1. The backup lights were dim, the person had their back to me, dark jacket. I thought it was staff moving linen, so I didn\'t pay attention."') },
        { id: 'k5', level: 2, minChapter: 2, requires: ['E09'], q: t('Đầu ghi nhận một bộ nguồn không chuẩn lúc 20:56.', 'The recorder logged a non-standard power unit at 20:56.'), a: t('"...Tôi dùng bộ nguồn tự chế vì kho hết hàng. Tôi sợ bị kỷ luật nên không khai."', '"...I used a home-made power unit because stores were out. I was afraid of being disciplined, so I kept quiet."') },
        { id: 'k6', level: 3, minChapter: 5, requires: ['DOC02', 'E08'], q: t('Ca đêm không có nhân viên giặt là nào.', 'There were no laundry staff on the night shift.'), a: t('"Vậy thì... người đẩy xe không phải nhân viên giặt là. Tôi thật sự không nhìn rõ là ai."', '"Then... whoever pushed that cart wasn\'t laundry staff. I honestly couldn\'t see who it was."') },
      ],
    },
  ],

  links: [
    { id: 'L_TIME', minChapter: 1, question: t('Vụ việc xảy ra lúc nào?', 'When did it happen?'), requires: ['E02', 'E05A'], result: t('Hai nguồn độc lập cùng chỉ một thời điểm: khoảng 21:17.', 'Two independent sources agree: around 21:17.') },
    { id: 'L_ROUTE', minChapter: 3, question: t('Thứ gì đã rời phòng lưu trữ, và đi đường nào?', 'What left the archive room, and which way did it go?'), requires: ['E06', 'E07', 'E15'], result: t('Một chuyến xe đẩy duy nhất, rời đế 21:20, xuống B1 lúc 21:25. Câu hỏi còn lại: ở B1, nó được đưa vào đâu?', 'One single cart trip, off the dock at 21:20, down to B1 at 21:25. Remaining question: where in B1 did it go?') },
    { id: 'L_LIGHT', minChapter: 3, question: t('Vì sao một căn phòng ở B1 chắc chắn không ai mở?', 'Why would nobody ever open a certain room in B1?'), requires: ['E11', 'DOC08'], result: t('Hóa đơn thay đèn đã được thanh toán, nhưng căn phòng thì bị niêm phong. Không ai được vào để kiểm tra.', 'The lighting invoice was paid, yet the room was sealed. Nobody could go in to check.') },
    { id: 'L_SHIFT', minChapter: 3, question: t('Người đẩy xe lúc 21:26 có phải nhân viên giặt là không?', 'Was the person pushing the cart at 21:26 laundry staff?'), requires: ['E08', 'DOC02'], result: t('Không có nhân viên giặt là nào trong ca đêm. Người đẩy xe là người khác.', 'No laundry staff were on the night shift. Someone else pushed that cart.') },
    { id: 'L_DUY', minChapter: 3, question: t('Duy có mặt ở khách sạn lúc xảy ra vụ việc không?', 'Was Duy at the hotel when it happened?'), requires: ['BARRIER', 'DOC05'], result: t('Duy cách khách sạn 8 km lúc 21:05 và chỉ quay lại lúc 21:41. Anh ta đến sau.', 'Duy was 8 km away at 21:05 and only returned at 21:41. He arrived afterwards.') },
    { id: 'L_SLEEVE', minChapter: 4, question: t('Người đẩy xe đã mặc gì?', 'What was the person pushing the cart wearing?'), requires: ['E16', 'E14', 'UNIFORM'], result: t('Viền cổ tay trong ảnh, sợi chỉ xoắn đôi và phiếu sửa đồ cùng chỉ về một chiếc áo.', 'The cuff band in the still, the double-twist thread and the repair slip all point to one garment.') },
  ],

  chapters: [
    { id: 0, title: t('Chương 0 · Mất tích', 'Chapter 0 · The Disappearance'), objective: t('Đọc hồ sơ ban đầu và thẻ thông tin riêng. Khi cả hai sẵn sàng, vào hiện trường.', 'Read the initial file and your private cards. When you are both ready, enter the scene.') },
    { id: 1, title: t('Chương 1 · Hiện trường', 'Chapter 1 · The Scene'), objective: t('Khám phá phòng lưu trữ, hành lang phụ và sảnh. Xác định thời điểm xảy ra sự việc.', 'Search the archive, the service corridor and the lobby. Establish when it happened.') },
    { id: 2, title: t('Chương 2 · Bốn câu chuyện', 'Chapter 2 · Four Stories'), objective: t('Thẩm vấn các nghi phạm. Hỏi ít nhất ba người để mở chương tiếp theo.', 'Question the suspects. Talk to at least three of them to move on.') },
    { id: 3, title: t('Chương 3 · Những giờ bị mất', 'Chapter 3 · The Missing Hours'), objective: t('Tái dựng lộ trình. Tìm ra thứ gì đã rời phòng lưu trữ, và nó đi đâu.', 'Rebuild the route. Find what left the archive room, and where it went.') },
    { id: 4, title: t('Chương 4 · Sau cánh cửa kho giặt', 'Chapter 4 · Behind the Linen Door'), objective: t('Tầng B1 đã mở. Kiểm tra từng căn phòng.', 'B1 is open. Check every room.') },
    { id: 5, title: t('Chương 5 · Nhân chứng cuối cùng', 'Chapter 5 · The Last Witness'), objective: t('Đây là án mạng. Tái thẩm vấn, đối chất mâu thuẫn, rồi cùng xác nhận sẵn sàng kết luận.', 'This is murder. Re-question, confront contradictions, then both confirm you are ready to conclude.') },
    { id: 6, title: t('Chương 6 · Kết luận', 'Chapter 6 · Final Deduction'), objective: t('Cùng thống nhất kết luận và ba trụ chứng cứ.', 'Agree on your conclusion and its three pillars of evidence.') },
  ],

  hints: {
    '1': [
      t('Hiện trường có hai thứ ghi lại thời gian. Một thứ ai cũng thấy, thứ kia cần con mắt của Observer.', 'The scene holds two things that recorded the time. One anyone can find; the other needs the Observer\'s eye.'),
      t('Đồng hồ bỏ túi và một thiết bị giấu dưới kệ nói cùng một điều.', 'The pocket watch and a device hidden under the shelf say the same thing.'),
      t('Trên Bảng ghim, ở câu hỏi "Vụ việc xảy ra lúc nào?", ghim E02 (đồng hồ vỡ) và E05-A (ghi âm).', 'On the Pin board, under "When did it happen?", pin E02 (broken watch) and E05-A (recording).'),
    ],
    '2': [
      t('Bốn người có mặt đêm đó. Hãy nghe từng người.', 'Four people were here that night. Listen to each of them.'),
      t('Một số câu hỏi chỉ mở khi bạn có bằng chứng phù hợp. Hãy gửi bằng chứng cho nhau.', 'Some questions only open when you hold the right evidence. Send evidence to each other.'),
      t('Vào tab Thẩm vấn, đặt câu hỏi cho ít nhất 3/4 nghi phạm để mở chương tiếp theo.', 'In the Interrogation tab, question at least 3 of the 4 suspects to unlock the next chapter.'),
    ],
    '3': [
      t('Không có thi thể ở hiện trường. Vậy nó đã đi đâu, và bằng gì?', 'There is no body at the scene. So where did it go, and how?'),
      t('Dấu vết trên sàn, nhật ký xe đẩy và nhật ký thang tải mô tả cùng một chuyến đi. Chúng nằm ở hai hồ sơ khác nhau.', 'Marks on the floor, the cart log and the lift log describe one trip. They sit in two different files.'),
      t('Trên Bảng ghim, ghim E06 + E07 + E15 vào câu hỏi về tuyến đường. Rồi trả lời một trong hai: E11 + DOC08 (căn phòng không ai mở), hoặc T02 + DOC02 (người đẩy xe).', 'On the Pin board, pin E06 + E07 + E15 on the route question. Then answer one of two: E11 + DOC08 (the room nobody opens), or T02 + DOC02 (the cart pusher).'),
    ],
    '4': [
      t('B1 đã mở. Một cánh cửa có niêm phong không giống bình thường.', 'B1 is open. One sealed door does not look right.'),
      t('Kho giặt cũ được cho là đang sửa chữa. Hãy tự kiểm tra.', 'The old laundry room is supposedly under repair. Check for yourselves.'),
      t('Vào Hiện trường → Tầng B1 → Kho giặt cũ.', 'Go to Scene → B1 → Old laundry room.'),
    ],
    '5': [
      t('Đừng chỉ nhìn người có động cơ. Hãy xem ai có đủ cơ hội và hiểu rõ nơi này nhất.', 'Don\'t only look at who had a motive. Ask who had the opportunity and knew this place best.'),
      t('Ống tay áo trong ảnh 21:31, sợi chỉ trên xe đẩy và một phiếu sửa đồ nói về cùng một chiếc áo.', 'The sleeve at 21:31, the thread on the cart and a repair slip describe the same garment.'),
      t('Ghim E16 + E14 + P2-03 vào câu hỏi "Người đẩy xe đã mặc gì?". Rồi đối chiếu ai ký ba hóa đơn, ai duyệt lịch tắt camera và ai giữ thẻ master.', 'Pin E16 + E14 + P2-03 on "What was the person pushing the cart wearing?". Then compare who signed the three invoices, who approved the camera downtime and who holds the master card.'),
    ],
  },

  accusation: {
    culprit: [
      { id: 'duy', label: t('Trần Minh Duy', 'Tran Minh Duy') },
      { id: 'ha', label: t('Phạm Thu Hà', 'Pham Thu Ha') },
      { id: 'mai', label: t('Lê Thanh Mai', 'Le Thanh Mai') },
      { id: 'khai', label: t('Nguyễn Quốc Khải', 'Nguyen Quoc Khai') },
      { id: 'none', label: t('Chưa đủ căn cứ để kết luận', 'Not enough grounds to conclude') },
    ],
    weapon: [
      { id: 'paperweight', label: t('Chặn giấy bằng đồng', 'Brass paperweight') },
      { id: 'watch', label: t('Đồng hồ bỏ túi', 'Pocket watch') },
      { id: 'unknown', label: t('Vật cùn không xác định', 'Unidentified blunt object') },
    ],
    time: [
      { id: 't2005', label: t('Khoảng 20:05', 'Around 20:05') },
      { id: 't2105', label: t('Khoảng 21:05', 'Around 21:05') },
      { id: 't2117', label: t('Khoảng 21:17', 'Around 21:17') },
      { id: 't2146', label: t('Khoảng 21:46', 'Around 21:46') },
    ],
    route: [
      { id: 'window', label: t('Qua cửa sổ ra ngoài', 'Out through the window') },
      { id: 'cart', label: t('Xe đẩy + thang tải xuống kho giặt cũ B1', 'Cart + freight lift down to the old B1 laundry room') },
      { id: 'servicedoor', label: t('Qua cửa dịch vụ ra bãi xe', 'Through the service door to the car park') },
      { id: 'none', label: t('Thi thể không bị di chuyển', 'The body was not moved') },
    ],
    motive: [
      { id: 'embezzle', label: t('Che giấu việc biển thủ ngân sách sửa chữa', 'Covering up embezzlement of the repair budget') },
      { id: 'romance', label: t('Mâu thuẫn tình cảm', 'A romantic conflict') },
      { id: 'secret', label: t('Một bí mật cá nhân cũ', 'An old personal secret') },
      { id: 'accident', label: t('Tai nạn trong lúc cãi vã', 'An accident during an argument') },
    ],
    pillars: [
      { id: 'opportunity', label: t('Cơ hội', 'Opportunity'), valid: ['E05A', 'E09', 'E15', 'E17', 'DOC03'] },
      { id: 'physical', label: t('Vật chứng', 'Physical evidence'), valid: ['E13', 'E14', 'E16', 'BLAZER'] },
      { id: 'motive', label: t('Động cơ', 'Motive'), valid: ['E10', 'E11', 'E12'] },
    ],
    answer: { culprit: 'mai', weapon: 'paperweight', time: 't2117', route: 'cart', motive: 'embezzle' },
    wrongEndings: { duy: 'B', khai: 'C', ha: 'F' },
    bonus: { ending: 'E', found: ['E12'], team: ['DOC05'], askedAny: ['d6', 'd5'] },
  },

  endings: [
    {
      id: 'A', title: t('Sự thật được phơi bày', 'The Truth Uncovered'),
      text: t(
        'Lê Thanh Mai bị bắt giữ tại văn phòng của chính mình, chiếc blazer đỏ sẫm vẫn treo sau cửa.\n\nBa hóa đơn giả, một căn phòng niêm phong để không ai kiểm tra, một lịch bảo trì camera được duyệt từ ba ngày trước. Mai không cần nói dối mọi thứ – chỉ cần nói đúng phần lớn sự thật. Nhưng hai người đã ghép lại được những mảnh nhỏ cô bỏ sót.\n\nHồ sơ biển thủ được chuyển cho cơ quan chức năng. Bản đối chiếu An Vy muốn bàn giao, cuối cùng đã được bàn giao.',
        'Le Thanh Mai is arrested in her own office, the dark-red blazer still hanging behind the door.\n\nThree fake invoices, a room sealed so nobody would check it, a camera downtime approved three days in advance. Mai never needed to lie about everything – only to tell most of the truth. But the two of you pieced together the small things she missed.\n\nThe embezzlement file goes to the authorities. The reconciliation An Vy meant to hand over has finally been handed over.',
      ),
    },
    {
      id: 'E', title: t('Sổ cái bị giấu', 'The Hidden Ledger'),
      text: t(
        'Lê Thanh Mai bị bắt giữ. Nhưng hai người còn đi xa hơn.\n\nTài khoản nhận tiền đứng tên Lê Văn Thành – em trai Mai. Bản đối chiếu Duy lén lấy đi cho thấy anh ta sửa số liệu để thương vụ chuyển nhượng trông đẹp hơn: một sai phạm khác, một vụ án khác.\n\nTrong tập sao kê của Thành, kẹp giữa hai trang, có một tờ giấy không thuộc về khách sạn Mộc Miên. Trên đó là một ký hiệu in chìm: la bàn tám cánh.\n\nBạn chưa biết nó nghĩa là gì. Nhưng bạn sẽ gặp lại nó.',
        'Le Thanh Mai is arrested. But the two of you went further.\n\nThe receiving account belongs to Le Van Thanh – Mai\'s younger brother. The reconciliation Duy took shows he altered figures to make the hotel sale look better: a different wrongdoing, a different case.\n\nTucked between two pages of Thanh\'s statements is a sheet that does not belong to the Moc Mien Hotel. It carries a watermark: an eight-pointed compass.\n\nYou don\'t know what it means yet. But you will see it again.',
      ),
    },
    {
      id: 'B', title: t('Con dê tế thần hoàn hảo', 'The Perfect Scapegoat'),
      text: t(
        'Trần Minh Duy bị tạm giữ. Anh ta đã nói dối, đã quay lại, đã lấy đi tài liệu – và anh ta thật sự có sai phạm tài chính.\n\nNhưng không ai giải thích được ai đã đẩy chiếc xe xuống B1 lúc 21:25, khi Duy còn ở trạm xăng cách đó 8 km.\n\nDuy bị điều tra về việc sửa số liệu thương vụ. Vụ án mạng vẫn chưa có lời giải.',
        'Tran Minh Duy is detained. He lied, he came back, he took documents – and he really did commit financial fraud.\n\nBut nobody can explain who pushed the cart down to B1 at 21:25, while Duy was at a petrol station 8 km away.\n\nDuy is investigated for altering the sale figures. The murder remains unsolved.',
      ),
    },
    {
      id: 'C', title: t('Ngoại phạm kỹ thuật', 'The Technical Alibi'),
      text: t(
        'Nguyễn Quốc Khải bị đình chỉ. Bộ nguồn tự chế, lời khai chậm trễ, khoảng trống camera – tất cả đều chỉ về anh.\n\nNhưng nhật ký bảng điều khiển cho thấy anh ngồi ở phòng máy suốt từ 20:55 đến 21:28. Không có gì nối anh với phòng lưu trữ.\n\nKhải bị kỷ luật vì vi phạm quy trình. Vụ án mạng vẫn chưa có lời giải.',
        'Nguyen Quoc Khai is suspended. The home-made power unit, the late statement, the camera gap – everything pointed at him.\n\nBut the console log puts him in the machine room from 20:55 to 21:28. Nothing ties him to the archive.\n\nKhai is disciplined for breaking procedure. The murder remains unsolved.',
      ),
    },
    {
      id: 'F', title: t('Lá thư cũ', 'The Old Letter'),
      text: t(
        'Phạm Thu Hà bị triệu tập. Cuộc cãi vã, những giọt nước mắt, lá thư – bí mật của hai người bạn bị đem ra trước bàn thẩm vấn.\n\nNhưng lúc 21:14 Hà đã ngồi trên xe về trung tâm, và cửa dịch vụ không ghi nhận lượt mở nào của cô.\n\nMột bí mật riêng tư bị phơi bày vô ích. Vụ án mạng vẫn chưa có lời giải.',
        'Pham Thu Ha is summoned. The argument, the tears, the letter – two friends\' secret laid out on the interview table.\n\nBut at 21:14 Ha was already in a car heading into town, and the service door never recorded her.\n\nA private secret exposed for nothing. The murder remains unsolved.',
      ),
    },
    {
      id: 'D', title: t('Hồ sơ còn dang dở', 'The Unfinished Case'),
      text: t(
        'Kết luận chưa đủ căn cứ. Công tố viên trả hồ sơ: một vài mắt xích vẫn còn thiếu hoặc chưa khớp.\n\nHồ sơ được giữ ở trạng thái mở.',
        'The conclusion lacks grounds. The prosecutor sends the file back: some links are still missing or don\'t fit.\n\nThe case stays open.',
      ),
    },
  ],

  truth: t(
    'Lê Thanh Mai đã biển thủ 186 triệu đồng từ ngân sách sửa chữa khu B1 qua một nhà cung cấp ma, tiền chảy về tài khoản của em trai cô. An Vy phát hiện ra và định bàn giao bằng chứng vào sáng 18/10.\n\n21:11 Mai vào phòng lưu trữ để thuyết phục An Vy im lặng. 21:17, khi An Vy không lùi bước, Mai dùng chiếc chặn giấy bằng đồng tấn công cô. Mai mở cửa sổ và xé trang sổ khách để dựng chuyện có kẻ đột nhập.\n\n21:20 cô lấy xe đẩy đồ vải, đưa thi thể qua hành lang phụ – nơi camera đang tắt theo lịch bảo trì chính cô duyệt – xuống B1 bằng thang tải lúc 21:25. Khải thấy chiếc xe lúc 21:26 nhưng không nhận ra ai. Thi thể được giấu trong kho giặt cũ, căn phòng Mai niêm phong để không ai phát hiện hóa đơn thay đèn là giả. 21:29 cô dùng thẻ master giấu hung khí trong kho dụng cụ.\n\nDỡ xác mất nhiều thời gian hơn dự tính: 21:31 cô đẩy xe quay lên khi camera đã bật lại. Lúc nhấc thi thể, cổ tay áo cô mắc vào bản lề xe. 22:00 cô tự tay lau xe – và ký tên.\n\nDuy quay lại lúc 21:42 để lấy bản đối chiếu tài chính, nhìn thấy vết máu và bỏ chạy. Hà đã rời đi từ 21:09. Không ai trong số họ là hung thủ.',
    'Le Thanh Mai embezzled 186 million VND from the B1 repair budget through a ghost supplier, with the money flowing to her brother\'s account. An Vy found out and planned to hand over the evidence on the morning of 18 October.\n\nAt 21:11 Mai went into the archive to persuade An Vy to stay quiet. At 21:17, when An Vy would not back down, Mai struck her with the brass paperweight. She opened the window and tore out the guestbook page to stage a break-in.\n\nAt 21:20 she took the linen cart and moved the body through the service corridor – where the camera was down for maintenance she herself had approved – and down to B1 by freight lift at 21:25. Khai saw the cart at 21:26 but could not tell who it was. The body was hidden in the old laundry room, which Mai had sealed so nobody would discover the lighting invoice was fake. At 21:29 she used her master card to hide the weapon in the tool store.\n\nUnloading took longer than planned: at 21:31 she pushed the cart back up after the camera had come back on. Lifting the body, she caught her cuff on the cart hinge. At 22:00 she wiped the cart herself – and signed for it.\n\nDuy came back at 21:42 for the financial reconciliation, saw the blood and fled. Ha had left at 21:09. None of them was the killer.',
  ),
};

// Card art and one-line summaries: cards stay short, the full text is one tap away.
const META: Record<string, [string, L]> = {
  DOC01: ['folder', t('Biên bản: An Vy mất tích, trình báo lúc 23:00.', 'Report: An Vy missing, reported at 23:00.')],
  DOC02: ['clipboard', t('Ai trực đêm 17/10, ai giữ thẻ master.', 'Who was on night shift, who holds the master card.')],
  CAMLOBBY: ['camera', t('Ai đi qua sảnh, vào lúc nào.', 'Who passed through the lobby, and when.')],
  E15: ['lift', t('Hai chuyến thang tải: 21:25 và 21:30.', 'Two lift trips: 21:25 and 21:30.')],
  DOC03: ['calendar', t('Camera hành lang phụ tắt 20:48–21:28, có lịch trước.', 'Service corridor camera down 20:48–21:28, scheduled.')],
  E10: ['ledger', t('Ba khoản sửa chữa B1 đáng ngờ, do "M.T." ký.', 'Three suspicious B1 repairs, signed by "M.T.".')],
  DOC04: ['diary', t('An Vy lo sợ, giấu máy ghi âm dưới kệ.', 'An Vy was afraid and hid a recorder under the shelf.')],
  UNIFORM: ['needle', t('Blazer quản lý từng được khâu lại cổ tay trái.', 'The manager\'s blazer had its left cuff re-stitched.')],
  E01: ['stain', t('Vết máu lớn, có dấu lau dở.', 'A large bloodstain, half wiped away.')],
  E02: ['watch', t('Đồng hồ vỡ, dừng ở 21:17.', 'A broken watch, stopped at 21:17.')],
  E03: ['desk', t('Chặn giấy chim én biến mất khỏi bàn.', 'The swallow paperweight is gone from the desk.')],
  E04: ['window', t('Cửa sổ mở, nhưng không ai leo qua.', 'The window is open, but nobody climbed through.')],
  E05A: ['recorder', t('23 giây cuối: "Chị đã ký cả ba lần."', 'The last 23 seconds: "You signed all three times."')],
  E05B: ['recorder', t('Một người đàn ông vào phòng lúc 21:46.', 'A man entered the room at 21:46.')],
  E06: ['wheels', t('Một vệt xe đẩy duy nhất, chạy về thang tải.', 'A single set of cart tracks, heading to the lift.')],
  RECEPT: ['speech', t('Lễ tân nghe thấy hai cuộc cãi vã.', 'The receptionist heard two arguments.')],
  E09: ['monitor', t('Camera tắt đúng lịch; Khải ngồi ở bàn điều khiển.', 'Camera down on schedule; Khai at his console.')],
  DOC07: ['mop', t('Sàn hành lang phụ được đánh sáp lúc 20:40.', 'Service corridor floor waxed at 20:40.')],
  BARRIER: ['car', t('Xe của Duy ra 20:37, quay lại 21:41.', 'Duy\'s car left at 20:37, came back at 21:41.')],
  E18: ['keycard', t('Không khách nào mở cửa dịch vụ sau 21:00.', 'No guest opened the service door after 21:00.')],
  PHONE: ['phone', t('Hà gọi về khách sạn lúc 22:40.', 'Ha called the hotel at 22:40.')],
  E07: ['cart', t('Xe đẩy vắng mặt 21:20–21:35; có người ký đã lau xe.', 'The cart was gone 21:20–21:35; someone signed for cleaning it.')],
  E16: ['still', t('Ảnh 21:31: xe rỗng, tay áo có viền cổ tay.', '21:31 still: an empty cart, a sleeve with a cuff band.')],
  E11: ['invoice', t('Ba hóa đơn, cùng một người phê duyệt.', 'Three invoices, one approver.')],
  E12: ['bank', t('186 triệu chuyển về một tài khoản cá nhân.', '186 million sent to a personal account.')],
  DOC08: ['seal', t('Kho giặt cũ bị niêm phong từ 15/10.', 'The old laundry room, sealed since 15 Oct.')],
  DOC09: ['hanger', t('Chỉ quản lý mặc áo có viền cổ tay.', 'Only the manager wears cuff bands.')],
  DOC05: ['briefcase', t('Bản đối chiếu bị sửa, hóa đơn xăng lúc 21:05.', 'An altered reconciliation, a fuel receipt at 21:05.')],
  DOC06: ['letter', t('Lá thư cũ, chuyến xe 21:14, cuộc hẹn 22:30.', 'An old letter, a 21:14 ride, a 22:30 meeting.')],
  BODY: ['sheet', t('Thi thể được tìm thấy ở kho giặt cũ B1.', 'The body is found in the old B1 laundry room.')],
  LIGHTS: ['tube', t('Đèn cũ từ 2023, chưa từng được thay.', 'Tubes from 2023, never replaced.')],
  E13: ['paperweight', t('Hung khí, bọc trong khăn ăn văn phòng quản lý.', 'The weapon, wrapped in a manager\'s office napkin.')],
  E17: ['keycard', t('Thẻ master mở kho dụng cụ lúc 21:29.', 'The master card opened the tool store at 21:29.')],
  E14: ['thread', t('Sợi chỉ đỏ sẫm mắc ở bản lề xe đẩy.', 'A dark-red thread caught in the cart hinge.')],
  E08: ['speech', t('Khải thấy xe đẩy lúc 21:26, không rõ mặt người đẩy.', 'Khai saw the cart at 21:26, but not the face.')],
  BLAZER: ['blazer', t('Cổ tay trái vừa mất một đoạn chỉ.', 'The left cuff has just lost a piece of thread.')],
};
for (const e of case001.evidence) {
  const m = META[e.id];
  if (m) [e.art, e.summary] = m;
}
