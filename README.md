# ยูเอ็กซ์ยูไอ Pages (`uxui-pages`)

หน้า **Reading Page** แนว Editorial ที่ออกแบบและพัฒนาตามแนวคิดจาก **4 สกิลฟรีบน GitHub (ดาวเกินแสน)** ตามคลิปวิดีโอของช่อง Readme 1st TH

## 4 สกิลที่นำมาประยุกต์ใช้

| สกิล | Repository | ดาว (ณ 26 ธ.ค. 2026) | บทบาทในโปรเจกต์นี้ |
| --- | --- | ---: | --- |
| **UI UX Pro Max** | [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 172,409 | รัน `search.py --design-system` สร้างระบบสี ฟอนต์ และเลย์เอาต์ (ดู `DESIGN_SYSTEM.md`) |
| **gstack** | [`garrytan/gstack`](https://github.com/garrytan/gstack) | 145,866 | ใส่ข้อควรระวังเชิงวิพากษ์ และเปิดเบราว์เซอร์จริงตรวจ QA ก่อนส่งงาน |
| **agent-skills** | [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills) | 126,823 | คุมขั้นตอน Spec → Design → Build → Verify → Ship (ดู `SPEC.md`) |
| **Archify** | [`tt-a1i/archify`](https://github.com/tt-a1i/archify) | 114,270 | แผนภาพ **4-Skill Delivery Pipeline** แบบ SVG ที่คลิกดูรายละเอียดได้จริง |

## ฟีเจอร์ของหน้า Reading Page
- **3 โหมดการอ่าน:** กระดาษอุ่น (`Warm`), สว่าง (`Light`), กลางคืน (`Dark`) พร้อมจำค่าไว้ใน `localStorage`
- **ปรับขนาดตัวอักษร:** เล็ก (`A-`), ปกติ (`A`), ใหญ่ (`A+`) บนความกว้างบรรทัดอ่านสบาย `66ch`
- **สารบัญอัจฉริยะ (Sticky TOC):** ไฮไลต์หัวข้อที่กำลังอ่านอัตโนมัติ พร้อมแถบเปอร์เซ็นต์ความคืบหน้า
- **แผนภาพเชิงโต้ตอบ:** คลิกหรือกด Enter บนแต่ละขั้นตอนเพื่อดูรายละเอียด Repository และตัวอย่างการใช้งานจริง
- **ปุ่มบันทึกไว้อ่านภายหลัง** และ **เช็กลิสต์ QA** ที่จำสถานะได้
- **Responsive Design:** รองรับตั้งแต่ 375px, 768px, 1024px ไปจนถึง 1440px

## โครงสร้างไฟล์
```text
uxui-pages/
├── index.html          # โครงสร้างหน้า Reading Page (Semantic HTML5)
├── styles.css          # Design System Tokens & Editorial Swiss CSS
├── app.js              # Reader controls, TOC scroll-spy, interactive diagram
├── assets/
│   └── hero-reading.jpg
├── SPEC.md             # สเปกและ acceptance criteria (agent-skills)
├── DESIGN_SYSTEM.md    # ระบบสี/ฟอนต์จาก UI UX Pro Max
└── README.md
```

## วิธีเปิดใช้งานในเครื่อง
เปิดไฟล์ `index.html` หรือรันเซิร์ฟเวอร์ทดสอบ:
```bash
python3 -m http.server 8080
```
แล้วเปิด `http://localhost:8080`
