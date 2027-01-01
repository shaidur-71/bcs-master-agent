import datetime
import hashlib
import html
import json
import re
import subprocess
import sys
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

DEFAULT_FEEDS = [
    {
        "id": "feed_bcs_psc",
        "name": "BCS & BPSC Updates (BD)",
        "category": "BPSC & Circular",
        "url": "https://news.google.com/rss/search?q=BCS+OR+BPSC+OR+%E0%A6%AC%E0%A6%BF%E0%A6%B8%E0%A6%BF%E0%A6%8F%E0%A6%B8+Bangladesh&hl=bn&gl=BD&ceid=BD:bn",
        "enabled": 1,
    },
    {
        "id": "feed_current_affairs",
        "name": "Bangladesh & World Current Affairs",
        "category": "Current Affairs",
        "url": "https://news.google.com/rss/search?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6+%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+OR+%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A6%BF%E0%A6%B8%E0%A6%82%E0%A6%98+OR+%E0%A6%86%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A7%8D%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A6%BF%E0%A6%95+news&hl=bn&gl=BD&ceid=BD:bn",
        "enabled": 1,
    },
    {
        "id": "feed_books_strategy",
        "name": "BCS Books & Exam Strategies",
        "category": "Books & Strategy",
        "url": "https://news.google.com/rss/search?q=BCS+preparation+OR+book+OR+strategy+OR+preliminary+Bangladesh&hl=en-BD&gl=BD&ceid=BD:en",
        "enabled": 1,
    },
    {
        "id": "feed_govt_jobs",
        "name": "PSC, LGED & Power Sector Circulars",
        "category": "Govt Jobs",
        "url": "https://news.google.com/rss/search?q=PSC+circular+OR+LGED+OR+PGCB+OR+%E0%A6%B8%E0%A6%B0%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A6%BF+%E0%A6%9A%E0%A6%BE%E0%A6%95%E0%A6%B0%E0%A6%BF+Bangladesh&hl=bn&gl=BD&ceid=BD:bn",
        "enabled": 1,
    },
]

SEED_INTEL = [
    {
        "id": "seed_intel_1",
        "title": "৫০তম বিসিএস ও পরবর্তী প্রিলি মানবণ্টন: বিজ্ঞান ও আইসিটি আলাদা ১৫+১৫ = ৩০ নম্বর",
        "source": "BPSC Syllabus Tracker",
        "category": "Books & Strategy",
        "url": "",
        "pub_date": "Curated Strategy",
        "summary": "নতুন মানবণ্টনে বাংলা ৩০, ইংরেজি ৩০, বাংলাদেশ ২৫, আন্তর্জাতিক ২৫, গণিত ২০, সাধারণ বিজ্ঞান ১৫, ICT ১৫, মানসিক দক্ষতা ১৫, নৈতিকতা ১৫, ভূগোল ১০।",
    },
    {
        "id": "seed_intel_2",
        "title": "লিখিত (৯০০ নম্বর) প্রস্তুতি টিপস: প্রিলির সাথেই প্রতিদিন ১টি বাংলা/ইংরেজি অনুবাদ",
        "source": "Cadre Mentor Guide",
        "category": "Books & Strategy",
        "url": "",
        "pub_date": "Curated Strategy",
        "summary": "প্রিলি ও লিখিতের মধ্যে প্রায় ৬০% সিলেবাস কমন। ছাত্রাবস্থায় সপ্তাহে ২টি ফোকাস রাইটিং ও সংবিধানের অনুচ্ছেদ লিখে রাখলে প্রিলি শেষে চাপ ৫০% কমে যায়।",
    },
]

SUBJECT_WEIGHTS = {
    "বাংলা ভাষা ও সাহিত্য": 30,
    "English Language & Literature": 30,
    "বাংলাদেশ বিষয়াবলি": 25,
    "আন্তর্জাতিক বিষয়াবলি": 25,
    "গাণিতিক যুক্তি": 20,
    "সাধারণ বিজ্ঞান": 15,
    "কম্পিউটার ও তথ্যপ্রযুক্তি": 15,
    "মানসিক দক্ষতা": 15,
    "নৈতিকতা, মূল্যবোধ ও সুশাসন": 15,
    "ভূগোল, পরিবেশ ও দুর্যোগ ব্যবস্থাপনা": 10,
}


def _bn_num(val) -> str:
    digits = ("০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯")
    return re.sub(r"\d", lambda m: digits[int(m.group(0))], str(val))


