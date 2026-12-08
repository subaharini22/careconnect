# 🤝 CareConnect – Community Support & Resource Sharing

> **Together, We Make Communities Stronger.**

**HackXpress 2026 · Theme: WebXpress** · Organised by Tech Club, Rathinam Deemed to be University – Sunstone

🔗 **Live demo:** `https://<your-github-subaharini>.github.io/careconnect/`
📦 **Repository:** `https://github.com/<your-github-username>/careconnect`

---

## 📌 Problem Statement
In every neighbourhood, some families need food, clothes, books or medicines while others have surplus items they would happily share. There is no simple, local way to connect the two, so help is delayed and resources go unused.

## 🎯 Objectives
- Connect people who need help with neighbours who can give it
- Match requests and offered resources automatically by category, area and urgency
- Build a volunteer network to support delivery and community drives
- Encourage participation through points, levels and rewards
- Provide a clean, responsive, easy-to-use web portal

## ✨ Features
| Feature | Description |
|---|---|
| **Login / Register** | Simple demo authentication, session kept in the browser |
| **Dashboard** | Live stats, community-activity chart (7 / 30 / 90 days) and impact summary |
| **Help Requests** | Post, browse, search and filter requests by category, status and area |
| **Offer Resources** | Publish items (food, clothes, books, medicines, education supplies) |
| **Smart Matches** | Matching engine scores each request–resource pair (category, location, urgency) and shows a match % |
| **One-click Connect** | Connecting a pair triggers a celebratory "It's a Match" flow |
| **Volunteer Network** | Browse volunteers by skills, availability and area; join as a volunteer; send messages |
| **Rewards & Levels** | Earn points, unlock badges, climb levels (Helper → Supporter → Champion → Legend), redeem deals |
| **Reviews** | Rate exchanges after completion |
| **Notifications** | Bell with unread count and "mark all read" |
| **Responsive UI** | Works on desktop, tablet and mobile (collapsible sidebar) |
| **Settings** | Notification toggle and reset to sample data |

## 🛠️ Technologies Used
- **HTML5** – page structure
- **CSS3** – custom design system, responsive layout, animations
- **JavaScript (ES6)** – application logic, router, matching engine, SVG charts
- **localStorage** – browser data layer (`js/db.js`), swappable for REST / Firebase
- **GitHub Pages** – hosting
- No frameworks, no build step, no paid APIs

## 📁 Project Structure
```
careconnect/
├── index.html        # Layout shell, login, modals
├── css/
│   └── styles.css    # Design system and responsive styles
├── js/
│   ├── config.js     # Categories, areas, colours, icons, nav pages
│   ├── db.js         # localStorage data layer (sample seed data)
│   └── app.js        # Matching engine, pages, router, actions, rewards
├── README.md
├── .gitignore
└── .nojekyll
```

## 🚀 How to Run
**Option 1 – Just open it:** download or clone the repo and double-click `index.html`.

**Option 2 – VS Code Live Server (recommended):**
1. Open the folder in VS Code
2. Install the **Live Server** extension
3. Right-click `index.html` → *Open with Live Server*

**Demo login:** any email and password (pre-filled: `demo@careconnect.app` / `demo1234`).
Use **Settings → Reset** to restore the sample data.

## 🔮 Future Scope
- Shared backend (Firebase / Node + database) for real multi-user data
- Real authentication and verified profiles
- Map view and live GPS-based matching
- SMS / email / WhatsApp notifications
- Admin dashboard for NGOs

## 👥 Team
| Name | Role |
|---|---|
| _Member 1_ | _e.g. Team lead / Presentation_ |
| _Member 2_ | _e.g. Frontend_ |
| _Member 3_ | _e.g. JavaScript logic_ |
| _Member 4_ | _e.g. UI/UX design_ |
| _Member 5_ | _e.g. Testing_ |
| _Member 6_ | _e.g. Documentation & deployment_ |

---
*Built in 12 hours for HackXpress 2026.*
