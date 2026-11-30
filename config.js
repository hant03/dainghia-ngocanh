/* =========================================================
   CẤU HÌNH THIỆP NHÀ TRAI — Đại Nghĩa & Ngọc Ánh
   ========================================================= */
window.WEDDING_CONFIG = {
  // Đếm ngược tới hết ngày 13/12/2026 (giờ Việt Nam)
  countdownTo: "2026-12-14T00:00:00+07:00",

  music: ["https://thiepdep.online/mau-thiep/music/the-gioi-cua-anh.mp3"],  // bài "Thế giới của anh" (nhạc của mẫu thiepdep)

  gifts: {
    groom: { title: "Chú rể Đại Nghĩa", bank: "MB Bank", bankCode: "MB", account: "0915342677", holder: "TRAN DAI NGHIA" },
    bride: { title: "Cô dâu Ngọc Ánh", bank: "MB Bank", bankCode: "MB", account: "0969723619", holder: "NGUYEN THI NGOC ANH" }
  },

  // Form "Sổ lưu bút (nhà trai)" — tài khoản nguyenthuyha1805@gmail.com
  wishForm: {
    actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe-y0LDFUZ0jWKqIUDw9uwvZ9tSOmagnR3h9JkWQ_yBwmooEA/formResponse",
    nameEntry: "entry.925778420",
    messageEntry: "entry.1748643907"
  },
  wishesCsvUrl: "https://docs.google.com/spreadsheets/d/1Km0bCxScl2v0a7SBAA_W3UXfeYDN0zHDv-h23USs36g/gviz/tq?tqx=out:csv&gid=1813909594",

  // Form "Xác nhận tham dự (nhà trai)"
  rsvpForm: {
    actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfwjJOO_tubTmU3XBz6iDbSjNkr_FAxLYLXp5XjlTOIy_dHIw/formResponse",
    nameEntry: "entry.1081018347",
    attendEntry: "entry.136904984",
    guestsEntry: "entry.398193304",
    sideEntry: "entry.927979705"
  }
};
