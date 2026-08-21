import http.server
import socketserver
import threading
import webbrowser

PORT = 8000
URL = f"http://localhost:{PORT}/index.html"


def main():
    handler = http.server.SimpleHTTPRequestHandler
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        threading.Timer(0.5, lambda: webbrowser.open(URL)).start()
        print(f"Serving at {URL}")
        httpd.serve_forever()


if __name__ == "__main__":
    main()
