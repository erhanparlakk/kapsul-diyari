// ---------- Saldırı sesleri: her saldırının kendi tarifi var, hepsi anında sentezlenir ----------
// nota: harf (ses türü) + perde 0-9 + uzunluk 0-9 + isteğe bağlı @gecikme (x0,05 sn). "çıkış|çarpma"
const SESF={ // x: bağlam, o: çıkış, t: başlangıç, f: perde 0..1, d: süre, w: ses, n: gürültü tamponu
 v:(q,t,f,d,w)=>q.gur(t,d,w*1.7,'bandpass',300+f*900,900+f*3800,1.2,.45),            // savrulma
 w:(q,t,f,d,w)=>{q.gur(t,d*1.5,w*.8,'bandpass',500+f*1500,250+f*600,3,.5);q.gur(t,d*1.5,w*.4,'bandpass',900+f*2600,500+f*900,8,.5)}, // rüzgâr
 g:(q,t,f,d,w)=>{q.osc(t,d,w*1.5,'sine',90+f*150,28+f*25);q.gur(t,d*.8,w*.9,'lowpass',500+f*700,70,.7,.01)}, // gümbürtü
 y:(q,t,f,d,w)=>{q.osc(t,.09+d*.12,w*1.4,'sine',200+f*200,55);q.gur(t,.05,w,'lowpass',1800+f*2600,400,.7,.002)}, // yumruk
 a:(q,t,f,d,w)=>{q.gur(t,d,w*1.4,'lowpass',500+f*900,1400+f*1800,.8,.18);for(let i=0;i<4+d*16;i++)q.gur(t+q.r()*d,.012+q.r()*.02,w*.55*q.r(),'bandpass',1500+q.r()*4000,1200,3,.001)}, // alev
 z:(q,t,f,d,w)=>{const o=q.osc(t,d,w*.8,'sawtooth',90+f*160,90+f*160);for(let i=0;i<d*42;i++)o.frequency.setValueAtTime(70+f*160+q.r()*(300+f*1500),t+i/42);q.gur(t,d*.7,w*.5,'highpass',2600+f*3000,5000,.7,.004)}, // elektrik
 c:(q,t,f,d,w)=>{[1,1.51,2.13,2.76,3.6].forEach((k,i)=>q.osc(t+i*.012+q.r()*.02,d*(1-i*.13),w*.3,'sine',(1100+f*1900)*k*(.98+q.r()*.04)));q.gur(t,.04,w*.6,'highpass',4500,7000,.7,.001)}, // buz, cam
 b:(q,t,f,d,w)=>{const n=2+Math.round(d*9);for(let i=0;i<n;i++){const a=t+i*d/n+q.r()*.03,h=260+f*700+q.r()*280;q.osc(a,.07,w*.55,'sine',h,h*2.1)}}, // kabarcık
 s:(q,t,f,d,w)=>{q.gur(t,d,w*1.1,'bandpass',700+f*900,2200+f*1800,.7,.12);q.gur(t+d*.2,d,w*.6,'lowpass',2600,350,.6,.2)}, // su
 h:(q,t,f,d,w)=>{for(const e of[-9,7]){const o=q.osc(t,d*1.3,w*.42,'sine',240+f*420+e,150+f*260+e,.3);q.tit(o,t,d*1.3,5.5,14)}}, // hayalet
 t:(q,t,f,d,w)=>q.fm(t,d*1.3,w*.6,320+f*1100,2.76,3.2),                              // çan
 e:(q,t,f,d,w)=>q.fm(t,d,w*.55,180+f*500,.51,7,.1),                                  // zihin dalgası
 k:(q,t,f,d,w)=>{q.gur(t,.05+d*.2,w*1.1,'highpass',1600+f*2600,6500,.9,.006);q.osc(t,.06+d*.1,w*.22,'triangle',2400+f*2200,700)}, // kesik
 m:(q,t,f,d,w)=>{const o=q.osc(t,d,w*.75,'sawtooth',130+f*210,150+f*240,.2,900+f*2200);q.tit(o,t,d,26+f*20,34)}, // vızıltı
 r:(q,t,f,d,w)=>{const o=q.osc(t,d*1.2,w*.85,'sawtooth',150+f*170,62+f*60,.12,700+f*900);q.tit(o,t,d*1.2,23,20);q.gur(t,d*1.2,w*.5,'bandpass',500+f*500,260,1.4,.12)}, // kükreme
 o:(q,t,f,d,w)=>{const n=2+Math.round(d*8);for(let i=0;i<n;i++){const a=t+Math.pow(i/n,1.2)*d+q.r()*.02,u=w*(1-i/n*.5);q.osc(a,.045,u*.8,'triangle',340+f*500+q.r()*300,120);q.gur(a,.03,u*.7,'bandpass',900+f*1800+q.r()*900,700,2,.001)}}, // taş
 p:(q,t,f,d,w)=>{const n=1+Math.round(d*6);for(let i=0;i<n;i++)q.osc(t+i*.055,.05,w*.55,'square',900+f*1500+i*90,350+f*500,.002,4200)}, // iğne
 x:(q,t,f,d,w)=>{q.gur(t,d,w*.8,'bandpass',2600+f*1600,700,1.1,.05);for(let i=0;i<d*14;i++)q.osc(t+q.r()*d,.05,w*.28,'sine',160+q.r()*300,480+q.r()*260)}, // asit
 d:(q,t,f,d,w)=>q.osc(t,d,w*.5,'triangle',110+f*220,320+f*900,.65,2600),             // dolma
 i:(q,t,f,d,w)=>q.osc(t,d,w*.5,'triangle',700+f*1300,140+f*200,.03),                 // iniş
 n:(q,t,f,d,w)=>[1,1.26,1.5,2].forEach((k,i)=>q.osc(t+i*d*.18,d*.55,w*.42,'triangle',(300+f*520)*k)), // yükselen dizi
 u:(q,t,f,d,w)=>[2,1.68,1.41,1].forEach((k,i)=>q.osc(t+i*d*.2,d*.5,w*.36,'triangle',(220+f*330)*k)), // çöken dizi
 l:(q,t,f,d,w)=>{const o=q.osc(t,d,w*.5,'sawtooth',300+f*700,300+f*700,.02,1800+f*2600);q.tit(o,t,d,11,60);q.osc(t,d,w*.5,'sine',(300+f*700)/2,(300+f*700)/2,.02)}}; // ışın
