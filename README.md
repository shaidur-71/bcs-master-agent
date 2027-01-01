<div align="center">

# বিসিএস মাস্টার এজেন্ট — BCS & PSC Master Agent

**Offline-first desktop & web preparation workbench for Bangladesh's BCS Preliminary (`200`), BCS Written (`900`), and PSC / government non-technical exams.**

Built with pure Python standard library, local SQLite persistence, bundled offline Bengali/English webfonts, and a broadsheet-inspired editorial interface tailored for university students balancing classes, CTs, and labs.

<p>
  <img alt="Python 3.9+" src="https://img.shields.io/badge/Python-3.9%2B%20Stdlib-1d4e78?style=flat-square" />
  <img alt="Offline First" src="https://img.shields.io/badge/Mode-Offline--First-19683f?style=flat-square" />
  <img alt="Marks" src="https://img.shields.io/badge/Syllabus-200%20Preli%20%2B%20900%20Written-b81d2b?style=flat-square" />
  <img alt="Database" src="https://img.shields.io/badge/Storage-Local%20SQLite-12151a?style=flat-square" />
</p>

<img src="docs/assets/demo.gif" alt="BCS & PSC Master Agent interactive walkthrough" width="900" />

</div>

---

## Credits

<div align="center">
<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://github.com/shaidur-71">
        <img src="https://github.com/shaidur-71.png?size=160" width="96" height="96" alt="shaidur-71" />
      </a>
      <br />
      <strong>shaidur-71</strong>
      <br />
      <sub>Original Developer &amp; Maker</sub>
      <br /><br />
      <sub>Created the core BCS &amp; PSC Master Agent backend, SQLite engine, AI mentor analytics, RSS intel sync, 6-week micro-curriculum, MCQ bank, Written Lab, and desktop launchers.</sub>
    </td>
    <td align="center" width="50%">
      <a href="https://github.com/Washibro">
        <img src="https://github.com/Washibro.png?size=160" width="96" height="96" alt="Washibro" />
      </a>
      <br />
      <strong>Washibro</strong>
      <br />
      <sub>UI/UX Redesign, Broadsheet Theme &amp; Polish</sub>
      <br /><br />
      <sub>Redesigned the frontend into a Bangla broadsheet layout with bundled offline Bengali serif typography, custom open-book logo, interactive 3D bookshelf intro, score trend chart, global search modal, keyboard shortcuts, print mode, custom CRUD edit/delete, <code>.gitignore</code> hardening, Python 3.9 compatibility, and macOS notification/launcher support.</sub>
    </td>
  </tr>
</table>
</div>

---

## Why This Exists & Real Use Cases

Preparing for BCS alongside university coursework usually breaks down because standard guides dump massive chapters at once and scattered PDFs offer no feedback loop. **BCS & PSC Master Agent** turns preparation into small, measurable daily sessions that adapt to your weekly academic load.

| Use Case | How You Use It |
|---|---|
| **Regular University Week (`90 min/day`)** | Study all micro-parts scheduled for the day across multiple subjects, then take the `-0.50` negative-marking Daily Micro-Exam. |
| **CT / Lab Week (`45 min/day`)** | Switch the Schedule Mode dropdown to **CT / Lab Week** — the front page automatically filters down to **Most Important** (`অতি গুরুত্বপূর্ণ`) items only. |
| **Semester Final Week (`20 min/day`)** | Switch to **Semester Final** mode to keep your study streak alive with just 1 high-yield item per day and zero burnout. |
| **Friday / Saturday Weekly Recap** | Receive an automatic weekly reminder, take the shuffled Weekly Exam, and clear everything sitting inside the **Mistake Notebook**. |
| **Written Exam Practice (`900 Marks`)** | Write answers on paper, snap a photo (`JPG`/`PNG`/`WEBP`), and grade them with your own Gemini API key, a 1-click chat prompt export, or the offline rubric checklist. |
| **Offline Commute / Power-Cut Study** | Runs completely on `127.0.0.1` with bundled local `.woff2` fonts (`Noto Serif Bengali`, `Hind Siliguri`, `IBM Plex Mono`) — zero internet required once cloned. |
| **PSC Non-Cadre & Govt Job Exams** | Track syllabus overlap across non-technical govt job exams via the Blueprint & Overlap map. |

---

## Screenshots

### Interactive 3D Bookshelf Entry & Direct Subject Launcher
A full-viewport (`100vw × 100dvh`) wooden shelf displaying all **10 Preliminary subjects = 200 marks** (`5` left + center crimson hardcover + `5` right). Hover or click any spine to inspect its marks and topics, launch a targeted quiz directly, or open the crimson hardcover to reveal a 4-leaf cascading title page and table of contents.

| Initial Shelf (10 Subjects = 200 Marks) | Subject Selected + Direct Quiz Button |
|---|---|
| ![Interactive 3D bookshelf intro](docs/assets/bookshelf-intro.png) | ![Bookshelf spine selected with quiz button](docs/assets/bookshelf-selected.png) |

---

