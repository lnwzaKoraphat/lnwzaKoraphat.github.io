// All text on the site lives here. Edit this file to change content; both layouts read it.
// Each text field is { en, th }.
window.CONTENT = {
  name: { en: 'Koraphat Luangthep', th: 'กรภัทร์ หลวงเทพ' },
  role: { en: 'Full-stack Developer & UI Designer', th: 'Full-stack Developer & UI Designer' },
  tagline: {
    en: 'I build systems people actually use — from a bar’s live screen to a vocational classroom.',
    th: 'สร้างระบบที่คนใช้งานจริง ตั้งแต่จอในร้านไปจนถึงห้องเรียนอาชีวะ'
  },
  location: { en: 'Bangkok, Thailand', th: 'กรุงเทพฯ' },
  status: { en: 'Open to full-time roles · graduating 2027', th: 'พร้อมเริ่มงานประจำ · จบการศึกษาปี 2570' },
  email: 'koraphat.lua@gmail.com',
  github: 'https://github.com/lnwzaKoraphat',
  resume: { en: 'assets/Koraphat_Luangthep_Resume_EN.pdf', th: 'assets/Koraphat_Luangthep_Resume_TH.pdf' },
  photo: 'assets/photo.webp',

  about: {
    en: [
      'I design and ship complete web products: the database and its access rules, the backend logic, and the interface people touch. Most of my work runs on Supabase, Cloudflare and Google Apps Script, so it stays fast and close to free to run.',
      'I also teach. As a student teacher at a vocational college I build the tools my students learn with — an online exam system, a network-learning game, a Windows installation lab — and I watch real people use them every week. That feedback loop is how I design.'
    ],
    th: [
      'ผมออกแบบและพัฒนาเว็บได้ครบทั้งระบบ ตั้งแต่ฐานข้อมูลและสิทธิ์การเข้าถึง ระบบหลังบ้าน ไปจนถึงหน้าจอที่ผู้ใช้กดจริง งานส่วนใหญ่ใช้ Supabase, Cloudflare และ Google Apps Script จึงเร็วและแทบไม่มีค่าใช้จ่ายในการดูแล',
      'ผมเป็นครูฝึกสอนที่วิทยาลัยอาชีวะด้วย จึงสร้างเครื่องมือที่นักเรียนใช้เรียนจริง ทั้งระบบสอบออนไลน์ เกมเรียนเครือข่าย และห้องแล็บฝึกติดตั้ง Windows และได้เห็นคนใช้งานจริงทุกสัปดาห์ ผมใช้ผลตอบรับนี้ปรับงานออกแบบอยู่ตลอด'
    ]
  },

  stats: [
    { n: '600+', en: 'real users on 2GETHER', th: 'ผู้ใช้จริงบน 2GETHER' },
    { n: '230', en: 'students on my grade system', th: 'นักศึกษาใช้ระบบเกรดของผม' },
    { n: '6', en: 'live sites you can open', th: 'เว็บที่เปิดลองได้ทันที' }
  ],

  skills: [
    { group: { en: 'Frontend & design', th: 'Frontend และออกแบบ' }, items: ['React', 'Next.js', 'TypeScript', 'HTML / CSS', 'Responsive UI', 'Icon & UI design'] },
    { group: { en: 'Backend & data', th: 'Backend และข้อมูล' }, items: ['Supabase (Postgres, RLS, RPC)', 'SQL', 'Google Apps Script', 'Google Sheets', 'Node.js'] },
    { group: { en: 'Platform & automation', th: 'แพลตฟอร์มและระบบอัตโนมัติ' }, items: ['Cloudflare Pages / Workers', 'LINE Login', 'Discord OAuth', 'n8n', 'MQTT', 'Grafana'] },
    { group: { en: 'Working style', th: 'วิธีทำงาน' }, items: ['Playwright testing', 'AI-assisted development', 'Teaching & documentation'] }
  ],

  filters: [
    { id: 'all', en: 'All', th: 'ทั้งหมด' },
    { id: 'product', en: 'Products', th: 'ผลิตภัณฑ์' },
    { id: 'edu', en: 'Education', th: 'การศึกษา' }
  ],

  projects: [
    {
      id: '2gether', cv: { en: 'Customer app + live in-venue screen used by a real venue operator — 600+ users.', th: 'แอปลูกค้าคู่จอใหญ่ในร้าน ใช้งานจริงกับผู้ประกอบการ มีผู้ใช้ 600+ คน' }, cat: 'product', year: '2026',
      title: '2GETHER',
      kind: { en: 'Venue web app · 600+ real users', th: 'เว็บแอปสำหรับร้าน · ผู้ใช้จริง 600+ คน' },
      summary: {
        en: 'A customer app and live in-venue screen: guests send photos, messages and song requests that go up on the big screen in real time, with staff approving everything from a back office.',
        th: 'แอปลูกค้าคู่กับจอใหญ่ในร้าน ลูกค้าส่งรูป ข้อความ และขอเพลงขึ้นจอได้แบบ realtime โดยพนักงานอนุมัติทุกรายการจากหลังบ้าน'
      },
      role: { en: 'Solo — product design, database, frontend, deployment', th: 'ทำคนเดียว ตั้งแต่ออกแบบระบบ ฐานข้อมูล หน้าเว็บ จนถึงขึ้นระบบจริง' },
      stack: ['Supabase', 'Realtime', 'LINE Login', 'Cloudflare Pages', 'PWA'],
      points: {
        en: ['Pitched to and running with a real venue operator — more than 600 users so far.', 'Three surfaces from one codebase: mobile customer app, TV screen with a timed queue, staff back office.', 'Prices are calculated on the server and every write goes through database rules, so the browser can never set its own price.', 'Designed the full neon icon set and a printed user guide for staff.', 'Spin-off: a table-booking tool that assigns tables automatically, sharing the same staff accounts.'],
        th: ['นำไปเสนอและใช้งานจริงกับผู้ประกอบการ มีผู้ใช้งานแล้วกว่า 600 คน', 'มี 3 หน้าจอในโค้ดชุดเดียว ได้แก่ แอปลูกค้าบนมือถือ จอทีวีที่เล่นคิวตามเวลาที่ซื้อ และหลังบ้านพนักงาน', 'ราคาคำนวณที่เซิร์ฟเวอร์ และทุกการบันทึกต้องผ่านกฎของฐานข้อมูล ฝั่งเบราว์เซอร์จึงตั้งราคาเองไม่ได้', 'ออกแบบชุดไอคอน Neon เองทั้งหมด พร้อมคู่มือสำหรับพนักงาน', 'ต่อยอดเป็นระบบจองโต๊ะที่จัดโต๊ะให้อัตโนมัติ ใช้บัญชีพนักงานชุดเดียวกัน']
      },
      shots: ['assets/shots/2gether-live.webp', 'assets/shots/2gether-live-m.webp', 'assets/shots/2gether-icons.webp', 'assets/shots/2gether.webp'],
      links: [{ en: 'Open live app', th: 'เปิดแอปจริง', url: 'https://2gether.koraphat-lua.workers.dev/' }]
    },
    {
      id: 'caravan', cv: { en: 'Treasury, warehouse and member registry; Discord sign-in, permissions in the database.', th: 'ระบบเงินกองกลาง คลังของ และทะเบียนสมาชิก ล็อกอินด้วย Discord ตรวจสิทธิ์ที่ฐานข้อมูล' }, cat: 'product', year: '2026',
      title: 'Caravan',
      kind: { en: 'Community management system', th: 'ระบบบริหารกลุ่ม' },
      summary: {
        en: 'Treasury, warehouse and member registration for an online community, with Discord sign-in and notifications sent straight to the group’s Discord channel.',
        th: 'ระบบจัดการเงินกองกลาง คลังของ และทะเบียนสมาชิกของกลุ่มออนไลน์ ล็อกอินด้วย Discord และแจ้งเตือนเข้าห้อง Discord ของกลุ่มโดยตรง'
      },
      role: { en: 'Solo — spec, architecture, frontend, Worker backend', th: 'ทำคนเดียว ตั้งแต่เขียนสเปก วางสถาปัตยกรรม หน้าเว็บ และระบบหลังบ้านบน Worker' },
      stack: ['React', 'Supabase Auth', 'Postgres RPC', 'Cloudflare Workers', 'Discord'],
      points: {
        en: ['Every save is a database function that checks permissions itself — the UI cannot bypass a role.', 'Two builds from one codebase: the live system and a public demo with in-memory sample data.', 'Posts updates to the group’s Discord channel through a webhook — no separate server to run.'],
        th: ['ทุกการบันทึกเป็นฟังก์ชันในฐานข้อมูลที่ตรวจสิทธิ์เอง หน้าเว็บจึงข้ามสิทธิ์ของแต่ละบทบาทไม่ได้', 'โค้ดชุดเดียวสร้างได้ 2 แบบ คือระบบจริง และเดโมสาธารณะที่ใช้ข้อมูลตัวอย่างในหน่วยความจำ', 'ส่งอัปเดตเข้าห้อง Discord ของกลุ่มผ่าน webhook โดยไม่ต้องมีเซิร์ฟเวอร์แยก']
      },
      shots: ['assets/shots/caravan-in.webp', 'assets/shots/caravan-in-m.webp', 'assets/shots/caravan.webp'],
      links: [{ en: 'Live demo', th: 'ดูเดโม', url: 'https://caravan-demo.koraphat-1182546.workers.dev/' }]
    },
    {
      id: 'aiexam', cv: { en: 'Timed online exams with autosave on every click and integrity logging for teachers.', th: 'ระบบสอบจับเวลา บันทึกคำตอบทุกครั้งที่กด และเก็บประวัติให้ครูตรวจย้อนหลัง' }, cat: 'edu', year: '2026',
      title: { en: 'Online Exam System', th: 'ระบบสอบออนไลน์' },
      kind: { en: 'Used for real exams at a vocational college', th: 'ใช้สอบจริงที่วิทยาลัยอาชีวะ' },
      summary: {
        en: 'Students join with their ID and a room code, then take a timed exam of about 30 multiple-choice and 2 written questions. Answers save on every click, so a dropped connection loses nothing.',
        th: 'นักเรียนเข้าสอบด้วยรหัสนักศึกษาและรหัสห้อง ทำข้อสอบแบบจับเวลา ปรนัยราว 30 ข้อและเขียนตอบ 2 ข้อ คำตอบบันทึกทุกครั้งที่กด เน็ตหลุดก็ไม่หาย'
      },
      role: { en: 'Solo — designed for my own classes', th: 'ทำคนเดียว ออกแบบใช้กับห้องที่ตัวเองสอน' },
      stack: ['Cloudflare Workers', 'Autosave', 'Session lock', 'Microsoft Clarity'],
      points: {
        en: ['Resuming on the same device picks up the same question set and saved answers.', 'Logs time, tab switches and copy/paste attempts so the teacher can review integrity afterwards — and tells students this up front.', 'Students look up their own results with their student ID.'],
        th: ['กลับเข้ามาสอบต่อในเครื่องเดิมได้ชุดข้อสอบเดิมและคำตอบที่บันทึกไว้', 'บันทึกเวลา การสลับแท็บ และการคัดลอก/วาง ให้ครูตรวจย้อนหลังได้ และแจ้งกติกานี้ให้นักเรียนรู้ก่อนเริ่มสอบ', 'นักเรียนดูผลสอบของตัวเองได้ด้วยรหัสนักศึกษา']
      },
      shots: ['assets/shots/aiexam.webp', 'assets/shots/aiexam-m.webp'],
      links: [{ en: 'Open site', th: 'เปิดเว็บ', url: 'https://aiexam.koraphat-lua.workers.dev/' }]
    },
    {
      id: 'learn', cv: { en: 'Pixel-art RPG (8 maps, 24 quests) and a Windows 11 installation simulator for class.', th: 'เกม RPG พิกเซล (8 แมพ 24 เควส) และห้องแล็บจำลองการติดตั้ง Windows 11' }, cat: 'edu', year: '2026',
      title: { en: 'Network Quest Academy & WinLab', th: 'Network Quest Academy และ WinLab' },
      kind: { en: 'Learning game + hands-on lab', th: 'เกมการเรียนรู้ + ห้องแล็บฝึกปฏิบัติ' },
      summary: {
        en: 'Two classroom tools. Network Quest is a pixel-art RPG where students walk a town, take quests and pass quizzes to unlock 8 maps. WinLab simulates a full Windows 11 installation so every student can practise partitioning without risking a real PC.',
        th: 'เครื่องมือในห้องเรียน 2 ชิ้น Network Quest เป็นเกม RPG ภาพพิกเซลที่ให้นักเรียนเดินในเมือง รับเควส และทำแบบทดสอบเพื่อปลดล็อก 8 แมพ ส่วน WinLab จำลองการติดตั้ง Windows 11 ทุกขั้นตอน ให้นักเรียนทุกคนฝึกแบ่งพาร์ทิชันได้โดยไม่เสี่ยงทำเครื่องจริงพัง'
      },
      role: { en: 'Solo — game design, pixel UI, lesson alignment', th: 'ทำคนเดียว ออกแบบเกม หน้าจอพิกเซล และเชื่อมกับแผนการสอน' },
      stack: ['HTML Canvas', 'JavaScript', 'Cloudflare Pages', 'Instructional design'],
      points: {
        en: ['8 maps, 24 quests and 8 exams covering computer-networking fundamentals.', 'WinLab walks through 6 steps with a worksheet beside the simulated installer.', 'Built so a whole class can play in the browser — no installs on school machines.'],
        th: ['มี 8 แมพ 24 เควส และ 8 ด่านสอบ ครอบคลุมพื้นฐานเครือข่ายคอมพิวเตอร์', 'WinLab มี 6 ขั้นตอน และมีใบงานวางคู่กับหน้าจอติดตั้งจำลอง', 'ทั้งห้องเล่นผ่านเบราว์เซอร์ได้เลย ไม่ต้องติดตั้งโปรแกรมในเครื่องของโรงเรียน']
      },
      shots: ['assets/shots/nqa.webp', 'assets/shots/winlab.webp', 'assets/shots/nqa-m.webp', 'assets/shots/winlab-m.webp'],
      links: [
        { en: 'Play Network Quest', th: 'เล่น Network Quest', url: 'https://network-quest-academy.pages.dev/' },
        { en: 'Open WinLab', th: 'เปิด WinLab', url: 'https://winlab.koraphat-1182546.workers.dev/' }
      ]
    },
    {
      id: 'orbit', cat: 'edu', year: '2026', cv: { en: 'Course hub: 5 subjects, 32 units, 81 self-checking activities, 51 media items.', th: 'ศูนย์การเรียนของห้องที่สอน 5 วิชา 32 หน่วย กิจกรรม 81 ชุด และคลังสื่อ 51 รายการ' },
      title: 'ORBIT Teaching Hub',
      kind: { en: 'Course hub for 5 vocational subjects', th: 'ศูนย์การเรียนออนไลน์ 5 วิชา' },
      summary: {
        en: 'One home for every class I teach: 5 subjects, 32 units with slides, 81 self-checking activities and a searchable library of 51 lessons, games, labs and worksheets. Students sign in with their student ID and land on this week’s lesson for their own room.',
        th: 'ศูนย์รวมทุกวิชาที่สอน 5 วิชา 32 หน่วยพร้อมสไลด์ กิจกรรมตรวจคำตอบ 81 ชุด และคลังสื่อ 51 รายการทั้งบทเรียน เกม แล็บ และใบงาน นักเรียนเข้าด้วยเลขนักศึกษา แล้วระบบพาไปบทเรียนสัปดาห์นี้ของห้องตัวเอง'
      },
      role: { en: 'Solo — information design, UI, and structuring content from my lesson plans', th: 'ทำคนเดียว ออกแบบโครงสร้างข้อมูล หน้าจอ และเรียบเรียงเนื้อหาจากแผนการสอน' },
      stack: ['JavaScript', 'Cloudflare Pages', 'Hash routing', 'localStorage', 'Accessibility'],
      points: {
        en: ['Follows the semester plan week by week, so each room sees exactly what to study now.', 'Activities check answers and explain why; students can retry after a wrong answer.', 'A visual bookshelf for browsing subjects, a large-text toggle, and a guest mode for parents and other teachers.', 'Library filters by subject and type, and marks items that are not available yet.', 'Currently a prototype: progress stays in the browser and no grades are collected.'],
        th: ['เดินตามแผนการสอนรายสัปดาห์ แต่ละห้องจึงเห็นว่าสัปดาห์นี้ต้องเรียนอะไร', 'กิจกรรมตรวจคำตอบพร้อมอธิบายเหตุผล ตอบผิดลองใหม่ได้', 'มีชั้นหนังสือสำหรับเลือกวิชา ปุ่มขยายตัวอักษร และโหมดผู้เยี่ยมชมสำหรับผู้ปกครองและครูท่านอื่น', 'คลังสื่อกรองตามวิชาและประเภทได้ และบอกสถานะรายการที่ยังเปิดไม่ได้', 'ตอนนี้เป็นต้นแบบ ความคืบหน้าเก็บในเบราว์เซอร์ และยังไม่เก็บคะแนน']
      },
      shots: ['assets/shots/orbit-shelf.webp', 'assets/shots/orbit-home.webp', 'assets/shots/orbit-m.webp', 'assets/shots/orbit-course.webp', 'assets/shots/orbit-media.webp'],
      links: [{ en: 'Open site', th: 'เปิดเว็บ', url: 'https://orbit-teaching-hub.pages.dev/' }]
    }
  ],

  gallery: [
    { src: 'assets/shots/2gether-icons.webp', en: 'Neon icon set — 2GETHER', th: 'ชุดไอคอน Neon ของ 2GETHER' },
    { src: 'assets/gallery/slide-network.webp', en: 'Course deck — Computer Networks', th: 'สไลด์วิชาเครือข่ายคอมพิวเตอร์' },
    { src: 'assets/gallery/slide-network-04.webp', en: 'Lesson slide layout', th: 'เลย์เอาต์สไลด์บทเรียน' },
    { src: 'assets/gallery/slide-digital.webp', en: 'Course deck — Digital Safety', th: 'สไลด์วิชาทักษะดิจิทัล' },
    { src: 'assets/gallery/illus-network.webp', en: 'Teaching illustration', th: 'ภาพประกอบการสอน' }
  ],

  timeline: [
    {
      when: { en: '2026 — now', th: '2569 — ปัจจุบัน' },
      title: { en: 'Student Teacher', th: 'ครูฝึกสอน' },
      org: { en: 'TTech vocational college', th: 'วิทยาลัยฐานเทคโนโลยี (TTech)' },
      points: {
        en: ['Teach spreadsheets, digital media, AI and computer networking.', 'Built Academic Grade Hub — grades, attendance and registration used by 230 students.', 'Built ORBIT, the exam system, Network Quest and WinLab for my classes.'],
        th: ['สอนโปรแกรมตารางคำนวณ การผลิตสื่อดิจิทัล AI และเครือข่ายคอมพิวเตอร์', 'พัฒนา Academic Grade Hub ระบบเกรด การเข้าเรียน และทะเบียน มีนักศึกษาใช้งาน 230 คน', 'สร้าง ORBIT Teaching Hub ระบบสอบ Network Quest และ WinLab ใช้กับห้องที่สอนเอง']
      }
    },
    {
      when: { en: '2024 · 3 months', th: '2567 · 3 เดือน' },
      title: { en: 'IoT / Smart Home Intern', th: 'นักศึกษาฝึกงาน IoT / Smart Home' },
      org: { en: 'TiDo', th: 'บริษัท TiDo' },
      points: {
        en: ['Built hardware and software that streams sensor data over MQTT to Grafana dashboards.', 'Automated LINE and Discord alerts with n8n.', 'Packaged the work into IoT kits sold as products.'],
        th: ['พัฒนาระบบ IoT ทั้งฮาร์ดแวร์และซอฟต์แวร์ ส่งข้อมูลเซนเซอร์ผ่าน MQTT ไปแสดงบน Grafana', 'ใช้ n8n ส่งแจ้งเตือนอัตโนมัติเข้า LINE และ Discord', 'ทำเป็นชุดโปรเจกต์ IoT สำหรับขาย']
      }
    },
    {
      when: { en: 'Graduating 2027', th: 'คาดว่าจบ 2570' },
      title: { en: 'B.S.Ind.Ed. Electrical Engineering (5-year)', th: 'ครุศาสตร์อุตสาหกรรมบัณฑิต วิศวกรรมไฟฟ้า (5 ปี)' },
      org: { en: 'King Mongkut’s University of Technology Thonburi (KMUTT)', th: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (มจธ.)' },
      points: {
        en: ['Electrical engineering and computer networking foundations.', 'TETET English: A2.'],
        th: ['พื้นฐานวิศวกรรมไฟฟ้าและเครือข่ายคอมพิวเตอร์', 'ผลสอบภาษาอังกฤษ TETET ระดับ A2']
      }
    }
  ],

  ui: {
    nav_work: { en: 'Work', th: 'ผลงาน' },
    nav_about: { en: 'About', th: 'เกี่ยวกับ' },
    nav_exp: { en: 'Experience', th: 'ประสบการณ์' },
    nav_contact: { en: 'Contact', th: 'ติดต่อ' },
    download: { en: 'Download résumé', th: 'ดาวน์โหลดเรซูเม่' },
    email_me: { en: 'Email me', th: 'ส่งอีเมล' },
    copy: { en: 'Copy email', th: 'คัดลอกอีเมล' },
    copied: { en: 'Copied', th: 'คัดลอกแล้ว' },
    see_work: { en: 'See selected work', th: 'ดูผลงาน' },
    h_about: { en: 'About', th: 'เกี่ยวกับผม' },
    h_skills: { en: 'Skills', th: 'ทักษะ' },
    h_work: { en: 'Selected work', th: 'ผลงานที่เลือกมา' },
    h_gallery: { en: 'Design & teaching media', th: 'งานออกแบบและสื่อการสอน' },
    h_exp: { en: 'Experience & education', th: 'ประสบการณ์และการศึกษา' },
    h_contact: { en: 'Let’s work together', th: 'มาทำงานด้วยกัน' },
    contact_sub: { en: 'Open to full-time roles. Email is the best way to reach me.', th: 'พร้อมรับงานประจำ ติดต่อทางอีเมลได้สะดวกที่สุด' },
    open_case: { en: 'View case study', th: 'ดูรายละเอียด' },
    my_role: { en: 'My role', th: 'หน้าที่ของผม' },
    highlights: { en: 'Highlights', th: 'จุดเด่น' },
    close: { en: 'Close', th: 'ปิด' },
    theme: { en: 'Toggle dark mode', th: 'สลับโหมดมืด' },
    lang: { en: 'ภาษาไทย', th: 'English' }
  }
};