def normalize_subject(subj: str, topic: str = "") -> str:
    s = (subj or "").strip()
    t = (topic or "").strip()
    if "বাংলাদেশ" in s:
        return "বাংলাদেশ বিষয়াবলি"
    if "বাংলা" in s or "Bangla" in s:
        return "বাংলা ভাষা ও সাহিত্য"
    if "English" in s or "ইংরেজি" in s:
        return "English Language & Literature"
    if "আন্তর্জাতিক" in s:
        return "আন্তর্জাতিক বিষয়াবলি"
    if "গণিত" in s or "Math" in s:
        return "গাণিতিক যুক্তি"
    if "মানসিক" in s or "মানসিক দক্ষতা" in t:
        return "মানসিক দক্ষতা"
    if "নৈতিকতা" in s or "সুশাসন" in s:
        return "নৈতিকতা, মূল্যবোধ ও সুশাসন"
    if "ভূগোল" in s or "দুর্যোগ" in s or "দুর্যোগ" in t or "ভূগোল" in t:
        return "ভূগোল, পরিবেশ ও দুর্যোগ ব্যবস্থাপনা"
    if s in ("কম্পিউটার ও তথ্যপ্রযুক্তি", "ICT", "কম্পিউটার ও আইসিটি") or any(k in t for k in ("মেমোরি", "লজিক", "IP", "ক্লাউড", "সাইবার", "ডাটাবেস", "ই-গভর্ন্যান্স")):
        return "কম্পিউটার ও তথ্যপ্রযুক্তি"
    if "বিজ্ঞান" in s:
        return "সাধারণ বিজ্ঞান"
    return s or "অন্যান্য"


