// ---------- Müzik: her bölgenin ezgisi kendi makamında, anında bestelenir ----------
// tema: kök nota (midi), dizi, vuruş hızı, akor yürüyüşü, ezgi çalgısı, dokusu, davul
const DZ={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],mix:[0,2,4,5,7,9,10],lid:[0,2,4,6,7,9,11],hic:[0,1,4,5,7,8,10],kur:[0,1,3,5,7,8,10]};
const TEMA={
 toprak:[62,'hic',92,[0,1,0,6],'saz','tel',1],su:[60,'maj',84,[0,5,3,4],'flut','arp',0],ucus:[67,'lid',100,[0,1,0,4],'flut','arp',0],ates:[57,'hic',104,[0,0,1,6],'saz','tel',1],
 elektrik:[64,'dor',112,[0,3,0,6],'kare','arp',1],zehir:[58,'kur',86,[0,1,0,3],'saz','tel',0],buz:[69,'min',76,[0,5,2,6],'can','arp',0],psisik:[61,'lid',80,[0,1,5,4],'can','arp',0],
 hayalet:[57,'min',72,[0,5,3,4],'can','ped',0],bocek:[65,'mix',108,[0,6,3,0],'saz','arp',1],kaya:[55,'dor',88,[0,3,6,0],'saz','tel',1],dovus:[59,'min',110,[0,6,5,6],'flut','tel',1],
 vahsi:[57,'min',148,[0,5,6,0],'kare','kos',2],egitmen:[62,'dor',156,[0,3,6,4],'kare','kos',2],patron:[52,'hic',164,[0,1,0,6],'kare','kos',3],
 ev:[62,'maj',82,[0,3,4,0],'saz','arp',0],sifa:[65,'lid',78,[0,4,5,3],'can','arp',0],market:[67,'mix',104,[0,3,6,0],'flut','tel',1],kule:[54,'dor',118,[0,5,3,6],'kare','arp',1],arena:[57,'dor',128,[0,3,5,6],'kare','kos',2],
 gok:[67,'maj',126,[0,4,5,3],'flut','arp',1],kamp:[60,'maj',68,[0,3,0,4],'saz','tel',0],ciftlik:[67,'maj',94,[0,3,4,0],'flut','tel',1],magara:[50,'kur',70,[0,1,0,5],'can','ped',0],yaris:[64,'mix',152,[0,6,3,4],'saz','kos',2]};
const hz_=m=>440*Math.pow(2,(m-69)/12);
const BST={};
// sekizlik adımlarla 8 ölçülük ezgi: A A' B A
function beste(ad){if(BST[ad])return BST[ad];const[k,dz,,ak]=TEMA[ad];let s=7;for(const c of ad)s=s*31+c.charCodeAt(0)|0;const r=rngOf(Math.abs(s));r();const D=DZ[dz],nt=d=>k+12*Math.floor(d/7)+D[((d%7)+7)%7];
 const RT=[[2,1,1,2,2],[3,1,2,2],[1,1,2,1,1,2],[2,2,3,1],[4,2,2],[3,3,2],[1,1,1,1,4]],cum=(akr,son)=>{const o=[];let p=0,d=akr+pick([0,2,4],r);for(const u of son?[2,2,4]:pick(RT,r)){const gc=p%4===0;if(gc)d=akr+[0,2,4,7].sort((a,b)=>Math.abs(akr+a-d)-Math.abs(akr+b-d))[r()<.65?0:1];else d+=pick([-1,1,1,-2,2,-1],r);d=clamp(d,-2,9);if(!(r()<.12&&!gc))o.push([p,u,nt(d)]);p+=u}if(son&&o.length)o[o.length-1][2]=nt(akr);return o};
 const A=[cum(ak[0]),cum(ak[1])],A2=[A[0],cum(ak[3],1)],B2=[cum(ak[2]),cum(ak[3])],ol=[...A,A[0],A2[1],...B2,A[0],A2[1]],yr=[0,1,0,3,2,3,0,3];
 return BST[ad]={ol,ak:yr.map(i=>[0,2,4].map(q=>nt(ak[i]+q)))}}
