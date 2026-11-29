import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,sep,extname,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFile} from 'node:child_process';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'dist');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};
const server=createServer(async(req,res)=>{
  try{
    const pathname=decodeURIComponent(new URL(req.url??'/', 'http://localhost').pathname);
    const file=resolve(root,pathname==='/'?'index.html':pathname.slice(1));
    if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403);res.end();return}
    const bytes=await readFile(file);
    res.writeHead(200,{'content-type':mime[extname(file)]??'application/octet-stream','cache-control':'no-cache'});
    res.end(bytes);
  }catch{res.writeHead(404);res.end('Fichier introuvable')}
});
server.listen(0,'127.0.0.1',()=>{
  const address=server.address();
  if(!address||typeof address==='string')throw new Error('Adresse locale indisponible');
  const url=`http://127.0.0.1:${address.port}/`;
  console.log(`Présentation prête : ${url}`);
  if(process.platform==='win32')execFile('cmd',['/c','start','',url],{windowsHide:true});
});