def compute_agent_report(conn, curriculum, questions, progress, wrong_questions, attempts, settings):
    now = datetime.datetime.now()
    today_str = now.strftime("%Y-%m-%d")
    weekday = now.weekday()

    subj_map = {}
    topic_map = {}

    for w in curriculum:
        for d in w["days"]:
            for it in d["items"]:
                ns = normalize_subject(it["subject"], it.get("topic", ""))
                done = bool(progress.get(it["id"], False))

                if ns not in subj_map:
                    subj_map[ns] = {
                        "subject": ns,
                        "weight": SUBJECT_WEIGHTS.get(ns, 15),
                        "studyTotal": 0,
                        "studyDone": 0,
                        "studyPct": 0,
                        "qAttempted": 0,
                        "qCorrect": 0,
                        "qWrong": 0,
                        "accuracy": None,
                        "unmasteredMistakes": 0,
                        "lastActivityDate": None,
                        "daysInactive": None,
                        "status": "Not Started",
                    }
                subj_map[ns]["studyTotal"] += 1
                if done:
                    subj_map[ns]["studyDone"] += 1

                tkey = f"{ns}::{it['topic']}"
                if tkey not in topic_map:
                    topic_map[tkey] = {
                        "subject": ns,
                        "topic": it["topic"],
                        "week": w["week"],
                        "totalParts": 0,
                        "doneParts": 0,
                        "qCorrect": 0,
                        "qWrong": 0,
                        "firstIncompleteDay": None,
                    }
                topic_map[tkey]["totalParts"] += 1
                if done:
                    topic_map[tkey]["doneParts"] += 1
                elif topic_map[tkey]["firstIncompleteDay"] is None:
                    topic_map[tkey]["firstIncompleteDay"] = d["day"]

    for k, wt in SUBJECT_WEIGHTS.items():
        if k not in subj_map:
            subj_map[k] = {
                "subject": k,
                "weight": wt,
                "studyTotal": 0,
                "studyDone": 0,
                "studyPct": 0,
                "qAttempted": 0,
                "qCorrect": 0,
                "qWrong": 0,
                "accuracy": None,
                "unmasteredMistakes": 0,
                "lastActivityDate": None,
                "daysInactive": None,
                "status": "Not Started",
            }

    q_lookup = {q["id"]: q for q in questions}
    wrong_set = {w["question_id"] for w in wrong_questions}

    for qid in wrong_set:
        q = q_lookup.get(qid)
        if q:
            ns = normalize_subject(q["subject"], q.get("topic", ""))
            if ns in subj_map:
                subj_map[ns]["unmasteredMistakes"] += 1

    attempt_rows = conn.execute("SELECT answers_json, created_at, exam_type FROM exam_attempts ORDER BY id DESC").fetchall()
    for row in attempt_rows:
        try:
            answers = json.loads(row["answers_json"])
        except Exception:
            answers = []
        for ans in answers:
            q = q_lookup.get(ans.get("qid"))
            if not q:
                continue
            ns = normalize_subject(q["subject"], q.get("topic", ""))
            chosen = ans.get("chosen")
            if chosen is None:
                continue
            if ns in subj_map:
                subj_map[ns]["qAttempted"] += 1
                if chosen == q["correctIndex"]:
                    subj_map[ns]["qCorrect"] += 1
                else:
                    subj_map[ns]["qWrong"] += 1

            tkey = f"{ns}::{q['topic']}"
            if tkey in topic_map:
                if chosen == q["correctIndex"]:
                    topic_map[tkey]["qCorrect"] += 1
                else:
                    topic_map[tkey]["qWrong"] += 1

    activity_dates = [
        r["activity_date"]
        for r in conn.execute("SELECT DISTINCT activity_date FROM study_activity_log ORDER BY activity_date DESC").fetchall()
    ]
    streak = 0
    check_day = now.date()
    act_set = set(activity_dates)
    if today_str not in act_set and (check_day - datetime.timedelta(days=1)).strftime("%Y-%m-%d") in act_set:
        check_day = check_day - datetime.timedelta(days=1)
    while check_day.strftime("%Y-%m-%d") in act_set:
        streak += 1
        check_day = check_day - datetime.timedelta(days=1)

    today_actions_count = conn.execute(
        "SELECT COUNT(*) AS c FROM study_activity_log WHERE activity_date = ?", (today_str,)
    ).fetchone()["c"]

    subj_last_rows = conn.execute(
        "SELECT subject, MAX(activity_date) AS last_dt FROM study_activity_log GROUP BY subject"
    ).fetchall()
    for r in subj_last_rows:
        ns = normalize_subject(r["subject"])
        if ns in subj_map and r["last_dt"]:
            subj_map[ns]["lastActivityDate"] = r["last_dt"]
            try:
                subj_map[ns]["daysInactive"] = (now.date() - datetime.date.fromisoformat(r["last_dt"])).days
            except Exception:
                pass

    predicted_score = 0.0
    for ns, info in subj_map.items():
        if info["studyTotal"] > 0:
            info["studyPct"] = round((info["studyDone"] / info["studyTotal"]) * 100)
        if info["qAttempted"] > 0:
            info["accuracy"] = round((info["qCorrect"] / info["qAttempted"]) * 100)

        if info["unmasteredMistakes"] >= 2 or (info["accuracy"] is not None and info["accuracy"] < 60):
            info["status"] = "Needs Focus"
        elif info["studyPct"] >= 80 and (info["accuracy"] is None or info["accuracy"] >= 75):
            info["status"] = "Strong"
        elif info["studyDone"] > 0 or info["qAttempted"] > 0:
            info["status"] = "In Progress"
        else:
            info["status"] = "Not Started"

        acc_factor = (info["accuracy"] / 100.0) if info["accuracy"] is not None else (0.35 + 0.40 * (info["studyPct"] / 100.0))
        prep_factor = 0.55 + 0.45 * (info["studyPct"] / 100.0) if info["studyTotal"] > 0 else 0.75
        predicted_score += info["weight"] * acc_factor * prep_factor

    predicted_score = round(min(200.0, predicted_score), 1)

    next_week, next_day = 1, 1
    found_next = False
    for w in curriculum:
        for d in w["days"]:
            if any(not progress.get(it["id"], False) for it in d["items"]):
                next_week, next_day = w["week"], d["day"]
                found_next = True
                break
        if found_next:
            break

    actions = []
    reminders = []

    last_weekly = conn.execute(
        "SELECT created_at FROM exam_attempts WHERE exam_type = 'weekly' ORDER BY id DESC LIMIT 1"
    ).fetchone()
    days_since_weekly = 999
    if last_weekly:
        try:
            dt = datetime.datetime.fromisoformat(last_weekly["created_at"].replace("Z", ""))
            days_since_weekly = (now - dt).days
        except Exception:
            pass

    if weekday in (4, 5) and days_since_weekly >= 4:
        wk_bn = _bn_num(next_week)
        msg = f"আজ {'শুক্রবার' if weekday == 4 else 'শনিবার'} — সপ্তাহ {wk_bn}-এর সাপ্তাহিক পরীক্ষা ও রিক্যাপ দেওয়ার নির্ধারিত দিন।"
        reminders.append({"id": "rem_weekly", "level": "urgent", "title": "সাপ্তাহিক পরীক্ষার রিমাইন্ডার", "message": msg})
        actions.append({
            "priority": "Urgent",
            "title": f"সপ্তাহ {wk_bn} সাপ্তাহিক পরীক্ষা ও রিক্যাপ সম্পন্ন করুন",
            "reason": msg,
            "actionType": "weekly_exam",
            "week": next_week,
            "buttonText": f"সপ্তাহ {wk_bn} পরীক্ষা দিন",
        })

    if len(wrong_set) > 0:
        wrong_bn = _bn_num(len(wrong_set))
        lvl = "urgent" if len(wrong_set) >= 5 else "normal"
        reminders.append({
            "id": "rem_mistakes",
            "level": lvl,
            "title": f"ভুল নোটবুকে {wrong_bn}টি প্রশ্ন জমা আছে",
            "message": "নতুন টপিক শুরু করার আগে পুরনো ভুলগুলোর ৪-অপশন ব্যাখ্যা পড়ে Re-Test দিলে স্থায়ীভাবে মনে থাকবে।",
        })
        actions.append({
            "priority": "Urgent" if len(wrong_set) >= 5 else "High",
            "title": f"ভুল নোটবুকের {wrong_bn}টি প্রশ্ন ক্লিয়ার করুন",
            "reason": "যে প্রশ্নগুলো ভুল করেছেন, সেগুলো থেকেই পরীক্ষায় বারবার কনফিউশন হয়।",
            "actionType": "mistake_retest",
            "buttonText": "ভুল প্রশ্নের Re-Test দিন",
        })

    weak_subjects = [s for s in subj_map.values() if s["status"] == "Needs Focus"]
    for ws in sorted(weak_subjects, key=lambda x: (x["accuracy"] if x["accuracy"] is not None else 50))[:3]:
        acc_txt = f"{_bn_num(ws['accuracy'])}%" if ws["accuracy"] is not None else "কম"
        actions.append({
            "priority": "High",
            "title": f"{ws['subject']} শক্তিশালী করুন (সঠিকতা: {acc_txt}, ভুল: {_bn_num(ws['unmasteredMistakes'])}টি)",
            "reason": f"এই বিষয়ে নম্বর {_bn_num(ws['weight'])}। দুর্বলতা কাটাতে ফোকাসড রিকভারি কুইজ দিন।",
            "actionType": "recovery_quiz",
            "subject": ws["subject"],
            "buttonText": f"{ws['subject']} রিকভারি কুইজ",
        })

    not_started = [s for s in subj_map.values() if s["studyTotal"] > 0 and s["studyDone"] == 0]
    if today_actions_count == 0:
        rem_time = settings.get("reminder_time", "20:00")
        wk_bn = _bn_num(next_week)
        day_bn = _bn_num(next_day)
        reminders.append({
            "id": "rem_daily",
            "level": "high",
            "title": "আজকের মাইক্রো-স্টাডি এখনো শুরু হয়নি",
            "message": f"সপ্তাহ {wk_bn}, দিন {day_bn}-এর ছোট অংশগুলো পড়ে ডেইলি কুইজ দিন (অ্যালার্ট সময়: {rem_time})।",
        })
        actions.append({
            "priority": "High",
            "title": f"আজকের রুটিন: সপ্তাহ {wk_bn}, দিন {day_bn} শেষ করুন",
            "reason": "প্রতিদিন অল্প করে ৬-ভাগ টপিক শেষ করলে ভার্সিটির ক্লাস-ল্যাবের চাপেও সিলেবাস জমে থাকবে না।",
            "actionType": "open_study",
            "week": next_week,
            "day": next_day,
            "buttonText": f"দিন {day_bn} পড়তে যান",
        })
    elif not_started:
        actions.append({
            "priority": "Routine",
            "title": f"{not_started[0]['subject']} বিষয়টি দিয়ে নতুন চক্র শুরু করুন",
            "reason": "সকল বিষয়ের ভারসাম্য বজায় রাখতে প্রতিদিন প্রতিটি বিষয় থেকেই সামান্য পড়া উচিত।",
            "actionType": "open_study",
            "week": next_week,
            "day": next_day,
            "buttonText": "স্টাডি ইঞ্জিনে যান",
        })

    weak_topics = [
        t for t in topic_map.values()
        if t["qWrong"] > 0 or (t["doneParts"] > 0 and t["doneParts"] < t["totalParts"])
    ]

    return {
        "generatedAt": now.strftime("%Y-%m-%d %H:%M"),
        "streakDays": streak,
        "todayActionsCount": today_actions_count,
        "predictedScore": predicted_score,
        "nextWeek": next_week,
        "nextDay": next_day,
        "subjectBreakdown": sorted(subj_map.values(), key=lambda x: -x["weight"]),
        "weakTopics": weak_topics[:8],
        "actions": actions,
        "reminders": reminders,
    }


