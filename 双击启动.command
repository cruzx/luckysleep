#!/bin/bash
cd "$(dirname "$0")/Web" || exit
python3 - <<'PY'
import http.server,webbrowser
try:
 server=http.server.ThreadingHTTPServer(('127.0.0.1',8931),http.server.SimpleHTTPRequestHandler)
except OSError:
 import urllib.request
 if urllib.request.urlopen('http://127.0.0.1:8931/petal.js',timeout=2).read()!=open('petal.js','rb').read(): raise
 webbrowser.open('http://127.0.0.1:8931/')
 raise SystemExit
with server:
 webbrowser.open('http://127.0.0.1:8931/')
 server.serve_forever()
PY
