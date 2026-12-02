import{readdirSync as RD,readFileSync as RF,writeFileSync as WF,mkdirSync as MK}from'node:fs';
let refs=[];
const[D,V,R,N,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>[c]),isE=Array.isArray,th=e=>{throw e},
fin=x=>Number.isFinite(x)?x:U,EM=Date.UTC(1899,11,30),M=Math,PRI=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(\())/y,PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
rf=w=>[w.charCodeAt(0)-64,+w.slice(1)],parse=src=>{let i=0;
const ws=()=>{while(/\s/.test(src[i]||''))i++},
pk=()=>{ws();
const t=src.slice(i,i+2);
return t==='<>'||t==='<='||t==='>='?t:'+-*/^&=<>%(),'.includes(src[i])?src[i]:''},
eat=v=>{ws();
if(src[i]!==v)th(0);
i++},
prim=()=>{PRI.lastIndex=i;
const m=PRI.exec(src);
if(!m)th(0);
i=PRI.lastIndex;
if(m[1])return[0,+m[1]];
if(m[2])return[0,m[2].slice(1,-1).replaceAll('""','"')];
if(m[5]){const e=ex(0);
eat(')');
return e}if(m[3]){const p=m[3].replaceAll('$','').split(':'),a=rf(p[0]);
let n=[1,a[0],a[1]];
if(p[1]){const b=rf(p[1]);
n=[2,M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])]}refs.push(n);
return n}const nm=m[4].toUpperCase();
if(pk()==='('){i++;
const args=[];
while(pk()!==')'){args.push(ex(0));
if(pk()===',')i++}eat(')');
return[6,nm,args]}return nm==='TRUE'||nm==='FALSE'?[0,nm==='TRUE']:[7]},
un=()=>{const op=pk();
if(op==='-'||op==='+'){i++;
return[4,op,un()]}let a=prim();
while(pk()==='%'){i++;
a=[5,a]}return a},
ex=min=>{let a=un();
for(;
;
){const op=pk(),p=PR[op];
if(!p||p<min)return a;
i+=op.length;
a=[3,op,a,ex(p+1)]}},
tree=ex(0);
ws();
if(i<src.length)th(0);
return tree},
cn=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?Number(s):s,run=text=>{const fs=[],at=new Map();
for(const line of text.split('\n'))if(line){const tb=line.indexOf('\t'),ct=line.slice(tb+1),f=ct[0]==='=',c=line.charCodeAt(0)-64,r=+line.slice(1,tb);
let ast=null,v=f?undefined:cn(ct),rf2=[];
if(f){refs=rf2;
try{ast=parse(ct.slice(1))}catch{v=V;
rf2=[]}}const cell=[line.slice(0,tb),c,r,f,ast,v,rf2,null];
if(f)fs.push(cell);
at.set(r*32+c,cell)}for(const f of fs){const o=new Set();
for(const q of f[6]){if(q[0]===1){const g=at.get(q[2]*32+q[1]);
g&&g[3]&&o.add(g)}else for(const g of fs)(g[1]>=q[1]&&g[1]<=q[3]&&g[2]>=q[2]&&g[2]<=q[4])&&o.add(g)}f[7]=[...o]}const circ=new Set();
for(const f of fs){const sn=new Set(),st=[...f[7]];
while(st.length){const w=st.pop();
if(w===f){circ.add(f);
break}if(!sn.has(w)){sn.add(w);
st.push(...w[7])}}}const cv=(c,r)=>{const x=at.get(r*32+c);
if(!x)return null;
if(!x[3]||circ.has(x))return x[3]?C:x[5];
if(x[5]===undefined)try{const v=ev(x[4]);
x[5]=v===null?0:v}catch(e){x[5]=isE(e)?e:V}return x[5]},
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,tn=v=>typeof v==='number'?v:isE(v)?th(v):v===null||typeof v==='boolean'?+v:(m=>m?+m[1]/(m[2]==='%'?100:1):th(V))(NR.exec(v)),tt=v=>typeof v==='string'?v:v===null?'':isE(v)?th(v):typeof v==='boolean'?v?'TRUE':'FALSE':String(Number(v.toPrecision(15))),tb=v=>typeof v==='boolean'?v:isE(v)?th(v):v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'||u==='FALSE'?u==='TRUE':th(V))(v.toUpperCase()),rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,bl=v=>[0,'',false][rk(v)],ord=(a,b)=>{if(a===null&&b===null)return 0;
if(a===null)a=bl(b);
else if(b===null)b=bl(a);
const x=rk(a),y=rk(b);
if(x!==y)return(x>y)-(x<y);
const u=x===1?a.toLowerCase():+a,w=x===1?b.toLowerCase():+b;
return(u>w)-(u<w)},
ro=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null,co=q=>{const o=[];
for(let r=q[2];
r<=q[4];
r++)for(let c=q[1];
c<=q[3];
c++)o.push(cv(c,r));
return o},
each=(a,f)=>{for(const x of a){const q=ro(x);
if(q)for(const v of co(q))f(v,0);
else f(evS(x),1)}},
ns=a=>{const o=[];
each(a,(v,w)=>{if(w)o.push(tn(v));
else if(isE(v))th(v);
else if(typeof v==='number')o.push(v)});
return o},
lk=(v,l,t)=>{let f=-1;
const rv=rk(v);
for(const[k,x]of l.entries()){if(x===null||isE(x)||rk(x)!==rv)continue;
const o=ord(x,v);
if(t===0){if(o===0)return k}else if(o*t<=0)f=k;
else break}return f},
kf=(v,l,t)=>{const k=lk(v,l,t);
return k<0?th(A):k},
wn=a=>M.trunc(tn(ev(a))),ac=(a,lo,hi)=>a.length>=lo&&a.length<=hi,sm=xs=>xs.reduce((s,x)=>s+x,0),mm=(a,f)=>{const x=ns(a);
return x.length?f(...x):0},
vq=a=>{const v=ev(a[0]);
isE(v)&&th(v);
v===null&&th(A);
const q=ro(a[1]);
return q?[v,q]:th(V)},
side=(a,l)=>{ac(a,1,2)||th(V);
const t=tt(ev(a[0])),n=a[1]?wn(a[1]):1;
return n<0?th(V):l?t.slice(0,n):n===0?'':t.slice(-n)},
part=(a,k)=>{ac(a,1,1)||th(V);
const n=M.floor(tn(ev(a[0])));
if(n<61||n>2958465)th(U);
const d=new Date(EM+n*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
F={SUM:a=>fin(sm(ns(a))),AVERAGE:a=>{const x=ns(a);
return x.length?fin(sm(x)/x.length):D},
MIN:a=>mm(a,M.min),MAX:a=>mm(a,M.max),COUNT:a=>{let n=0;
each(a,(v,w)=>{if(!w){if(typeof v==='number')n++}else if(v!==null){try{tn(v);
n++}catch{}}});
return n},
IF:a=>ac(a,2,3)?tb(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false:th(V),VLOOKUP:a=>{ac(a,3,4)||th(V);
const[v,q]=vq(a),col=wn(a[2]),ap=a[3]?tb(ev(a[3])):true;
col<1&&th(V);
col>q[3]-q[1]+1&&th(R);
return cv(q[1]+col-1,q[2]+kf(v,co([2,q[1],q[2],q[1],q[4]]),ap?1:0))},
INDEX:a=>{ac(a,2,3)||th(V);
const q=ro(a[0]);
q||th(V);
let row=wn(a[1]),col=1;
if(a[2])col=wn(a[2]);
else if(q[2]===q[4]&&q[3]>q[1]){col=row;
row=1}if(row<1||col<1)th(V);
if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)th(R);
return cv(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{ac(a,2,3)||th(V);
const[v,q]=vq(a),t=a[2]?M.sign(wn(a[2])):1;
if(q[2]!==q[4]&&q[1]!==q[3])th(A);
return kf(v,co(q),t)+1},
CONCAT:a=>{let s='';
each(a,v=>s+=tt(v));
return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>ac(a,1,1)?tt(ev(a[0])).length:th(V),DATE:a=>{ac(a,3,3)||th(V);
const[y,m,d]=a.map(wn);
if(y<1900||y>9999)th(U);
const s=(Date.UTC(y,m-1,d)-EM)/864e5;
return s>=61&&s<=2958465?s:th(U)},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)},
EV=[n=>n[1],n=>cv(n[1],n[2]),()=>th(V),n=>{const op=n[1],a=evS(n[2]),b=evS(n[3]);
if(op==='&')return tt(a)+tt(b);
if(PR[op]===1){isE(a)&&th(a);
isE(b)&&th(b);
const o=ord(a,b);
return[o===0,o!==0,o<0,o>0,o<=0,o>=0][['=','<>','<','>','<=','>='].indexOf(op)]}const x=tn(a),y=tn(b);
if(op==='/')return y===0?D:fin(x/y);
if(op==='^'){x===0&&y===0&&th(U);
x===0&&y<0&&th(D);
const p=M.pow(x,y);
return Number.isNaN(p)?th(U):fin(p)}return fin(op==='+'?x+y:op==='-'?x-y:x*y)},
n=>n[1]==='+'?ev(n[2]):-tn(ev(n[2]))||0,n=>tn(ev(n[1]))/100,n=>Object.hasOwn(F,n[1])?F[n[1]](n[2]):th(N),()=>th(N)],ev=n=>EV[n[0]](n),evS=n=>{try{return ev(n)}catch(e){return isE(e)?e:V}};
return fs.map(x=>{const v=cv(x[1],x[2]);
return x[0]+'\t'+(isE(v)?v[0]:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v))+'\n'}).join('')},
E=process.env,ID=E.MAKEFUN_INPUT_DIR||'/input',OD=E.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of RD(ID)){let out='';
try{out=run(RF(ID+'/'+id+'/workbook.txt','utf8'))}catch{}MK(OD+'/'+id,{recursive:true});
WF(OD+'/'+id+'/values.txt',out)}