const SESD={
 tos:'v24|y34 g22',hizli:'v82 p80@1|k63 y51',cifte:'v61|y61 k40',bilen:'k61 k71@4 k81@8',odak:'e36 t54@6',kabuk:'o33 g22@5 t21@6',perde:'e55 h64@3',cevik:'v72 v83@3 n73@5',kalkan:'t25 g33 l32',kukre:'r48',toz:'v44 w65@2',dinlen:'w26 n45@8',arin:'v63 v83@4 n64@7',nisan:'d65 t81@11',muhur:'g43 e24@3 t13@8',
 ates_a:'v54 a42|k54 a43',ates_b:'a55 w44|a64 g32',ates_c:'a37 m23|a78 x73@3',ates_d:'d27 a46@2|g17 a58 o35@4',ates_e:'r38 a58|a69 g28 r13@3',ates_f:'d36 a45@5 n34@11',ates_g:'a34 o45@5 t22@11',ates_h:'v54 v64@3 v74@6 a65|a65 k45@2',ates_i:'d49 a76@6|a89 g29 y22@2',ates_j:'d79 t65@9 a66@6|g09 a89@1 t48@3 l53',
 su_a:'s43 v33|s54 y42',su_b:'s75|s73 b62@2',su_c:'b57 b46@5|b66 b38@4',su_d:'s36 w25 b34|s28 g25 b27@4',su_e:'s29 g18|s39 g19 w26@3',su_f:'b46 n57@5 t63@13',su_g:'w47 s53@3 h34@5',su_h:'s55 h44|s45 u56@3 b75@5',su_i:'p65 s81|b81 k71',su_j:'d19 s48@3 r06@4|s19 g09 s59@4 b28@8',
 toprak_a:'v32|y23 o32',toprak_b:'v65 x53|x64 o71',toprak_c:'v33 b13|x36 y12 b15@2',toprak_d:'g28 o26@3|g09 o38@2 g15@8',toprak_e:'r17 o27@4|g08 o19@1 r05@3',toprak_f:'o28 g14@8 t12@11',toprak_g:'o54 k43@3 k53@6 k63@9',toprak_h:'v43 d23|o44 k25@1 t33@2',toprak_i:'v41 o61|o52 y31',toprak_j:'d09 g19@6 o18@5|g09 y02 o29@2 g07@9 o15@13',
 elektrik_a:'z63|z53 k51',elektrik_b:'z82 p91|z73 p72@1',elektrik_c:'z36 m66|z47 m77@2',elektrik_d:'z65 v83@4|z57 y33 g23@2',elektrik_e:'d17 z26@5|g19 z38 r05@2',elektrik_f:'z49 z88@6 u57@8',elektrik_g:'d59 z75@8 n86@14',elektrik_h:'z44 l64|z55 u75@3 l43',elektrik_i:'z91 v91|z91 k91 t91@1',elektrik_j:'d49 z67@6 z97@10|z99 g09@1 z48@6 g16@11',
 hayalet_a:'h43 v44|k34 h33',hayalet_b:'h65 w54|h56 c12@3',hayalet_c:'h37 d25|h47 u35@3',hayalet_d:'h27 v14@5|g17 h18 u25@3',hayalet_e:'h19 e17@4|u18 h09 g16@4',hayalet_f:'w87 h75@3 h85@8 h95@13',hayalet_g:'e18 g13@8 t07@10',hayalet_h:'h98|h89 e87 c81@1',hayalet_i:'h52 v92@1|k22 h71 y12',hayalet_j:'t36 h26@4 d28|t18 h38@2 g18 w07@7',
 zehir_a:'v53 x61|k43 x54',zehir_b:'x74 b51|x66 b43@2',zehir_c:'w36 b25@2|x45 b17@2 m13',zehir_d:'v75 p52@4|k73 x57@1 u33@3',zehir_e:'b29 x37@3|x49 b19@1 s15',zehir_f:'b16 x26@4 u16@8',zehir_g:'p33 b36@3 m16@7 e14@9',zehir_h:'x55 s23|x85 x65@4',zehir_i:'p74|p62 x81',zehir_j:'d18 b28@4 e25@8|e08 x39@1 u08@4 b09@5',
 ucus_a:'v45 v35@3|v33 y42 w42',ucus_b:'v84 k71|k82 v92@1',ucus_c:'w67 x43|w56 v65@2',ucus_d:'i87 v95@2|k75 y33 v26@1',ucus_e:'w49 v38@4|w59 v48@2 g13',ucus_f:'v55 v75@4 v95@8 n65@10',ucus_g:'w58 w88@5 t83@10',ucus_h:'l97 m87|t99 l98',ucus_i:'v93 v73@1|k92 v81',ucus_j:'w39 d38 v69@6|w79 k55 g18@2 v89@4 t74@6',
 buz_a:'c42|k52 c53',buz_b:'w75 c71@3|w84 c82',buz_c:'c65 h84|c76 h95@2',buz_d:'c25 v24@2|c18 g27 o55@1',buz_e:'w88 w68@3|w98 c67@2 c47@6',buz_f:'e78 c96@5 c86@9',buz_g:'c54 c64@3 c74@6 t75@9',buz_h:'v86 c81@2|k93 c74 k62@2',buz_i:'v71 c91|c91 o81',buz_j:'w19 c37@4 c67@8|c09 g19@1 w29 c59@4 c99@8',
 psisik_a:'e43|e52 y52',psisik_b:'l67 e74|l55 t73@1',psisik_c:'e56 e66@4|e47 u66@2',psisik_d:'d08 e07|g18 e09 i25',psisik_e:'n87 t96@4|t77 t57@2 t37@4 g27@1',psisik_f:'e29 t45@5 t35@10 t25@15',psisik_g:'d47 t85@8 n95@10',psisik_h:'e65 h55|u86 e35@2 h65',psisik_i:'t91 e81|t81 y61 e71',psisik_j:'l39 n77@6 e18|l19 t59@1 e48@2 t99@5 g08',
 dovus_a:'v52|y64',dovus_b:'d45 v43@3|y44 w45@1',dovus_c:'v31 v41@2|y22 g31@2',dovus_d:'v64 v74@3 v84@6|y16 k33 g24@1',dovus_e:'d57 l45@4|l26 g28 y31',dovus_f:'r67 g32@6 g42@10',dovus_g:'y21 g25@2 t14@5',dovus_h:'d33 v42@3|y35 o33@1 t42@2',dovus_i:'v51|y71 y51@1',dovus_j:'d28 v28@7 r55|y09 g09 t29@1 g15@8',
 kaya_a:'v23 o41|o43 y32',kaya_b:'t72 c44|t82 c63',kaya_c:'o36 g15|o45 g25@2',kaya_d:'o18 g28@4|o09 g18 o48@5',kaya_e:'d67 l76@5|l87 t64 c56@1',kaya_f:'o24 o14@4 g13@8 t03@10',kaya_g:'t44 t64@3 t84@6 c84@9',kaya_h:'k34 v34|o64 t54 y24',kaya_i:'i62 a31|o71 a51',kaya_j:'i99 a49@3|g09 o28@1 a29 t09@3 g17@10',
 bocek_a:'m52|k44 o82',bocek_b:'m78|m86 m66@2',bocek_c:'x35 v53@2|x24 i44',bocek_d:'m63 v85@2|k63 y43 m43',bocek_e:'m48 m68@4 m88@8|m58 p89 m78@3',bocek_f:'w34 x23@3 n25@8',bocek_g:'w45 n84@3 u74@8',bocek_h:'b64 m35|b54 x44 u45@3',bocek_i:'m91 v81|m81 k81',bocek_j:'n48 m28@4 r75@5|m18 t65 m98@3 p98@4 g16'};
