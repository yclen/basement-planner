import http.server,json,os,sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.js':'text/javascript'}
    def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
    def do_POST(s):  # only pack.html uses this, and only for these three files
        q={'/save/high':'high','/save/light':'light','/save/fine':'fine'}.get(s.path);o=s.headers.get('Origin','');n=int(s.headers.get('Content-Length',0))
        if not q or o not in('http://localhost:%d'%s.server.server_port,'http://127.0.0.1:%d'%s.server.server_port) or not 0<n<150_000_000:return s.send_error(403)
        b=s.rfile.read(n);open(f'assets/models-{q}.bin','wb').write(b)
        z={k:os.path.getsize(f'assets/models-{k}.bin') for k in('high','light','fine') if os.path.exists(f'assets/models-{k}.bin')}
        open('src/packs.js','w').write('// Saved model files and their sizes in bytes. Written by pack.html.\nexport default '+json.dumps(z)+';\n')
        s.send_response(204);s.end_headers()
    def log_message(s,*a):pass
class S(http.server.ThreadingHTTPServer):request_queue_size=256;daemon_threads=True
S(('127.0.0.1',int(sys.argv[1]) if len(sys.argv)>1 else 8124),H).serve_forever()
