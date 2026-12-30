const PORTAL_CONFIG = {
  hospitalName: "BỆNH VIỆN ĐA KHOA BẮC NINH SỐ 2",
  welcomeText: "Chào mừng quý khách! Vui lòng chờ giây lát để kết nối WiFi miễn phí.",
  logo: "logo.png",
  // Danh sách 3 ảnh chạy lần lượt trong 5 giây
  ads: [
    "ad1.jpg",
    "ad2.jpg",
    "ad3.jpg"
  ],
  countdownSeconds: 5,
  // Chỉnh lại cho khớp với mục Start Page trên Ruckus vSZ-H (vd: https://bvdkbacninh.vn/ hoặc https://bvdkbacninhso2.netlify.app)
  redirectUrl: "https://bvdkbacninhso2.netlify.app",
  // Tài khoản dùng chung khớp với Local Database trên Ruckus vSZ-H
  guestUser: "khach",
  guestPass: "khach123"
};
