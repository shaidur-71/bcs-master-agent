import os
import shutil
import subprocess
import threading
import time
import webbrowser
from pathlib import Path

from app import DATA_DIR, start_server

LOG_PATH = DATA_DIR / "launcher_log.txt"


def log_msg(msg: str):
    try:
        with open(LOG_PATH, "a", encoding="utf-8") as f:
            f.write(f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] {msg}\n")
    except Exception:
        pass


def find_browser_executable():
    candidates = [
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
        "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    ]
    for c in candidates:
        if os.path.exists(c):
            return c
    for name in ("google-chrome", "chromium", "msedge", "chrome"):
        found = shutil.which(name)
        if found:
            return found
    return None


def main():
    try:
        server, port = start_server(0)
    except Exception as exc:
        log_msg(f"Failed to start server: {exc}")
        raise

    url = f"http://127.0.0.1:{port}/"
    log_msg(f"Server started at {url}")

    server_thread = threading.Thread(target=server.serve_forever, daemon=True)
    server_thread.start()
    time.sleep(0.25)

    browser_exe = find_browser_executable()
    local_app = os.environ.get("LOCALAPPDATA")
    profile_dir = (Path(local_app) / "BCS_Master_Desktop_Profile") if local_app else (DATA_DIR / ".desktop_profile")
    profile_dir.mkdir(parents=True, exist_ok=True)

    stale_lock = profile_dir / "lockfile"
    if stale_lock.exists():
        try:
            stale_lock.unlink()
        except Exception:
            pass

    if browser_exe:
        cmd = [
            browser_exe,
            f"--app={url}",
            f"--user-data-dir={profile_dir}",
            "--window-size=1360,860",
            "--new-window",
            "--no-first-run",
            "--no-default-browser-check",
        ]
        try:
            t0 = time.time()
            proc = subprocess.Popen(cmd)
            proc.wait()
            elapsed = time.time() - t0
            if elapsed < 4.0:
                log_msg("Browser process handed off immediately; keeping server alive.")
                while True:
                    time.sleep(2)
        except Exception as exc:
            log_msg(f"Browser launch exception: {exc}")
            webbrowser.open(url)
            while True:
                time.sleep(2)
    else:
        webbrowser.open(url)
        try:
            while True:
                time.sleep(2)
        except KeyboardInterrupt:
            pass

    server.shutdown()
    server.server_close()


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        log_msg(f"Fatal launcher error: {e}")
        raise
