import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomUUID} from 'node:crypto';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../frontend');
const sessions=new Map();
const categories=['food','education','elderly','accessibility','essentials','other'];
const areas=['Pune','Wagholi','Hadapsar','Kothrud','Pimpri'];
const statuses=['pending','open','assigned','completed','rejected','cancelled'];
const donations=['food','books'];
const defaultData=()=>({requests:[
{id:'r1',category:'education',area:'Pune',description:'School supplies for a fictional student.',status:'open',mine:false},
{id:'r2',category:'elderly',area:'Wagholi',description:'Grocery collection for a fictional resident.',status:'assigned',mine:true,volunteer:'Asha (demo)'},
{id:'r3',category:'food',area:'Hadapsar',description:'Sealed food parcels for a fictional family.',status:'pending',mine:false}
],donations:[{id:'d1',category:'books',area:'Pune',description:'5 used textbooks, good condition.',status:'open',mine:false},{id:'d2',category:'food',area:'Kothrud',description:'3 sealed shelf-stable food packets.',status:'open',mine:false}],profile:null});
function clean(s,n=300){return typeof s==='string'?s.trim().slice(0,n):''}
function validateData(d){if(!d||!Array.isArray(d.requests)||!Array.isArray(d.donations)||d.requests.length>100||d.donations.length>100)return false;
return [...d.requests,...d.donations].every(x=>x&&typeof x.id==='string'&&x.id.length<=80&&typeof x.description==='string'&&x.description.length<=300&&areas.includes(x.area)&&statuses.includes(x.status)&&[...categories,...donations].includes(x.category)&&typeof x.mine==='boolean'&&(!x.volunteer||typeof x.volunteer==='string'&&x.volunteer.length<=80))&&(!d.profile||areas.includes(d.profile.area)&&categories.includes(d.profile.category));}
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
export const server=createServer(async(req,res)=>{
res.setHeader('X-Content-Type-Options','nosniff');
res.setHeader('Referrer-Policy','no-referrer');
res.setHeader('X-Frame-Options','DENY');
res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'");
const url=new URL(req.url,'http://localhost');
const send=(status,v)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(v));};
try{
if(url.pathname==='/api/health')return send(200,{ok:true,mode:'demo'});
if(url.pathname==='/api/state'){
 let sid=/\bsahaay_session=([a-f0-9-]+)/.exec(req.headers.cookie||'')?.[1];
 const now=Date.now(); for(const [key,session] of sessions)if(now-session.touched>86400000)sessions.delete(key);
 if(!sid||!sessions.has(sid)){if(sessions.size>=1000)return send(503,{error:'Demo capacity reached'});sid=randomUUID();sessions.set(sid,{data:defaultData(),touched:now});res.setHeader('Set-Cookie','sahaay_session='+sid+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400'+(req.headers['x-forwarded-proto']==='https'?'; Secure':''));}
 const session=sessions.get(sid);session.touched=now;
 if(req.method==='GET')return send(200,session.data);
 if(req.method==='DELETE'){session.data=defaultData();return send(200,session.data);}
 if(req.method==='PUT'){
 if(!String(req.headers['content-type']).startsWith('application/json'))return send(415,{error:'JSON required'});
 let body='';for await(const chunk of req){body+=chunk;if(body.length>100000)return send(413,{error:'Too much data'});}
 let data;try{data=JSON.parse(body)}catch{return send(400,{error:'Invalid JSON'})}
 if(!validateData(data))return send(400,{error:'Invalid demo state'});
 session.data={requests:data.requests.map(x=>({id:clean(x.id,80),category:x.category,area:x.area,description:clean(x.description),status:x.status,mine:x.mine,volunteer:clean(x.volunteer,80)})),donations:data.donations.map(x=>({id:clean(x.id,80),category:x.category,area:x.area,description:clean(x.description),status:x.status,mine:x.mine})),profile:data.profile?{area:data.profile.area,category:data.profile.category}:null};return send(200,session.data);
 }return send(405,{error:'Method not allowed'});
}
if(!['GET','HEAD'].includes(req.method))return send(405,{error:'Method not allowed'});
const file=url.pathname==='/'?'index.html':url.pathname.slice(1);
if(!['index.html','style.css','app.js'].includes(file))return send(404,{error:'Not found'});
const bytes=await readFile(resolve(root,file));res.writeHead(200,{'Content-Type':mime[extname(file)]});res.end(req.method==='HEAD'?undefined:bytes);
}catch(e){if(!res.headersSent)send(500,{error:'Unexpected server error'});else res.end();}
});
if(process.argv[1]===fileURLToPath(import.meta.url))server.listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log('Sahaay AI demo running'));
