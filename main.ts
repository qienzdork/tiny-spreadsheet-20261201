import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const ER='#VALUE! #DIV/0! #NUM! #N/A #REF! #NAME? #CIRC!'.split(' '),E=c=>({e:ER[c]}),X=v=>!!v?.e,R=v=>!!v?.g,TH=e=>{throw e};
const NR=/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/;
const C=(v,k)=>{if(X(v))throw v;if(R(v))throw E(0);if(v===null)return[0,'',false][k];if(typeof v=='number')return k?k-1?!!v:''+ +v.toPrecision(15):v;if(typeof v=='boolean')return k?k-1?v:v?'TRUE':'FALSE':+v;if(typeof v=='string'){if(!k){let s=v.trim();if(NR.test(s))return s.endsWith('%')?+s.slice(0,-1)/100:+s;throw E(0)}if(k==1)return v;let s=v.toLowerCase();return s=='true'?true:s=='false'?false:TH(E(0))}};
const NI=x=>Math.trunc(C(x,0));
const Z=(v,w)=>v===null?{string:'',boolean:false}[typeof w]??0:v,ty=v=>({number:0,string:1}[typeof v]??2);
function Cp(a,b,o){if(R(a)||R(b))throw E(0);a=Z(a,b);b=Z(b,a);let x=ty(a),y=ty(b),d=x-y;if(!d){if(x==1)a=a.toLowerCase(),b=b.toLowerCase();d=x==2?a-b:a<b?-1:a>b?1:0}return o=='?'?d:o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
const EP=Date.UTC(1899,11,30);
const K=(c,r)=>String.fromCharCode(65+c)+(r+1);
const lk=(v,a,ty,s=1)=>{let b=-1;for(let i=0;i*s<a.length;i++){let z=a[i*s];if(z===null||X(z)||typeof z!=typeof v)continue;let d=Cp(z,v,'?');if(!d&&!ty)return i;if(ty){if(d*ty>0)break;b=i}}return b};
let D,F,Y,M,RL;
const W=z=>{if(X(z))throw z;return z};
const Vo=k=>k in F?k in Y?E(6):Ec(k):D[k]??null;
const Ec=k=>{if(k in M)return M[k];let v;try{v=EV(F[k][0],0)}catch(e){v=X(e)?e:E(0)}return M[k]=v,v};
const G=(a,b,c,d)=>{let o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(Vo(K(x,r)));o.w=c-a+1;return o};
const A=(o,l,r)=>{let x=C(l,0),y=C(r,0),s;if(o=='^'){if(!x&&!y)throw E(2);if(!x&&y<0)throw E(1);s=x**y}else{if(o=='/'&&!y)throw E(1);s={'+':x+y,'-':x-y,'/':x/y,'*':x*y}[o]}if(!isFinite(s))throw E(2);return s};
const PU=(s,v)=>{let x=C(v,0),r=s?x/100:-x;if(!isFinite(r))throw E(2);return r};
const J=(k,a)=>{let s=0,n=0,mn=1/0,mx=-1/0,o='';
for(let x of a){let r=Array.isArray(x);for(let v of r?x:[x]){if(X(v)){if(k-4)throw v;continue}
if(k==5){o+=C(v,1);continue}
if(r&&typeof v!='number')continue;
if(k==4){n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v.trim());continue}
v=C(v,0);s+=v;n++;mn=v<mn?v:mn;mx=v>mx?v:mx}}
return k==4?n:k==5?o:k==0?isFinite(s)?s:TH(E(2)):k==1?!n?TH(E(1)):isFinite(s/n)?s/n:TH(E(2)):n?k==2?isFinite(mn)?mn:TH(E(2)):isFinite(mx)?mx:TH(E(2)):0};
const VT=(v,t)=>{if(R(v)||!Array.isArray(t))throw E(0);if(v===null)throw E(3)};
const VL=(v,t,c,a)=>{VT(v,t);c=NI(c);a=C(a,2);if(c<1)throw E(0);let w=t.w;if(c>w)throw E(4);let ix=lk(v,t,a?1:0,w);if(ix<0)throw E(3);return W(t[ix*w+c-1])};
const IX=(t,r,c)=>{if(!Array.isArray(t))throw E(0);let w=t.w,h=t.length/w;if(c===undefined)[r,c]=h==1&&w>1?[1,r]:[r,1];r=NI(r);c=NI(c);if(r<1||c<1)throw E(0);if(r>h||c>w)throw E(4);return W(t[(r-1)*w+c-1])};
const MT=(v,t,y)=>{VT(v,t);y=Math.sign(NI(y));let w=t.w;if(t.length>w&&w>1)throw E(3);let ix=lk(v,t,y);if(ix<0)throw E(3);return ix+1};
const LR=(w,t,n)=>{t=C(t,1);n=n===undefined?1:NI(n);if(n<0)throw E(0);return w?t.slice(0,n):n?t.slice(-n):''};
const DT=(y,m,d)=>{y=NI(y);m=NI(m);d=NI(d);if(y<1900||y>9999)throw E(2);let s=Math.round((Date.UTC(y,m-1,d)-EP)/864e5);if(!isFinite(s)||s<61||s>2958465)throw E(2);return s};
const DM=(k,s)=>{s=NI(s);if(s<61||s>2958465)throw E(2);let d=new Date(EP+s*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
function EV(f,sk){let i=0,SK=sk,LA=null,rl=RL=[];
const sp=()=>{for(;f[i]==' ';)i++};
const va=()=>{LA=null;return pE(0)};
const ag=()=>{let v=va();return LA?G(...LA):v};
const ac=()=>{let v;try{v=va()}catch(e){v=null}return LA?G(...LA):v};
const tg=()=>{try{va()}catch(e){}if(!LA)throw E(0);return G(...LA)};
const OL=['<= >= <> = < >','&','+ -','* /','^'].map(s=>s.split(' '));
const pE=m=>{let a=m==4?pU():pE(m+1);for(;;){sp();let q=OL[m].find(o=>f.startsWith(o,i))||'';if(!q)break;i+=q.length;LA=null;let b=m==4?pU():pE(m+1);a=m==1?C(a,1)+C(b,1):m==0?Cp(a,b,q):A(q,a,b);LA=null}return a};
const pU=()=>{sp();let s=1,c=0;while(f[i]=='-'||f[i]=='+'){c=1;if(f[i]=='-')s=-s;i++;sp()}let a=pQ();sp();while(f[i]=='%'){i++;LA=null;a=PU(1,a);sp()}if(c)LA=null;return s<0?PU(0,a):a};
const pQ=()=>{sp();let ch=f[i];
if(ch=='"'){i++;let s='';while(i<f.length){let c=f[i++];if(c=='"'){if(f[i]=='"'){s+='"';i++}else break}else s+=c}LA=null;return SK?1:s}
if(ch>='0'&&ch<='9'){let m=f.slice(i).match(/^\d*\.?\d+/);i+=m[0].length;LA=null;return SK?1:+m[0]}
if(ch=='('){i++;let a=pE(0);sp();if(f[i]==')')i++;return LA=null,a}
if(/[A-Za-z$]/.test(ch)){let m=f.slice(i).match(/^\$?([A-Za-z]+)\$?(\d*)/);i+=m[0].length;let[,L,D]=m;
if(L.length==1&&D){let cc=L.charCodeAt(0)%32-1,rr=+D-1;sp();if(f[i]==':'){i++;let g=f.slice(i).match(/^\$?([A-Za-z])\$?(\d+)/);i+=g[0].length;let gc=g[1].charCodeAt(0)%32-1,gr=+g[2]-1,[a1,a2]=cc<gc?[cc,gc]:[gc,cc],[b1,b2]=rr<gr?[rr,gr]:[gr,rr];if(SK)for(let y=b1;y<=b2;y++)for(let x=a1;x<=a2;x++)rl.push(K(x,y));LA=[a1,b1,a2,b2];return SK?1:{g:LA}}rl.push(K(cc,rr));LA=[cc,rr,cc,rr];return SK?1:W(Vo(K(cc,rr)))}
sp();if(f[i]=='('){i++;LA=null;if(SK){apx(va);return 1}let r=CF(L.toUpperCase());LA=null;return r}
LA=null;return/^true$/i.test(L)?SK?1:true:/^false$/i.test(L)?SK?1:false:SK?1:TH(E(5))}
return SK?1:TH(E(5))};
const AG=['SUM','AVERAGE','MIN','MAX','COUNT','CONCAT'],AR=(a,l,h)=>{if(a.length<l||a.length>h)throw E(0)};
function CF(nm){
let k=AG.indexOf(nm);if(k>=0){let a=apx(nm=='COUNT'?ac:ag);AR(a,1,1/0);return J(k,a)}
if(nm=='IF'){let c=C(va(),2);sp();if(f[i++]!=',')throw E(0);let t,el;SK=c?SK:1;t=pE(0);SK=c?SK:0;sp();if(f[i]==','){i++;if(c)SK=1;el=pE(0);if(c)SK=0}else el=false;sp();if(f[i]==',')throw E(0);if(f[i]==')')i++;return c?t:el}
if(nm=='VLOOKUP'){let a=apx(va,tg,va,va);AR(a,3,4);return VL(a[0],a[1],a[2],a[3]??true)}
if(nm=='INDEX'){let a=apx(tg,va,va);AR(a,2,3);return IX(a[0],a[1],a[2])}
if(nm=='MATCH'){let a=apx(va,tg,va);AR(a,2,3);return MT(a[0],a[1],a[2]??1)}
if(nm=='LEFT'||nm=='RIGHT'){let a=apx(va,va);AR(a,1,2);return LR(nm=='LEFT',a[0],a[1])}
if(nm=='DATE'){let a=apx(va,va,va);AR(a,3,3);return DT(a[0],a[1],a[2])}
if(nm=='LEN'||nm=='YEAR'||nm=='MONTH'||nm=='DAY'){let a=apx(va);AR(a,1,1);return nm=='LEN'?C(a[0],1).length:DM({Y:0,M:1,D:2}[nm[0]],a[0])}
SK=1;apx(va);SK=0;throw E(5)}
const apx=(...ps)=>{let a=[];sp();if(f[i]==')'){i++;return a}for(let k=0;;k++){a.push((ps[k]||ps.at(-1))());sp();if(f[i]!=',')break;i++}if(f[i]==')')i++;return a};
return pE(0)}
function S(txt){D={};F={};
for(let ln of txt.split('\n'))if(ln){let[r,...q]=ln.split('\t'),c=q.join('\t');
if(c[0]=='='){let e=c.slice(1);EV(e,1);F[r]=[e,RL]}else D[r]=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}
Y={};
const cy=(r,s={},t=r)=>{s[r]=1;for(let k of F[r][1])if(k==t||k in F&&!s[k]&&cy(k,s,t))return 1;return 0};
for(let r in F)if(cy(r))Y[r]=1;
M={};
let o='';
for(let r in F){let v=r in Y?E(6):Ec(r);o+=r+'\t'+(v==null?'0':v===true?'TRUE':v===false?'FALSE':X(v)?v.e:JSON.stringify(v))+'\n'}
return o}
for(let d of fs.readdirSync(I))fs.writeFileSync((fs.mkdirSync(O+'/'+d,{recursive:true}),O+'/'+d+'/values.txt'),S(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))
