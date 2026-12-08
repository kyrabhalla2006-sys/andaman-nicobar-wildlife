#!/usr/bin/env python3
"""
Andaman & Nicobar Wildlife-First Ecotourism Platform — Local Dev & Persistence Server
Zero external dependencies (uses Python 3 standard library only).

Features:
- Serves /assets/* from ./public/assets/*
- Serves /src/* from ./src/*
- Supports clean History API multi-page routes (direct open & refresh on every URL)
- Persists live bookings, sightings, moderation decisions, closures, and CMS edits to ./data/db.json
"""

import http.server
import json
import mimetypes
import os
import sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
PUBLIC_DIR = ROOT / "public"
DATA_FILE = ROOT / "data" / "db.json"
PORT = int(os.environ.get("PORT", "4173"))

mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("font/woff", ".woff")
mimetypes.add_type("font/otf", ".otf")
mimetypes.add_type("font/ttf", ".ttf")


class PlatformHandler(http.server.BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        sys.stdout.write(f"[andaman-platform] {self.address_string()} - {format % args}\n")

    def _send_json(self, payload, status=200):
        body = json.dumps(payload, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _serve_file(self, filepath: Path):
        if not filepath.is_file():
            self.send_error(404, "File not found")
            return
        ctype, _ = mimetypes.guess_type(str(filepath))
        if not ctype:
            ctype = "application/octet-stream"
        data = filepath.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        if str(filepath).endswith((".jpg", ".jpeg", ".png", ".webp", ".svg", ".woff2")):
            self.send_header("Cache-Control", "public, max-age=3600")
        else:
            self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        parsed = urlparse(self.path)
        req_path = parsed.path

        # Persistence API GET
        if req_path == "/api/state":
            if DATA_FILE.exists():
                try:
                    return self._send_json(json.loads(DATA_FILE.read_text(encoding="utf-8")))
                except Exception:
                    return self._send_json({})
            return self._send_json({})

        # Serve organised /images/... and /logo/... directories directly from project root
        if req_path.startswith("/images/") or req_path.startswith("/logo/"):
            target = (ROOT / req_path.lstrip("/")).resolve()
            if str(target).startswith(str(ROOT)) and target.is_file():
                return self._serve_file(target)
            self.send_error(404, f"Asset not found: {req_path}")
            return

        # Map /assets/... or /public/assets/... to ./public/assets/... (fonts & legacy support)
        if req_path.startswith("/assets/"):
            target = (PUBLIC_DIR / req_path.lstrip("/")).resolve()
            if str(target).startswith(str(PUBLIC_DIR)) and target.is_file():
                return self._serve_file(target)
            self.send_error(404, f"Asset not found: {req_path}")
            return

        if req_path.startswith("/public/assets/"):
            target = (ROOT / req_path.lstrip("/")).resolve()
            if str(target).startswith(str(PUBLIC_DIR)) and target.is_file():
                return self._serve_file(target)
            self.send_error(404, f"Asset not found: {req_path}")
            return

        # Serve static /src/... and /dist/... files
        if req_path.startswith("/src/") or req_path.startswith("/dist/"):
            target = (ROOT / req_path.lstrip("/")).resolve()
            if str(target).startswith(str(ROOT)) and target.is_file():
                return self._serve_file(target)
            self.send_error(404, f"Source file not found: {req_path}")
            return

        # Any direct file in root (e.g. favicon)
        direct = (ROOT / req_path.lstrip("/")).resolve()
        if req_path != "/" and str(direct).startswith(str(ROOT)) and direct.is_file():
            return self._serve_file(direct)

        # Clean multi-page route fallback -> inject <base href="/"> for nested HTTP routes
        html_text = (ROOT / "index.html").read_text(encoding="utf-8")
        html_text = html_text.replace("<head>", '<head>\n    <base href="/" />', 1)
        data = html_text.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(data)
        return

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/state":
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            try:
                payload = json.loads(raw.decode("utf-8"))
                DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
                DATA_FILE.write_text(json.dumps(payload, indent=2), encoding="utf-8")
                return self._send_json({"ok": True})
            except Exception as exc:
                return self._send_json({"ok": False, "error": str(exc)}, status=400)
        self.send_error(404, "Endpoint not found")


if __name__ == "__main__":
    server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), PlatformHandler)
    print(f"Andaman & Nicobar Wildlife-First Platform running at http://127.0.0.1:{PORT}")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