def _strip_html(text: str) -> str:
    clean = re.sub(r"<[^>]+>", " ", html.unescape(text or ""))
    return re.sub(r"\s+", " ", clean).strip()


def _format_pubdate(raw_date: str) -> str:
    if not raw_date:
        return datetime.datetime.now().strftime("%Y-%m-%d")
    try:
        dt = parsedate_to_datetime(raw_date)
        return dt.strftime("%Y-%m-%d %H:%M")
    except Exception:
        return raw_date[:22]


def sync_online_intel(conn, force=False):
    today_str = datetime.datetime.now().strftime("%Y-%m-%d")
    last_sync_row = conn.execute("SELECT value FROM app_settings WHERE key = 'last_online_sync_date'").fetchone()
    if not force and last_sync_row and last_sync_row["value"] == today_str:
        return {"ok": True, "skipped": True, "added": 0, "message": "Already synced today"}

    feeds = conn.execute("SELECT * FROM feed_sources WHERE enabled = 1").fetchall()
    added_count = 0
    errors = []

    for feed in feeds:
        try:
            req = urllib.request.Request(
                feed["url"],
                headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) BCSPrepMaster/1.0"},
            )
            with urllib.request.urlopen(req, timeout=8) as resp:
                raw_xml = resp.read()
            root = ET.fromstring(raw_xml)
            items = root.findall(".//item")[:12]
            for it in items:
                title = (it.findtext("title") or "").strip()
                link = (it.findtext("link") or "").strip()
                pub = _format_pubdate(it.findtext("pubDate") or "")
                desc = _strip_html(it.findtext("description") or "")
                source_el = it.find("source")
                src_name = source_el.text.strip() if (source_el is not None and source_el.text) else feed["name"]
                if not title:
                    continue

                digest = hashlib.sha1((link or title).encode("utf-8")).hexdigest()[:16]
                item_id = f"rss_{digest}"
                cur = conn.execute(
                    """
                    INSERT OR IGNORE INTO online_intel (id, title, source, category, url, pub_date, summary)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                    """,
                    (item_id, title, src_name, feed["category"], link, pub, desc[:260]),
                )
                if cur.rowcount > 0:
                    added_count += 1
        except Exception as exc:
            errors.append(f"{feed['name']}: {str(exc)[:80]}")

    conn.execute(
        "INSERT INTO app_settings (key, value) VALUES ('last_online_sync_date', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        (today_str,),
    )
    conn.execute(
        "INSERT INTO app_settings (key, value) VALUES ('last_online_sync_time', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        (datetime.datetime.now().strftime("%Y-%m-%d %H:%M"),),
    )
    conn.commit()
    return {
        "ok": len(errors) < len(feeds) or len(feeds) == 0,
        "skipped": False,
        "added": added_count,
        "errors": errors,
        "syncedAt": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"),
    }


