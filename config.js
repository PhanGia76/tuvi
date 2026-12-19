/* Cấu hình trang Phong Thủy Phan Gia – Tử Vi */

// Logo chính thức đã nhúng sẵn trong index.html, không cần làm gì thêm.
// Chỉ khi muốn đổi logo khác: tải file ảnh lên cùng thư mục rồi bỏ dấu // ở dòng dưới.
// window.PG_LOGO_URL = 'logo.png';

// Máy chủ tài khoản (đăng nhập, giới hạn lượt): để trống = trang chạy tự do, không cần đăng nhập.
window.PL_API = '';

// Thông tin liên hệ hiện trong hộp đăng nhập (chỉ dùng khi có máy chủ tài khoản)
window.PL_CONTACT = 'Phong Thủy Phan Gia – SĐT/Zalo 0849786685';

// Máy chủ mã khách (Cloudflare Worker). Dán địa chỉ máy chủ vào giữa hai dấu nháy, ví dụ 'https://phangia-ma.ten-anh.workers.dev'.
// Để trống thì trang dùng cách cũ: danh sách mã trong file ma-khach.js.
window.PG_SERVER = '';
