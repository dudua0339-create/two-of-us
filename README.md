# Two of Us: The Mystery Files

Trò chơi phá án cho hai người, chạy trên trình duyệt. Mỗi người một thiết bị, mỗi người nắm một nửa sự thật.

> **Cảnh báo spoiler:** `src/content/` chứa toàn bộ lời giải của các vụ án. Người định chơi thử không nên mở thư mục này.

## Trạng thái

Prototype v0.1 · Case 001 – *Đêm Cuối Cùng / The Last Night*

- Chế độ hai thiết bị (Dual Device), vào phòng bằng mã 6 ký tự, không cần tài khoản
- Giao diện tiếng Việt và tiếng Anh, đổi bất cứ lúc nào
- Phản hồi viết sẵn, chưa tích hợp AI
- Tiến trình lưu theo mã phòng; tải lại trang hoặc mở lại sau vẫn tiếp tục được

## Kiến trúc

| Lớp | Thư mục | Vai trò |
| --- | --- | --- |
| Nội dung vụ án | `src/content/` | Dữ liệu Canon tĩnh: bằng chứng, địa điểm, lời khai, suy luận, kết thúc |
| Game Engine | `src/engine/` | Reducer thuần (pure): nguồn sự thật duy nhất cho mọi luật chơi |
| Đồng bộ | `src/sync/` | Firebase Realtime Database; mọi lượt ghi chạy reducer trong transaction |
| Giao diện | `src/ui/` | React, responsive; điện thoại dùng thanh tab phía dưới |

Khi chưa cấu hình Firebase, trò chơi chạy ở **chế độ thử nghiệm**: hai tab trên cùng một trình duyệt đồng bộ với nhau qua `BroadcastChannel`. Thêm `?local=1` vào đường dẫn để ép dùng chế độ này.

## Phát triển

```bash
npm install
npm run dev      # máy chủ phát triển
npm test         # kiểm thử engine (chơi trọn vụ án, các kết thúc, quyền xem bằng chứng)
npm run build    # bản phát hành vào dist/
```

## Cấu hình Firebase (một lần)

1. Tạo project tại [console.firebase.google.com](https://console.firebase.google.com) (gói Spark miễn phí).
2. **Build → Realtime Database → Create database**, chọn vùng `asia-southeast1`, chế độ *locked*.
3. Tab **Rules**: dán nội dung `database.rules.json` rồi **Publish**.
4. **Build → Authentication → Get started → Sign-in method → Anonymous → Enable**.
5. **Project settings → Your apps → Web (</>)**, đăng ký app, sao chép object `firebaseConfig`.
6. Dán object đó vào `src/config.ts` thay cho `null`. Các giá trị này công khai theo thiết kế của Firebase; quyền truy cập do Rules kiểm soát.

## Triển khai

Mỗi lần push lên `main`, GitHub Actions chạy kiểm thử, build và đăng lên GitHub Pages (`.github/workflows/deploy.yml`). Lần đầu cần bật: **Settings → Pages → Source: GitHub Actions**.

## Giới hạn đã biết của prototype

- Nội dung vụ án nằm trong mã JavaScript gửi xuống trình duyệt; người chơi cố tình đọc mã có thể thấy lời giải. Bản sau chuyển phần Canon sang máy chủ.
- Ai biết mã phòng và mở được trang đều có thể ghi vào phòng đó. Mã có 6 ký tự ngẫu nhiên (khoảng 1 tỷ tổ hợp), đủ cho quy mô thử nghiệm.
- Sổ tay chung áp dụng nguyên tắc người ghi sau thắng nếu hai người gõ cùng lúc.
