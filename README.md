# Kong's Portfolio

Personal portfolio of Kongkiat, a Computer Science student at Maejo University. The site presents software projects, Computer Vision experiments, IoT innovations, national awards, and current learning interests.

## What is inside

- An interactive home page with a project overview and profile
- Project pages with background, approach, technologies, and results
- Recognition pages for two health promotion innovation awards
- A learning roadmap and contact links

## Selected projects

| Project | Focus |
| --- | --- |
| [OrgSpace](./src/data/projectDetails.ts) | Frontend for an internal HR web application |
| Smart SOS Hub | Emergency information and AI-assisted web application |
| Smart Attendance | Face recognition, OpenCV, and attendance tracking |
| PROJECT GHOST | Computer Vision and hand gesture launcher prototype |
| Smart Security Command Center | Face recognition and room entry records |
| CSMJU2030 | Project leadership and coordination for a university information system |
| Wireless Helmet Signal Light | Wireless helmet signals and IoT safety prototype |
| Helmet Safe Your Life | Sensor-based helmet safety prototype |

## Technology

Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis, and Supabase.

## เริ่มใช้งาน

ใช้ Node.js 22.18 ขึ้นไป แล้วเปิด PowerShell ในโฟลเดอร์โครงการ

```powershell
npm.cmd ci
npm.cmd run dev
```

เปิด http://localhost:3000

## ตรวจสอบและสร้างเว็บ

```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run smoke
npm.cmd start
```

`check` ตรวจ ESLint, TypeScript, ความสอดคล้องของข้อมูลผลงาน และการตรวจสอบข้อมูลผู้ชมเบื้องต้น `smoke` เปิดเว็บที่ build แล้วชั่วคราวเพื่อตรวจหน้าเว็บและ API GitHub Actions จะตรวจและสร้างเว็บเมื่อมี push ไป main หรือเปิด pull request

## แก้ไขผลงาน

- `src/data/projectDetails.ts` เป็นข้อมูลหลักของหน้าผลงาน รวมถึงชื่อ คำอธิบาย บทบาท และรูป
- `src/data/nodes.ts` กำหนดลำดับผลงานเด่น ตำแหน่งจุดบนแผนภาพ และเส้นเชื่อม
- `src/app/projects/[slug]/page.tsx` แสดงหน้ารายละเอียด
- `public/projects/` เก็บรูปประกอบ

เพิ่มข้อมูลใน `PROJECT_DETAILS` แล้วเพิ่ม slug ใน `FEATURED_PROJECT_IDS` หากต้องการแสดงบนหน้าแรก จากนั้นรัน `npm.cmd run content:check`

## ตั้งค่าการเผยแพร่

คัดลอก `.env.example` เป็น `.env.local` และตั้งค่าเอง

- `SITE_URL` เป็น URL หลักของเว็บไซต์ เช่น `https://portfolio.example` ตั้งค่าก่อน build เพื่อสร้าง canonical, sitemap และลิงก์ใน robots.txt หากไม่ตั้งค่า sitemap จะไม่มี URL
- `NEXT_PUBLIC_SUPABASE_URL` และ `SUPABASE_SERVICE_ROLE_KEY` ใช้กับสถิติผู้ชม เก็บ service role key ฝั่งเซิร์ฟเวอร์เท่านั้น
- `VISITOR_TRUST_PROXY=true` ใช้ได้เมื่อ proxy เขียนทับ `X-Forwarded-For` จากผู้ใช้แล้ว

Supabase ต้องมี RPC `register_visitor` ที่รับ `p_session_id` และนับ session ซ้ำได้อย่างปลอดภัย รวมถึง `get_visitor_stats` ที่คืน `online_visitors` และ `total_visits` ระบบจะแสดง STATS OFFLINE เมื่อบริการไม่พร้อม

ตัวจำกัดคำขอในแอปทำงานแยกตาม process ควรตั้ง rate limit ที่ edge หรือ proxy เพิ่มเติมเมื่อเผยแพร่หลาย instance และตรวจ RPC กับฐานข้อมูลจริงก่อนเปิดใช้สถิติ

ห้าม commit ไฟล์ที่มี secret จริง

## Contact

[GitHub profile](https://github.com/Keng043) · [Email](mailto:kengkiat4331@gmail.com)
