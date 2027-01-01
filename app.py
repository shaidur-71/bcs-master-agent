import base64
import datetime
import gzip
import json
import mimetypes
import os
import re
import shutil
import sqlite3
import threading
import time
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs, unquote
from pathlib import Path
from typing import Optional

BASE_DIR = Path(__file__).resolve().parent
WEB_DIR = BASE_DIR / "web"


def resolve_writable_data_dir() -> Path:
    """Use BASE_DIR when writable; fallback cleanly to %LOCALAPPDATA%\\BCS_Prep_Master if read-only."""
    try:
        test_file = BASE_DIR / ".write_test"
        with open(test_file, "w", encoding="utf-8") as f:
            f.write("ok")
        test_file.unlink()
        local_db = BASE_DIR / "bcs_master.db"
        if local_db.exists() and not os.access(local_db, os.W_OK):
            raise PermissionError("DB read-only")
        return BASE_DIR
    except Exception:
        data_dir = Path(os.environ.get("LOCALAPPDATA", Path.home() / "AppData" / "Local")) / "BCS_Prep_Master"
        data_dir.mkdir(parents=True, exist_ok=True)
        target_db = data_dir / "bcs_master.db"
        src_db = BASE_DIR / "bcs_master.db"
        if not target_db.exists() and src_db.exists():
            try:
                shutil.copy2(src_db, target_db)
            except Exception:
                pass
        return data_dir


DATA_DIR = resolve_writable_data_dir()
DB_PATH = DATA_DIR / "bcs_master.db"
WRITTEN_UPLOAD_DIR = DATA_DIR / "written_submissions"
WRITTEN_UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

from data.patterns_and_books import (
    EXAM_BLUEPRINT,
    PATTERN_ANALYSIS,
    BOOK_RECOMMENDATIONS,
    TRICKS_VAULT,
    WRITTEN_BLUEPRINT,
    STUDENT_STRATEGIES,
)
from data.curriculum import CURRICULUM_WEEKS
from data.full_syllabus import FULL_PRELI_SYLLABUS, FULL_WRITTEN_SYLLABUS
from data.questions_part1 import QUESTIONS_PART1
from data.questions_part2 import QUESTIONS_PART2
from data.questions_part3 import QUESTIONS_PART3
from data.questions_part4 import QUESTIONS_PART4
from data.written_questions import WRITTEN_QUESTIONS
from agent_engine import (
    DEFAULT_FEEDS,
    SEED_INTEL,
    compute_agent_report,
    normalize_subject,
    send_windows_notification,
    sync_online_intel,
)

ALL_QUESTIONS = QUESTIONS_PART1 + QUESTIONS_PART2 + QUESTIONS_PART3 + QUESTIONS_PART4