class Calgi{
 constructor(x,cik){this.x=x;this.g=x.createGain();const d=x.createDelay(1),f=x.createGain(),l=x.createBiquadFilter(),w=x.createGain();d.delayTime.value=.33;f.gain.value=.3;w.gain.value=.24;l.type='lowpass';l.frequency.value=2400;this.g.connect(cik);this.g.connect(w).connect(d).connect(l).connect(cik);l.connect(f).connect(d);this.cik=cik}
 ses(t,d,v,tip,f,o={}){const x=this.x,a=x.createOscillator(),g=x.createGain(),at=o.at||.008;a.type=tip;a.frequency.setValueAtTime(f,t);if(o.det)a.detune.value=o.det;if(o.kay)a.frequency.exponentialRampToValueAtTime(o.kay,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);if(o.tut)g.gain.setValueAtTime(v,t+Math.max(at,d*.7));g.gain.exponentialRampToValueAtTime(.0004,t+d);let s=a;if(o.lp){const l=x.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(o.lp,t);l.frequency.exponentialRampToValueAtTime(Math.max(200,o.lp*(o.ls||.35)),t+d);s=a.connect(l)}if(o.vib){const q=x.createOscillator(),w=x.createGain();q.frequency.value=5.2;w.gain.setValueAtTime(0,t);w.gain.linearRampToValueAtTime(f*.008,t+d*.6);q.connect(w).connect(a.frequency);q.start(t);q.stop(t+d+.03)}s.connect(g).connect(this.g);a.start(t);a.stop(t+d+.03)}
 gur(t,d,v,tip,f){const x=this.x,s=x.createBufferSource(),l=x.createBiquadFilter(),g=x.createGain();s.buffer=Sentez.tampon(x);l.type=tip;l.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+d);s.connect(l).connect(g).connect(this.g);s.start(t,(t*7.3)%1.5);s.stop(t+d+.02)}
 ezgi(tip,t,d,m,v){const f=hz_(m);if(tip==='saz'){this.ses(t,Math.min(1.1,d*1.6),v*.6,'sawtooth',f,{lp:f*7,ls:.18});this.ses(t,Math.min(.9,d*1.3),v*.5,'triangle',f*2.003)}else if(tip==='flut'){this.ses(t,d*1.05,v*.85,'sine',f*2,{at:.05,tut:1,vib:1});this.ses(t,d,v*.16,'triangle',f*4,{at:.04});this.gur(t,.07,v*.12,'bandpass',f*4)}else if(tip==='can'){this.ses(t,d*2.4,v*.7,'sine',f*2);this.ses(t,d*1.2,v*.22,'sine',f*5.51);this.ses(t,d*.5,v*.12,'sine',f*10.8)}else this.ses(t,d*.92,v*.4,'square',f*2,{lp:f*9,ls:.5,tut:1})}}
