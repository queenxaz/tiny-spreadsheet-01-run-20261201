import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR,O=process.env.MAKEFUN_OUTPUT_DIR;
const E=c=>({e:c}),isE=v=>v?.e!==undefined;
const Q=E('#VALUE!'),Y=E('#DIV/0!'),N=E('#NUM!'),K=E('#CIRC!'),G=E('#REF!'),H=E('#N/A'),J=E('#NAME?');
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const _=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){const ts=[];let m;R.lastIndex=0;while(R.lastIndex<src.length&&(m=R.exec(src)))ts.push(m);let i=0;const op=v=>ts[i]?.[5]===v;
const prim=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':').map(_);return q?['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]]:['r',p[0],p[1]]}if(t[4]){const w=t[4].toUpperCase();if(!op('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['w',w];const a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(4));i++;return['f',w,a]}const e=ex(4);return i++,e};
const un=()=>{let a=op('-')||op('+')?['n',ts[i++][5],un()]:prim();for(;op('%');i++)a=['p',a];return a};
const LV=['^','*/','+-','&','=<><=>='];
const ex=l=>{let a=l?ex(l-1):un();while(ts[i]&&LV[l].includes(ts[i][5]))a=['b',ts[i++][5],a,l?ex(l-1):un()];return a};
return ex(4)}
function wb(text){const C=new Map(),D=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=_(ref),x={c,r};if(s[0]==='=')(x.a=P(s.slice(1))),D.push(ref);else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(r*32+c,x)}
const fs=[...C.values()].filter(x=>x.a);
const W=n=>{if(n[0]==='r'){const g=C.get(n[2]*32+n[1]);return g?.a?[g]:[]}if(n[0]==='g')return fs.filter(g=>g.c>=n[1][0]&&g.c<=n[1][2]&&g.r>=n[1][1]&&g.r<=n[1][3]);if(n[0]==='b')return[n[2],n[3]].flatMap(W);if(n[0]==='f')return n[2].flatMap(W);if(n[0]==='n'||n[0]==='p')return W(n[2]??n[1]);return[]};
const Z=new Set();
const y=(f,x,s)=>{for(const v of W(x.a)){if(v===f)return 1;if(!s.has(v)){s.add(v);if(y(f,v,s))return 1}}return 0};
for(const f of fs)if(y(f,f,new Set([f])))Z.add(f);
const f=x=>isFinite(x)?x:N;
const g=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Z.has(x))return K;if(x.v===undefined)x.v=V(x.a)??0;return x.v};
const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const e=v=>typeof v==='number'?v:v===null?0:isE(v)?v:typeof v==='boolean'?(v?1:0):(m=>m===null?Q:m[2]?+m[1]/100:+m[1])(X.exec(v));
const x=n=>n===0?'0':String(+n.toPrecision(15));
const w=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):x(v);
const b=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?v!==0:{'TRUE':true,'FALSE':false}[v.toUpperCase()]??Q;
const nm=v=>e(V(v)),wn=v=>{const t=nm(v);return isE(t)?t:Math.trunc(t)};
const r=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const z=(a,b)=>a===null?(typeof b==='number'?0:typeof b==='string'?'':false):a;
const d=(a,b)=>{a=z(a,b);b=z(b,a);if(r(a)!==r(b))return r(a)<r(b)?-1:1;if(r(a)===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const i=n=>n[0]==='g'?n[1]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const u=a=>{const o=[];for(const n of a){const q=i(n);if(q){for(const v of A(q)){if(isE(v))return v;if(typeof v==='number')o.push(v)}}else{const v=nm(n);if(isE(v))return v;o.push(v)}}return o};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||r(x)!==r(v))continue;const o=d(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const j=(a,l,h)=>a.length>=l&&a.length<=h;
const s=x=>x.reduce((p,y)=>p+y,0);
const S=(a,l)=>{if(!j(a,1,2))return Q;const t=w(V(a[0]));if(isE(t))return t;const n=a.length===2?wn(a[1]):1;if(isE(n))return n;if(n<0)return Q;return l?t.slice(0,n):t.slice(-n||1/0)};
const T=(a,k)=>{if(!j(a,1,1))return Q;let n=nm(a[0]);if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return N;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const h=(a,f)=>{const x=u(a);return isE(x)?x:f(x)};
const k=a=>{const v=V(a[0]);if(isE(v))return[v];if(v===null)return[H];const q=i(a[1]);if(!q)return[Q];return[v,q]};
const F={
SUM:a=>h(a,x=>f(s(x))),
AVERAGE:a=>h(a,x=>x.length?f(s(x)/x.length):Y),
MIN:a=>h(a,x=>x.length?Math.min(...x):0),
MAX:a=>h(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=i(x);if(q){for(const v of A(q))if(typeof v==='number')n++;continue}const v=V(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&X.test(v)))n++}return n},
IF:a=>{if(!j(a,2,3))return Q;const c=b(V(a[0]));if(isE(c))return c;if(c)return V(a[1]);return a.length===3?V(a[2]):false},
VLOOKUP:a=>{if(!j(a,3,4))return Q;const[v,q]=k(a);if(isE(v))return v;const c=wn(a[2]);if(isE(c))return c;const p=a.length===4?b(V(a[3])):true;if(isE(p))return p;if(c<1)return Q;if(c>q[2]-q[0]+1)return G;const m=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);return m<0?H:g(q[0]+c-1,q[1]+m)},
INDEX:a=>{if(!j(a,2,3))return Q;const q=i(a[0]);if(!q)return Q;let r=wn(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return Q;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return G;return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!j(a,2,3))return Q;const[v,q]=k(a);if(isE(v))return v;let t=1;if(a.length===3){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return H;const m=L(v,A(q),t);return m<0?H:m+1},
CONCAT:a=>{let s='';for(const n of a){const q=i(n);for(const v of q?A(q):[V(n)]){const t=w(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>S(a,1),
RIGHT:a=>S(a,0),
LEN:a=>{if(!j(a,1,1))return Q;const t=w(V(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(!j(a,3,3))return Q;const p=[];for(const n of a){const x=wn(n);if(isE(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return N;const s=(Date.UTC(y,m-1,d)+25569*864e5)/864e5;return s<61||s>2958465?N:s},
YEAR:a=>T(a,0),
MONTH:a=>T(a,1),
DAY:a=>T(a,2)};
function V(n){const[kk,a,b,c]=n;if(kk==='l')return a;if(kk==='r')return g(a,b);if(kk==='g')return Q;if(kk==='w')return J;if(kk==='n'){if(a==='+')return V(b);const x=nm(b);return isE(x)?x:-x}if(kk==='p'){const x=nm(a);return isE(x)?x:x/100}if(kk==='f')return Object.hasOwn(F,a)?F[a](b):J;return B(a,V(b),V(c))}
function B(op,a,b){if(op==='&'){const s=w(a),t=w(b);return isE(s)?s:isE(t)?t:s+t}if('<>=<><=>='.includes(op)){if(isE(a))return a;if(isE(b))return b;const o=d(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=e(a),y=e(b);if(isE(x))return x;if(isE(y))return y;if(op==='/')return y===0?Y:f(x/y);if(op==='^'){if(x===0)return y===0?N:y<0?Y:0;const p=x**y;return p!==p?N:f(p)}return f({'+':x+y,'-':x-y,'*':x*y}[op])}
const M=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
return D.map(ref=>`${ref}\t${M(g(_(ref)[0],_(ref)[1]))}\n`).join('')}
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
