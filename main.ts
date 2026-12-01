import f from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
const _v={e:'#VALUE!'},_d={e:'#DIV/0!'},_r={e:'#REF!'},_n={e:'#NAME?'},_a={e:'#N/A'},_m={e:'#NUM!'},_c={e:'#CIRC!'}
const e=v=>v&&typeof v=='object'&&'e'in v
const bl=v=>v===true||v===false
const fin=v=>isFinite(v)?v:_m
const tru=v=>e(v)?v:Math.trunc(v)
let Q
const N=v=>{if(v===+v)return v;if(v==null)return 0;if(e(v))return v;if(bl(v))return+v;Q=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return Q?Q[2]=='%'?+Q[1]/100:+Q[1]:_v}
const T2=v=>v===v+''?v:v==null?'':e(v)?v:bl(v)?(v?'TRUE':'FALSE'):v==0?'0':''+ +v.toPrecision(15)
const B2=v=>bl(v)?v:e(v)?v:v==null?false:v===+v?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:_v
const rk=v=>v===+v?0:v===v+''?1:2
const Cp=(a,b)=>{if(a===null)a=b===+b?0:b===b+''?'':false;if(b===null)b=a===+a?0:a===a+''?'':false;let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
let T,J
const Z=s=>{let t=[],m,r=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,i=0;while(i<s.length){r.lastIndex=i;m=r.exec(s);if(!m)break;i=r.lastIndex;t.push(m[1]?+m[1]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:m[5])}return t}
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']]
function P(l){if(l>4){let a=U();while(T[J]=='%'){J++;a=['%',a]}return a}let a=P(l+1);while(T[J]&&LV[l].includes(T[J]))a=['b',T[J++],a,P(l+1)];return a}
function U(){if('-+'.includes(T[J]))return['u',T[J++],U()];return R()}
function R(){let t=T[J++];if(t===+t)return['l',t];if(t[0]=='s')return['l',t[1]];if(t[0]=='r'){let p=t[1].split(':'),x=p[0],y=p[1]||x,a=x.charCodeAt(0)-64,r=+x.slice(1),b=y.charCodeAt(0)-64,s=+y.slice(1);return p[1]?['R',Math.min(a,b),Math.min(r,s),Math.max(a,b),Math.max(r,s)]:['r',a,r,a,r]}if(t[0]=='w'){if(T[J]=='('){J++;let g=[];while(T[J]!=')'){g.push(P(0));if(T[J]==',')J++}J++;return['f',t[1],g]}return t[1]=='TRUE'?['l',true]:t[1]=='FALSE'?['l',false]:['n',t[1]]}let g=P(0);J++;return g}
let C,F,L,S,Ys
const K=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
function W(d){C=new Map();F=new Map();L=[];for(let line of(f.readFileSync(d+'/workbook.txt')+'').split('\n')){if(!line)continue;let[r,s]=line.split('\t'),c=r.charCodeAt(0)-64,w=+r.slice(1),k=w*32+c;if(s[0]=='='){T=Z(s.slice(1));J=0;F.set(k,P(0));L.push([r,k])}else C.set(k,K(s))}Ys=new Set();for(let k of F.keys())if(Yc(k))Ys.add(k)}
function Wk(n){let t=n[0];if(t=='r'){let k=n[2]*32+n[1];if(F.has(k))S.push(k);return}if(t=='R'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){let k=r*32+c;if(F.has(k))S.push(k)}return}for(let x of n)if(x&&x.pop)Wk(x)}
function Dp(k){S=[];Wk(F.get(k));return S}
function Yc(k){let s=[k],t=[k];while(t.length){let x=t.pop();for(let d of Dp(x)){if(d==k)return 1;if(!s.includes(d)){s.push(d);t.push(d)}}}return 0}
const Rc=n=>n[0]=='r'||n[0]=='R'?n.slice(1):null
function V(k){let v=C.get(k);if(v!==undefined)return v;if(!F.has(k))return null;if(Ys.has(k))return _c;let a=F.get(k);F.delete(k);v=X(a)??0;C.set(k,v);return v}
function Rg(q){let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(r*32+c));return o}
function Ns(a){let o=[];for(let n of a){let q=Rc(n);if(q){for(let v of Rg(q)){if(e(v))return v;if(v===+v)o.push(v)}}else{let v=N(X(n));if(e(v))return v;o.push(v)}}return o}
function Lk(v,l,t){let x=-1;for(let k=0;k<l.length;k++){let y=l[k];if(y===null||e(y)||typeof y!=typeof v)continue;let o=Cp(y,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)x=k;else break}return x}
const A=(f,a,b)=>x=>x.length>=a&&x.length<=b?f(x):_v
const Ti=n=>tru(N(X(n)))
const sm=x=>{let s=0;for(let v of x)s+=v;return s}
const FN={
SUM:a=>{let x=Ns(a);return e(x)?x:fin(sm(x))},
AVERAGE:a=>{let x=Ns(a);return e(x)?x:x.length?fin(sm(x)/x.length):_d},
MIN:a=>{let x=Ns(a);return e(x)?x:x.length?Math.min(...x):0},
MAX:a=>{let x=Ns(a);return e(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(let x of a){let q=Rc(x);if(q){for(let v of Rg(q))if(v===+v)n++}else{let v=X(x);if(v===+v||bl(v))n++;else if(v===v+''&&!e(N(v)))n++}}return n},
IF:A(a=>{let c=B2(X(a[0]));return e(c)?c:c?X(a[1]):a.length>2?X(a[2]):false},2,3),
VLOOKUP:A(a=>{let v=X(a[0]);if(e(v))return v;if(v==null)return _a;let q=Rc(a[1]);if(!q)return _v;let c=Ti(a[2]);if(e(c))return c;let p=a.length>3?B2(X(a[3])):true;if(e(p))return p;if(c<1)return _v;if(c>q[2]-q[0]+1)return _r;let k=Lk(v,Rg([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?_a:V((q[1]+k)*32+q[0]+c-1)},3,4),
INDEX:A(a=>{let q=Rc(a[0]);if(!q)return _v;let r=Ti(a[1]);if(e(r))return r;let c=1;if(a.length>2){c=Ti(a[2]);if(e(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return _v;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return _r;return V((q[1]+r-1)*32+q[0]+c-1)},2,3),
MATCH:A(a=>{let v=X(a[0]);if(e(v))return v;if(v==null)return _a;let q=Rc(a[1]);if(!q)return _v;let t=1;if(a.length>2){t=Ti(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return _a;let k=Lk(v,Rg(q),t);return k<0?_a:k+1},2,3),
CONCAT:a=>{let s='';for(let n of a){let q=Rc(n);for(let v of q?Rg(q):[X(n)]){let t=T2(v);if(e(t))return t;s+=t}}return s},
LEFT:A(a=>Sd(a,1),1,2),
RIGHT:A(a=>Sd(a,0),1,2),
LEN:A(a=>{let t=T2(X(a[0]));return e(t)?t:t.length},1,1),
DATE:A(a=>{let p=[];for(let n of a){let x=Ti(n);if(e(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return _m;let s=(Date.UTC(p[0],p[1]-1,p[2])+2209161600000)/864e5;return s!==s||s<61||s>2958465?_m:s},3,3),
YEAR:A(a=>Pt(a,0),1,1),
MONTH:A(a=>Pt(a,1),1,1),
DAY:A(a=>Pt(a,2),1,1)}
function Sd(a,l){let t=T2(X(a[0]));if(e(t))return t;let n=a.length>1?Ti(a[1]):1;if(e(n))return n;if(n<0)return _v;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function Pt(a,k){let n=N(X(a[0]));if(e(n))return n;n|=0;if(n<61||n>2958465)return _m;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function X(n){let t=n[0];if(t=='l')return n[1];if(t=='r')return V(n[2]*32+n[1]);if(t=='R')return _v;if(t=='n')return _n;if(t=='u'){let v=X(n[2]);if(n[1]=='+')return v;let x=N(v);return e(x)?x:-x}if(t=='%'){let x=N(X(n[1]));return e(x)?x:x/100}if(t=='f'){let y=FN[n[1]];return y?y(n[2]):_n}return B(n[1],X(n[2]),X(n[3]))}
function B(o,a,b){if(o=='&'){let s=T2(a),t=T2(b);return e(s)?s:e(t)?t:s+t}if(LV[0].includes(o)){if(e(a))return a;if(e(b))return b;let c=Cp(a,b);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][LV[0].indexOf(o)]}let x=N(a);if(e(x))return x;let y=N(b);if(e(y))return y;if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);if(o=='/')return y==0?_d:fin(x/y);if(x==0&&y==0)return _m;if(x==0&&y<0)return _d;let p=x**y;return p!==p?_m:fin(p)}
const Fm=v=>e(v)?v.e:bl(v)?(v?'TRUE':'FALSE'):v===v+''?JSON.stringify(v):v==null?'0':''+(v==0?0:v)
for(let id of f.readdirSync(I)){let d=I+'/'+id,o=O+'/'+id;W(d);f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/values.txt',L.map(([r,k])=>r+'\t'+Fm(V(k))+'\n').join(''))}
