"""Private, loopback-only V19 preview. Never publish the recovered source archive."""
import argparse, hashlib, json, pathlib, shutil, threading, urllib.parse
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from PIL import Image, ImageOps
BASE=pathlib.Path.home()/'Downloads'
SCRIPT=pathlib.Path(__file__).resolve().parent
CURATION=BASE/'hady-v18-curation'
SOURCE=BASE/'hady-v18-archive'
PREVIEW=BASE/'hady-v19-preview'
CACHE=PREVIEW/'cache'
PREVIEW.mkdir(exist_ok=True);CACHE.mkdir(exist_ok=True)
for name in ('index.html','style.css','app.js'):
    template=SCRIPT/name
    if not template.is_file():template=SCRIPT/('hady_v19_'+name)
    shutil.copyfile(template,PREVIEW/name)
data=json.loads((CURATION/'project-catalog-v18.json').read_text(encoding='utf-8'))
asset_index=json.loads((CURATION/'asset-index.json').read_text(encoding='utf-8'))
assets={x['path']:x for x in asset_index}
assert data['summary']['gallery_unique']==2956
metadata_file=SCRIPT/'hady_v19_metadata.json'
if metadata_file.is_file():metadata=json.loads(metadata_file.read_text(encoding='utf-8-sig'))
else:
    original=json.loads((SCRIPT.parent.parent/'src'/'data'/'portfolio.json').read_text(encoding='utf-8'))
    metadata={'about':original.get('about',''),'contact':original.get('taplink') or 'https://www.instagram.com/hadygraphy/'}
selection=json.loads((CURATION/'creative-selection-v18-7.json').read_text(encoding='utf-8'))
edits={str(x['id']):x for x in selection['projects']+selection['instagramSelections']}
allowed={}
def frame(path,title):
    a=assets[path]
    key=a['sha256']
    allowed[key]=path
    return {'thumb':'/media/'+key+'/thumb.webp','full':'/media/'+key+'/full.webp','width':a['width'],'height':a['height'],'alt':title+' — photograph by Hady Osama'}
projects=[]
for p in data['projects']:
    if not p['hero']:continue
    out={k:p[k] for k in ('id','title','world','tier')}
    out['hero']=frame(p['hero'],p['title'])
    out['selected']=[frame(x,p['title']) for x in p['selected']]
    out['gallery']=[frame(x,p['title']) for x in p['gallery']]
    out['direction']='A photographic sequence from Hady Osama’s recovered project archive.'
    projects.append(out)
payload={'projects':projects,'summary':data['summary'],**metadata}
(PREVIEW/'catalog.js').write_text('window.V19_CATALOG='+json.dumps(payload,ensure_ascii=True,separators=(',',':'))+';\n',encoding='utf-8')
assert len(projects)==86 and len(allowed)==2956
assert all((SOURCE/path).is_file() for path in allowed.values())
locks={};guard=threading.Lock()
def render(key,size):
    target=CACHE/(key+'-'+size+'.webp')
    if target.is_file():return target
    with guard:lock=locks.setdefault(str(target),threading.Lock())
    with lock:
        if not target.is_file():
            im=ImageOps.exif_transpose(Image.open(SOURCE/allowed[key])).convert('RGB')
            limit=640 if size=='thumb' else 2200
            im.thumbnail((limit,limit),Image.Resampling.LANCZOS)
            tmp=target.with_suffix('.tmp')
            im.save(tmp,format='WEBP',quality=80 if size=='thumb' else 88,method=4)
            tmp.replace(target)
    return target
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        route=urllib.parse.urlsplit(self.path).path
        files={'/':('index.html','text/html; charset=utf-8'),'/index.html':('index.html','text/html; charset=utf-8'),'/style.css':('style.css','text/css'),'/app.js':('app.js','text/javascript'),'/catalog.js':('catalog.js','text/javascript')}
        if route in files:
            name,mime=files[route];f=PREVIEW/name
        elif route.startswith('/media/'):
            parts=route.split('/')
            if len(parts)!=4 or parts[2] not in allowed or parts[3] not in ('thumb.webp','full.webp'):
                self.send_error(404);return
            try:f=render(parts[2],parts[3].split('.')[0]);mime='image/webp'
            except Exception as e:
                print('IMAGE_ERROR',parts[2],str(e),flush=True);self.send_error(500);return
        else:self.send_error(404);return
        self.send_response(200);self.send_header('Content-Type',mime);self.send_header('Content-Length',str(f.stat().st_size))
        self.send_header('Cache-Control','private, max-age=86400' if mime=='image/webp' else 'no-cache')
        self.send_header('X-Content-Type-Options','nosniff');self.end_headers()
        try:
            with f.open('rb') as fp:shutil.copyfileobj(fp,self.wfile)
        except (BrokenPipeError,ConnectionResetError):pass
    def log_message(self,format,*args):pass
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('--port',type=int,default=8190);args=ap.parse_args()
    print('CATALOG',len(projects),'projects',len(allowed),'unique photographs',flush=True)
    first=projects[0]['hero']['full'].split('/')[2];print('FIRST_ASSET',render(first,'full').stat().st_size,flush=True)
    server=ThreadingHTTPServer(('127.0.0.1',args.port),Handler)
    print('READY http://127.0.0.1:'+str(args.port)+'/',flush=True);server.serve_forever()