def send_desktop_notification(title: str, message: str):
    """Fire a non-blocking desktop notification on macOS (osascript) or Windows (PowerShell)."""
    if sys.platform == "darwin":
        safe_title = title.replace("\\", "\\\\").replace('"', '\\"').replace("\n", " ")[:90]
        safe_msg = message.replace("\\", "\\\\").replace('"', '\\"').replace("\n", " ")[:220]
        script = f'display notification "{safe_msg}" with title "{safe_title}"'
        try:
            subprocess.Popen(
                ["osascript", "-e", script],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            return True
        except Exception:
            return False

    if sys.platform.startswith("win"):
        safe_title = title.replace("'", "''").replace('"', "")[:90]
        safe_msg = message.replace("'", "''").replace('"', "")[:220]
        ps_script = (
            "Add-Type -AssemblyName System.Windows.Forms; "
            "$n = New-Object System.Windows.Forms.NotifyIcon; "
            "$n.Icon = [System.Drawing.SystemIcons]::Information; "
            "$n.Visible = $true; "
            f"$n.ShowBalloonTip(7000, '{safe_title}', '{safe_msg}', [System.Windows.Forms.ToolTipIcon]::Info); "
            "Start-Sleep -Milliseconds 1500; "
            "$n.Dispose()"
        )
        try:
            subprocess.Popen(
                ["powershell", "-NoProfile", "-WindowStyle", "Hidden", "-Command", ps_script],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                creationflags=0x08000000,
            )
            return True
        except Exception:
            return False

    return False


send_windows_notification = send_desktop_notification
