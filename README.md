# Portfolio — กรภัทร์ หลวงเทพ

เว็บหน้าเดียว เนื้อหาทั้งหมดอยู่ใน content.js

- `index.html` แบบมินิมอล editorial (ค่าเริ่มต้นเป็นโหมดสว่าง)

## แก้เนื้อหา
แก้ที่ `content.js` ไฟล์เดียว ทั้งข้อความภาษาไทย/อังกฤษ ผลงาน ทักษะ และไทม์ไลน์
รูปผลงานอยู่ใน `assets/shots/` รูปแกลเลอรีอยู่ใน `assets/gallery/`

## ขึ้น GitHub Pages
1. สร้าง repo ชื่อ `<ชื่อผู้ใช้>.github.io` แล้วอัปโหลดทุกไฟล์ในโฟลเดอร์นี้
2. Settings → Pages → Source: `main` / root
3. รอ 1–2 นาที แล้วเปิด `https://<ชื่อผู้ใช้>.github.io`

## เรซูเม่ PDF
`resume.html` เป็นต้นฉบับของ PDF และดึงข้อมูลจาก `content.js` เหมือนหน้าเว็บ
เปิด `resume.html` (อังกฤษ) หรือ `resume.html?lang=th` (ไทย) แล้วสั่งพิมพ์ → Save as PDF ขนาด A4 ไม่มีขอบ
จากนั้นบันทึกทับ `assets/Koraphat_Luangthep_Resume_EN.pdf` / `_TH.pdf` ปุ่มดาวน์โหลดบนเว็บจะเลือกไฟล์ตามภาษาที่เปิดอยู่