// bir ölçüyü t anına yazar, süresini döndürür
function olcuYaz(c,ad,n,t,gece){const[k,,bp0,,cal,dok,dv]=TEMA[ad],b=beste(ad),bp=gece?bp0*.84:bp0,e=30/bp,i=n%8,tur=Math.floor(n/8)%3,ak=b.ak[i],L=e*8;
 const sus=dv<2&&tur===2;if(!sus||i>3)for(const[p,u,m]of b.ol[i])c.ezgi(gece?'can':cal,t+p*e,u*e,m,gece?.13:.17);
 if(dok==='ped'||gece||sus)for(const m of ak)c.ses(t,L*1.05,.045,'sawtooth',hz_(m-12),{at:L*.3,tut:1,lp:700,ls:.8,det:m%2?6:-6});
 if(dok==='arp'||gece)for(let q=0;q<8;q++)c.ses(t+q*e,e*1.8,.055,'triangle',hz_(ak[[0,1,2,1,0,2,1,2][q]]+(q>3?12:0)));
 if(dok==='tel'&&!gece)for(const q of[0,3,4,6])for(let z=0;z<3;z++)c.ses(t+q*e+z*.018,e*1.7,.055,'triangle',hz_(ak[z]),{lp:2600});
 if(dok==='kos')for(let q=0;q<8;q++){c.ses(t+q*e,e*.8,.15,'sawtooth',hz_(ak[0]-24+(q%4===3?12:q===6?7:0)),{lp:900,ls:.4});if(q%2)for(const m of ak)c.ses(t+q*e,e*.6,.028,'square',hz_(m),{lp:2200})}
 else for(const[q,m]of[[0,ak[0]-24],[4,(ak[2]>ak[0]+7?ak[0]:ak[2])-24]])c.ses(t+q*e,e*3.4,.15,'triangle',hz_(m),{at:.02});
 if(dv&&!gece&&!sus){const vur=dv>1?[0,3,4,6]:[0,4],tr=dv>1?[2,6]:[3,6];for(const q of vur)c.ses(t+q*e,.16,.3*(dv>1?1:.6),'sine',130,{kay:42});for(const q of tr)c.gur(t+q*e,.11,dv>1?.13:.05,'bandpass',1700);for(let q=0;q<8;q++)c.gur(t+q*e,.035,q%2?.035:.02,'highpass',7000);if(dv>2)for(const q of[1,5,7])c.ses(t+q*e,.2,.2,'sine',95,{kay:50});if(i===7)for(let q=4;q<8;q++)c.gur(t+q*e,.08,.06+q*.01,'bandpass',900+q*200)}
 return L}
let MZK=null;const muzSec=()=>{if(mode==='baslik')return null;if(mode==='savas'){const o=B&&B.o;if(!o)return MZK&&MZK.ad.split('*')[0]||'vahsi';return o.devc||['hikaye','lig','arena'].includes(o.kind)?'patron':o.kind==='vahsi'?'vahsi':'egitmen'}if(EV)return EV.tip;if(window.MAGD)return'magara';if(KMP)return'kamp';if(typeof YRS!=='undefined'&&YRS)return'yaris';const c=typeof cifYer!=='undefined'&&cifYer();if(c&&Math.hypot(c.x-P.x,c.z-P.z)<19)return'ciftlik';if(UCK)return'gok';return curT};
function muzTik(){if(!AC||AC.state!=='running'||document.hidden)return;const x=AC,ad=S.opt.muz&&!GOSTERI_()?muzSec():null,ge=ad&&mode==='dunya'&&!window.MAGD&&!YRS&&geceMi(),k=ad?ad+(ge?'*g':''):null;
 if((MZK&&MZK.ad)!==k){const now=x.currentTime;if(MZK){const e=MZK.v,d=mode==='savas'?.35:1.6;e.gain.cancelScheduledValues(now);e.gain.setValueAtTime(e.gain.value,now);e.gain.linearRampToValueAtTime(0,now+d);setTimeout(()=>e.disconnect(),d*1000+600);MZK=null}
  if(k){const v=x.createGain();v.gain.setValueAtTime(0,now);v.gain.linearRampToValueAtTime(mode==='savas'?.5:.42,now+(mode==='savas'?.25:2));v.connect(x.destination);MZK={ad:k,v,c:new Calgi(x,v),n:0,t:now+(mode==='savas'?.1:.7)}}}
 if(MZK){if(MZK.t<x.currentTime-.5)MZK.t=x.currentTime+.1;while(MZK.t<x.currentTime+.6)MZK.t+=olcuYaz(MZK.c,ad,MZK.n++,MZK.t,ge)}}
setInterval(()=>{try{muzTik()}catch(e){}},150);
