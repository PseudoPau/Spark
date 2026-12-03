import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createContentAdmin} from './content-admin.mjs';
import {handleSparkCapture} from './spark-capture.mjs';

const ROOT=path.dirname(fileURLToPath(import.meta.url));
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.json':'application/json; charset=utf-8','.md':'text/plain; charset=utf-8'};

class HttpError extends Error{constructor(status,message){super(message);this.status=status;}}

// Spark owns writing sources and the local authoring UI. No model calls.
export function createSparkServer(options={}){
  const root=options.root||ROOT,port=Number(options.port??process.env.SPARK_PORT??4340);
  const publicRoot=path.join(root,'public');
  const contentAdmin=options.contentAdmin||createContentAdmin({root});

  const server=http.createServer(async(req,res)=>{
    try{
      const url=new URL(req.url,`http://127.0.0.1:${port}`);
      let pathname;try{pathname=decodeURIComponent(url.pathname)}catch{throw new HttpError(400,'路径格式无效。');}
      if(await handleSparkCapture(req,res,pathname,{root,port:server.address()?.port||port}))return;
      if(await contentAdmin.handle(req,res,pathname))return;
      if(!['GET','HEAD'].includes(req.method))throw new HttpError(405,'此方法不受支持。');
      if(pathname==='/'){res.writeHead(302,{Location:'/editor/index.html','Cache-Control':'no-store'});res.end();return;}
      if(pathname==='/favicon.ico'){res.writeHead(204);res.end();return;}
      const exported=pathname.startsWith('/exports/');
      const serveRoot=exported?path.join(root,'exports'):publicRoot;
      const file=path.resolve(serveRoot,'.'+(exported?pathname.slice('/exports'.length):pathname));
      if(!file.startsWith(serveRoot+path.sep))throw new HttpError(403,'路径超出范围。');
      if(!fs.existsSync(file)||!fs.statSync(file).isFile())throw new HttpError(404,'文件不存在。');
      res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'});
      if(req.method==='HEAD')res.end();else fs.createReadStream(file).pipe(res);
    }catch(error){
      const status=error.status||500;
      if(!res.headersSent){res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'});res.end(status===500?'服务暂时无法处理此请求。':error.message);}
      else res.end();
      if(!error.status)console.error('Graybox request failed:',error);
    }
  });
  return {server,port,close:()=>new Promise(resolve=>server.close(resolve))};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const app=createSparkServer();
  app.server.listen(app.port,'127.0.0.1',()=>console.log(`Spark: http://127.0.0.1:${app.port}`));
  for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>app.close().then(()=>process.exit(0)));
}
