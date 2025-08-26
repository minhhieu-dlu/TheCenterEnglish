/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "The Center English",
  title: "Chào mừng đến với The Center English",
  subTitle: emoji(
    "Nơi mang đến cho bạn những khóa học tiếng Anh chất lượng cao 🎓 với phương pháp giảng dạy hiện đại và hiệu quả. Cam kết giúp học viên nâng cao trình độ tiếng Anh một cách nhanh chóng và tự tin."
  ),
  resumeLink:
    "", // Hide the resume button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  facebook: "https://www.facebook.com/teacherdangngoc",
  gmail: "teacherdangngoc@gmail.com",
  instagram: "https://www.instagram.com/teacherdangngoc",
  youtube: "https://www.youtube.com/teacherdangngoc",
  // Có thể thêm các mạng xã hội khác tại đây
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "Các Khóa Học",
  subTitle: "KHÁM PHÁ CÁC KHÓA HỌC TIẾNG ANH CHẤT LƯỢNG CAO TẠI TRUNG TÂM",
  skills: [
    emoji("🎯 Khóa học IELTS từ 0 đến 8.0 với lộ trình cá nhân hóa"),
    emoji("📚 Khóa học Tiếng Anh giao tiếp cho người đi làm"),
    emoji("🌟 Lớp học Speaking một kèm một với giáo viên bản ngữ"),
    emoji("✍️ Khóa học TOEIC đảm bảo đầu ra"),
    emoji("👨‍🎓 Lớp luyện thi chứng chỉ Cambridge (FCE, CAE, CPE)")
  ],
  display: true,

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "IELTS",
      fontAwesomeClassname: "fas fa-graduation-cap"
    },
    {
      skillName: "Speaking",
      fontAwesomeClassname: "fas fa-comments"
    },
    {
      skillName: "TOEIC",
      fontAwesomeClassname: "fas fa-book"
    },
    {
      skillName: "Cambridge",
      fontAwesomeClassname: "fas fa-certificate"
    },
    {
      skillName: "Business English",
      fontAwesomeClassname: "fas fa-briefcase"
    }
  ]
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  title: "Cơ Sở Đào Tạo",
  schools: [
    {
      schoolName: "Cơ sở 1 - Quận 1",
      logo: require("./assets/images/location1.png"),
      subHeader: "Trung tâm chính",
      duration: "Thứ 2 - Chủ nhật: 7:00 - 21:00",
      desc: "123 Đường ABC, Phường XYZ, Quận 1, TP.HCM",
      descBullets: [
        "20 phòng học hiện đại, trang bị máy lạnh",
        "Thư viện và phòng tự học 24/7",
        "Căn tin phục vụ đồ ăn nhẹ và thức uống"
      ]
    },
    {
      schoolName: "Cơ sở 2 - Quận 7",
      logo: require("./assets/images/location2.png"),
      subHeader: "Chi nhánh Phú Mỹ Hưng",
      duration: "Thứ 2 - Chủ nhật: 7:00 - 21:00",
      desc: "456 Đường XYZ, Phường ABC, Quận 7, TP.HCM",
      descBullets: [
        "15 phòng học hiện đại, trang bị máy lạnh",
        "Khu vực tự học rộng rãi",
        "Phòng thực hành nghe nói chuyên dụng"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Tiếng Anh Học thuật",
      progressPercentage: "95%"
    },
    {
      Stack: "Tiếng Anh Giao tiếp",
      progressPercentage: "90%"
    },
    {
      Stack: "Tiếng Anh Thương mại",
      progressPercentage: "85%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  title: "Tại sao chọn Teacher Đặng Ngọc?",
  experience: [
    {
      role: "Phương pháp giảng dạy hiện đại",
      company: "Học hiệu quả",
      companylogo: require("./assets/images/teaching.png"),
      date: "Phương pháp proven",
      desc: "Áp dụng phương pháp giảng dạy tương tác, kết hợp công nghệ hiện đại giúp học viên tiếp thu kiến thức một cách tự nhiên và hiệu quả.",
      descBullets: [
        "Học theo lộ trình được cá nhân hóa",
        "Tương tác trực tiếp với giáo viên",
        "Ứng dụng công nghệ trong học tập"
      ]
    },
    {
      role: "Đội ngũ giảng viên chất lượng",
      company: "Chuyên môn cao",
      companylogo: require("./assets/images/teachers.png"),
      date: "Kinh nghiệm dày dặn",
      desc: "Đội ngũ giảng viên có trình độ chuyên môn cao, nhiều năm kinh nghiệm giảng dạy và các chứng chỉ quốc tế.",
      descBullets: [
        "100% giáo viên có chứng chỉ CELTA/TESOL",
        "Giáo viên bản ngữ đến từ Anh, Mỹ, Úc",
        "Thường xuyên được đào tạo nâng cao"
      ]
    },
    {
      role: "Cơ sở vật chất hiện đại",
      company: "Môi trường học tập",
      companylogo: require("./assets/images/facility.png"),
      date: "Trang thiết bị tốt nhất",
      desc: "Cơ sở vật chất được đầu tư hiện đại, tạo môi trường học tập tốt nhất cho học viên.",
      descBullets: [
        "Phòng học máy lạnh hiện đại",
        "Trang thiết bị dạy học cao cấp",
        "Thư viện và phòng tự học rộng rãi"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Các Khóa Học Nổi Bật",
  subtitle: "KHÁM PHÁ CÁC KHÓA HỌC CHẤT LƯỢNG CAO TẠI TRUNG TÂM",
  projects: [
    {
      image: require("./assets/images/ielts-course.png"),
      projectName: "Khóa Học IELTS",
      projectDesc: "Lộ trình học IELTS từ 0 đến 8.0 với giáo viên bản ngữ và phương pháp độc quyền",
      footerLink: [
        {
          name: "Xem Chi Tiết",
          url: "#ielts-course"
        },
        {
          name: "Đăng Ký Học Thử",
          url: "#trial-lesson"
        }
      ]
    },
    {
      image: require("./assets/images/toeic-course.png"),
      projectName: "Luyện Thi TOEIC",
      projectDesc: "Cam kết đầu ra 750+ TOEIC sau 3 tháng với phương pháp học tập hiệu quả",
      footerLink: [
        {
          name: "Xem Chi Tiết",
          url: "#toeic-course"
        },
        {
          name: "Lịch Khai Giảng",
          url: "#schedule"
        }
      ]
    },
    {
      image: require("./assets/images/speaking-course.png"),
      projectName: "English Communication",
      projectDesc: "Khóa học tiếng Anh giao tiếp với 100% giáo viên bản ngữ đến từ Mỹ, Anh, Úc",
      footerLink: [
        {
          name: "Xem Chi Tiết",
          url: "#speaking-course"
        },
        {
          name: "Đăng Ký Tư Vấn",
          url: "#consultation"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Thành Tích Của Học Viên 🏆 "),
  subtitle:
    "Khám phá những câu chuyện thành công và chứng chỉ ấn tượng của học viên tại trung tâm!",

  achievementsCards: [
    {
      title: "Điểm IELTS 8.0",
      subtitle:
        "Học viên Nguyễn Văn A đạt 8.0 IELTS sau 6 tháng học tập tại trung tâm",
      image: require("./assets/images/ielts-logo.png"),
      imageAlt: "IELTS Logo",
      footerLink: [
        {
          name: "Xem chứng chỉ",
          url: "#"
        },
        {
          name: "Câu chuyện thành công",
          url: "#"
        }
      ]
    },
    {
      title: "Học bổng Du học",
      subtitle:
        "Học viên Trần Thị B nhận học bổng toàn phần tại Đại học Harvard",
      image: require("./assets/images/scholarship.png"),
      imageAlt: "Scholarship Logo",
      footerLink: [
        {
          name: "Chi tiết học bổng",
          url: "#"
        }
      ]
    },

    {
      title: "TOEIC 990/990",
      subtitle: "Học viên Lê Văn C đạt điểm tuyệt đối trong kỳ thi TOEIC",
      image: require("./assets/images/toeic-logo.png"),
      imageAlt: "TOEIC Logo",
      footerLink: [
        {name: "Xem chứng chỉ", url: "#"},
        {
          name: "Chia sẻ kinh nghiệm",
          url: "#"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Tin Tức & Sự Kiện",
  subtitle:
    "Cập nhật những tin tức mới nhất và sự kiện sắp diễn ra tại trung tâm.",
  displayMediumBlogs: "false",
  blogs: [
    {
      url: "#",
      title: "Khai giảng khóa IELTS Intensive tháng 9/2025",
      description:
        "Khóa học IELTS chuyên sâu với giáo viên bản ngữ, cam kết đầu ra 6.5+ sau 6 tháng."
    },
    {
      url: "#",
      title: "Workshop: Bí quyết chinh phục TOEIC 900+",
      description:
        "Buổi chia sẻ kinh nghiệm từ các học viên đạt điểm cao và các giảng viên giàu kinh nghiệm."
    },
    {
      url: "#",
      title: "Chương trình ưu đãi học phí hè 2025",
      description:
        "Giảm đến 30% học phí cho các khóa học đăng ký trong tháng 8 và 9."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "Hội thảo & Workshop",
  subtitle: emoji(
    "Các buổi chia sẻ kinh nghiệm học tiếng Anh và định hướng nghề nghiệp 🎯"
  ),

  talks: [
    {
      title: "Bí quyết học IELTS hiệu quả",
      subtitle: "Workshop hàng tháng tại cơ sở 1",
      slides_url: "#",
      event_url: "#"
    }
  ],
  display: false // Tạm ẩn phần này
};

// Podcast Section

const podcastSection = {
  title: emoji("Video & Audio 🎙️"),
  subtitle: "Các bài giảng và tài liệu học tập online",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://youtube.com/embed/teacher-dangngoc"
  ],
  display: false // Tạm ẩn phần này
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Liên Hệ Với Chúng Tôi ☎️"),
  subtitle:
    "Đăng ký tư vấn miễn phí hoặc đặt lịch kiểm tra trình độ ngay hôm nay!",
  number: "+84-123456789",
  email_address: "info@teacherdangngoc.edu.vn",
  address: "123 Đường ABC, Quận XYZ, TP.HCM",
  office_hours: "Thứ 2 - Chủ nhật: 8:00 - 21:00"
};

// Hide Twitter Section
const twitterDetails = {
  display: false
};

// Set false since this is an educational institution
const isHireable = false;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
