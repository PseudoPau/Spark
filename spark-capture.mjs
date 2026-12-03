import fs from 'node:fs/promises';
import path from 'node:path';
import {randomUUID} from 'node:crypto';

const TYPES = new Set(['Question','Observation','Idea','Experiment','Fragment']);
const LIMIT = 64 * 1024;

export async function handleSparkCapture(req,res,pathname,{root,port}){
  if(pathname !== '/api/spark-capture') return false;
  const respond=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body));};
  if(req.method !== 'POST'){respond(405,{error:'POST required'});return true;}
  // This authoring endpoint is for the existing loopback-only server, not Pages.
  const hosts=new Set(['127.0.0.1:'+port,'localhost:'+port,'[::1]:'+port]);
  if(!hosts.has(req.headers.host)||req.headers.origin!=='http://'+req.headers.host||
     !/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||'')){
    respond(403,{error:'Local same-origin JSON requests only'});return true;
  }
  try{
    let bytes=0;const parts=[];
    for await(const chunk of req){bytes+=chunk.length;if(bytes>LIMIT){respond(413,{error:'Draft too large'});return true;}parts.push(chunk);}
    let data;try{data=JSON.parse(Buffer.concat(parts).toString('utf8'));}catch{respond(400,{error:'Invalid JSON'});return true;}
    if(!data||typeof data!=='object'||!TYPES.has(data.type)||typeof data.body!=='string'||!data.body.trim()||
       data.body.length>20000||typeof data.title!=='string'||data.title.length>300||
       typeof data.source!=='string'||data.source.length>2000){respond(400,{error:'Invalid draft fields'});return true;}
    const date=new Date().toISOString(),id=date.slice(0,10)+'-'+randomUUID();
    const dir=path.join(root,'private','sparks');
    await fs.mkdir(dir,{recursive:true,mode:0o700});
    const real=await fs.realpath(dir),rootReal=await fs.realpath(root);
    if(real!==path.join(rootReal,'private','sparks'))throw Error('Draft directory must not be a symlink');
    const oneLine=s=>s.replace(/[\r\n]+/g,' ').trim();
    const markdown='# '+(oneLine(data.title)||'Untitled Spark')+'\n\nType: '+data.type+'\nStatus: draft\nCreated: '+date+'\n\n'+data.body.trim()+'\n\nSource: '+oneLine(data.source)+'\n';
    const name=id+'.md';
    await fs.writeFile(path.join(dir,name),markdown,{encoding:'utf8',flag:'wx',mode:0o600});
    respond(201,{path:'private/sparks/'+name});
  }catch(error){console.error('Spark capture failed',error);if(!res.headersSent)respond(500,{error:'Unable to save local draft'});}
  return true;
}
