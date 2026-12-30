const PORTAL_CONFIG = {
  hospitalName: "BỆNH VIỆN ĐA KHOA TỈNH",
  welcomeText: "Chào mừng quý khách! Vui lòng chờ giây lát để kết nối WiFi miễn phí.",
  logo: "images/logo.png",
  // Danh sách 3 ảnh chạy lần lượt trong 5 giây
  ads: [
    "images/ad1.jpg",
    "images/ad2.jpg",
    "images/ad3.jpg"
  ],
  countdownSeconds: 5,
  redirectUrl: "https://trangweb-cua-benh-vien.vn", // Link web/webapp mở sau khi bấm Kết nối WiFi
  // Tài khoản dùng chung khớp với Local Database trên Ruckus vSZ-H
  guestUser: "khach",
  guestPass: "khach123"
};
