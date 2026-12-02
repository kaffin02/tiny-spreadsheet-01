import *as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const IE=v=>v&&typeof v=='object'&&typeof v.e=='string',F=Math.floor;
const V={e:'#VALUE!'},J={e:'#DIV/0!'},H={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},K={e:'#CIRC!'};
const DAYS=(y,m,d)=>{y-=m<=2;const e=F(y/400),o=y-e*400;return e*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const CIV=z=>{z+=719468;const e=F(z/146097),d=z-e*146097,o=F((d-F(d/1460)+F(d/36524)-F(d/146096))/365),y=d-(365*o+F(o/4)-F(o/100)),p=F((5*y+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,y-F((153*p+2)/5)+1]};
const EP=DAYS(1899,12,30);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>typeof v=='number'?v:v===null?0:IE(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NT.exec(v));
const TT=v=>typeof v=='string'?v:v===null?'':IE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15)));
const TB=v=>typeof v=='boolean'?v:IE(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:V)(v.toUpperCase());
const FI=x=>Number.isFinite(x)?x:U;
const WH=v=>IE(v)?v:Math.trunc(v);
const RK=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const OR=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=RK(a),y=RK(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){
const ts=[];let m,i=0;TOK.lastIndex=0;
while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]&&ts[i][5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const s=t[3].replaceAll('$','').split(':'),a=at(s[0]),b=s[1]?at(s[1]):a;return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(t[4]){const w=t[4].toUpperCase();if(!op('('))return['l',w=='TRUE'?true:w=='FALSE'?false:M];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();i++;return e};
const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:prim();
const pct=()=>{let a=un();for(;op('%');i++)a=['n','%',a];return a};
const cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),'<>=<=>=<>');
return cmp()}
function wb(text){
const C=new Map(),od=[];
for(const l of text.split('\n')){if(!l)continue;
const[r,s]=l.split('\t'),[c,rr]=at(r),x={c,r:rr};
if(s[0]=='='){x.a=parse(s.slice(1));od.push([r,c,rr])}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(rr*32+c,x)}
const Fs=[...C.values()].filter(x=>x.a),D=new Map();
for(const f of Fs){const s=new Set(),w=n=>{
if(n[0]=='g'){for(const g of Fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g)}
else if(n[0]=='b'){w(n[2]);w(n[3])}
else if(n[0]=='n')w(n[2]);
else if(n[0]=='f')for(const a of n[2])w(a)};
w(f.a);D.set(f,[...s])}
const CC=new Set();
for(const f of Fs){const S=new Set([f]),Q=[...D.get(f)];
while(Q.length){const x=Q.pop();if(x===f){CC.add(f);break}if(!S.has(x)){S.add(x);Q.push(...D.get(x))}}}
const cv=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(x.v!==undefined)return x.v;if(CC.has(x))return K;const v=ev(x.a);return x.v=v===null?0:v};
const RC=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:null;
const CO=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const NM=a=>{const o=[];for(const n of a){const q=RC(n);if(q)for(const v of CO(q)){if(IE(v))return v;typeof v=='number'&&o.push(v)}else{const v=TN(ev(n));if(IE(v))return v;o.push(v)}}return o};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||IE(x)||RK(x)!==RK(v))continue;const o=OR(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const SD=(a,l)=>{if(a.length<1||a.length>2)return V;const t=TT(ev(a[0]));if(IE(t))return t;const n=a.length>1?WH(TN(ev(a[1]))):1;return IE(n)?n:n<0?V:l?t.slice(0,n):n===0?'':t.slice(-n)};
const PT=(a,k)=>{if(a.length!==1)return V;let n=TN(ev(a[0]));return IE(n)?n:(n=F(n))<61||n>2958465?U:CIV(n+EP)[k]};
const FC={
SUM:a=>{const x=NM(a);return IE(x)?x:FI(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=NM(a);return IE(x)?x:x.length?FI(x.reduce((s,y)=>s+y,0)/x.length):J},
MIN:a=>{const x=NM(a);return IE(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=NM(a);return IE(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=RC(x);if(q)for(const v of CO(q))typeof v=='number'&&n++;else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!IE(TN(v)))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return V;const c=TB(ev(a[0]));return IE(c)?c:c?ev(a[1]):a.length>2?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(IE(v))return v;if(v===null)return A;const q=RC(a[1]);if(!q)return V;const col=WH(TN(ev(a[2])));if(IE(col))return col;const ap=a.length>3?TB(ev(a[3])):true;if(IE(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return H;const k=LK(v,CO([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?A:cv(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=RC(a[0]);if(!q)return V;let row=WH(TN(ev(a[1])));if(IE(row))return row;let col=a.length>2?WH(TN(ev(a[2]))):1;if(IE(col))return col;if(a.length<3&&q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return H;return cv(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(IE(v))return v;if(v===null)return A;const q=RC(a[1]);if(!q)return V;let t=a.length>2?WH(TN(ev(a[2]))):1;if(IE(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=LK(v,CO(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=RC(x);for(const v of q?CO(q):[ev(x)]){const t=TT(v);if(IE(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(a.length!==1)return V;const t=TT(ev(a[0]));return IE(t)?t:t.length},
DATE:a=>{if(a.length!==3)return V;const p=a.map(x=>WH(TN(ev(x))));for(const y of p)if(IE(y))return y;if(p[0]<1900||p[0]>9999)return U;const mo=p[0]*12+p[1]-1,yy=F(mo/12),s=DAYS(yy,mo-yy*12+1,1)+p[2]-1-EP;return s<61||s>2958465?U:s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function BN(o,a,b){
if(o=='&'){const s=TT(a),t=TT(b);return IE(s)?s:IE(t)?t:s+t}
if('<>=<=>=<>'.includes(o)){if(IE(a))return a;if(IE(b))return b;const c=OR(a,b);return o=='='?c===0:o=='<>'?c!==0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=TN(a),y=TN(b);if(IE(x))return x;if(IE(y))return y;
if(o=='+')return FI(x+y);if(o=='-')return FI(x-y);if(o=='*')return FI(x*y);if(o=='/')return y?FI(x/y):J;
return x?(p=>Number.isNaN(p)?U:FI(p))(Math.pow(x,y)):y?y<0?J:0:U}
function ev(n){
const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[1]==n[3]&&n[2]==n[4]?cv(n[1],n[2]):V;
if(k=='n'){const v=ev(n[2]),o=n[1];if(o=='+')return v;const x=TN(v);return IE(x)?x:o=='%'?x/100:x===0?0:-x}
if(k=='f'){const f=FC[n[1]];return f?f(n[2]):M}
return BN(n[1],ev(n[2]),ev(n[3]))}
const fmt=v=>IE(v)?v.e:typeof v=='string'?'"'+v+'"':typeof v=='boolean'?(v?'TRUE':'FALSE'):String(v||0);
return od.map(([r,c,rr])=>r+'\t'+fmt(cv(c,rr))+'\n').join('')}
for(const id of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