def get_conn():
    conn = sqlite3.connect(DB_PATH, timeout=15)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_conn()
    cur = conn.cursor()

    cur.execute("""
        CREATE TABLE IF NOT EXISTS daily_progress (
            task_key TEXT PRIMARY KEY,
            completed INTEGER NOT NULL DEFAULT 0,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS syllabus_progress (
            topic_id TEXT PRIMARY KEY,
            completed INTEGER NOT NULL DEFAULT 0,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS study_activity_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            activity_date TEXT NOT NULL,
            subject TEXT NOT NULL,
            action_type TEXT NOT NULL,
            ref_id TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS book_progress (
            book_id TEXT PRIMARY KEY,
            completed_chapters INTEGER NOT NULL DEFAULT 0,
            notes TEXT DEFAULT '',
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS custom_books (
            id TEXT PRIMARY KEY,
            subject TEXT NOT NULL,
            book_name TEXT NOT NULL,
            publisher TEXT NOT NULL,
            total_chapters INTEGER NOT NULL DEFAULT 15,
            why_use TEXT NOT NULL,
            how_to_read TEXT NOT NULL,
            alternatives TEXT DEFAULT ''
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS custom_strategies (
            id TEXT PRIMARY KEY,
            subject TEXT NOT NULL,
            title TEXT NOT NULL,
            trick TEXT NOT NULL,
            detail TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS exam_attempts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            exam_type TEXT NOT NULL,
            exam_title TEXT NOT NULL,
            week_num INTEGER,
            day_num INTEGER,
            total_questions INTEGER NOT NULL,
            correct_count INTEGER NOT NULL,
            wrong_count INTEGER NOT NULL,
            skipped_count INTEGER NOT NULL,
            net_score REAL NOT NULL,
            max_score REAL NOT NULL,
            duration_seconds INTEGER DEFAULT 0,
            answers_json TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS wrong_questions (
            question_id TEXT PRIMARY KEY,
            wrong_count INTEGER NOT NULL DEFAULT 1,
            mastered INTEGER NOT NULL DEFAULT 0,
            last_wrong_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS user_notes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            subject TEXT NOT NULL,
            content TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS custom_questions (
            id TEXT PRIMARY KEY,
            week INTEGER NOT NULL,
            day INTEGER NOT NULL,
            subject TEXT NOT NULL,
            topic TEXT NOT NULL,
            importance TEXT NOT NULL,
            source TEXT NOT NULL,
            question TEXT NOT NULL,
            options_json TEXT NOT NULL,
            correct_index INTEGER NOT NULL,
            correct_reason TEXT NOT NULL,
            option_notes_json TEXT NOT NULL,
            trick TEXT DEFAULT '',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS online_intel (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            source TEXT NOT NULL,
            category TEXT NOT NULL,
            url TEXT DEFAULT '',
            pub_date TEXT DEFAULT '',
            summary TEXT DEFAULT '',
            is_read INTEGER NOT NULL DEFAULT 0,
            is_saved INTEGER NOT NULL DEFAULT 0,
            fetched_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS feed_sources (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            url TEXT NOT NULL,
            enabled INTEGER NOT NULL DEFAULT 1
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS app_settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        )
    """)

    cur.execute("""
        CREATE TABLE IF NOT EXISTS written_submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            question_id TEXT NOT NULL,
            subject TEXT NOT NULL,
            question_title TEXT NOT NULL,
            max_marks INTEGER NOT NULL,
            typed_answer TEXT DEFAULT '',
            image_path TEXT DEFAULT '',
            evaluator_mode TEXT NOT NULL,
            awarded_marks REAL DEFAULT 0,
            strengths_json TEXT DEFAULT '[]',
            mistakes_json TEXT DEFAULT '[]',
            improvement_notes TEXT DEFAULT '',
            raw_feedback TEXT DEFAULT '',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    default_settings = {
        "student_mode": "normal",
        "student_name": "Future Cadre",
        "target_exam": "50th BCS + PSC Govt Jobs",
        "reminder_time": "20:00",
        "friday_exam_reminder": "1",
        "desktop_notify_enabled": "1",
        "auto_sync_enabled": "1",
        "gemini_api_key": "",
        "gemini_model": "gemini-3.8-flash",
        "last_reminded_date": "",
        "last_online_sync_date": "",
        "last_online_sync_time": "Not synced yet",
    }
    for k, v in default_settings.items():
        cur.execute("INSERT OR IGNORE INTO app_settings (key, value) VALUES (?, ?)", (k, v))

    for f in DEFAULT_FEEDS:
        cur.execute(
            "INSERT OR IGNORE INTO feed_sources (id, name, category, url, enabled) VALUES (?, ?, ?, ?, ?)",
            (f["id"], f["name"], f["category"], f["url"], f["enabled"]),
        )

    for s in SEED_INTEL:
        cur.execute(
            "INSERT OR IGNORE INTO online_intel (id, title, source, category, url, pub_date, summary) VALUES (?, ?, ?, ?, ?, ?, ?)",
            (s["id"], s["title"], s["source"], s["category"], s["url"], s["pub_date"], s["summary"]),
        )

    conn.commit()
    conn.close()


def _find_study_item_subject(task_key: str) -> str:
    for w in CURRICULUM_WEEKS:
        for d in w["days"]:
            for it in d["items"]:
                if it["id"] == task_key:
                    return normalize_subject(it["subject"], it.get("topic", ""))
    return "General"


def get_all_questions(conn=None):
    close_after = False
    if conn is None:
        conn = get_conn()
        close_after = True
    rows = conn.execute("SELECT * FROM custom_questions ORDER BY created_at DESC").fetchall()
    if close_after:
        conn.close()
    custom = []
    for r in rows:
        custom.append({
            "id": r["id"],
            "week": r["week"],
            "day": r["day"],
            "subject": r["subject"],
            "topic": r["topic"],
            "importance": r["importance"],
            "source": r["source"],
            "question": r["question"],
            "options": json.loads(r["options_json"]),
            "correctIndex": r["correct_index"],
            "correctReason": r["correct_reason"],
            "optionNotes": json.loads(r["option_notes_json"]),
            "trick": r["trick"],
            "isCustom": True,
        })
    return ALL_QUESTIONS + custom


def _extract_gemini_text(resp_json: dict) -> str:
    """Extract assistant text from Gemini Interactions API response."""
    parts = []
    for step in resp_json.get("steps", []) or []:
        if step.get("type") == "model_output":
            for block in step.get("content", []) or []:
                if block.get("type") == "text" and block.get("text"):
                    parts.append(block["text"])
    if not parts:
        for out in resp_json.get("outputs", []) or []:
            if isinstance(out, dict):
                if out.get("type") == "text" and out.get("text"):
                    parts.append(out["text"])
                for block in out.get("content", []) or []:
                    if isinstance(block, dict) and block.get("type") == "text" and block.get("text"):
                        parts.append(block["text"])
    if not parts and resp_json.get("output_text"):
        parts.append(str(resp_json["output_text"]))
    return "\n".join(parts).strip()


def _parse_json_object(raw_text: str) -> dict:
    """Parse JSON from model output, tolerating markdown code fences."""
    cleaned = raw_text.strip()
    fence = re.search(r"```(?:json)?\s*(\{.*\})\s*```", cleaned, flags=re.DOTALL)
    if fence:
        cleaned = fence.group(1)
    else:
        brace = re.search(r"\{.*\}", cleaned, flags=re.DOTALL)
        if brace:
            cleaned = brace.group(0)
    return json.loads(cleaned)


def evaluate_written_with_gemini(api_key: str, model: str, q_obj: dict, typed_answer: str, image_bytes: Optional[bytes], mime_type: str) -> dict:
    """Call Gemini Interactions API with optional handwritten image + answer text."""
    max_marks = int(q_obj.get("marks", 15))
    rubric_text = "\n".join(f"- {r}" for r in q_obj.get("rubric", []))
    prompt = f"""You are a strict, constructive BCS Written Exam Senior Examiner (BPSC Cadre Evaluator).
Evaluate the student's written answer carefully (from the attached handwritten photo and/or typed text).

Subject: {q_obj.get('subject', '')}
Full Marks: {max_marks}
Question: {q_obj.get('question', '')}
Grading Rubric:
{rubric_text}

Model Answer Reference:
{q_obj.get('sampleAnswer', '')}

Student Typed Answer (may be empty if submitted via handwritten photo):
{typed_answer.strip() or '(No typed answer provided — read and evaluate the uploaded handwritten photo directly)'}

Return ONLY valid JSON with these exact keys (write feedback in clear, concise Bengali/Banglish mixed style so the student learns quickly):
{{
  "awardedMarks": <number between 0 and {max_marks}>,
  "strengths": ["কী কী ঠিক হয়েছে বা ভালো পয়েন্ট এসেছে (২-৪টি পয়েন্ট)"],
  "mistakes": ["কী কী ভুল হয়েছে, বানান/তথ্য/স্ট্রাকচারে কোথায় ঘাটতি আছে (২-৪টি পয়েন্ট)"],
  "improvementNotes": "পরীক্ষার জন্য মুখস্থযোগ্য শর্ট রিভিশন নোট ও ঠিক করা উত্তর সারসংক্ষেপ (৫-৭ লাইন)",
  "summary": "১-২ বাক্যে পরীক্ষকের সার্বিক মূল্যায়ন ও পরবর্তী পরামর্শ"
}}"""

    inputs = [{"type": "text", "text": prompt}]
    if image_bytes:
        inputs.append({
            "type": "image",
            "data": base64.b64encode(image_bytes).decode("ascii"),
            "mime_type": mime_type or "image/jpeg",
        })

    payload = json.dumps({
        "model": model or "gemini-3.8-flash",
        "input": inputs,
    }).encode("utf-8")

    req = urllib.request.Request(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        data=payload,
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key.strip(),
            "Api-Revision": "2026-05-20",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            resp_data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Gemini API HTTP {e.code}: {err_body[:320]}")
    except Exception as e:
        raise RuntimeError(f"Gemini API connection error: {e}")

    raw_text = _extract_gemini_text(resp_data)
    if not raw_text:
        raise RuntimeError("Gemini কোনো টেক্সট আউটপুট দেয়নি। অনুগ্রহ করে ছবি বা মডেল চেক করে আবার চেষ্টা করুন।")

    try:
        parsed = _parse_json_object(raw_text)
        marks = float(parsed.get("awardedMarks", 0))
        marks = round(max(0.0, min(float(max_marks), marks)), 1)
        strengths = [str(x) for x in (parsed.get("strengths") or []) if str(x).strip()]
        mistakes = [str(x) for x in (parsed.get("mistakes") or []) if str(x).strip()]
        notes = str(parsed.get("improvementNotes") or "").strip()
        summary = str(parsed.get("summary") or "").strip()
    except Exception:
        marks = round(max_marks * 0.6, 1)
        strengths = ["Gemini উত্তরটি পর্যালোচনা করেছে (নিচে পূর্ণাঙ্গ ফিডব্যাক দেখুন)।"]
        mistakes = ["স্ট্রাকচার্ড JSON না আসায় ম্যানুয়ালি ফিডব্যাক পয়েন্টগুলো পড়ে নিন।"]
        notes = raw_text
        summary = "Gemini মূল্যায়ন সম্পন্ন হয়েছে।"

    return {
        "awarded_marks": marks,
        "strengths": strengths,
        "mistakes": mistakes,
        "improvement_notes": notes,
        "raw_feedback": summary or raw_text,
    }


def evaluate_written_offline(q_obj: dict, typed_answer: str, has_image: bool, self_score=None) -> dict:
    """Offline BCS rubric & keyword evaluator so the app always works without API/internet."""
    max_marks = int(q_obj.get("marks", 15))
    keywords = q_obj.get("keywords", []) or []
    rubric = q_obj.get("rubric", []) or []
    ans_lower = (typed_answer or "").lower()

    matched = [kw for kw in keywords if kw.lower() in ans_lower]
    missing = [kw for kw in keywords if kw.lower() not in ans_lower]

    strengths = []
    mistakes = []

    if typed_answer.strip():
        word_count = len(typed_answer.strip().split())
        if matched:
            strengths.append(f"গুরুত্বপূর্ণ মূল শব্দ/ধারণা পাওয়া গেছে ({len(matched)}/{len(keywords)}): {', '.join(matched[:6])}")
        if word_count >= 45:
            strengths.append(f"উত্তরের দৈর্ঘ্য পর্যাপ্ত (~{word_count} শব্দ লেখা হয়েছে)।")
        else:
            mistakes.append(f"উত্তরটি একটু সংক্ষিপ্ত (~{word_count} শব্দ); BCS রিটেনে মূল পয়েন্ট আরও বিশদভাবে লিখুন।")
        if missing:
            mistakes.append(f"যে কি-ওয়ার্ড/তথ্যগুলো মিস হয়েছে বা যোগ করলে নম্বর বাড়বে: {', '.join(missing[:6])}")
    elif has_image:
        strengths.append("হাতে লেখা খাতার ছবি সফলভাবে আপলোড ও সংরক্ষণ হয়েছে।")
        mistakes.append("অফলাইন মোডে ছবির হাতের লেখা পড়া সম্ভব নয়—উপরে দেওয়া রুব্রিক দেখে প্রতিটি পয়েন্ট মিলিয়ে নিন অথবা Gemini / Antigravity চ্যাটে ছবিটি দিয়ে চেক করান।")
    else:
        mistakes.append("কোনো লেখা বা ছবি জমা দেওয়া হয়নি।")

    for r in rubric:
        mistakes.append(f"রুব্রিক চেকলিস্ট: {r}")

    if self_score is not None and str(self_score).strip() != "":
        marks = round(max(0.0, min(float(max_marks), float(self_score))), 1)
    elif typed_answer.strip() and keywords:
        ratio = len(matched) / len(keywords)
        marks = round(max_marks * min(0.9, 0.35 + ratio * 0.55), 1)
    elif has_image:
        marks = round(max_marks * 0.65, 1)
    else:
        marks = 0.0

    sample = q_obj.get("sampleAnswer", "")
    rubric_lines = "\n".join(f"• {r}" for r in rubric)
    notes = f"[রুব্রিক চেকলিস্ট]\n{rubric_lines}\n\n[মডেল উত্তর ও নোটস]\n{sample}".strip()
    summary = (
        f"অফলাইন রুব্রিক ও কি-ওয়ার্ড চেক সম্পন্ন ({len(matched)}/{len(keywords)} মূল পয়েন্ট মিলেছে)।"
        if typed_answer.strip()
        else "ছবি সেভ হয়েছে — রুব্রিক ও মডেল উত্তরের সাথে মিলিয়ে সেল্ফ-গ্রেডিং বা Antigravity/Gemini দিয়ে চেক করুন।"
    )

    return {
        "awarded_marks": marks,
        "strengths": strengths[:5],
        "mistakes": mistakes[:6],
        "improvement_notes": notes,
        "raw_feedback": summary,
    }


def build_chat_prompt_for_written(q_obj: dict, typed_answer: str, image_abs_path: str) -> str:
    """Build a ready-to-paste evaluation prompt for Antigravity or free Gemini Web Chat."""
    rubric_lines = "\n".join(f"- {r}" for r in q_obj.get("rubric", []))
    img_note = (
        f"আমার হাতে লেখা খাতার ছবি এই ফাইল পাথে সেভ আছে: {image_abs_path}\n(এই ছবিটি দেখে হাতের লেখা পড়ে খাতা মূল্যায়ন করো)\n"
        if image_abs_path
        else ""
    )
    ans_block = f"\nআমার টাইপ করা উত্তর:\n{typed_answer.strip()}\n" if typed_answer.strip() else ""
    return (
        f"তুমি একজন অভিজ্ঞ BCS Written Senior Examiner।\n"
        f"বিষয়: {q_obj.get('subject', '')} | পূর্ণমান: {q_obj.get('marks', 15)}\n"
        f"প্রশ্ন: {q_obj.get('question', '')}\n\n"
        f"মূল্যায়ন রুব্রিক:\n{rubric_lines}\n\n"
        f"{img_note}{ans_block}\n"
        f"দয়া করে নিচের ফরম্যাটে আমার খাতাটি চেক করে দাও:\n"
        f"১. প্রাপ্ত নম্বর (পূর্ণমান {q_obj.get('marks', 15)}-এর মধ্যে)\n"
        f"২. কী কী ঠিক হয়েছে ও ভালো লিখেছি\n"
        f"৩. কোথায় কোথায় ভুল, তথ্যের ঘাটতি বা বানান/কাঠামোগত দুর্বলতা আছে\n"
        f"৪. ফুল মার্কস পাওয়ার মতো উন্নত নোটস ও সংশোধিত পয়েন্টস"
    )


def build_bootstrap_payload():
    conn = get_conn()
    progress_rows = conn.execute("SELECT task_key, completed FROM daily_progress").fetchall()
    progress = {r["task_key"]: bool(r["completed"]) for r in progress_rows}

    syl_rows = conn.execute("SELECT topic_id, completed FROM syllabus_progress").fetchall()
    syllabus_progress = {r["topic_id"]: bool(r["completed"]) for r in syl_rows}

    book_rows = conn.execute("SELECT book_id, completed_chapters, notes FROM book_progress").fetchall()
    books_state = {r["book_id"]: {"completed_chapters": r["completed_chapters"], "notes": r["notes"]} for r in book_rows}

    custom_book_rows = conn.execute("SELECT * FROM custom_books").fetchall()
    custom_books = [
        {
            "id": r["id"],
            "subject": r["subject"],
            "bookName": r["book_name"],
            "publisher": r["publisher"],
            "totalChapters": r["total_chapters"],
            "whyUse": r["why_use"],
            "howToRead": r["how_to_read"],
            "alternatives": r["alternatives"],
            "isCustom": True,
        }
        for r in custom_book_rows
    ]

    custom_strat_rows = conn.execute("SELECT * FROM custom_strategies").fetchall()
    custom_strategies = [{**dict(r), "isCustom": True} for r in custom_strat_rows]

    settings_rows = conn.execute("SELECT key, value FROM app_settings").fetchall()
    settings = {r["key"]: r["value"] for r in settings_rows}

    attempts = conn.execute(
        "SELECT id, exam_type, exam_title, week_num, day_num, total_questions, correct_count, wrong_count, skipped_count, net_score, max_score, duration_seconds, created_at FROM exam_attempts ORDER BY id DESC LIMIT 30"
    ).fetchall()
    attempts_list = [dict(r) for r in attempts]

    wrong_rows = conn.execute(
        "SELECT question_id, wrong_count, mastered, last_wrong_at FROM wrong_questions WHERE mastered = 0 ORDER BY last_wrong_at DESC"
    ).fetchall()
    wrong_list = [dict(r) for r in wrong_rows]

    written_rows = conn.execute(
        "SELECT * FROM written_submissions ORDER BY id DESC LIMIT 30"
    ).fetchall()
    written_submissions = []
    for r in written_rows:
        item = dict(r)
        try:
            item["strengths"] = json.loads(item.pop("strengths_json") or "[]")
        except Exception:
            item["strengths"] = []
        try:
            item["mistakes"] = json.loads(item.pop("mistakes_json") or "[]")
        except Exception:
            item["mistakes"] = []
        img_p = item.get("image_path") or ""
        item["imageUrl"] = f"/written-uploads/{Path(img_p).name}" if img_p else ""
        written_submissions.append(item)

    notes_rows = conn.execute("SELECT * FROM user_notes ORDER BY id DESC").fetchall()
    user_notes = [dict(r) for r in notes_rows]

    intel_rows = conn.execute("SELECT * FROM online_intel ORDER BY is_read ASC, fetched_at DESC LIMIT 80").fetchall()
    online_intel = [dict(r) for r in intel_rows]

    feed_rows = conn.execute("SELECT * FROM feed_sources ORDER BY id ASC").fetchall()
    feed_sources = [dict(r) for r in feed_rows]

    questions = get_all_questions(conn)
    agent_report = compute_agent_report(conn, CURRICULUM_WEEKS, questions, progress, wrong_list, attempts_list, settings)
    conn.close()

    return {
        "blueprint": EXAM_BLUEPRINT,
        "writtenBlueprint": WRITTEN_BLUEPRINT,
        "patternAnalysis": PATTERN_ANALYSIS,
        "bookRecommendations": BOOK_RECOMMENDATIONS + custom_books,
        "tricksVault": TRICKS_VAULT + custom_strategies,
        "studentStrategies": STUDENT_STRATEGIES,
        "curriculum": CURRICULUM_WEEKS,
        "fullPreliSyllabus": FULL_PRELI_SYLLABUS,
        "fullWrittenSyllabus": FULL_WRITTEN_SYLLABUS,
        "writtenQuestions": WRITTEN_QUESTIONS,
        "writtenSubmissions": written_submissions,
        "syllabusProgress": syllabus_progress,
        "questions": questions,
        "progress": progress,
        "booksState": books_state,
        "settings": settings,
        "attempts": attempts_list,
        "wrongQuestions": wrong_list,
        "userNotes": user_notes,
        "onlineIntel": online_intel,
        "feedSources": feed_sources,
        "agentReport": agent_report,
    }


class BCSRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(WEB_DIR), **kwargs)

    def log_message(self, format, *args):
        pass

    def _send_json(self, data, status=200):
        payload = json.dumps(data, ensure_ascii=False).encode("utf-8")
        accept_enc = self.headers.get("Accept-Encoding", "")
        use_gzip = "gzip" in accept_enc and len(payload) > 1024
        if use_gzip:
            payload = gzip.compress(payload, compresslevel=6)
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        if use_gzip:
            self.send_header("Content-Encoding", "gzip")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(payload)

    def end_headers(self):
        path = urlparse(getattr(self, "path", "")).path
        if path.startswith("/fonts/") or path.endswith(".woff2"):
            self.send_header("Cache-Control", "public, max-age=604800, immutable")
        elif path.endswith((".css", ".js")) and "Cache-Control" not in str(getattr(self, "_headers_buffer", b"")):
            self.send_header("Cache-Control", "public, max-age=300")
        super().end_headers()

    def _read_json(self):
        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        qs = parse_qs(parsed.query)

        if path == "/api/ping":
            self._send_json({"ok": True, "ts": time.time()})
            return

        if path == "/api/bootstrap":
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/attempt":
            attempt_id = qs.get("id", [None])[0]
            if not attempt_id:
                self._send_json({"error": "Missing id"}, 400)
                return
            conn = get_conn()
            row = conn.execute("SELECT * FROM exam_attempts WHERE id = ?", (attempt_id,)).fetchone()
            conn.close()
            if not row:
                self._send_json({"error": "Not found"}, 404)
                return
            data = dict(row)
            data["answers"] = json.loads(data.pop("answers_json"))
            self._send_json(data)
            return

        if path == "/api/agent/recovery-exam":
            subj_filter = qs.get("subject", [None])[0]
            conn = get_conn()
            wrong_ids = [r["question_id"] for r in conn.execute("SELECT question_id FROM wrong_questions WHERE mastered = 0").fetchall()]
            questions = get_all_questions(conn)
            conn.close()

            wrong_set = set(wrong_ids)
            selected = []
            used_ids = set()

            if subj_filter:
                norm_target = normalize_subject(subj_filter)
                for q in questions:
                    if normalize_subject(q["subject"], q.get("topic", "")) == norm_target and q["id"] in wrong_set:
                        selected.append(q)
                        used_ids.add(q["id"])
                for q in questions:
                    if normalize_subject(q["subject"], q.get("topic", "")) == norm_target and q["id"] not in used_ids:
                        selected.append(q)
                        used_ids.add(q["id"])
            else:
                for q in questions:
                    if q["id"] in wrong_set:
                        selected.append(q)
                        used_ids.add(q["id"])
                for q in questions:
                    if q["importance"] == "Most Important" and q["id"] not in used_ids and len(selected) < 20:
                        selected.append(q)
                        used_ids.add(q["id"])

            self._send_json({"questions": selected[:25]})
            return

        if path.startswith("/written-uploads/"):
            fname = os.path.basename(unquote(path.split("/written-uploads/", 1)[1]))
            target = WRITTEN_UPLOAD_DIR / fname
            if not fname or not target.is_file():
                self._send_json({"error": "Image not found"}, 404)
                return
            mime, _ = mimetypes.guess_type(str(target))
            data = target.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", mime or "application/octet-stream")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
            return

        if path == "/" or path == "":
            self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path
        body = self._read_json()
        today_str = datetime.datetime.now().strftime("%Y-%m-%d")

        if path == "/api/progress":
            task_key = body.get("taskKey")
            completed = 1 if body.get("completed") else 0
            conn = get_conn()
            conn.execute(
                """
                INSERT INTO daily_progress (task_key, completed, updated_at)
                VALUES (?, ?, CURRENT_TIMESTAMP)
                ON CONFLICT(task_key) DO UPDATE SET completed = excluded.completed, updated_at = CURRENT_TIMESTAMP
                """,
                (task_key, completed),
            )
            if completed:
                subj = _find_study_item_subject(task_key)
                conn.execute(
                    "INSERT INTO study_activity_log (activity_date, subject, action_type, ref_id) VALUES (?, ?, 'study', ?)",
                    (today_str, subj, task_key),
                )
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/syllabus-progress":
            topic_id = body.get("topicId")
            completed = 1 if body.get("completed") else 0
            subject = normalize_subject(body.get("subject", "General"))
            conn = get_conn()
            conn.execute(
                """
                INSERT INTO syllabus_progress (topic_id, completed, updated_at)
                VALUES (?, ?, CURRENT_TIMESTAMP)
                ON CONFLICT(topic_id) DO UPDATE SET completed = excluded.completed, updated_at = CURRENT_TIMESTAMP
                """,
                (topic_id, completed),
            )
            if completed:
                conn.execute(
                    "INSERT INTO study_activity_log (activity_date, subject, action_type, ref_id) VALUES (?, ?, 'syllabus', ?)",
                    (today_str, subject, topic_id),
                )
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/settings":
            conn = get_conn()
            for k, v in body.items():
                conn.execute(
                    "INSERT INTO app_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
                    (str(k), str(v)),
                )
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/book-progress":
            book_id = body.get("bookId")
            completed_chapters = int(body.get("completedChapters", 0))
            notes = body.get("notes", "")
            conn = get_conn()
            conn.execute(
                """
                INSERT INTO book_progress (book_id, completed_chapters, notes, updated_at)
                VALUES (?, ?, ?, CURRENT_TIMESTAMP)
                ON CONFLICT(book_id) DO UPDATE SET completed_chapters = excluded.completed_chapters, notes = excluded.notes, updated_at = CURRENT_TIMESTAMP
                """,
                (book_id, completed_chapters, notes),
            )
            conn.commit()
            conn.close()
            self._send_json({"ok": True})
            return

        if path == "/api/exam-submit":
            exam_type = body.get("examType", "daily")
            exam_title = body.get("examTitle", "Exam")
            week_num = body.get("weekNum")
            day_num = body.get("dayNum")
            total_q = int(body.get("totalQuestions", 0))
            correct_c = int(body.get("correctCount", 0))
            wrong_c = int(body.get("wrongCount", 0))
            skipped_c = int(body.get("skippedCount", 0))
            net_score = float(body.get("netScore", 0.0))
            max_score = float(body.get("maxScore", total_q))
            duration = int(body.get("durationSeconds", 0))
            answers = body.get("answers", [])
            wrong_ids = body.get("wrongIds", [])
            mastered_ids = body.get("masteredIds", [])

            conn = get_conn()
            cur = conn.cursor()
            cur.execute(
                """
                INSERT INTO exam_attempts
                (exam_type, exam_title, week_num, day_num, total_questions, correct_count, wrong_count, skipped_count, net_score, max_score, duration_seconds, answers_json)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    exam_type,
                    exam_title,
                    week_num,
                    day_num,
                    total_q,
                    correct_c,
                    wrong_c,
                    skipped_c,
                    net_score,
                    max_score,
                    duration,
                    json.dumps(answers, ensure_ascii=False),
                ),
            )
            attempt_id = cur.lastrowid

            for qid in wrong_ids:
                cur.execute(
                    """
                    INSERT INTO wrong_questions (question_id, wrong_count, mastered, last_wrong_at)
                    VALUES (?, 1, 0, CURRENT_TIMESTAMP)
                    ON CONFLICT(question_id) DO UPDATE SET wrong_count = wrong_count + 1, mastered = 0, last_wrong_at = CURRENT_TIMESTAMP
                    """,
                    (qid,),
                )

            for qid in mastered_ids:
                cur.execute("UPDATE wrong_questions SET mastered = 1 WHERE question_id = ?", (qid,))

            q_lookup = {q["id"]: q for q in get_all_questions(conn)}
            logged_subjs = set()
            for a in answers:
                q = q_lookup.get(a.get("qid"))
                if q:
                    logged_subjs.add(normalize_subject(q["subject"], q.get("topic", "")))
            for s in logged_subjs:
                cur.execute(
                    "INSERT INTO study_activity_log (activity_date, subject, action_type, ref_id) VALUES (?, ?, 'exam', ?)",
                    (today_str, s, str(attempt_id)),
                )

            conn.commit()
            conn.close()
            self._send_json({"ok": True, "attemptId": attempt_id, "bootstrap": build_bootstrap_payload()})
            return

        if path == "/api/wrong-master":
            qid = body.get("questionId")
            conn = get_conn()
            conn.execute("UPDATE wrong_questions SET mastered = 1 WHERE question_id = ?", (qid,))
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/notes":
            title = body.get("title", "").strip()
            subject = body.get("subject", "General").strip()
            content = body.get("content", "").strip()
            note_id = body.get("id")
            conn = get_conn()
            if note_id:
                conn.execute(
                    "UPDATE user_notes SET title = ?, subject = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
                    (title, subject, content, note_id),
                )
            else:
                conn.execute("INSERT INTO user_notes (title, subject, content) VALUES (?, ?, ?)", (title, subject, content))
            conn.commit()
            rows = conn.execute("SELECT * FROM user_notes ORDER BY id DESC").fetchall()
            conn.close()
            self._send_json({"ok": True, "notes": [dict(r) for r in rows]})
            return

        if path == "/api/notes/delete":
            note_id = body.get("id")
            conn = get_conn()
            conn.execute("DELETE FROM user_notes WHERE id = ?", (note_id,))
            conn.commit()
            rows = conn.execute("SELECT * FROM user_notes ORDER BY id DESC").fetchall()
            conn.close()
            self._send_json({"ok": True, "notes": [dict(r) for r in rows]})
            return

        if path == "/api/custom-question":
            qid = body.get("id") or f"custom_{int(time.time() * 1000)}"
            conn = get_conn()
            conn.execute(
                """
                INSERT INTO custom_questions
                (id, week, day, subject, topic, importance, source, question, options_json, correct_index, correct_reason, option_notes_json, trick)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(id) DO UPDATE SET
                    week = excluded.week,
                    day = excluded.day,
                    subject = excluded.subject,
                    topic = excluded.topic,
                    importance = excluded.importance,
                    source = excluded.source,
                    question = excluded.question,
                    options_json = excluded.options_json,
                    correct_index = excluded.correct_index,
                    correct_reason = excluded.correct_reason,
                    option_notes_json = excluded.option_notes_json,
                    trick = excluded.trick
                """,
                (
                    qid,
                    int(body.get("week", 1)),
                    int(body.get("day", 1)),
                    body.get("subject", "বাংলা"),
                    body.get("topic", "Custom"),
                    body.get("importance", "Important"),
                    body.get("source", "Self Note"),
                    body.get("question", ""),
                    json.dumps(body.get("options", ["", "", "", ""]), ensure_ascii=False),
                    int(body.get("correctIndex", 0)),
                    body.get("correctReason", ""),
                    json.dumps(body.get("optionNotes", ["", "", "", ""]), ensure_ascii=False),
                    body.get("trick", ""),
                ),
            )
            conn.commit()
            conn.close()
            self._send_json({"ok": True, "id": qid, "bootstrap": build_bootstrap_payload()})
            return

        if path == "/api/custom-question/delete":
            qid = body.get("id")
            conn = get_conn()
            conn.execute("DELETE FROM custom_questions WHERE id = ?", (qid,))
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/agent/sync-online":
            conn = get_conn()
            sync_res = sync_online_intel(conn, force=bool(body.get("force", True)))
            conn.close()
            self._send_json({"syncResult": sync_res, "bootstrap": build_bootstrap_payload()})
            return

        if path == "/api/agent/save-intel-note":
            intel_id = body.get("id")
            conn = get_conn()
            row = conn.execute("SELECT * FROM online_intel WHERE id = ?", (intel_id,)).fetchone()
            if row:
                note_content = f"উৎস: {row['source']} ({row['pub_date']})\nসারসংক্ষেপ: {row['summary']}\nলিঙ্ক: {row['url']}"
                conn.execute(
                    "INSERT INTO user_notes (title, subject, content) VALUES (?, ?, ?)",
                    (row["title"], row["category"], note_content),
                )
                conn.execute("UPDATE online_intel SET is_saved = 1, is_read = 1 WHERE id = ?", (intel_id,))
                conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/agent/mark-intel-read":
            intel_id = body.get("id")
            conn = get_conn()
            conn.execute("UPDATE online_intel SET is_read = 1 WHERE id = ?", (intel_id,))
            conn.commit()
            conn.close()
            self._send_json({"ok": True})
            return

        if path == "/api/agent/add-feed":
            fid = f"feed_{int(time.time() * 1000)}"
            conn = get_conn()
            conn.execute(
                "INSERT INTO feed_sources (id, name, category, url, enabled) VALUES (?, ?, ?, ?, 1)",
                (fid, body.get("name", "Custom Feed"), body.get("category", "Current Affairs"), body.get("url", "")),
            )
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/agent/toggle-feed":
            fid = body.get("id")
            enabled = 1 if body.get("enabled") else 0
            conn = get_conn()
            conn.execute("UPDATE feed_sources SET enabled = ? WHERE id = ?", (enabled, fid))
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/agent/add-book":
            bid = body.get("id") or f"cbook_{int(time.time() * 1000)}"
            conn = get_conn()
            conn.execute(
                """
                INSERT INTO custom_books (id, subject, book_name, publisher, total_chapters, why_use, how_to_read, alternatives)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(id) DO UPDATE SET
                    subject = excluded.subject,
                    book_name = excluded.book_name,
                    publisher = excluded.publisher,
                    total_chapters = excluded.total_chapters,
                    why_use = excluded.why_use,
                    how_to_read = excluded.how_to_read,
                    alternatives = excluded.alternatives
                """,
                (
                    bid,
                    body.get("subject", "General"),
                    body.get("bookName", ""),
                    body.get("publisher", "Custom"),
                    int(body.get("totalChapters", 15)),
                    body.get("whyUse", "অনলাইন/ব্যক্তিগত সংযোজন"),
                    body.get("howToRead", "গুরুত্বপূর্ণ অধ্যায় দাগিয়ে পড়া"),
                    body.get("alternatives", ""),
                ),
            )
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/agent/delete-book":
            bid = body.get("id")
            conn = get_conn()
            conn.execute("DELETE FROM custom_books WHERE id = ?", (bid,))
            conn.execute("DELETE FROM book_progress WHERE book_id = ?", (bid,))
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/agent/add-strategy":
            sid = body.get("id") or f"cstrat_{int(time.time() * 1000)}"
            conn = get_conn()
            conn.execute(
                """
                INSERT INTO custom_strategies (id, subject, title, trick, detail) VALUES (?, ?, ?, ?, ?)
                ON CONFLICT(id) DO UPDATE SET
                    subject = excluded.subject,
                    title = excluded.title,
                    trick = excluded.trick,
                    detail = excluded.detail
                """,
                (sid, body.get("subject", "Strategy"), body.get("title", ""), body.get("trick", ""), body.get("detail", "")),
            )
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/agent/delete-strategy":
            sid = body.get("id")
            conn = get_conn()
            conn.execute("DELETE FROM custom_strategies WHERE id = ?", (sid,))
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/agent/notify":
            title = body.get("title", "BCS & PSC Mentor Agent")
            msg = body.get("message", "আজকের মাইক্রো-স্টাডি ও ডেইলি এক্সাম বাকি আছে!")
            mark_date = bool(body.get("markRemindedToday", False))
            sent = send_windows_notification(title, msg)
            if mark_date:
                conn = get_conn()
                conn.execute(
                    "INSERT INTO app_settings (key, value) VALUES ('last_reminded_date', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
                    (today_str,),
                )
                conn.commit()
                conn.close()
            self._send_json({"ok": sent})
            return

        if path == "/api/written/submit":
            qid = body.get("questionId", "")
            custom_q = body.get("customQuestion")
            typed_answer = str(body.get("typedAnswer", "") or "")
            img_b64_raw = str(body.get("imageBase64", "") or "")
            img_name = str(body.get("imageFilename", "answer.jpg") or "answer.jpg")
            mode = body.get("mode", "self_rubric")
            self_score = body.get("selfScore")
            req_model = str(body.get("geminiModel", "") or "").strip()

            q_obj = next((q for q in WRITTEN_QUESTIONS if q["id"] == qid), None)
            if not q_obj and isinstance(custom_q, dict):
                q_obj = {
                    "id": qid or f"wr-custom-{int(time.time())}",
                    "subject": custom_q.get("subject", "বাংলাদেশ বিষয়াবলি"),
                    "paper": "Custom Written Practice",
                    "marks": int(custom_q.get("marks", 15)),
                    "importance": "Custom",
                    "question": custom_q.get("question", "Custom BCS Written Question"),
                    "rubric": custom_q.get("rubric") or ["মূল প্রশ্ন অনুযায়ী পয়েন্টভিত্তিক স্পষ্ট উত্তর", "তথ্য, উদাহরণ ও পরিষ্কার উপসংহার"],
                    "keywords": custom_q.get("keywords") or [],
                    "sampleAnswer": custom_q.get("sampleAnswer", "নিজস্ব প্রশ্ন — Gemini বা Antigravity চ্যাটে খাতা মূল্যায়ন করুন।"),
                }
            if not q_obj:
                self._send_json({"error": "Invalid written questionId"}, 400)
                return

            image_bytes = None
            mime_type = "image/jpeg"
            saved_image_abs = ""
            if img_b64_raw.strip():
                b64_data = img_b64_raw.strip()
                if b64_data.startswith("data:") and "," in b64_data:
                    header, b64_data = b64_data.split(",", 1)
                    if ";" in header:
                        mime_type = header[5:].split(";")[0] or "image/jpeg"
                try:
                    image_bytes = base64.b64decode(b64_data)
                except Exception:
                    self._send_json({"error": "ছবির ফরম্যাট সঠিক নয় (Invalid base64 image)।"}, 400)
                    return
                ext = mimetypes.guess_extension(mime_type) or Path(img_name).suffix or ".jpg"
                if ext == ".jpe":
                    ext = ".jpg"
                safe_fname = f"wr_{int(time.time() * 1000)}{ext}"
                dest_path = WRITTEN_UPLOAD_DIR / safe_fname
                dest_path.write_bytes(image_bytes)
                saved_image_abs = str(dest_path)

            chat_prompt = build_chat_prompt_for_written(q_obj, typed_answer, saved_image_abs)

            if mode == "gemini":
                conn = get_conn()
                s_rows = conn.execute("SELECT key, value FROM app_settings WHERE key IN ('gemini_api_key', 'gemini_model')").fetchall()
                s_map = {r["key"]: r["value"] for r in s_rows}
                conn.close()
                api_key = str(body.get("geminiApiKey") or s_map.get("gemini_api_key") or "").strip()
                model = req_model or s_map.get("gemini_model") or "gemini-3.8-flash"
                if not api_key:
                    self._send_json({
                        "error": "Gemini API Key সেট করা নেই! উপরের বক্সে আপনার Gemini API Key দিন অথবা 'Antigravity / ফ্রি চ্যাটে চেক করুন' বাটন ব্যবহার করুন।",
                        "chatPrompt": chat_prompt,
                        "imageAbsPath": saved_image_abs,
                        "imageUrl": f"/written-uploads/{Path(saved_image_abs).name}" if saved_image_abs else "",
                    }, 400)
                    return
                try:
                    eval_res = evaluate_written_with_gemini(api_key, model, q_obj, typed_answer, image_bytes, mime_type)
                except Exception as exc:
                    self._send_json({
                        "error": str(exc),
                        "chatPrompt": chat_prompt,
                        "imageAbsPath": saved_image_abs,
                        "imageUrl": f"/written-uploads/{Path(saved_image_abs).name}" if saved_image_abs else "",
                    }, 502)
                    return
            elif mode == "prepare_chat":
                eval_res = {
                    "awarded_marks": float(self_score) if (self_score not in (None, "")) else 0.0,
                    "strengths": ["খাতা ও প্রশ্ন Antigravity / ফ্রি Gemini চ্যাটে চেক করার জন্য প্রস্তুত হয়েছে।"],
                    "mistakes": ["নিচের কপি করা প্রম্পট + আপলোড করা ছবির পাথ দিয়ে চ্যাটে পাঠান — সেখানে মার্কিং ও ভুল ধরে দেওয়া হবে।"],
                    "improvement_notes": q_obj.get("sampleAnswer", ""),
                    "raw_feedback": f"ছবি সেভ হয়েছে: {saved_image_abs or 'No image attached'}। প্রম্পট কপি করে Antigravity বা Gemini চ্যাটে পেস্ট করুন।",
                }
            else:
                eval_res = evaluate_written_offline(q_obj, typed_answer, bool(image_bytes), self_score=self_score)

            conn = get_conn()
            cur = conn.cursor()
            cur.execute(
                """
                INSERT INTO written_submissions (
                    question_id, subject, question_title, max_marks, typed_answer, image_path,
                    evaluator_mode, awarded_marks, strengths_json, mistakes_json, improvement_notes, raw_feedback
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    q_obj["id"],
                    q_obj["subject"],
                    q_obj["question"],
                    int(q_obj.get("marks", 15)),
                    typed_answer,
                    saved_image_abs,
                    mode,
                    float(eval_res["awarded_marks"]),
                    json.dumps(eval_res["strengths"], ensure_ascii=False),
                    json.dumps(eval_res["mistakes"], ensure_ascii=False),
                    eval_res["improvement_notes"],
                    eval_res["raw_feedback"],
                ),
            )
            sub_id = cur.lastrowid
            conn.execute(
                "INSERT INTO study_activity_log (activity_date, subject, action_type, ref_id) VALUES (?, ?, 'written', ?)",
                (today_str, normalize_subject(q_obj["subject"]), q_obj["id"]),
            )
            conn.commit()
            conn.close()

            self._send_json({
                "ok": True,
                "submissionId": sub_id,
                "chatPrompt": chat_prompt,
                "imageAbsPath": saved_image_abs,
                "imageUrl": f"/written-uploads/{Path(saved_image_abs).name}" if saved_image_abs else "",
                "bootstrap": build_bootstrap_payload(),
            })
            return

        if path == "/api/written/save-note":
            sub_id = body.get("submissionId")
            conn = get_conn()
            row = conn.execute("SELECT * FROM written_submissions WHERE id = ?", (sub_id,)).fetchone()
            if row:
                strengths = json.loads(row["strengths_json"] or "[]")
                mistakes = json.loads(row["mistakes_json"] or "[]")
                content = (
                    f"[নম্বর: {row['awarded_marks']}/{row['max_marks']}]\n"
                    f"প্রশ্ন: {row['question_title']}\n\n"
                    f"সঠিক দিক:\n" + "\n".join(f"• {s}" for s in strengths) + "\n\n"
                    f"ভুল ও ঘাটতি:\n" + "\n".join(f"• {m}" for m in mistakes) + "\n\n"
                    f"উন্নত রিভিশন নোট:\n{row['improvement_notes']}"
                )
                conn.execute(
                    "INSERT INTO user_notes (title, subject, content) VALUES (?, ?, ?)",
                    (f"Written Note: {row['subject']} ({row['awarded_marks']}/{row['max_marks']})", row["subject"], content),
                )
                conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        if path == "/api/written/delete":
            sub_id = body.get("submissionId")
            conn = get_conn()
            row = conn.execute("SELECT image_path FROM written_submissions WHERE id = ?", (sub_id,)).fetchone()
            if row and row["image_path"]:
                p = Path(row["image_path"])
                if p.exists() and p.parent == WRITTEN_UPLOAD_DIR:
                    try:
                        p.unlink()
                    except Exception:
                        pass
            conn.execute("DELETE FROM written_submissions WHERE id = ?", (sub_id,))
            conn.commit()
            conn.close()
            self._send_json(build_bootstrap_payload())
            return

        self._send_json({"error": "Unknown endpoint"}, 404)


def _background_startup_sync():
    try:
        conn = get_conn()
        row = conn.execute("SELECT value FROM app_settings WHERE key = 'auto_sync_enabled'").fetchone()
        if row and row["value"] == "1":
            sync_online_intel(conn, force=False)
        conn.close()
    except Exception:
        pass


def start_server(port=0, auto_sync=True):
    init_db()
    if auto_sync:
        threading.Thread(target=_background_startup_sync, daemon=True).start()
    server = ThreadingHTTPServer(("127.0.0.1", port), BCSRequestHandler)
    actual_port = server.server_address[1]
    return server, actual_port


if __name__ == "__main__":
    srv, port = start_server(8765)
    print(f"BCS Prep Master Agent running at http://127.0.0.1:{port}")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        srv.server_close()
