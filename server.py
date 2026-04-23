import http.server
import socketserver
import os

PORT = int(os.environ.get('PORT', 3000))
os.chdir('/home/workspace/tejaswini-portfolio/dist')

Handler = http.server.SimpleHTTPRequestHandler

class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True

with ReusableTCPServer(("", PORT), Handler) as httpd:
    print(f"Serving at port {PORT}")
    httpd.serve_forever()
