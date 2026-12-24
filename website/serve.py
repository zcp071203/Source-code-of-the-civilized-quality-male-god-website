#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""本地静态预览服务器：支持 Range 请求（音频/视频拖动），自动补 UTF-8 编码。
启动后默认用系统默认浏览器打开首页 index.html；加 --no-open 可关掉。"""
import os
import sys
import socket
import mimetypes
import threading
import webbrowser
import http.server
import socketserver

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = 8899
NO_OPEN = "--no-open" in sys.argv
for _a in sys.argv[1:]:
    if _a.isdigit():
        PORT = int(_a)
        break

mimetypes.add_type("text/html; charset=utf-8", ".html")
mimetypes.add_type("application/javascript; charset=utf-8", ".js")
mimetypes.add_type("text/css; charset=utf-8", ".css")
mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("audio/mpeg", ".mp3")
mimetypes.add_type("font/woff2", ".woff2")


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def log_message(self, fmt, *args):
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    def translate_path(self, path):
        filename = super().translate_path(path)
        if filename in {os.path.join(ROOT, slug) for slug in
                        ("index", "campus", "online", "game", "join", "feedback", "music")}:
            return filename + ".html"
        return filename

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionAbortedError, ConnectionResetError):
            # The browser cancelled a transfer on navigation or media seek.
            self.close_connection = True

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)
        with open(os.path.join(ROOT, "404.html"), "rb") as page:
            body = page.read()
        self.send_response(404)
        self.send_header("Content-Type","text/html; charset=utf-8")
        self.send_header("Content-Length",str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            return super().send_head()
        rng = self.headers.get("Range")
        if not rng or not os.path.isfile(path):
            return super().send_head()

        ctype = self.guess_type(path)
        try:
            f = open(path, "rb")
        except OSError:
            self.send_error(404, "File not found")
            return None

        size = os.fstat(f.fileno()).st_size
        try:
            spec = rng.strip().replace("bytes=", "")
            start_s, end_s = spec.split("-", 1)
            if start_s == "":
                length = int(end_s)
                start = max(0, size - length)
                end = size - 1
            else:
                start = int(start_s)
                end = int(end_s) if end_s else size - 1
            end = min(end, size - 1)
            if start > end:
                raise ValueError
        except Exception:
            f.close()
            self.send_response(416)
            self.send_header("Content-Range", "bytes */%d" % size)
            self.end_headers()
            return None

        self.send_response(206)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Range", "bytes %d-%d/%d" % (start, end, size))
        self.send_header("Content-Length", str(end - start + 1))
        self.end_headers()
        f.seek(start)
        return _SliceReader(f, end - start + 1)


class _SliceReader:
    def __init__(self, f, remaining):
        self.f = f
        self.remaining = remaining

    def read(self, amt=None):
        if self.remaining <= 0:
            return b""
        if amt is None or amt > self.remaining:
            amt = self.remaining
        data = self.f.read(amt)
        self.remaining -= len(data)
        return data

    def close(self):
        self.f.close()


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 128


def port_in_use(port):
    """Windows 上 allow_reuse_address 会让重复绑定"成功"，光靠 bind 异常判断不住，
    所以先主动连一下。连得上说明上一个预览还活着。"""
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.settimeout(0.4)
    try:
        return s.connect_ex(("127.0.0.1", port)) == 0
    finally:
        s.close()


if __name__ == "__main__":
    os.chdir(ROOT)
    url = "http://127.0.0.1:%d/" % PORT

    if port_in_use(PORT):
        print("Port %d busy, opening %s" % (PORT, url), flush=True)
        if not NO_OPEN:
            webbrowser.open(url)
        sys.exit(0)

    try:
        httpd = Server(("127.0.0.1", PORT), Handler)
    except OSError as e:
        print("Bind %d failed: %s" % (PORT, e), flush=True)
        sys.exit(1)

    with httpd:
        url = "http://127.0.0.1:%d/" % httpd.server_address[1]
        print("Serving %s at http://127.0.0.1:%d/" % (ROOT, PORT), flush=True)
        print("Home: %s" % url, flush=True)
        if not NO_OPEN:
            threading.Timer(0.7, lambda: webbrowser.open(url)).start()
        httpd.serve_forever()