class Sentez{
 constructor(x,cik,tohum){this.x=x;this.o=cik;this.r=rngOf(tohum)}
 static tampon(x){if(x._gb)return x._gb;const n=x.sampleRate*2,b=x.createBuffer(1,n,x.sampleRate),a=b.getChannelData(0),r=rngOf(91);for(let i=0;i<n;i++)a[i]=r()*2-1;return x._gb=b}
 zarf(t,d,w,at){const g=this.x.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(w,t+Math.max(.002,d*at));g.gain.exponentialRampToValueAtTime(.0008,t+d);return g}
 osc(t,d,w,tip,f1,f2=f1,at=.01,lp=0){const x=this.x,o=x.createOscillator(),g=this.zarf(t,d,w,at);o.type=tip;o.frequency.setValueAtTime(f1,t);if(f2!==f1)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);if(lp){const l=x.createBiquadFilter();l.type='lowpass';l.frequency.value=lp;o.connect(l);l.connect(g)}else o.connect(g);g.connect(this.o);o.start(t);o.stop(t+d+.02);return o}
 gur(t,d,w,tip,f1,f2,Q=1,at=.05){const x=this.x,s=x.createBufferSource(),f=x.createBiquadFilter(),g=this.zarf(t,d,w,at);s.buffer=Sentez.tampon(x);s.loop=true;f.type=tip;f.Q.value=Q;f.frequency.setValueAtTime(f1,t);f.frequency.exponentialRampToValueAtTime(f2,t+d);s.connect(f);f.connect(g);g.connect(this.o);s.start(t,this.r()*1.8);s.stop(t+d+.02)}
 tit(o,t,d,hz,der){const l=this.x.createOscillator(),g=this.x.createGain();l.frequency.value=hz;g.gain.value=der;l.connect(g);g.connect(o.frequency);l.start(t);l.stop(t+d+.02)}
 fm(t,d,w,f,oran,mi,at=.005){const x=this.x,m=x.createOscillator(),k=x.createGain(),o=this.osc(t,d,w,'sine',f,f,at);m.frequency.value=f*oran;k.gain.setValueAtTime(f*mi*.4,t);k.gain.exponentialRampToValueAtTime(1,t+d);m.connect(k);k.connect(o.frequency);m.start(t);m.stop(t+d+.02)}
 cal(tarif,t,w,kay=0){for(const m of tarif.matchAll(/([a-z])(\d)(\d)(?:@(\d+))?/g))SESF[m[1]](this,t+(m[4]?+m[4]*.05:0),clamp(+m[2]/9+kay,0,1.15),.08+m[3]*.105,w)}}
let ANA=null;
function sesCikis(x){const c=x.createDynamicsCompressor(),g=x.createGain();c.threshold.value=-16;c.ratio.value=8;c.attack.value=.003;c.release.value=.18;g.gain.value=.62;g.connect(c);c.connect(x.destination);return g}
// ev: 0 çıkış, 1 çarpma. pw: güç; art arda vuruşlarda perde hafifçe oynar
function skSes(id,ev=0,pw=.5){if(!S.opt.ses)return;const t=(SESD[id]||SESD.tos).split('|')[ev];if(!t)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();if(!ANA||ANA.context!==AC)ANA=sesCikis(AC);new Sentez(AC,ANA,(R()*1e6)|0).cal(t,AC.currentTime+.005,.3+Math.min(1,pw)*.22,(R()-.5)*(SK[id].multi?.12:.04))}catch(e){}}