### Broadsheet Front Page — Light & Dark Modes
Inspired by classic Bangla broadsheet newspapers: utility top bar, custom open-book + dawn-sun logo masthead, sticky horizontal navigation band, 3-column front page (quick-launch buttons & rules, lead readiness story with `120` cut-off bullet gauge, today's micro-lessons), 4-column stats ribbon, 10-subject index (`সিলেবাস` + `কুইজ দিন`), Exam Score Trend SVG chart, and full editorial footer.

| Alabaster Newsprint (Light Default) | Midnight Press (Dark Mode) |
|---|---|
| ![Broadsheet dashboard light mode](docs/assets/dashboard-light.png) | ![Broadsheet dashboard dark mode](docs/assets/dashboard-dark.png) |

---

### Global Search, 6-Day Study Engine, Exam Center & Written Lab

| Global Search Modal (`/` Shortcut) | 6-Day Micro-Study Engine |
|---|---|
| ![Global search modal results for সমাস](docs/assets/global-search.png) | ![6-Day micro-study engine view](docs/assets/study-engine.png) |

| Exam Center (`-0.50` Negative Marking) | Active Daily Exam (`1–4`, `J/K`, Print Mode) |
|---|---|
| ![Exam center overview](docs/assets/exam-center.png) | ![Active daily exam with keyboard shortcuts](docs/assets/daily-exam.png) |

#### Written Lab (`900 Marks` + Photo Evaluator)

![Written lab with photo upload and rubric](docs/assets/written-lab.png)

---

## Core Features

1. **Interactive 3D Bookshelf Loader (`100vw × 100dvh`)**
   - Displays all 10 BCS Preliminary subjects with marks totaling `200`.
   - Real loading progress bar synced to `/api/bootstrap`.
   - Direct subject quiz shortcut, 4-leaf animated hardcover opening, `Esc` / skip button, and replay button in both header (`শেল্ফ`) and footer (`বইয়ের শেল্ফ আবার দেখুন`).
2. **Broadsheet Dashboard & 200-Mark Readiness Gauge**
   - Live readiness projection (`/200`) plotted against the `120` cut-off marker and `130+` safe zone.
   - Balanced 3-column layout with quick-launch buttons, active reminders, exam rules summary, priority actions, and today's micro-lessons.
   - **Exam Score Trend SVG Chart** plotting net score percentages against the dashed `৬০% (১২০/২০০)` cut-off line.
3. **6-Day Micro-Study Engine**
   - Splits large topics (e.g., সমাস, Verb & Tense, শতকরা, সংবিধান, জাতিসংঘ) into manageable daily parts across **6 weeks (`36` days, `174` study items)** with book references, notes, exam tricks, and completion tracking.
4. **Full Syllabus Tracker (`200 + 900`)**
   - Covers all **10 Preliminary subjects (`72` official topics)** and **6 Written papers (`24` modules)** with accessible checkboxes and per-subject progress bars.
5. **Exam Center (`-0.50` Negative Marking)**
   - **142+ MCQs** with explanations for **all 4 options (`ক, খ, গ, ঘ`)**, why the right answer is correct, and memory tricks.
   - Supports **Daily Micro-Exams**, **Friday/Saturday Weekly Exams**, **Monthly Mega Mocks**, **Agent Recovery Quizzes**, and **subject/importance filters**.
   - Toggleable **ইনস্ট্যান্ট চেক (Instant Check)** mode for immediate 4-option feedback vs. standard post-submit review.
   - **Full CRUD** to add, edit, and delete your own custom MCQs.
   - **Print-ready stylesheet (`@media print`)** for clean paper mock tests and mistake sheets.
6. **Written Lab (`900 Marks`) & Handwritten Photo Evaluator**
   - **18 high-yield Written prompts** with grading rubrics and model answers, plus custom question input.
   - Upload handwritten photos (`JPG`/`PNG`/`WEBP`) and/or typed text and evaluate via:
     1. **Gemini API** (with your own API key saved locally in Settings)
     2. **Free Chat Prompt Export** (1-click examiner prompt + local image path)
     3. **Offline Rubric & Self-Score Check**
   - Save examiner feedback directly to Personal Short Notes or delete old submissions.
7. **Global Search (`খুঁজুন` / `/`)**
   - Instant client-side search across all MCQs, micro-study items, syllabus topics, book recommendations, and memory tricks, with one-click jumps directly into the matching lesson, quiz, or syllabus section.
8. **AI Mentor & Daily Online Intel Sync**
   - Readiness score, streak days, weak-subject detection, accuracy tracking, and mistake notebook clearing.
   - Native desktop notifications on **macOS** (`osascript`) and **Windows** (`PowerShell`).
   - Optional Google News RSS sync for BCS/BPSC updates, current affairs, and govt job circulars, plus custom RSS feed management.
9. **Book Hub, Blueprint & Tricks Vault**
   - Exam blueprint, question-maker trap analysis, PSC overlap map, **8** recommended books with chapter progress bars, **8** memory tricks, personal notes, and **full edit/delete CRUD** for custom books and custom tricks/strategies.
10. **Strict Responsive CSS & Offline Typography**
    - Bundled offline webfonts (`Noto Serif Bengali`, `Hind Siliguri`, `IBM Plex Mono`) in `web/fonts/` (`991 KB` total) — zero external CDN dependency.
    - Verified WCAG AA contrast (`≥ 4.5:1`) across both Light and Dark themes.
    - Unit discipline: `rem` for typography/spacing/layout, `%` for fluid widths, `vw`/`dvh` for overlays/drawers, `em` for internal button/badge/input padding, and `px` strictly for borders, focus rings, fine radii, and shadows.

---

## Keyboard Shortcuts

| Key | Context | Action |
|---|---|---|
| `Enter` / `Space` | Bookshelf intro | Open the crimson hardcover book |
| `/` | Anywhere (outside inputs) | Open Global Search modal |
| `1` – `4` | Active exam | Select options `ক` – `ঘ` for the focused question |
| `J` / `ArrowDown` | Active exam | Move focus to the next question |
| `K` / `ArrowUp` | Active exam | Move focus to the previous question |
| `Esc` | Global | Close search modal, shelf intro, or mobile nav drawer |

---

## Syllabus Marks Breakdown

### Preliminary (`200 Marks`)

| Subject | Marks |
|---|---:|
| বাংলা ভাষা ও সাহিত্য | 30 |
| English Language & Literature | 30 |
| বাংলাদেশ বিষয়াবলি | 25 |
| আন্তর্জাতিক বিষয়াবলি | 25 |
| গাণিতিক যুক্তি | 20 |
| সাধারণ বিজ্ঞান | 15 |
| কম্পিউটার ও তথ্যপ্রযুক্তি | 15 |
| মানসিক দক্ষতা | 15 |
| নৈতিকতা, মূল্যবোধ ও সুশাসন | 15 |
| ভূগোল, পরিবেশ ও দুর্যোগ ব্যবস্থাপনা | 10 |

### Written (`900 Marks` — General Cadre Foundation)
Covers **6 papers (`24` modules)** tracked inside `Full Syllabus` (`বাংলা`, `English`, `বাংলাদেশ বিষয়াবলি`, `আন্তর্জাতিক বিষয়াবলি`, `গাণিতিক যুক্তি`, and `সাধারণ বিজ্ঞান ও প্রযুক্তি`).

---

## Quick Start

**Requirements:** Python **3.9+** (standard library only — **no `pip install` needed**).

```bash
git clone https://github.com/shaidur-71/bcs-master-agent.git
cd bcs-master-agent
```

### Run in Browser (macOS / Linux / Windows)
```bash
python3 app.py
```
Then open **`http://127.0.0.1:8765`**.

### Run as Standalone Desktop Window
- **macOS / Linux / Windows (Chrome, Edge, or Brave):**
  ```bash
  python3 launcher.py
  ```
- **Windows shortcut:** Double-click **`Launch_BCS_Master.vbs`** or **`Launch_BCS_Master.bat`**.

> **Fresh clone?** `bcs_master.db` and `written_submissions/` are generated automatically on first launch (`init_db()` seeds default settings, RSS feeds, and starter intel). None of the gitignored files are required to run the app.

---

## Project Structure

```text
bcs-master-agent/
├── app.py                   # Local HTTP server (127.0.0.1), SQLite schema, MCQ/Written/CRUD APIs
├── agent_engine.py          # Readiness score, weak-subject rules, RSS sync, macOS/Windows notifications
├── launcher.py              # Cross-platform standalone app-window launcher
├── Launch_BCS_Master.bat    # Windows batch launcher
├── Launch_BCS_Master.vbs    # Windows silent launcher
├── data/
│   ├── curriculum.py        # 6-week, 36-day, 174-item micro-study plan
│   ├── full_syllabus.py     # 10 Preli subjects (72 topics) + 6 Written papers (24 modules)
│   ├── patterns_and_books.py# Blueprint, trap analyzer, 8 books, 8 tricks, schedule modes
│   ├── questions_part1–4.py # 142 MCQs with 4-option explanations & tricks
│   └── written_questions.py # 18 Written prompts with grading rubrics & model answers
├── web/
│   ├── index.html           # Broadsheet shell, 3D bookshelf, search modal, header & footer
│   ├── styles.css           # Light/dark tokens, strict rem/em/vw/dvh/px system, @media print
│   ├── app.js               # SPA views, shelf controller, search, SVG chart, shortcuts, CRUD
│   ├── fonts.css            # Local @font-face declarations
│   └── fonts/               # Bundled offline .woff2 subsets (Noto Serif Bengali, Hind Siliguri, IBM Plex Mono)
└── docs/
    └── assets/              # README demo GIF & screenshots
```

---

## Privacy & Security

- Runs strictly on **`127.0.0.1`** (localhost only) by default.
- `.gitignore` excludes personal data and local artifacts: `bcs_master.db` (`-journal`, `-wal`, `-shm`), `written_submissions/`, `.desktop_profile/`, `.env*`, logs, `__pycache__/`, OS/editor files, and `.agents/`.
- **Important:** The backend has no user authentication because it is designed as a single-user local desktop app. Do **not** expose port `8765` publicly with saved API keys or personal notes unless you add authentication and mask `gemini_api_key` in `/api/bootstrap`.
