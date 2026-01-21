
    /**
     * Portfolio Main JavaScript
     * Saw Htoo Thit Hlaing | Portfolio
     * 
     * Handles:
     * - i18n (English/Japanese language switching)
     * - Dynamic content rendering from dataSets
     * - Project search functionality
     * - Video embedding (YouTube only)
     */
    (function() {
      'use strict';
      
      /**
       * Helper Functions
       * ============================================
       */
      
      // HTML escaping utility to prevent XSS
      const htmlEscapes = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
      };
      const escapeHtml = (str) => String(str || '').replace(/[&<>"']/g, m => htmlEscapes[m]);

      /**
       * i18n Dictionary
       * ============================================
       * Contains all UI strings for English and Japanese
       * Used by updateI18nTexts() to update page text dynamically
       */
      const i18n = {
        en: {
          summaryTitle: "Summary",
          awardsTitle: "Awards & Exhibitions",
          skillsTitle: "Skills",
          workHistoryTitle: "Work History",
          educationTitle: "Education",
          certificatesTrainingTitle: "Certificates & Training",
          certificatesTitle: "Certificates",
          projectsTitle: "Projects",
          selfProjectsTitle: "Self-Learning Projects",
          screenshotsDemo: "Screenshots (Demo)",
          selfLearningBadge: "Self-Learning",
          openLink: "Open",
          notesLabel: "Notes",
          searchPlaceholder: "Search: project / company / tech (e.g. Oracle, Laravel, HR)",
          resetBtn: "Reset",
          email: "Email",
          phone: "Phone",
          address: "Address",
          availability: "Availability",
          english: "English",
          workLabel: "Work",
          testLabel: "Test",
          impactLabel: "Impact",
          awardTitle: "Science and Technology Fair 2018",
          awardPrize: "(National Level – 3rd Prize)",
          awardSubtitle: "Representative of University of Computer Studies · Main Presenter · Team of 3",
          awardDesc: "Developed and showcased an Android educational application \"Enlighten School\". Won at the Upper Myanmar level, advanced to the national stage, and achieved 3rd Prize. After the award, presented the project at an official exhibition.",
          awardDetailsTitle: "What the app does (Enlighten School)",
          awardDetail1: "Online learning app for literature/moral education (designed for busy learners and children).",
          awardDetail2: "Course/exam registration system (Form registration).",
          awardDetail3: "Interactive story timeline with Q&A participation for kids.",
          awardImg1: "Image 1\nExhibition",
          awardImg2: "Image 2\nProject Demo",
          awardImg3: "Image 3\nAward / Presentation",
          japanJourneyTitle: "Japan Journey",
          arrivedInJapan: "Arrived in Japan",
          tokyoInitial: "Tokyo (Initial address)",
          saitamaCurrent: "Saitama (Current address)",
          japanEngagementTitle: "Japan-related Professional Engagement",
          japanEngagement1: "Working in Japan and collaborating in Japanese/English work environments",
          japanEngagement2: "Building and maintaining business systems (Java/PHP) with quality-focused testing",
          japanEngagement3: "Comfortable with Japanese documentation (設計書), reviews, and issue tracking",
          japanGalleryTitle: "Places I've visited in Japan",
          japanGallery1: "Tokyo",
          japanGallery2: "Saitama",
          japanGallery3: "Kawagoe",
          japanGallery4: "Shrine/Temple",
          videoTitle: "Video Introduction (2 minutes)",
          videoDesc: "A short self-introduction video for recruiters and interviewers.",
          openVideo: "Open video",
          certAddImage: "View image",
          certOpen: "Open",
          imageComingSoon: "Image will be added soon."
        },
        ja: {
          summaryTitle: "概要",
          awardsTitle: "受賞・展示",
          skillsTitle: "スキル",
          workHistoryTitle: "職歴",
          educationTitle: "学歴",
          certificatesTrainingTitle: "資格・研修",
          certificatesTitle: "資格",
          projectsTitle: "プロジェクト（業務経歴）",
          selfProjectsTitle: "自己学習プロジェクト",
          screenshotsDemo: "スクリーンショット（デモ）",
          selfLearningBadge: "個人学習",
          openLink: "開く",
          notesLabel: "備考",
          searchPlaceholder: "検索: プロジェクト / 会社 / 技術 (例: Oracle, Laravel, 人事)",
          resetBtn: "リセット",
          email: "メール",
          phone: "電話",
          address: "住所",
          availability: "利用可能",
          english: "英語",
          workLabel: "担当内容（Work）",
          testLabel: "テスト（Test）",
          impactLabel: "工夫・成果（Impact）",
          awardTitle: "科学技術フェア 2018",
          awardPrize: "（全国大会 3位）",
          awardSubtitle: "コンピュータ研究大学代表 · 主発表者 · チーム3名",
          awardDesc: "Android教育アプリケーション「Enlighten School」を開発・展示。上ミャンマー地区で優勝し、全国大会に進出して3位を獲得。受賞後、公式展示会でプロジェクトを発表。",
          awardDetailsTitle: "アプリの機能（Enlighten School）",
          awardDetail1: "文学・道徳教育向けオンライン学習アプリ（忙しい学習者や子供向けに設計）。",
          awardDetail2: "コース・試験登録システム（フォーム登録）。",
          awardDetail3: "子供向けQ&A参加型インタラクティブストーリータイムライン。",
          awardImg1: "画像1\n展示会",
          awardImg2: "画像2\nプロジェクトデモ",
          awardImg3: "画像3\n受賞 / 発表",
          japanJourneyTitle: "日本での歩み",
          arrivedInJapan: "来日",
          tokyoInitial: "東京（最初の住所）",
          saitamaCurrent: "埼玉（現住所）",
          japanEngagementTitle: "日本での業務経験",
          japanEngagement1: "日本で就業し、日本語/英語の環境で協業",
          japanEngagement2: "Java/PHPの業務システム開発・保守、品質重視のテスト",
          japanEngagement3: "設計書の読解、レビュー、課題管理に対応可能",
          japanGalleryTitle: "日本で訪れた場所",
          japanGallery1: "東京",
          japanGallery2: "埼玉",
          japanGallery3: "川越",
          japanGallery4: "神社・寺",
          videoTitle: "自己紹介動画（2分）",
          videoDesc: "採用担当者・面接官向けの短い自己紹介動画です。",
          openVideo: "動画を開く",
          certAddImage: "画像を表示",
          certOpen: "開く",
          imageComingSoon: "画像は後ほど追加します。"
        }
      };

      /**
       * Data Sets
       * ============================================
       * Contains all profile, project, certificate, and journey data
       * Separate objects for English (en) and Japanese (ja)
       * Image paths use assets/img/ structure
       */
      const dataSets = {
        en: {
          profile: {
            name: "Saw Htoo Thit Hlaing",
            avatar: "assets/img/profile/avatar.jpg",
            title: "Software Engineer (Java / PHP)",
            location: "Saitama, Japan",
            address: "〒352-0006 埼玉県新座市新座三丁目 6-1 405番号",
            phone: "070-4450-****",
            email: "sawhtoothithlaing@gmail.com",
            line: "sawhtoo.line",
            skype: "live:3e9102a27058903c",
            nationality: "Myanmar",
            jp_level: "JLPT N3",
            en_level: "English (fluent reading/writing)",
            visa: "Engineer/Specialist in Humanities (valid until 2029/05/19)",
            availability: "Available from 2026/02/01",
            summary: "6 years of software development experience. Strong in Java/PHP business systems, feature development, unit testing, and maintenance. Strengths: investigation & debugging, validation, role-based access control.",
            skills: {
              Languages: ["Java", "PHP", "Kotlin", "C#", "JavaScript", "HTML", "CSS"],
              Frameworks: ["Laravel", "Vue.js", "Angular", "Android"],
              DB: ["MySQL", "PostgreSQL", "Oracle", "SQLite", "Firebase"],
              Strengths: ["Investigation & Debugging", "Validation", "RBAC/Authorization", "Unit Testing", "Maintenance"]
            },
            education: [{
              title: "B.C.Sc (Computer Science)",
              org: "University of Computer Studies, Pang Long",
              period: "2015/12 – 2020/02"
            }],
            certs: [{
              title: "Mobile Application Development Course (Android)",
              year: "2017/11"
            }, {
              title: "PHP and Deep Dive Laravel Course",
              year: "2022/11"
            }, {
              title: "VueJS and Firebase Course",
              year: "2022/12"
            }, {
              title: "JLPT N3",
              year: "2022/12"
            }],
            work_history: [{
              company: "Global Innovation Consulting Co.,Ltd",
              period: "2019/03 – 2020/10"
            }, {
              company: "CGM Golden Land Co.,Ltd",
              period: "2020/11 – 2024/03"
            }, {
              company: "Starsoft Co.,Ltd (Current)",
              period: "2024/04 – Present"
            }]
          },
          projects: [{
            title: "School Personnel Management System",
            company: "Global Innovation Consulting Co.,Ltd",
            period: "2019/03 – 2019/12 (10 months)",
            overview: "■ System Overview\nInternal web system for managing faculty personnel information at schools.\nCentralizes personal information and department assignments,\noperated to streamline personnel operations.",
            env: ["Windows 10", "MySQL"],
            team: ["Team size: 5", "Role: PG", "Phase: Development / Unit Testing"],
            work: [
              "Developed faculty management features based on detailed design documents.",
              "Implemented faculty management screens (registration, editing, search).",
              "Implemented linking between faculty and department information.",
              "Implemented input validation (required fields, format) and access control.",
              "Fixed existing features and handled bug fixes."
            ],
            test: [
              "Performed unit testing on faculty management features.",
              "Conducted normal and abnormal case testing.",
              "Fixed defects and performed retesting."
            ],
            result: [
              "Improved data quality by preventing input errors through validation.",
              "Discovered and fixed defects early through unit testing.",
              "Contributed to quality stabilization."
            ]
          }, {
            title: "Project Management System",
            company: "Global Innovation Consulting Co.,Ltd",
            period: "2020/01 – 2020/10 (10 months)",
            overview: "■ System Overview\nInternal project management system.\nManages project information and progress,\nweb system designed to help stakeholders track project status.",
            env: ["Windows 10", "PostgreSQL"],
            team: ["Team size: 7", "Role: PG", "Phase: Development / Unit Testing"],
            work: [
              "Developed project management features based on detailed design documents.",
              "Coded project management screens.",
              "Implemented registration, editing, and reference functions.",
              "Fixed existing features and handled bug fixes."
            ],
            test: [
              "Performed unit testing on implemented features.",
              "Verified screen operations and data processing.",
              "Fixed defects through integration testing."
            ],
            result: [
              "Contributed to system stabilization through bug fixes.",
              "Discovered defects early in testing phase.",
              "Improved quality through fix implementation."
            ]
          }, {
            title: "Library Loan Management System",
            company: "CGM Golden Land Co.,Ltd",
            period: "2020/11 – 2021/06 (8 months)",
            overview: "■ System Overview\nWeb system for library loan management.\nManages book information, user information, and loan/return status,\nsystem operated to streamline library operations.",
            env: ["Windows 10", "Oracle12g"],
            team: ["Team size: 13", "Role: PG", "Phase: Detailed Design / Development / Unit Testing"],
            work: [
              "Created ER diagrams and normalized data.",
              "Designed UI/UX considering screen composition.",
              "Coded loan management features and related screens."
            ],
            test: [
              "Performed operation verification on implemented features.",
              "Verified screen operations and data processing.",
              "Fixed defects and handled corrections."
            ],
            result: [
              "Improved data structure organization and maintainability through ER diagrams and normalization.",
              "Built user-friendly system through UI/UX-focused screen design."
            ]
          }, {
            title: "Exam Application Management System",
            company: "CGM Golden Land Co.,Ltd",
            period: "2021/07 – 2023/03 (21 months)",
            overview: "■ System Overview\nManagement system for exam applications and test-taker information.\nManages applicant information and application status,\nsystem designed to streamline exam operations.",
            env: ["Windows 10", "SQLite", "Firebase"],
            team: ["Team size: 6", "Role: PG", "Phase: Detailed Design / Development / Unit Testing"],
            work: [
              "Developed data management and screen features.",
              "Implemented registration and reference processing for application information.",
              "Implemented data integration with Firebase servers.",
              "Fixed existing features and developed new code."
            ],
            test: [
              "Performed testing on implemented features.",
              "Verified screen operations and data processing.",
              "Fixed defects and verified operations."
            ],
            result: [
              "Improved data management efficiency and stable operation through Firebase integration.",
              "Improved quality through early defect discovery and fixes in testing phase."
            ]
          }, {
            title: "Event Planning Management System",
            company: "CGM Golden Land Co.,Ltd",
            period: "2023/05 – 2024/02 (10 months)",
            overview: "■ System Overview\nInternal web system for managing event planning and operations.\nCentralizes event content, schedules, and assignee information,\nsystem designed to streamline event operations.",
            env: ["Windows 10", "PostgreSQL"],
            team: ["Team size: 8", "Role: PG", "Phase: Detailed Design / Development / Unit Testing"],
            work: [
              "Developed event planning management features based on detailed design documents.",
              "Implemented registration, editing, and reference screens for event information.",
              "Implemented integration between frontend (Angular) and backend (Laravel).",
              "Implemented access control using JWT authentication.",
              "Fixed existing features and handled bug fixes."
            ],
            test: [
              "Performed unit testing on implemented features.",
              "Verified screen operations and API integration.",
              "Fixed defects and verified operations through integration testing."
            ],
            result: [
              "Improved security through JWT-based authorization.",
              "Contributed to stable operation of event management through early defect discovery and fixes."
            ]
          }, {
            title: "Exhibition Conference Room Schedule Management System",
            company: "Starsoft Co.,Ltd",
            period: "2024/04 – 2024/09 (6 months)",
            overview: "■ System Overview\nWeb system for managing conference room schedules at exhibitions.\nCentralizes room availability and reservation information,\nsystem designed to streamline meeting coordination for exhibition operations.",
            env: ["Windows 10", "Oracle19c"],
            team: ["Team size: 12", "Role: PG", "Phase: Detailed Design to Testing"],
            work: [
              "Developed conference room schedule management features based on detailed design documents.",
              "Implemented registration, editing, and reference screens for room reservations.",
              "Implemented integration between frontend (Vue.js) and backend (Spring Boot).",
              "Handled version upgrades for existing code and fixed bugs."
            ],
            test: [
              "Performed unit testing on implemented features.",
              "Verified screen operations and API integration.",
              "Fixed defects and verified operations through integration testing."
            ],
            result: [
              "Improved maintainability through code version upgrades.",
              "Improved quality stability through test method review and early defect discovery."
            ]
          }, {
            title: "Android & Car Navigation Integration App Development",
            company: "Starsoft Co.,Ltd",
            period: "2024/10 – 2025/12 (13 months)",
            overview: "■ System Overview\nApplication development project integrating Android apps with car navigation systems.\nControls linkage with car functions and screen transitions,\nsystem designed to provide safe and stable operation.",
            env: ["Windows 10", "Linux", "NavicafeServer"],
            team: ["Team size: 6", "Role: PG", "Phase: Detailed Design to Testing"],
            work: [
              "Analyzed error causes through log investigation and handled fixes.",
              "Designed and implemented testing for existing and new features.",
              "Adjusted screen transitions and improved UI for category additions.",
              "Organized error handling flow and created sequence diagrams."
            ],
            test: [
              "Performed testing on existing and new features.",
              "Verified operations including other members' code.",
              "Fixed defects and performed retesting.",
              "Verified testing in CI/CD environment."
            ],
            result: [
              "Improved app stability through log analysis and error identification/fixes.",
              "Improved quality and prevented defects through CI/CD and static analysis (Coverity)."
            ]
          }],
          certs: [{
            title: "JLPT N3 — Passed",
            org: "Japanese-Language Proficiency Test (JLPT)",
            date: "Passed: Dec 2022 (Certificate issued: Jan 12, 2023)",
            img: "assets/img/certificates/cert_jlpt_n3_pass_2022.jpg"
          }, {
            title: "Taxila Institute — Foundation Leadership & Capacity Development",
            org: "Taxila Institute of Youth Leadership & Development",
            date: "Training: Jan 30–31, 2019 (16 hours)",
            img: "assets/img/certificates/cert_taxila_foundation_leadership_2019.jpg"
          }, {
            title: "Samsung Tech Institute — Mobile Application Training",
            org: "Samsung Myanmar · UCS (Mandalay)",
            date: "2017 (Oct)",
            img: "assets/img/certificates/cert_samsung_tech_institute_2017.jpg"
          }, {
            title: "Science & Technology Fair 2018 — THIRD PRIZE (Undergraduate)",
            org: "Ministry of Education (Myanmar) · Nay Pyi Taw",
            date: "2018-02-15 ~ 2018-02-16",
            img: "assets/img/certificates/cert_scitech_fair_2018_third_prize.jpg"
          }, {
            title: "Project Based Database Design Course",
            org: "University of Computer Studies, Pinlon",
            date: "2018-05-29 ~ 2018-06-08",
            img: "assets/img/certificates/cert_db_design_course_2018.jpg"
          }, {
            title: "Mobile Application (Android) Course",
            org: "University of Computer Studies, Taunggyi",
            date: "2016-11-15 ~ 2016-12-02",
            img: "assets/img/certificates/cert_android_course_2016.jpg"
          }, {
            title: "ICT for Education Forum — Certificate of Participation",
            org: "Department of Education Research, Planning and Training",
            date: "2019-06-27 ~ 2019-06-28",
            img: "assets/img/certificates/cert_ict_education_forum_2019.jpg"
          }, {
            title: "Youth Leadership & Personality Development Program",
            org: "MWCDF Head Office · Nay Pyi Taw",
            date: "2014-05-19 ~ 2014-05-23",
            img: "assets/img/certificates/cert_youth_leadership_2014.jpg"
          }, {
            title: "Internship Certificate — COMET 11",
            org: "Comet Eleven Limited",
            date: "2019-07-24 ~ 2019-08-05",
            img: "assets/img/certificates/cert_comet11_internship_2019.jpg"
          }],
          video: { type:"youtube", url:"https://www.youtube.com/embed/SRU36Ut-FkY" },
          self_projects: [{
            title: "Nimon (Self-Learning Mobile App)",
            company: "Personal Project / Self Learning",
            period: "2025/07/01 – Present (Design & Planning)",
            overview: "■ System Overview\nMobile app started as a Habit Tracker and planned to evolve into a Personal Finance product.\nInitial target users: Japanese/English language learners.\nIncludes story creation/reading features by JLPT levels (N5–N1) and content analysis using OpenAI API (planned).",
            env: [
              "Flutter (Dart)",
              "Android / iOS",
              "Node.js (planned)",
              "GraphQL (planned)",
              "REST API (planned)",
              "OpenAI API (planned)",
              "DB: TBD",
              "Auth: TBD",
              "Deployment: Local"
            ],
            team: ["Solo", "Role: Developer", "Phase: UI/UX Design & Planning"],
            work: [
              "Started project ideation and initial implementation around 2025-07-01.",
              "Designed UI flows for habit tracking and a roadmap for future personal finance features.",
              "Defined a language-learning story feature: write stories and read your stories by JLPT level (N5–N1).",
              "Planned authorization concept for story features (Reader/Writer permissions; currently single-user focus).",
              "Planned backend architecture using Node.js with GraphQL and REST endpoints.",
              "Planned OpenAI integration for story/language analysis and content assistance.",
              "Planned a workflow: upload a YouTube video → generate story content inside Nimon using OpenAI API.",
              "Planned sign-up/auth options: Google sign-in (Gmail) and extensible providers."
            ],
            test: [
              "Planned: unit tests for core validation and permission checks.",
              "Planned: integration tests for API communication (GraphQL/REST).",
              "Planned: UI tests for primary user flows (habit tracking, story read/write)."
            ],
            result: [
              "Created a unique product concept and expansion roadmap (Habit Tracking → Personal Finance).",
              "Learned Flutter/Dart through hands-on development and improved mobile UI/UX design skills.",
              "Designed the foundation for scalable authorization and AI-assisted content workflows."
            ],
            screenshots: [
              "assets/img/projects/nimon/nimon_demo_01.png",
              "assets/img/projects/nimon/nimon_demo_02.png",
              "assets/img/projects/nimon/nimon_demo_03.png",
              "assets/img/projects/nimon/nimon_demo_04.png",
              "assets/img/projects/nimon/nimon_demo_05.png",
              "assets/img/projects/nimon/nimon_demo_06.png",
              "assets/img/projects/nimon/nimon_demo_07.png",
              "assets/img/projects/nimon/nimon_demo_08.png",
              "assets/img/projects/nimon/nimon_demo_09.png",
              "assets/img/projects/nimon/nimon_demo_10.png"
            ]
          }, {
            title: "BT21 Responsive Demo Website",
            company: "Self-Learning / HTML & CSS Practice",
            period: "May 2020",
            typeLabel: "Self-Learning",
            duration: "~3 days",
            stack: ["HTML", "CSS"],
            overview: "Static multi-page demo website created while learning HTML/CSS (beginner project).\nPages: Home, About, Services, Blog, Contact.\nNo backend, no framework, no JavaScript logic.",
            work: [
              "Built basic HTML structure for each page.",
              "Styled layout/spacing/colors using CSS.",
              "Implemented simple navigation between pages.",
              "Kept header/footer consistent across pages.",
              "Practiced basic responsiveness for PC/Tablet/Mobile."
            ],
            result: [
              "Learned HTML page structure fundamentals.",
              "Improved understanding of CSS layout and styling.",
              "First hands-on experience with responsive design.",
              "Built confidence for further frontend/UI learning."
            ],
            notes: [
              "Learning/practice only (non-commercial).",
              "Intentionally simple; basic responsive behavior."
            ],
            link: ""
          }],
          japanJourney: {
            arrivalDate: "2024-05-19",
            arrivalDateJa: "2024年05月19日",
            addresses: [{
              location: "Tokyo (Initial address)",
              locationJa: "東京（最初の住所）",
              address: "175-0083 東京都板橋区徳丸4-23-14 TOKYO β 東武練馬6 101"
            }, {
              location: "Saitama (Current address)",
              locationJa: "埼玉（現住所）",
              address: "352-0006 埼玉県新座市新座三丁目 6-1 405"
            }],
            engagement: [
              "Working in Japan and collaborating in Japanese/English work environments",
              "Building and maintaining business systems (Java/PHP) with quality-focused testing",
              "Comfortable with Japanese documentation (設計書), reviews, and issue tracking"
            ],
            gallery: [{
              label: "IMG 1",
              caption: "Tokyo",
              captionJa: "東京",
              src: "assets/img/japan/japan_tokyo.jpg"
            }, {
              label: "IMG 2",
              caption: "Saitama",
              captionJa: "埼玉",
              src: "assets/img/japan/japan_saitama.jpg"
            }, {
              label: "IMG 3",
              caption: "Kawagoe",
              captionJa: "川越",
              src: "assets/img/japan/japan_kawagoe.jpg"
            }, {
              label: "IMG 4",
              caption: "Shrine/Temple",
              captionJa: "神社・寺",
              src: "assets/img/japan/japan_shrine_temple.jpg"
            }]
          }
        },
        ja: {
          profile: {
            name: "Saw Htoo Thit Hlaing",
            avatar: "assets/img/profile/avatar.jpg",
            title: "ソフトウェアエンジニア（Java / PHP）",
            location: "埼玉県、日本",
            address: "〒352-0006 埼玉県新座市新座三丁目 6-1 405番号",
            phone: "070-4450-****",
            email: "sawhtoothithlaing@gmail.com",
            line: "sawhtoo.line",
            skype: "live:3e9102a27058903c",
            nationality: "ミャンマー",
            jp_level: "JLPT N3",
            en_level: "英語（読み書き流暢）",
            visa: "技術・人文知識・国際業務（有効期限: 2029/05/19まで）",
            availability: "2026/02/01から利用可能",
            summary: "6年間のソフトウェア開発経験。Java/PHPビジネスシステム、機能開発、単体テスト、保守に強み。強み: 調査・デバッグ、バリデーション、ロールベースアクセス制御。",
            skills: {
              Languages: ["Java", "PHP", "Kotlin", "C#", "JavaScript", "HTML", "CSS"],
              Frameworks: ["Laravel", "Vue.js", "Angular", "Android"],
              DB: ["MySQL", "PostgreSQL", "Oracle", "SQLite", "Firebase"],
              Strengths: ["調査・デバッグ", "バリデーション", "RBAC/認可", "単体テスト", "保守"]
            },
            education: [{
              title: "B.C.Sc（コンピュータサイエンス）",
              org: "コンピュータ研究大学、パンロン",
              period: "2015/12 – 2020/02"
            }],
            certs: [{
              title: "モバイルアプリケーション開発コース（Android）",
              year: "2017/11"
            }, {
              title: "PHPおよびLaravel深掘りコース",
              year: "2022/11"
            }, {
              title: "VueJSおよびFirebaseコース",
              year: "2022/12"
            }, {
              title: "JLPT N3",
              year: "2022/12"
            }],
            work_history: [{
              company: "グローバルイノベーションコンサルティング株式会社",
              period: "2019/03 – 2020/10"
            }, {
              company: "CGMゴールデンランド株式会社",
              period: "2020/11 – 2024/03"
            }, {
              company: "スターソフト株式会社（現職）",
              period: "2024/04 – 現在"
            }]
          },
          projects: [{
            title: "学校人事管理システム",
            company: "グローバルイノベーション コンサルティング株式会社",
            period: "2019/03 ～ 2019/12  (10ヶ月)",
            overview: "■ システム概要\n学校向けの教職員人事情報を管理する社内Webシステム。\n教職員の個人情報や部署配属情報を一元管理し、\n人事業務の効率化を目的として運用されている。",
            env: ["Windows 10", "MySQL"],
            team: ["人員規模：5名", "役割：PG", "担当工程：製造／単体テスト"],
            work: ["詳細設計書をもとに、教職員管理機能の製造を担当。", "教職員管理画面（登録・編集・検索）の実装および、", "教職員情報と部署情報の紐付け処理を実施。", "入力チェック（必須項目・形式）と権限制御の実装、", "既存機能の修正およびバグ対応を行った。"],
            test: ["教職員管理機能に対して単体テストを実施。", "正常系・異常系テストを行い、", "不具合修正および再テストを対応。"],
            result: ["入力Validationの実装により入力ミスを防止し、データ品質の向上に貢献。", "単体テストを通じて不具合を早期に発見・修正し、", "品質安定化に貢献。"]
          }, {
            title: "プロジェクト管理システム",
            company: "グローバルイノベーション コンサルティング株式会社",
            period: "2020/01 ～ 2020/10  (10ヶ月)",
            overview: "■ システム概要\n社内向けのプロジェクト管理システム。\n案件情報や進捗状況を管理し、\nプロジェクトの状況を関係者が把握できるようにする\nことを目的としたWebシステム。",
            env: ["Windows 10", "PostgreSQL"],
            team: ["人員規模：7名", "役割：PG", "担当工程：製造／単体テスト"],
            work: ["詳細設計書をもとに、", "プロジェクト管理機能の製造を担当。", "案件管理画面のコーディングを実施し、", "登録・編集・参照機能の実装を対応。", "既存機能の修正およびバグ修正を担当。"],
            test: ["実装した機能に対して単体テストを実施。", "画面操作およびデータ処理の確認を行い、", "結合テストを通じて不具合の修正を対応。"],
            result: ["バグ修正対応を通じてシステムの安定化に貢献。", "テスト工程で不具合を早期に発見し、", "修正対応を行うことで品質向上に貢献。"]
          }, {
            title: "図書館貸出管理システム",
            company: "CGM Golden Land Co.,ltd",
            period: "2020/11 ～ 2021/06  (08ヶ月)",
            overview: "■ システム概要\n図書館向けの貸出管理を行うWebシステム。\n図書情報や利用者情報、貸出・返却状況を管理し、\n図書館業務の効率化を目的として運用されているシステム。",
            env: ["Windows 10", "Oracle12g"],
            team: ["人員規模：13名", "役割：PG", "担当工程：詳細設計／製造", "／単体テスト"],
            work: ["図書館貸出管理システムの開発において、", "ER図の作成およびデータの正規化を担当。", "画面構成を考慮したUI／UXデザインを実施し、", "貸出管理機能および関連画面のコーディングを担当。"],
            test: ["実装した機能に対して動作確認を実施。", "画面操作およびデータ処理の確認を行い、", "不具合の修正対応を実施。"],
            result: ["ER図作成およびデータ正規化により、データ構造の整理と保守性向上に貢献。", "UI／UXを意識した画面設計により、", "利用者が操作しやすいシステム構築に貢献。"]
          }, {
            title: "試験申込管理システム",
            company: "CGM Golden Land Co.,ltd",
            period: "2021/07 ～ 2023/03  (21ヶ月)",
            overview: "■ システム概要\n試験の申込および受験情報を管理するための管理システム。\n受験者情報や申込状況を管理し、\n試験運営に関わる業務の効率化を目的としたシステム。",
            env: ["Windows 10", "SQLite", "Firebase"],
            team: ["人員規模：6名", "役割：PG", "担当工程：詳細設計／製造", "／単体テスト"],
            work: ["試験申込管理システムの開発において、", "データ管理機能および画面機能の製造を担当。", "申込情報の登録・参照処理の実装を行い、", "Firebaseサーバーとのデータ連携処理を実施。", "既存機能の修正およびコーディング開発を担当。"],
            test: ["実装した機能に対してテストを実施。", "画面操作およびデータ処理の確認を行い、", "不具合修正および動作確認を対応。"],
            result: ["Firebase連携処理を実装することで、", "データ管理の効率化および安定した運用に貢献。", "テスト工程での確認を通じて、不具合の早期発見・修正を行い品質向上に貢献。"]
          }, {
            title: "イベント計画管理システム",
            company: "CGM Golden Land Co.,ltd",
            period: "2023/05 ～ 2024/02  (10ヶ月)",
            overview: "■ システム概要\n社内向けのイベント計画および運営情報を管理する\nWebシステム。\nイベント内容やスケジュール、担当者情報を一元管理し、\nイベント運営に関わる業務の効率化を目的としたシステム。",
            env: ["Windows 10", "PostgreSQL"],
            team: ["人員規模：8名", "役割：PG", "担当工程：詳細設計／製造", "／単体テスト"],
            work: ["詳細設計書をもとに、イベント計画管理機能の開発を担当。", "イベント情報の登録・編集・参照画面の実装を行い、", "フロントエンド（Angular）とバックエンド（Laravel）の連携処理を実施。", "JWT認証を用いたアクセス制御の実装および、", "既存機能の修正、バグ修正対応を担当。"],
            test: ["実装した機能に対して単体テストを実施。", "画面操作およびAPI連携の確認を行い、", "結合テストを通じて不具合修正および動作確認を対応。"],
            result: ["JWT認証を用いた認可処理の実装により、セキュリティ面の向上に貢献。", "テスト工程での不具合早期発見・修正を行い、", "イベント管理機能の安定運用に貢献。"]
          }, {
            title: "展示会の会議室スケジュール管理システム",
            company: "スターソフト株式会社",
            period: "2024/04 ～ 2024/09  (6ヶ月)",
            overview: "■ システム概要\n展示会向けの会議室スケジュールを管理するWebシステム。\n会議室の利用状況や予約情報を一元管理し、\n展示会運営における会議調整業務の効率化を\n目的としたシステム。",
            env: ["Windows 10", "Oracle19c"],
            team: ["人員規模：12名", "役割：PG", "担当工程：詳細設計〜テスト"],
            work: ["詳細設計書をもとに、会議室スケジュール管理機能の開発を担当。", "会議室予約情報の登録・編集・参照画面の実装を行い、", "フロントエンド（Vue.js）とバックエンド（Spring Boot）の連携処理を実施。", "既存コードのバージョンアップ対応およびバグ修正を担当。"],
            test: ["実装した機能に対して単体テストを実施。", "画面操作およびAPI連携の確認を行い、", "結合テストを通じて不具合修正および動作確認を対応。"],
            result: ["コードのバージョンアップ対応により保守性の向上に貢献。", "テスト方法の見直しを行い、", "不具合の早期発見および品質安定化に貢献。"]
          }, {
            title: "Android & カーナビ連携アプリ開発",
            company: "スターソフト株式会社",
            period: "2024/10 ～ 2025/12  (13ヶ月)",
            overview: "■ システム概要\nAndroidアプリと車載カーナビを連携させる\nアプリケーションの開発案件。\n車載機能との連動処理や画面遷移を制御し、\n安全かつ安定した操作を提供することを目的としたシステム。",
            env: ["Windows 10", "Linux", "NavicafeServer"],
            team: ["人員規模：6名", "役割：PG", "担当工程：詳細設計〜テスト"],
            work: ["ログ調査を通じたエラー原因の分析および修正対応を担当。", "既存コードおよび新規追加機能に対するテスト設計", "実施を行い、", "カテゴリ追加に伴う画面遷移調整およびUI改善を対応。", "エラー発生時の処理フローを整理し、", "遷移図などのシーケンス資料を作成。"],
            test: ["既存機能および追加機能に対してテストを実施。", "他メンバーのコードを含めた動作確認を行い、", "不具合修正および再テストを対応。", "CI/CD環境におけるテスト確認を実施。"],
            result: ["ログ分析によるエラー特定・修正を通じて、アプリの安定性向上に貢献。", "CI/CDおよび静的解析（Coverity）対応により、", "品質向上および不具合の未然防止に貢献。"]
          }],
          certs: [{
            title: "JLPT N3 合格",
            org: "日本語能力試験（JLPT）",
            date: "合格：2022年12月（認定書：2023年1月12日）",
            img: "assets/img/certificates/cert_jlpt_n3_pass_2022.jpg"
          }, {
            title: "Taxila Institute — リーダーシップ研修（Foundation Leadership）",
            org: "Taxila Institute of Youth Leadership & Development",
            date: "研修期間：2019年1月30日〜31日（16時間）",
            img: "assets/img/certificates/cert_taxila_foundation_leadership_2019.jpg"
          }, {
            title: "サムスンテックインスティテュート — モバイルアプリケーション研修",
            org: "サムスンミャンマー · UCS（マンダレー）",
            date: "2017年（10月）",
            img: "assets/img/certificates/cert_samsung_tech_institute_2017.jpg"
          }, {
            title: "科学技術フェア 2018 — 3位（学部生）",
            org: "教育省（ミャンマー） · ネピドー",
            date: "2018-02-15 ～ 2018-02-16",
            img: "assets/img/certificates/cert_scitech_fair_2018_third_prize.jpg"
          }, {
            title: "プロジェクトベースデータベース設計コース",
            org: "コンピュータ研究大学、ピンロン",
            date: "2018-05-29 ～ 2018-06-08",
            img: "assets/img/certificates/cert_db_design_course_2018.jpg"
          }, {
            title: "モバイルアプリケーション（Android）コース",
            org: "コンピュータ研究大学、タウンジー",
            date: "2016-11-15 ～ 2016-12-02",
            img: "assets/img/certificates/cert_android_course_2016.jpg"
          }, {
            title: "ICT教育フォーラム — 参加証明書",
            org: "教育研究・計画・訓練局",
            date: "2019-06-27 ～ 2019-06-28",
            img: "assets/img/certificates/cert_ict_education_forum_2019.jpg"
          }, {
            title: "青年リーダーシップ・人格開発プログラム",
            org: "MWCDF本部 · ネピドー",
            date: "2014-05-19 ～ 2014-05-23",
            img: "assets/img/certificates/cert_youth_leadership_2014.jpg"
          }, {
            title: "インターンシップ証明書 — COMET 11",
            org: "コメットイレブン有限会社",
            date: "2019-07-24 ～ 2019-08-05",
            img: "assets/img/certificates/cert_comet11_internship_2019.jpg"
          }],
          video: { type:"youtube", url:"https://www.youtube.com/embed/SRU36Ut-FkY" },
          self_projects: [{
            title: "Nimon（自己学習モバイルアプリ）",
            company: "個人開発 / Self Learning",
            period: "2025/07/01 ～ 現在（設計・企画）",
            overview: "■ システム概要\n習慣トラッキングアプリとして開発を開始し、将来的に個人向け家計管理（Personal Finance）へ拡張予定のモバイルアプリ。\n初期ターゲットは日本語/英語学習者。\nJLPTレベル（N5～N1）別のストーリー作成・閲覧機能と、OpenAI APIによる内容分析（予定）を想定。",
            env: [
              "Flutter（Dart）",
              "Android / iOS",
              "Node.js（予定）",
              "GraphQL（予定）",
              "REST API（予定）",
              "OpenAI API（予定）",
              "DB：未定",
              "認証：未定",
              "デプロイ：ローカル"
            ],
            team: ["個人開発", "役割：開発者", "工程：UI/UX設計・企画"],
            work: [
              "2025/07/01頃からアイデア立案と試作を開始。",
              "習慣トラッキングの画面設計と、将来の家計管理機能を見据えたロードマップを作成。",
              "学習者向けストーリー機能（JLPT N5～N1レベル別の作成・閲覧）の仕様を定義。",
              "ストーリー機能向けの認可方針（Reader/Writer権限。現状は単一ユーザー想定）を整理。",
              "将来的なバックエンド構築に向け、Node.js + GraphQL/RESTのAPI方針を検討。",
              "OpenAI連携（文章/学習コンテンツ分析・補助）の利用方針を設計（予定）。",
              "YouTube動画アップロード→アプリ内でストーリー生成（OpenAI API活用）の機能案を企画。",
              "認証方式（Googleサインイン等）を検討し、拡張可能な構成を想定。"
            ],
            test: [
              "予定：コア機能（バリデーション、権限チェック）の単体テスト。",
              "予定：API連携（GraphQL/REST）の結合テスト。",
              "予定：主要画面フロー（習慣管理、ストーリー作成/閲覧）のUIテスト。"
            ],
            result: [
              "独自性のあるプロダクトアイデアと拡張ロードマップ（習慣管理→家計管理）を自走で整理。",
              "Flutter/Dartを学習し、モバイルUI/UX設計スキルを実践で強化。",
              "認可設計とAI活用ワークフローの土台を設計し、拡張可能な方向性を明確化。"
            ],
            screenshots: [
              "assets/img/projects/nimon/nimon_demo_01.png",
              "assets/img/projects/nimon/nimon_demo_02.png",
              "assets/img/projects/nimon/nimon_demo_03.png",
              "assets/img/projects/nimon/nimon_demo_04.png",
              "assets/img/projects/nimon/nimon_demo_05.png",
              "assets/img/projects/nimon/nimon_demo_06.png",
              "assets/img/projects/nimon/nimon_demo_07.png",
              "assets/img/projects/nimon/nimon_demo_08.png",
              "assets/img/projects/nimon/nimon_demo_09.png",
              "assets/img/projects/nimon/nimon_demo_10.png"
            ]
          }, {
            title: "BT21 レスポンシブデモサイト",
            company: "個人学習 / HTML & CSS 練習",
            period: "2020年5月",
            typeLabel: "個人学習",
            duration: "約3日",
            stack: ["HTML", "CSS"],
            overview: "HTML/CSSを学び始めた頃に作成した静的な複数ページのデモサイト。\nHome / About / Services / Blog / Contact などの基本ページ構成。\nバックエンドなし、フレームワークなし、JavaScriptロジックなし。",
            work: [
              "各ページの基本HTML構造を作成",
              "CSSでレイアウト・余白・配色を調整",
              "ナビゲーションでページ遷移を実装（静的リンク）",
              "共通ヘッダー／フッターでページ構成を統一",
              "PC/Tablet/Mobile の基本レスポンシブ対応（幅・画像・配置の調整）"
            ],
            result: [
              "HTMLのページ構造の基礎を理解",
              "CSSの基本的なレイアウト制御を習得",
              "レスポンシブデザインの概念を初めて実装",
              "フロントエンド学習を継続する自信につながった"
            ],
            notes: [
              "初期の学習用プロジェクトのため、設計・コードはシンプル",
              "高度なレスポンシブや最新ツールは未使用（2020年の初学者レベル）",
              "商用・業務目的ではなく、学習・練習目的"
            ],
            link: ""
          }],
          japanJourney: {
            arrivalDate: "2024-05-19",
            arrivalDateJa: "2024年05月19日",
            addresses: [{
              location: "Tokyo (Initial address)",
              locationJa: "東京（最初の住所）",
              address: "175-0083 東京都板橋区徳丸4-23-14 TOKYO β 東武練馬6 101"
            }, {
              location: "Saitama (Current address)",
              locationJa: "埼玉（現住所）",
              address: "352-0006 埼玉県新座市新座三丁目 6-1 405"
            }],
            engagement: [
              "日本で就業し、日本語/英語の環境で協業",
              "Java/PHPの業務システム開発・保守、品質重視のテスト",
              "設計書の読解、レビュー、課題管理に対応可能"
            ],
            gallery: [{
              label: "IMG 1",
              caption: "Tokyo",
              captionJa: "東京",
              src: "assets/img/japan/japan_tokyo.jpg"
            }, {
              label: "IMG 2",
              caption: "Saitama",
              captionJa: "埼玉",
              src: "assets/img/japan/japan_saitama.jpg"
            }, {
              label: "IMG 3",
              caption: "Kawagoe",
              captionJa: "川越",
              src: "assets/img/japan/japan_kawagoe.jpg"
            }, {
              label: "IMG 4",
              caption: "Shrine/Temple",
              captionJa: "神社・寺",
              src: "assets/img/japan/japan_shrine_temple.jpg"
            }]
          }
        }
      };

      /**
       * DOM Element References
       * ============================================
       * Cached references to all interactive elements
       * Prevents repeated getElementById calls
       */
      const elements = {
        name: document.getElementById("name"),
        headline: document.getElementById("headline"),
        tags: document.getElementById("tags"),
        kv: document.getElementById("kv"),
        summary: document.getElementById("summary"),
        tags2: document.getElementById("tags2"),
        tags3: document.getElementById("tags3"),
        skillChips: document.getElementById("skillChips"),
        workTimeline: document.getElementById("workTimeline"),
        edu: document.getElementById("edu"),
        certs: document.getElementById("certs"),
        projects: document.getElementById("projects"),
        selfProjects: document.getElementById("selfProjects"),
        q: document.getElementById("q"),
        reset: document.getElementById("reset"),
        awardsContent: document.getElementById("awardsContent"),
        certList: document.getElementById("certList"),
        japanJourneyContent: document.getElementById("japanJourneyContent"),
        videoEmbed: document.getElementById("videoEmbed"),
        videoOpen: document.getElementById("videoOpen"),
        langEn: document.getElementById("langEn"),
        langJa: document.getElementById("langJa"),
        htmlRoot: document.getElementById("htmlRoot"),
        avatar: document.getElementById("avatar")
      };

      /**
       * State Variables
       * ============================================
       */
      let currentLang = localStorage.getItem('cv_lang') || 'en';
      let searchTimeout;
      let projectElements = [];

      /**
       * Render Functions
       * ============================================
       */
      
      /**
       * Updates all text nodes with data-i18n attributes
       * Also updates placeholder text for inputs
       */
      function updateI18nTexts(lang) {
        const t = i18n[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.getAttribute('data-i18n');
          if (t[key]) el.textContent = t[key];
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
          const key = el.getAttribute('data-i18n-placeholder');
          if (t[key]) el.placeholder = t[key];
        });
      }

      /**
       * Renders the Awards & Exhibitions section
       */
      function renderAwards(lang) {
        const t = i18n[lang];
        elements.awardsContent.innerHTML = `
          <div class="item" style="border-top:0; padding-top:0;">
            <div class="dot" aria-hidden="true"></div>
            <div>
              <div class="tlTitle">
                ${escapeHtml(t.awardTitle)} <span style="color:var(--accent);">${escapeHtml(t.awardPrize)}</span>
                </div>
              <div class="tlSub">${escapeHtml(t.awardSubtitle)}</div>
              <p style="margin:8px 0 0; font-size:13px; line-height:1.6; color:#d1d5db;">
                ${escapeHtml(t.awardDesc)}
              </p>
              <details style="margin-top:10px;">
                <summary>${escapeHtml(t.awardDetailsTitle)}</summary>
                <div class="mini">
                  <ul>
                    <li>${escapeHtml(t.awardDetail1)}</li>
                    <li>${escapeHtml(t.awardDetail2)}</li>
                    <li>${escapeHtml(t.awardDetail3)}</li>
                  </ul>
              </div>
              </details>
              <div class="award-images" role="list" aria-label="Award images">
                <div class="img-box" role="listitem">
                  <img src="assets/img/awards/award_stf2018_exhibition.jpg" alt="${escapeHtml(t.awardImg1)}" loading="lazy" onerror="this.style.display='none'; this.parentElement.innerHTML='${escapeHtml(t.awardImg1).replace(/\n/g, '<br/>')}';" />
                </div>
                <div class="img-box" role="listitem">
                  <img src="assets/img/awards/award_stf2018_project_demo.jpg" alt="${escapeHtml(t.awardImg2)}" loading="lazy" onerror="this.style.display='none'; this.parentElement.innerHTML='${escapeHtml(t.awardImg2).replace(/\n/g, '<br/>')}';" />
                </div>
                <div class="img-box" role="listitem">
                  <img src="assets/img/awards/award_stf2018_presentation.jpg" alt="${escapeHtml(t.awardImg3)}" loading="lazy" onerror="this.style.display='none'; this.parentElement.innerHTML='${escapeHtml(t.awardImg3).replace(/\n/g, '<br/>')}';" />
                </div>
              </div>
            </div>
          </div>
        `;
      }

      /**
       * Renders the Certificates grid with thumbnails and actions
       * Handles image placeholders and hint toggling
       */
      function renderCertGrid(lang) {
        const t = i18n[lang];
        const certs = dataSets[lang].certs;
        elements.certList.innerHTML = certs.map((c, idx) => {
          const hasUrl = c.url && c.url !== '#' && c.url !== '';
          const hasImage = c.img && c.img.trim() !== '';
          const certId = `cert${idx}`;
          const metaText = [c.org, c.date].filter(Boolean).join(' · ');
          
          return `
          <div class="certRowWrapper">
            <div class="certRow" role="listitem">
              <div class="certThumb">
                ${hasImage ? `<img src="${escapeHtml(c.img)}" alt="${escapeHtml(c.title)}" loading="lazy" onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=\\'placeholder\\'><div class=\\'placeholderIcon\\'>📄</div><div class=\\'placeholderLabel\\'>IMG</div></div>';" />` : `<div class="placeholder"><div class="placeholderIcon">📄</div><div class="placeholderLabel">IMG</div></div>`}
              </div>
              <div class="certInfo">
                <div class="certTitle">${escapeHtml(c.title)}</div>
                ${metaText ? `<div class="certMeta">${escapeHtml(metaText)}</div>` : ''}
              </div>
              <div class="certActions">
                <button class="iconBtn" data-action="preview" data-cert-id="${certId}" data-cert-img="${hasImage ? escapeHtml(c.img) : ''}" data-cert-title="${escapeHtml(c.title)}" aria-label="${escapeHtml(t.certAddImage)}" type="button">＋</button>
                ${hasUrl ? `<a class="iconBtn" data-action="open" href="${escapeHtml(c.url)}" target="_blank" rel="noopener" aria-label="${escapeHtml(t.certOpen)}">↗</a>` : ''}
              </div>
            </div>
          </div>
        `;
        }).join('');
        
        // Attach event listeners for image preview modal
        elements.certList.querySelectorAll('[data-action="preview"]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const certImg = btn.getAttribute('data-cert-img');
            const certTitle = btn.getAttribute('data-cert-title');
            const hasImage = certImg && certImg.trim() !== '';
            
            // Create modal
            const modal = document.createElement('div');
            modal.className = 'certModal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-label', certTitle || 'Certificate preview');
            
            modal.innerHTML = `
              <div class="certModalOverlay"></div>
              <div class="certModalContent">
                <button class="certModalClose" aria-label="Close" type="button">×</button>
                ${hasImage ? `
                  <img src="${escapeHtml(certImg)}" alt="${escapeHtml(certTitle)}" class="certModalImage" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                  <div class="certModalPlaceholder" style="display:none;">
                    <div class="certModalPlaceholderIcon">📄</div>
                    <div class="certModalPlaceholderText">${escapeHtml(t.imageComingSoon)}</div>
                  </div>
                ` : `
                  <div class="certModalPlaceholder">
                    <div class="certModalPlaceholderIcon">📄</div>
                    <div class="certModalPlaceholderText">${escapeHtml(t.imageComingSoon)}</div>
                  </div>
                `}
              </div>
            `;
            
            document.body.appendChild(modal);
            document.body.style.overflow = 'hidden';
            
            // Close handlers
            const closeModal = () => {
              document.body.removeChild(modal);
              document.body.style.overflow = '';
            };
            
            modal.querySelector('.certModalClose').addEventListener('click', closeModal);
            modal.querySelector('.certModalOverlay').addEventListener('click', closeModal);
            
            // ESC key
            const escHandler = (e) => {
              if(e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escHandler);
              }
            };
            document.addEventListener('keydown', escHandler);
          });
        });
      }

      /**
       * Renders the Japan Journey section
       * Includes arrival date, address timeline, engagement list, and photo gallery
       */
      function renderJapanJourney(lang) {
        const t = i18n[lang];
        const journey = dataSets[lang].japanJourney;
        
        const arrivalText = lang === 'en' 
          ? `${t.arrivedInJapan}: ${journey.arrivalDate}`
          : `${t.arrivedInJapan}：${journey.arrivalDateJa}`;
        
        const addressTimeline = journey.addresses.map((addr, idx) => {
          const location = lang === 'en' ? addr.location : addr.locationJa;
          return `
            <div class="item">
              <div class="dot" aria-hidden="true"></div>
              <div>
                <div class="tlTitle">${escapeHtml(location)}</div>
                <div class="address">${escapeHtml(addr.address)}</div>
              </div>
            </div>
          `;
        }).join('');

        const engagementList = journey.engagement.map(item => 
          `<li>${escapeHtml(item)}</li>`
        ).join('');

        const galleryItems = journey.gallery.map(item => {
          const caption = lang === 'en' ? item.caption : item.captionJa;
          const hasImage = item.src && item.src.trim() !== '';
          return `
            <div class="japanGalleryItem" role="listitem">
              ${hasImage ? `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(caption)}" loading="lazy" onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=\\'imgLabel\\'>${escapeHtml(item.label)}</div><div class=\\'imgCaption\\'>${escapeHtml(caption)}</div>';" />` : `<div class="imgLabel">${escapeHtml(item.label)}</div><div class="imgCaption">${escapeHtml(caption)}</div>`}
            </div>
          `;
        }).join('');

        elements.japanJourneyContent.innerHTML = `
          <div class="japanJourney">
            <div class="arrivalBadge">
              <span class="icon">🛫</span>
              <span class="date">${escapeHtml(arrivalText)}</span>
                </div>
            <div class="japanTimeline">
              ${addressTimeline}
              </div>
            <div class="japanEngagement">
              <div style="font-size:12px; letter-spacing:.8px; text-transform:uppercase; color:#cbd5e1; margin-bottom:8px;">${escapeHtml(t.japanEngagementTitle)}</div>
              <ul>${engagementList}</ul>
              </div>
            <div class="japanGallery">
              <div class="japanGalleryTitle">${escapeHtml(t.japanGalleryTitle)}</div>
              <div class="japanGalleryGrid" role="list" aria-label="Japan travel gallery">
                ${galleryItems}
            </div>
          </div>
        </div>
        `;
      }

      /**
       * Renders the video introduction section
       * YouTube only - mp4 support removed
       * Converts embed URLs to watch URLs for the "Open video" button
       */
      function renderVideo(lang){
        const t = i18n[lang];
        const v = dataSets[lang].video;
        if(!elements.videoEmbed || !elements.videoOpen) return;

        // button label
        elements.videoOpen.textContent = t.openVideo;

        if(!v || !v.url){
          elements.videoEmbed.innerHTML = `<div style="padding:14px;color:var(--muted);font-size:12px;">No video URL</div>`;
          elements.videoOpen.href = "#";
          return;
        }

        // open link: for youtube embed convert to watch if needed
        const openUrl = v.type === "youtube"
          ? (v.url.includes("/embed/") ? v.url.replace("/embed/","/watch?v=") : v.url)
          : v.url;

        elements.videoOpen.href = openUrl;

        // YouTube only - mp4 support removed
        if(v.type !== "youtube"){
          elements.videoEmbed.innerHTML = `<div style="padding:14px;color:var(--muted);font-size:12px;">Only YouTube videos are supported</div>`;
          return;
        }
        // YouTube iframe
        elements.videoEmbed.innerHTML = `
          <iframe
            src="${escapeHtml(v.url)}"
            title="Self introduction video"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen>
          </iframe>`;
      }

      /**
       * Renders a single project card
       * Used by both renderProjects() and renderSelfProjects()
       */
      function projectCard(p, t, lang){
        const stack = (p.stack||[]).length > 0 ? (p.stack||[]) : (p.env||[]);
        const env = stack.map(x => `<span class="pill blue">${escapeHtml(x)}</span>`).join("");
        const team = (p.team||[]).map(x => `<span class="pill">${escapeHtml(x)}</span>`).join("");
        const overview = p.overview ? `<small>${escapeHtml(p.overview)}</small>` : "";
        const search = [p.title,p.company,p.period,stack.join(" "), (p.team||[]).join(" "), (p.work||[]).join(" "), (p.test||[]).join(" "), (p.result||[]).join(" ")].join(" ");
        const hasLink = p.link && p.link.trim() !== '';
        const badge = p.typeLabel ? `<span class="tag green" style="margin-bottom:8px; display:inline-block;">${escapeHtml(p.typeLabel)}</span>` : "";
        const duration = p.duration ? ` • ${escapeHtml(p.duration)}` : "";

        const shots = (p.screenshots && p.screenshots.length)
          ? `
            <div class="shotTitle">${escapeHtml(t.screenshotsDemo)}</div>
            <div class="shotGrid" role="list" aria-label="Project screenshots">
              ${(p.screenshots||[]).map((src, i) => `
                <div class="shotItem" role="listitem" aria-label="Screenshot ${i+1}">
                  <img src="${escapeHtml(src)}" alt="Screenshot ${i+1}" loading="lazy"
                       onerror="this.style.display='none'; this.parentElement.style.display='flex'; this.parentElement.style.alignItems='center'; this.parentElement.style.justifyContent='center'; this.parentElement.style.color='rgba(255,255,255,.55)'; this.parentElement.style.fontSize='11px'; this.parentElement.textContent='Screenshot unavailable';" />
                </div>
              `).join("")}
            </div>
          `
          : "";

        const notesSection = (p.notes && p.notes.length)
          ? `
            <details>
              <summary>${escapeHtml(t.notesLabel)}</summary>
              <div class="mini"><ul>${(p.notes||[]).map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul></div>
            </details>
          `
          : "";

        return `
          <article class="proj" data-search="${escapeHtml(search)}" role="listitem">
            <div class="projHead">
              <div>
                ${badge}
                <div class="projTitle" style="${badge ? 'margin-top:6px;' : ''}">${escapeHtml(p.title)}</div>
                <small>${escapeHtml(p.company)}${p.period ? " • " + escapeHtml(p.period) : ""}${duration}</small>
              </div>
              <div class="projMeta">${p.period ? escapeHtml(p.period) : ""}${hasLink ? `<br/><a href="${escapeHtml(p.link)}" target="_blank" rel="noopener" class="btn" style="margin-top:6px; display:inline-block; font-size:11px; padding:6px 10px;">${escapeHtml(t.openLink)}</a>` : ""}</div>
            </div>
            ${overview}
            <div class="pillrow">${env}${team}</div>
            ${shots}
            <details>
              <summary>${escapeHtml(t.workLabel)}</summary>
              <div class="mini"><ul>${(p.work||[]).map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul></div>
            </details>
            ${(p.test && p.test.length) ? `<details>
              <summary>${escapeHtml(t.testLabel)}</summary>
              <div class="mini"><ul>${(p.test||[]).map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul></div>
            </details>` : ""}
            <details>
              <summary>${escapeHtml(t.impactLabel)}</summary>
              <div class="mini"><ul>${(p.result||[]).map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul></div>
            </details>
            ${notesSection}
          </article>
        `;
      }

      /**
       * Renders all professional/work projects
       */
      function renderProjects(lang) {
        const t = i18n[lang];
        const projects = dataSets[lang].projects;
        elements.projects.innerHTML = projects.map(p => projectCard(p, t, lang)).join("");
        projectElements = elements.projects.querySelectorAll(".proj");
      }

      /**
       * Renders all self-learning projects
       */
      function renderSelfProjects(lang){
        const t = i18n[lang];
        const selfProjects = (dataSets[lang].self_projects || []);
        if(!elements.selfProjects) return;
        elements.selfProjects.innerHTML = selfProjects.map(p => projectCard(p, t, lang)).join("");
      }

      /**
       * Main render function
       * Updates entire page content based on selected language
       * Called on page load and when language is switched
       */
      function render(lang) {
        console.log("i18n ok", lang);
        const data = dataSets[lang];
        const t = i18n[lang];
        const profile = data.profile;

        elements.htmlRoot.setAttribute('lang', lang);
        elements.langEn.classList.toggle('active', lang === 'en');
        elements.langJa.classList.toggle('active', lang === 'ja');

        elements.name.textContent = profile.name;
        elements.headline.innerHTML = `${escapeHtml(profile.title)}<br/>${escapeHtml(profile.location)}`;

        // Render avatar image or fallback to initials
        if(elements.avatar){
          const hasAvatar = profile.avatar && profile.avatar.trim() !== '';
          if(hasAvatar){
            elements.avatar.innerHTML = `<img class="avatarImg" src="${escapeHtml(profile.avatar)}" alt="${escapeHtml(profile.name)}" onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=\\'avatarInitials\\'>ST</span>';" />`;
          } else {
            elements.avatar.innerHTML = '<span class="avatarInitials">ST</span>';
          }
        }

        elements.tags.innerHTML = `
          <span class="tag green" role="listitem">${escapeHtml(profile.jp_level)}</span>
          <span class="tag" role="listitem">${escapeHtml(profile.nationality)}</span>
          <span class="tag" role="listitem">${escapeHtml(profile.visa)}</span>
        `;

    const kvItems = [
          [t.email, profile.email],
          [t.phone, profile.phone],
          [t.address, profile.address],
          ["LINE", profile.line],
          ["Skype", profile.skype],
        ];
        elements.kv.innerHTML = kvItems.map(([k,v]) => `
          <div class="row" role="listitem">
        <div class="k">${escapeHtml(k)}</div>
        <div class="v">${escapeHtml(v)}</div>
      </div>
    `).join("");

        elements.summary.textContent = profile.summary;

        elements.tags2.innerHTML = `
          <span class="tag" role="listitem">${escapeHtml(t.availability)}: ${escapeHtml(profile.availability)}</span>
          <span class="tag" role="listitem">${escapeHtml(t.english)}: ${escapeHtml(profile.en_level)}</span>
        `;
        elements.tags3.innerHTML = `
          <span class="tag green" role="listitem">Java</span>
          <span class="tag green" role="listitem">PHP</span>
          <span class="tag" role="listitem">Laravel</span>
          <span class="tag" role="listitem">Vue</span>
          <span class="tag" role="listitem">SQL</span>
          <span class="tag" role="listitem">Android</span>
        `;

        const skillFragment = document.createDocumentFragment();
        const groups = profile.skills;
    ["Languages","Frameworks","DB","Strengths"].forEach(g => {
      (groups[g]||[]).forEach(item => {
        const span = document.createElement("span");
        span.className = "chip";
        span.textContent = item;
            span.setAttribute("role", "listitem");
            skillFragment.appendChild(span);
      });
    });
        elements.skillChips.innerHTML = '';
        elements.skillChips.appendChild(skillFragment);

        const workFragment = document.createDocumentFragment();
        profile.work_history.forEach(w => {
      const item = document.createElement("div");
      item.className = "item";
          item.setAttribute("role", "listitem");
      item.innerHTML = `
            <div class="dot" aria-hidden="true"></div>
        <div>
          <div class="tlTitle">${escapeHtml(w.company)}</div>
          <div class="tlSub">${escapeHtml(w.period)}</div>
        </div>`;
          workFragment.appendChild(item);
    });
        elements.workTimeline.innerHTML = '';
        elements.workTimeline.appendChild(workFragment);

        const eduFragment = document.createDocumentFragment();
        profile.education.forEach(e => {
      const li = document.createElement("li");
          li.innerHTML = `<strong>${escapeHtml(e.title)}</strong><br/><span style="color:var(--muted)">${escapeHtml(e.org)}</span> — <span style="color:var(--muted)">${escapeHtml(e.period)}</span>`;
          eduFragment.appendChild(li);
    });
        elements.edu.innerHTML = '';
        elements.edu.appendChild(eduFragment);

        const certsFragment = document.createDocumentFragment();
        profile.certs.forEach(c => {
      const li = document.createElement("li");
          li.innerHTML = `<strong>${escapeHtml(c.year)}</strong> — ${escapeHtml(c.title)}`;
          certsFragment.appendChild(li);
        });
        elements.certs.innerHTML = '';
        elements.certs.appendChild(certsFragment);

        updateI18nTexts(lang);
        renderVideo(lang);
        renderAwards(lang);
        renderJapanJourney(lang);
        renderCertGrid(lang);
        renderProjects(lang);
        renderSelfProjects(lang);
      }

      /**
       * Event Listeners & Initialization
       * ============================================
       */
      
      /**
       * Performs project search based on search input
       * Filters projects by matching search term against data-search attribute
       */
      function performSearch() {
        const term = elements.q.value.trim().toLowerCase();
        projectElements.forEach(el => {
          const hay = (el.getAttribute("data-search")||"").toLowerCase();
          el.style.display = hay.includes(term) ? "" : "none";
        });
      }

      // Language switcher: English button
      elements.langEn.addEventListener("click", () => {
        currentLang = 'en';
        localStorage.setItem('cv_lang', 'en');
        render('en');
      });

      // Language switcher: Japanese button
      elements.langJa.addEventListener("click", () => {
        currentLang = 'ja';
        localStorage.setItem('cv_lang', 'ja');
        render('ja');
      });

      // Project search: debounced input handler
      elements.q.addEventListener("input", () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(performSearch, 150);
      });

      // Project search: reset button
      elements.reset.addEventListener("click", () => {
        elements.q.value = "";
        performSearch();
        elements.q.focus();
      });

      // Initial render on page load
      render(currentLang);
    })();
  
