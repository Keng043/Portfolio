# Kong's Portfolio

Personal portfolio of Kongkiat, a Computer Science student at Maejo University. The site presents software projects, Computer Vision experiments, IoT innovations, national awards, and current learning interests.

## What is inside

- An interactive home page with a project overview and profile
- Project pages with background, approach, technologies, and results
- Recognition pages for two health promotion innovation awards
- A learning roadmap and contact links
- Visitor statistics powered by Supabase when configured

## Selected projects

| Project | Focus |
| --- | --- |
| [OrgSpace](./src/data/projectDetails.ts) | Frontend for an internal HR web application |
| Smart SOS Hub | Emergency information and AI-assisted web application |
| Smart Attendance | Face recognition, OpenCV, and attendance tracking |
| Touchless Docker Dashboard | Computer Vision and hand gesture interaction |
| Smart Security Command Center | Face recognition and room entry records |
| CSMJU2030 | Project leadership and coordination for a university information system |
| Wireless Helmet Signal Light | Wireless helmet signals and IoT safety prototype |
| Helmet Safe Your Life | Sensor-based helmet safety prototype |

## Technology

Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis, and Supabase.

## Run locally

Install a current Node.js release compatible with Next.js 16, then run the following from the project folder.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000).

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd start
```

## Optional visitor statistics

To enable the visitor counter, create a `.env.local` file with the following values from your Supabase project.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-server-side-key
```

The server expects the `register_visitor` and `get_visitor_stats` database functions. Keep the service role key on the server and out of Git. Without configuration, the statistics service is unavailable and the rest of the site can still be explored.

## Project content

Edit `src/data/projectDetails.ts` to update project descriptions and `src/data/nodes.ts` to adjust the home page project map. Project images are stored under `public/projects/`.

## Contact

[GitHub profile](https://github.com/Keng043) · [Email](mailto:kengkiat4331@gmail.com)
