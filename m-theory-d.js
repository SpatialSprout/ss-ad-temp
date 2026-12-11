/* Grade 1 Math: staged 3D theory pages (group d). Generated from snippets. ASCII only. */
(function(){
"use strict";
const P=window.PM;if(!P||!P.DIR||!P.G1H||!P.G1X||!P.MK)return;
const page=P.DIR.page;P.MU=P.MU||{};
const {all,pop,liteq,mkq,hearts,tin,tout,glow,moveT,fly,tileFly,squash,wave}=P.G1H;
const {blk,rowX,sentence,reflow,bfly,bshake,bpulse,bout,bcross,recolor,mk,enter,drop,popIn,cheer,crates,intoCrate,markB,speak}=P.G1X;
const {gfx}=P.MK;
const {tally,mark,clock,turn,pie,split,shape,chart,tframe,growF,nline,drawN,ell,span,drawS,pulse,num,balance,pencil,shade,bar,cube,tower,tag,growX,growY,slideB,glowB,vline,hline,drawL,fadeL,boing}=P.MK;
const rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- patterns1 ---------- */
{
const KH=1.45;
const CC={a:'#1c7ed6',b:'#7048e8',c:'#e8590c',g:'#2b8a3e',r:'#e03131'};
/* a row of clay items following keys[], from x0 with gap dx at y; returns actors */
const row=async(R,keys,x0,dx,y,h,stag)=>{const out=[];for(let i=0;i<keys.length;i++){const a=mk(R,keys[i],{x:x0+i*dx,y:y+.5,h,face:1});out.push(a);await a.show(.1);a.go(x0+i*dx,y,.3,{arc:.1});await R.wait(stag==null?.28:stag);}return out;};
{const B={
 'a pattern is something that repeats':async(R,S)=>{await R.bg('playroom1');S.G=gfx(R);S.str=hline(S.G,.6,-1.7,1.6,'#868e96');await drawL(R,S.str,.6);},
 'red bead blue bead red bead blue bead':async(R,S)=>{S.b=await row(R,['pa-redbead','pa-bluebead','pa-redbead','pa-bluebead','pa-redbead','pa-bluebead'],-1.4,.55,.45,.36,.38);},
 'the part that repeats is called the core':async(R,S)=>{S.box=bar(S.G,-1.7,.32,1.15,.6,'#ffd43b',{layer:'U',fx:0});await growX(R,S.box,.5);S.t=await tag(R,S.G,'core',-1.12,1.2,CC.b,.3);},
 'the core is red blue':async(R,S)=>{await S.b[0].jump(.2);await S.b[1].jump(.2);S.cr=blk(S.G,'red, blue',-1.12,1.6,CC.c,.28);await tin(R,S.cr,.25);}
};
page('patterns1',0,{old:mkq(B),neu:mkq(B),tm:{"a pattern is something that repeats": 0, "red bead blue bead red bead blue bead": 4.75, "the part that repeats is called the core": 8.49, "the core is red blue": 12.7}});}
{const B={
 'star heart star heart star':async(R,S)=>{await R.bg('nighthill1');S.G=gfx(R);S.a=await row(R,['pa-star','pa-heart2','pa-star','pa-heart2','pa-star'],-1.5,.55,.6,.42,.35);},
 'what comes next':async(R,S)=>{S.q=blk(S.G,'?',1.25,.85,CC.r,.5);await tin(R,S.q,.3);await bpulse(R,S.q,.6);},
 'say the pattern out loud':async(R,S)=>{S.k=await enter(R,'pa-miawave',-1.85,1.3,{sec:.8});speak(S.k,'Star, heart...',1600);},
 'star heart star heart star heart':async(R,S)=>{for(const a of S.a){await a.jump(.15);await R.wait(.15);}await bout(R,[S.q],.15);S.n=await popIn(R,'pa-heart2',1.25,.6,.42);},
 'a heart comes next':async(R,S)=>{R.fx('sparkle',1.25,.85,14,{w:.4,t:.7});await S.k.swap('pa-miacheer',.25,{h:1.3});}
};
page('patterns1',1,{old:mkq(B),neu:mkq(B),tm:{"star heart star heart star": 0, "what comes next": 2.54, "say the pattern out loud": 4.4, "star heart star heart star heart": 7.07, "a heart comes next": 10.32}});}
{const B={
 'patterns can have longer cores':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);},
 'triangle square square triangle square square':async(R,S)=>{S.a=await row(R,['pa-greentri','pa-orangesq','pa-orangesq','pa-greentri','pa-orangesq','pa-orangesq'],-1.5,.55,.55,.4,.3);},
 'the core is triangle square square':async(R,S)=>{S.box=bar(S.G,-1.8,.42,1.7,.6,'#ffd43b',{layer:'U',fx:0});await growX(R,S.box,.5);for(const a of S.a.slice(0,3))await a.jump(.15);},
 'an a b b pattern':async(R,S)=>{S.l=[];for(let i=0;i<6;i++){const b=blk(S.G,'ABBABB'[i],-1.5+i*.55,1.35,i%3===0?CC.g:CC.c,.3);S.l.push(b);await tin(R,b,.12);}}
};
page('patterns1',2,{old:mkq(B),neu:mkq(B),tm:{"patterns can have longer cores": 0, "triangle square square triangle square square": 2.33, "the core is triangle square square": 7.18, "an a b b pattern": 12.01}});}
{const B={
 'some patterns grow':async(R,S)=>{await R.bg('playroom1');S.G=gfx(R);},
 'one block two blocks three blocks four blocks':async(R,S)=>{S.t=[];for(let i=0;i<4;i++){const t=tower(S.G,-1.4+i*.6,i+1,['#4dabf7','#69db7c','#ff922b','#da77f2'][i],{sz:.26});S.t.push(t);await t.build(R,.15);R.word(String(i+1),-1.4+i*.6,t.top()+.25,'#1c7ed6',.5);await R.wait(.2);}},
 'one more block than the last':async(R,S)=>{S.e=blk(S.G,'+1 each time',-.5,1.9,CC.b,.28);await tin(R,S.e,.25);},
 'what comes next':async(R,S)=>{S.q=blk(S.G,'?',1.0,.9,CC.r,.45);await tin(R,S.q,.25);},
 'five blocks':async(R,S)=>{await bout(R,[S.q],.15);S.t5=tower(S.G,1.0,5,'#ffd43b',{sz:.26});await S.t5.build(R,.15);R.fx('sparkle',1.0,1.5,14,{w:.4,t:.7});}
};
page('patterns1',3,{old:mkq(B),neu:mkq(B),tm:{"some patterns grow": 0, "one block two blocks three blocks four blocks": 3.76, "one more block than the last": 9.19, "what comes next": 11.1, "five blocks": 12.96}});}
{const B={
 'patterns are everywhere':async(R,S)=>{await R.bg('schoolyard1');S.G=gfx(R);S.k=await enter(R,'pa-milodance',-1.7,1.3,{sec:.8});},
 'we can clap a pattern':async(R,S)=>{S.w=[];},
 'clap stomp clap stomp':async(R,S)=>{for(let i=0;i<4;i++){const t=i%2?'stomp':'clap';const b=blk(S.G,t,-.6+i*.6,1.6,i%2?CC.c:CC.a,.26);S.w.push(b);await tin(R,b,.15);await S.k.jump(i%2?.05:.2);R.word(i%2?'boom':'clap!',-1.7,1.9,'#e8590c',.5);await R.wait(.2);}},
 'in the days of the week':async(R,S)=>{S.d=blk(S.G,'Mon Tue Wed ... Mon Tue Wed',.3,1.05,CC.b,.24);await tin(R,S.d,.25);},
 'and in the seasons':async(R,S)=>{S.s=[];for(const[k,x]of[['pa-springtree',-.6],['pa-summertree',.0],['pa-falltree',.6],['pa-wintertree',1.2]]){S.s.push(await popIn(R,k,x,.15,.55));}},
 'again and again':async(R,S)=>{await wave(R,S.w);}
};
page('patterns1',4,{old:mkq(B),neu:mkq(B),tm:{"patterns are everywhere": 0, "we can clap a pattern": 1.73, "clap stomp clap stomp": 3.97, "in the days of the week": 8.01, "and in the seasons": 9.68, "again and again": 12.67}});}
{const B={
 'make your own pattern':async(R,S)=>{await R.bg('kitchen-day');S.G=gfx(R);S.k=await enter(R,'pa-avawave',-1.85,1.3,{sec:.8});},
 'pick a core like apple apple banana':async(R,S)=>{S.c=await row(R,['pa-apple2','pa-apple2','pa-banana'],-1.0,.48,1.25,.38,.3);S.box=bar(S.G,-1.3,1.12,1.55,.6,'#ffd43b',{layer:'U',fx:0});await growX(R,S.box,.4);},
 'then repeat it':async(R,S)=>{S.t=await tag(R,S.G,'repeat!',.9,1.5,CC.b,.28);},
 'apple apple banana apple apple banana':async(R,S)=>{S.r=await row(R,['pa-apple2','pa-apple2','pa-banana','pa-apple2','pa-apple2','pa-banana'],-1.25,.5,.3,.38,.3);},
 'great pattern making':async(R,S)=>{await S.k.swap('pa-avacheer',.25,{h:1.3});hearts(R,.0,1.0,8);}
};
page('patterns1',5,{old:mkq(B),neu:mkq(B),tm:{"make your own pattern": 0.58, "pick a core like apple apple banana": 1.85, "then repeat it": 5.52, "apple apple banana apple apple banana": 7.39, "great pattern making": 12.28}});}
P.MU['patterns1']=[{"say": "What is a pattern?", "speech": "A pattern is something that repeats, over and over, in the same order. Red bead, blue bead, red bead, blue bead. The part that repeats is called the core. Here, the core is red, blue."}, {"say": "What comes next?", "speech": "Star, heart, star, heart, star. What comes next? Say the pattern out loud to check. Star, heart, star, heart, star, heart! A heart comes next."}, {"say": "A B B patterns", "speech": "Patterns can have longer cores. Triangle, square, square. Triangle, square, square. The core is triangle, square, square. We can call it an A B B pattern."}, {"say": "Growing patterns", "speech": "Some patterns grow. Look at these towers. One block, two blocks, three blocks, four blocks. Each tower has one more block than the last. What comes next? Five blocks!"}, {"say": "Patterns everywhere", "speech": "Patterns are everywhere! We can clap a pattern. Clap, stomp, clap, stomp. We see patterns in the days of the week, and in the seasons, too. They repeat again and again."}, {"say": "Make your own pattern", "speech": "You can make your own pattern! Pick a core, like apple, apple, banana. Then repeat it. Apple, apple, banana. Apple, apple, banana. Great pattern making!"}];
}
/* ---------- data1 ---------- */
{
const KH=1.45;
const CC={a:'#1c7ed6',b:'#7048e8',c:'#e8590c',g:'#2b8a3e',r:'#e03131'};
{const B={
 'data is information we collect':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);S.t=await tag(R,S.G,'data = information',.0,1.95,CC.b,.28);},
 'what pets do our friends have':async(R,S)=>{S.q=blk(S.G,'What pet do you have?',.0,1.55,CC.c,.26);await tin(R,S.q,.25);S.k=await enter(R,'pa-teacher',-1.95,1.5,{sec:.9});},
 'sort the answers':async(R,S)=>{S.cr=await crates(R,S.G,['puppy','kitten','fish'],{h:.6,ly:1.05,xs:[-.9,.25,1.35],cols:[CC.c,CC.b,CC.a]});},
 'a puppy a kitten a puppy a fish':async(R,S)=>{const L=[['pa-puppy2',0],['pa-kitten',1],['pa-puppy2',0],['pa-fishbowl',2]];for(const[k,i]of L){const a=mk(R,k,{x:.0,y:1.7,h:.36,face:1});await a.show(.2,'pop');await a.go(S.cr[i].x+(Math.random()-.5)*.2,.95,.55,{arc:.5});R.fx('dust',S.cr[i].x,.7,6,{w:.3,t:.4});await R.wait(.15);}}
};
page('data1',0,{old:mkq(B),neu:mkq(B),tm:{"data is information we collect": 0, "what pets do our friends have": 6.04, "sort the answers": 9.9, "a puppy a kitten a puppy a fish": 11.05}});}
{const B={
 'keep count with tally marks':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);S.T=tally(S.G,-.6,.85,{h:.6,gap:.13});S.k=await enter(R,'pa-avawave',-1.85,1.3,{sec:.8});},
 'one mark for each answer':async(R,S)=>{S.t=await tag(R,S.G,'1 answer = 1 mark',.1,1.9,CC.b,.26);},
 'one two three four':async(R,S)=>{for(let i=1;i<=4;i++){S.T.n=i;R.word(String(i),-.6+(i-1)*.13,.65,'#1c7ed6',.5);await R.wait(.42);}},
 'draw a line across the four':async(R,S)=>{S.T.n=5;R.fx('sparkle',-.4,1.15,10,{w:.5,t:.6});},
 'a bundle of five':async(R,S)=>{S.e=blk(S.G,'= 5',.55,1.15,CC.r,.42);await tin(R,S.e,.3);await R.T(.7,e=>{S.T.hl=Math.sin(e*Math.PI);});}
};
page('data1',1,{old:mkq(B),neu:mkq(B),tm:{"keep count with tally marks": 0.59, "one mark for each answer": 3.36, "one two three four": 5.03, "draw a line across the four": 9.34, "a bundle of five": 12.45}});}
{const B={
 'bundles make counting fast':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);S.T=tally(S.G,-1.2,.85,{h:.6,gap:.12});await mark(R,S.T,13,.08);},
 'two bundles and three more marks':async(R,S)=>{await R.T(.6,e=>{S.T.hl=Math.sin(e*Math.PI);});},
 'five ten':async(R,S)=>{R.word('5',-1.0,1.65,'#e8590c',.7);await R.wait(.5);R.word('10',-.25,1.65,'#e8590c',.7);},
 'eleven twelve thirteen':async(R,S)=>{for(let i=0;i<3;i++){R.word(String(11+i),.45+i*.12,1.6+(i%2)*.15,'#1c7ed6',.5);await R.wait(.35);}},
 'thirteen in all':async(R,S)=>{S.n=await num(R,S.G,13,1.4,1.1,CC.r,.5);}
};
page('data1',2,{old:mkq(B),neu:mkq(B),tm:{"bundles make counting fast": 0, "two bundles and three more marks": 3.4, "five ten": 8.09, "eleven twelve thirteen": 12.11, "thirteen in all": 14.73}});}
{const B={
 'a tally chart shows the data neatly':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);S.rows=[['pa-puppy2',1.55],['pa-kitten',1.0],['pa-fishbowl',.45]];S.ic=[];S.T=[];
  for(const[k,y]of S.rows){S.ic.push(await popIn(R,k,-1.4,y-.18,.38));S.T.push(tally(S.G,-.8,y-.15,{h:.38,gap:.09}));const l=hline(S.G,y-.27,-1.7,1.5,'#ced4da');l.a=1;}},
 'puppy six marks':async(R,S)=>{await mark(R,S.T[0],6,.18);S.n1=blk(S.G,'6',1.2,1.5,CC.c,.3);await tin(R,S.n1,.2);},
 'kitten four marks':async(R,S)=>{await mark(R,S.T[1],4,.18);S.n2=blk(S.G,'4',1.2,.95,CC.b,.3);await tin(R,S.n2,.2);},
 'fish two marks':async(R,S)=>{await mark(R,S.T[2],2,.18);S.n3=blk(S.G,'2',1.2,.4,CC.a,.3);await tin(R,S.n3,.2);},
 'more friends have a puppy':async(R,S)=>{await all([S.ic[0].jump(.2),glowB(R,S.n1,.8)]);S.t=await tag(R,S.G,'most: puppy',.3,1.95,CC.c,.26);}
};
page('data1',3,{old:mkq(B),neu:mkq(B),tm:{"a tally chart shows the data neatly": 0, "puppy six marks": 2.62, "kitten four marks": 4.79, "fish two marks": 6.98, "more friends have a puppy": 9.03}});}
{const B={
 'sorted in different ways':async(R,S)=>{await R.bg('playroom1');S.G=gfx(R);S.b=[];const L=[['pa-redbead',.5],['pa-bluebead',.28],['pa-redbead',.28],['pa-bluebead',.5],['pa-redbead',.5],['pa-bluebead',.28]];
  for(let i=0;i<6;i++){S.b.push(await popIn(R,L[i][0],-1.5+i*.6,1.3,L[i][1]));}},
 'by colour red and blue':async(R,S)=>{S.cr=await crates(R,S.G,['red','blue'],{h:.6,ly:1.0,xs:[-.8,.9],cols:[CC.r,CC.a]});for(const[i,c,dx]of[[0,0,-.2],[2,0,0],[4,0,.2],[1,1,-.2],[3,1,0],[5,1,.2]]){await S.b[i].go(S.cr[c].x+dx,.92,.45,{arc:.4});}},
 'or by size big and small':async(R,S)=>{S.cr[0].b.text='big';S.cr[1].b.text='small';recolor(R,S.cr[0].b,CC.c);recolor(R,S.cr[1].b,CC.g);await R.wait(.3);
  for(const[i,c,dx]of[[0,0,-.2],[3,0,0],[4,0,.2],[1,1,-.2],[2,1,0],[5,1,.2]]){await S.b[i].go(S.cr[c].x+dx,.92,.45,{arc:.4});}},
 'same balls but a new rule':async(R,S)=>{S.t=await tag(R,S.G,'new rule!',.05,1.85,CC.b,.28);}
};
page('data1',4,{old:mkq(B),neu:mkq(B),tm:{"sorted in different ways": 1.51, "by colour red and blue": 5.44, "or by size big and small": 7.3, "same balls but a new rule": 10.2}});}
{const B={
 'ask a question':async(R,S)=>{await R.bg('schoolyard1');S.G=gfx(R);S.b=[blk(S.G,'1. ask',-1.2,1.85,CC.a,.28)];await tin(R,S.b[0],.2);},
 'collect the answers':async(R,S)=>{const b=blk(S.G,'2. collect',-1.2,1.45,CC.c,.28);S.b.push(b);await tin(R,b,.2);},
 'make tally marks':async(R,S)=>{const b=blk(S.G,'3. sort and tally',-1.0,1.05,CC.g,.28);S.b.push(b);await tin(R,b,.2);S.T=tally(S.G,.55,.95,{h:.45,gap:.1});await mark(R,S.T,7,.12);},
 'bundles of five help us count fast':async(R,S)=>{await R.T(.6,e=>{S.T.hl=Math.sin(e*Math.PI);});},
 'great job data detectives':async(R,S)=>{await wave(R,S.b);S.k=await popIn(R,'pa-leocheer',1.5,.12,1.0);await cheer(R,[S.k],.5,1.6);}
};
page('data1',5,{old:mkq(B),neu:mkq(B),tm:{"ask a question": 0, "collect the answers": 1.47, "make tally marks": 5.17, "bundles of five help us count fast": 6.32, "great job data detectives": 9.48}});}
P.MU['data1']=[{"say": "Collecting data", "speech": "Data is information we collect, to answer a question. Our question is: what pets do our friends have? Let us ask, and sort the answers. A puppy. A kitten. A puppy. A fish."}, {"say": "Tally marks", "speech": "We can keep count with tally marks. Make one mark for each answer. One, two, three, four. For the fifth one, we draw a line across the four. That makes a bundle of five!"}, {"say": "Count tallies by fives", "speech": "Bundles make counting fast. Here are two bundles and three more marks. Count the bundles by fives. Five, ten. Then count on by ones. Eleven, twelve, thirteen. Thirteen in all!"}, {"say": "A tally chart", "speech": "A tally chart shows the data neatly. Puppy: six marks. Kitten: four marks. Fish: two marks. More friends have a puppy than any other pet!"}, {"say": "Sort a different way", "speech": "The same things can be sorted in different ways. These balls can be sorted by colour: red and blue. Or by size: big and small. Same balls, but a new rule!"}, {"say": "Data champions", "speech": "Ask a question. Collect the answers. Sort them, and make tally marks. Bundles of five help us count fast. Great job, data detectives!"}];
}
/* ---------- picto1 ---------- */
{
const KH=1.45;
const CC={a:'#1c7ed6',b:'#7048e8',c:'#e8590c',g:'#2b8a3e',r:'#e03131'};
/* pictograph: rows of icons; rows=[[label key,count]], x0 left, y top, gap */
const pgraph=async(R,G,rows,x0,ytop,dy,dx,h,stag)=>{const out=[];for(let r=0;r<rows.length;r++){const[k,n]=rows[r];const y=ytop-r*dy;const NM={'pa-strawberry':'strawberry','pa-pear':'pear','pa-banana':'banana','pa-sneaker':'walk','pa-bus':'bus','pa-toycar':'car'};const L=blk(G,NM[k]||'',x0-.05,y-.02,'#495057',.2);await tin(R,L,.2);const line=hline(G,y-.2,x0-.35,1.6,'#ced4da');line.a=1;const ic=[];
  for(let i=0;i<n;i++){const a=mk(R,k,{x:x0+.62+i*dx,y:y-.15,h,face:1});ic.push(a);a.show(.12,'pop');await R.wait(stag==null?.15:stag);}out.push({L,ic,y});}return out;};
{const B={
 'this pictograph shows':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);S.t=await tag(R,S.G,'Our favourite fruit',.0,1.97,CC.b,.26);},
 'each picture stands for one child':async(R,S)=>{S.key=blk(S.G,'1 picture = 1 child',.9,1.6,CC.g,.22);await tin(R,S.key,.25);},
 'strawberries six children':async(R,S)=>{S.r1=(await pgraph(R,S.G,[['pa-strawberry',6]],-1.5,1.45,.5,.38,.3,.18))[0];S.n1=blk(S.G,'6',1.45,1.3,CC.r,.28);await tin(R,S.n1,.2);},
 'pears three children':async(R,S)=>{S.r2=(await pgraph(R,S.G,[['pa-pear',3]],-1.5,.95,.5,.38,.3,.18))[0];S.n2=blk(S.G,'3',1.45,.8,CC.g,.28);await tin(R,S.n2,.2);},
 'bananas two children':async(R,S)=>{S.r3=(await pgraph(R,S.G,[['pa-banana',2]],-1.5,.45,.5,.38,.3,.18))[0];S.n3=blk(S.G,'2',1.45,.3,'#e67700',.28);await tin(R,S.n3,.2);}
};
page('picto1',0,{old:mkq(B),neu:mkq(B),tm:{"this pictograph shows": 0, "each picture stands for one child": 3.43, "strawberries six children": 6.3, "pears three children": 8.91, "bananas two children": 11.16}});}
{const B={
 'which fruit has the most pictures':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);S.g=await pgraph(R,S.G,[['pa-strawberry',6],['pa-pear',3],['pa-banana',2]],-1.5,1.6,.55,.38,.3,.04);},
 'strawberries have the longest row':async(R,S)=>{await all(S.g[0].ic.map((a,i)=>R.wait(i*.06).then(()=>a.jump(.15))));S.t1=await tag(R,S.G,'most',1.45,1.45,CC.c,.26);},
 'the most children chose strawberries':async(R,S)=>{hearts(R,.2,1.85,6);},
 'bananas have the shortest row':async(R,S)=>{await all(S.g[2].ic.map(a=>a.jump(.15)));},
 'they have the fewest':async(R,S)=>{S.t2=await tag(R,S.G,'fewest',1.45,.35,CC.a,.26);}
};
page('picto1',1,{old:mkq(B),neu:mkq(B),tm:{"which fruit has the most pictures": 0, "strawberries have the longest row": 2.13, "the most children chose strawberries": 5.31, "bananas have the shortest row": 7.69, "they have the fewest": 10.42}});}
{const B={
 'how many more children chose strawberries than pears':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);S.g=await pgraph(R,S.G,[['pa-strawberry',6],['pa-pear',3]],-1.5,1.4,.65,.38,.32,.04);},
 'match them up one to one':async(R,S)=>{S.l=[];for(let i=0;i<3;i++){const x=-.88+i*.38;const l=vline(S.G,x,.9,1.2,'#ffd43b');S.l.push(l);drawL(R,l,.3);await R.wait(.2);}},
 'three strawberries have no partner':async(R,S)=>{await all(S.g[0].ic.slice(3).map(a=>a.shiver(.6)));S.b=bar(S.G,.07,1.12,1.15,.45,'#ffd43b',{layer:'U',fx:0});await growX(R,S.b,.4);},
 'three more children chose strawberries':async(R,S)=>{S.t=await tag(R,S.G,'3 more',.7,1.9,CC.c,.28);},
 'six take away three is three':async(R,S)=>{S.e=blk(S.G,'6 - 3 = 3',.3,.3,CC.b,.34);S.e.y=.3;await tin(R,S.e,.3);}
};
page('picto1',2,{old:mkq(B),neu:mkq(B),tm:{"how many more children chose strawberries than pears": 0, "match them up one to one": 3.36, "three strawberries have no partner": 5.75, "three more children chose strawberries": 9.49, "six take away three is three": 11.85}});}
{const B={
 'how many children voted in all':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);S.g=await pgraph(R,S.G,[['pa-strawberry',6],['pa-pear',3],['pa-banana',2]],-1.5,1.6,.55,.38,.3,.04);},
 'add up every row':async(R,S)=>{S.n=[];for(const[r,t,y]of[[0,'6',1.45],[1,'3',.9],[2,'2',.35]]){const b=blk(S.G,t,1.45,y,CC.a,.3);S.n.push(b);await tin(R,b,.2);}},
 'six plus three plus two':async(R,S)=>{for(const b of S.n){await glowB(R,b,.4);}S.e=blk(S.G,'6 + 3 + 2',.1,1.95,CC.b,.3);await tin(R,S.e,.25);},
 'eleven children in all':async(R,S)=>{S.e.text='6 + 3 + 2 = 11';await glowB(R,S.e,.8);hearts(R,.1,1.7,8);}
};
page('picto1',3,{old:mkq(B),neu:mkq(B),tm:{"how many children voted in all": 0, "add up every row": 2.17, "six plus three plus two": 4.21, "eleven children in all": 8.12}});}
{const B={
 'make our own pictograph':async(R,S)=>{await R.bg('schoolyard1');S.G=gfx(R);S.k=await enter(R,'pa-samwave',1.85,1.3,{from:2.9,sec:.8});},
 'how do you get to school':async(R,S)=>{S.q=blk(S.G,'How do you get to school?',-.3,1.97,CC.c,.24);await tin(R,S.q,.25);},
 'walk four children':async(R,S)=>{S.r1=(await pgraph(R,S.G,[['pa-sneaker',4]],-1.5,1.5,.5,.36,.28,.2))[0];},
 'bus five children':async(R,S)=>{S.r2=(await pgraph(R,S.G,[['pa-bus',5]],-1.5,1.0,.5,.36,.28,.2))[0];},
 'car three children':async(R,S)=>{S.r3=(await pgraph(R,S.G,[['pa-toycar',3]],-1.5,.5,.5,.36,.28,.2))[0];},
 'now we can read our data':async(R,S)=>{await S.k.swap('pa-samcheer',.25,{h:1.3});await all(S.r2.ic.map(a=>a.jump(.15)));}
};
page('picto1',4,{old:mkq(B),neu:mkq(B),tm:{"make our own pictograph": 0.65, "how do you get to school": 3.96, "walk four children": 5.59, "bus five children": 7.81, "car three children": 10.07, "now we can read our data": 12.31}});}
P.MU['picto1']=[{"say": "Reading a pictograph", "speech": "This pictograph shows our class's favourite fruit. Each picture stands for one child. Strawberries: six children. Pears: three children. Bananas: two children."}, {"say": "Most and fewest", "speech": "Which fruit has the most pictures? Strawberries have the longest row, so the most children chose strawberries. Bananas have the shortest row. They have the fewest."}, {"say": "How many more?", "speech": "How many more children chose strawberries than pears? Match them up, one to one. Three strawberries have no partner. So three more children chose strawberries. Six take away three is three."}, {"say": "How many in all?", "speech": "How many children voted in all? Add up every row. Six, plus three, plus two. That makes eleven children in all!"}, {"say": "Make a pictograph", "speech": "Let us make our own pictograph. Our question: how do you get to school? Walk: four children. Bus: five children. Car: three children. Now we can read our data!"}];
}
/* ---------- cgraph1 ---------- */
{
const KH=1.45;
const CC={a:'#1c7ed6',b:'#7048e8',c:'#e8590c',g:'#2b8a3e',r:'#e03131'};
const COLS=[['pa-cookie',4,'#ff922b'],['pa-cupcake',6,'#f783ac'],['pa-strawberry',3,'#e03131'],['pa-apple2',5,'#69db7c']];
const graph=(R,S,stag)=>{S.T=[];S.ic=[];return (async()=>{for(let i=0;i<4;i++){const[k,n,c]=COLS[i];const x=-1.2+i*.75;S.ic.push(await popIn(R,k,x,.02,.28));const t=tower(S.G,x,n,c,{sz:.22,y:.38});S.T.push(t);await t.build(R,stag||.06);}})();};
{const B={
 'this is a concrete graph':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);S.base=hline(S.G,.36,-1.6,1.4,'#495057');S.base.a=1;},
 'we use real cubes to show the data':async(R,S)=>{S.c=cube(S.G,1.45,1.2,.3,'#4dabf7');await R.T(.3,e=>{S.c.s=e;});},
 'each cube stands for one child':async(R,S)=>{S.t=await tag(R,S.G,'1 cube = 1 child',.6,1.95,CC.b,.26);S.k=await popIn(R,'pa-miawave',1.45,1.45,.45);},
 'put their cube in that column':async(R,S)=>{await all([S.c.hide?S.c.hide(.2):R.T(.2,e=>{S.c.a=1-e;}),S.k.hide(.2)]);await graph(R,S,.05);}
};
page('cgraph1',0,{old:mkq(B),neu:mkq(B),tm:{"this is a concrete graph": 0, "we use real cubes to show the data": 1.99, "each cube stands for one child": 5.04, "put their cube in that column": 11.19}});}
{const B={
 'the cupcake column is the tallest':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);await graph(R,S,.02);await S.T[1].glow(R);},
 'it has six cubes':async(R,S)=>{for(let i=0;i<6;i++){R.word(String(i+1),-.45+.3,.49+i*.22,'#1c7ed6',.4);await R.wait(.12);}},
 'most children like cupcakes':async(R,S)=>{S.t1=await tag(R,S.G,'most',-.45,1.95,CC.c,.26);await S.ic[1].jump(.2);},
 'the strawberry column is the shortest':async(R,S)=>{await S.T[2].glow(R);},
 'it has three cubes':async(R,S)=>{S.n=blk(S.G,'3',.3,1.25,CC.r,.3);await tin(R,S.n,.2);},
 'the fewest children chose strawberries':async(R,S)=>{S.t2=await tag(R,S.G,'fewest',.3,1.6,CC.a,.26);await S.ic[2].jump(.2);}
};
page('cgraph1',1,{old:mkq(B),neu:mkq(B),tm:{"the cupcake column is the tallest": 0, "it has six cubes": 2.5, "most children like cupcakes": 4.6, "the strawberry column is the shortest": 7.13, "it has three cubes": 10.42, "the fewest children chose strawberries": 12.55}});}
{const B={
 'how many more children chose apples':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);await graph(R,S,.02);},
 'the apple column has five cubes':async(R,S)=>{S.n5=blk(S.G,'5',1.05,1.75,CC.g,.3);await tin(R,S.n5,.2);await S.T[3].glow(R);},
 'the strawberry column has three':async(R,S)=>{S.n3=blk(S.G,'3',.3,1.3,CC.r,.3);await tin(R,S.n3,.2);await S.T[2].glow(R);},
 'line them up':async(R,S)=>{S.l=hline(S.G,S.T[2].top(),.1,1.3,'#e03131');await drawL(R,S.l,.5);},
 'two cubes stick up higher':async(R,S)=>{for(const c of S.T[3].cubes.slice(3))R.T(.7,e=>{c.hl=Math.sin(e*Math.PI);});await R.wait(.7);},
 'two more children chose apples':async(R,S)=>{S.e=blk(S.G,'5 - 3 = 2 more',.0,1.95,CC.b,.28);await tin(R,S.e,.25);}
};
page('cgraph1',2,{old:mkq(B),neu:mkq(B),tm:{"how many more children chose apples": 0, "the apple column has five cubes": 3.52, "the strawberry column has three": 6.63, "line them up": 9.29, "two cubes stick up higher": 10.9, "two more children chose apples": 14.07}});}
{const B={
 'how many children in all':async(R,S)=>{await R.bg('classroom');S.G=gfx(R);await graph(R,S,.02);},
 'four six three and five':async(R,S)=>{S.n=[];for(let i=0;i<4;i++){const b=blk(S.G,String(COLS[i][1]),-1.2+i*.75,S.T[i].top()+.22,CC.a,.26);S.n.push(b);await tin(R,b,.2);await R.wait(.15);}},
 'four plus six is ten':async(R,S)=>{S.e=blk(S.G,'4 + 6 = 10',1.0,1.95,CC.b,.26);await tin(R,S.e,.2);},
 'ten plus three is thirteen':async(R,S)=>{S.e.text='10 + 3 = 13';await glowB(R,S.e,.4);},
 'thirteen plus five is eighteen':async(R,S)=>{S.e.text='13 + 5 = 18';await glowB(R,S.e,.6);},
 'eighteen children':async(R,S)=>{S.n18=await num(R,S.G,18,1.55,1.4,CC.r,.4);hearts(R,1.55,1.7,8);}
};
page('cgraph1',3,{old:mkq(B),neu:mkq(B),tm:{"how many children in all": 0.68, "four six three and five": 3.8, "four plus six is ten": 6.37, "ten plus three is thirteen": 8.67, "thirteen plus five is eighteen": 11.29, "eighteen children": 14.06}});}
{const B={
 'each cube or picture stands for one':async(R,S)=>{await R.bg('schoolyard1');S.G=gfx(R);await graph(R,S,.02);},
 'the tallest column has the most':async(R,S)=>{await S.T[1].glow(R);S.t1=await tag(R,S.G,'most',-.45,1.95,CC.c,.24);},
 'the shortest column has the fewest':async(R,S)=>{await S.T[2].glow(R);S.t2=await tag(R,S.G,'fewest',.3,1.45,CC.a,.24);},
 'add the columns':async(R,S)=>{S.e=blk(S.G,'= 18 in all',1.25,1.85,CC.b,.26);await tin(R,S.e,.2);},
 'great graphing':async(R,S)=>{S.k=await popIn(R,'pa-avacheer',1.55,.9,.85);await cheer(R,[S.k],.0,1.7);}
};
page('cgraph1',4,{old:mkq(B),neu:mkq(B),tm:{"each cube or picture stands for one": 1.02, "the tallest column has the most": 3.38, "the shortest column has the fewest": 6.17, "add the columns": 10.42, "great graphing": 12.88}});}
P.MU['cgraph1']=[{"say": "A concrete graph", "speech": "This is a concrete graph. We use real cubes to show the data. Each cube stands for one child. The children picked their favourite snack, and put their cube in that column."}, {"say": "Tallest and shortest columns", "speech": "The cupcake column is the tallest. It has six cubes. Most children like cupcakes! The strawberry column is the shortest. It has three cubes. The fewest children chose strawberries."}, {"say": "Compare two columns", "speech": "How many more children chose apples than strawberries? The apple column has five cubes. The strawberry column has three. Line them up. Two cubes stick up higher. So two more children chose apples."}, {"say": "How many in all?", "speech": "To find how many children in all, add every column. Four, six, three, and five. Four plus six is ten. Ten plus three is thirteen. Thirteen plus five is eighteen. Eighteen children!"}, {"say": "Graph champions", "speech": "In a graph, each cube or picture stands for one. The tallest column has the most. The shortest column has the fewest. And we can add the columns to find how many in all. Great graphing!"}];
}
/* ---------- chance1 ---------- */
{
const KH=1.45;
const CC={a:'#1c7ed6',b:'#7048e8',c:'#e8590c',g:'#2b8a3e',r:'#e03131'};
/* a spinner: parts = list of colours (equal slices); S.ang = arrow angle */
const spinner=(G,x,y,r,parts)=>{const P={x,y,r,parts,ang:-Math.PI/2,s:0,hl:{}};
 P.it=G.add('F',g=>{if(P.s<=.01)return;g.save();const X=G.X(P.x),Y=G.Y(P.y),Rr=P.r*G.PX*P.s,n=P.parts.length;g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.arc(X+6,Y+9,Rr,0,7);g.fill();
  for(let i=0;i<n;i++){const a0=-Math.PI/2+i/n*Math.PI*2,a1=a0+Math.PI*2/n;if(P.hl[i]){g.shadowColor='rgba(255,214,10,.9)';g.shadowBlur=30;}g.fillStyle=P.parts[i];g.beginPath();g.moveTo(X,Y);g.arc(X,Y,Rr,a0,a1);g.closePath();g.fill();g.shadowBlur=0;g.strokeStyle='#fff';g.lineWidth=5;g.stroke();}
  g.strokeStyle='#343a40';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(P.ang)*Rr*.8,Y+Math.sin(P.ang)*Rr*.8);g.stroke();g.fillStyle='#343a40';g.beginPath();g.arc(X,Y,14,0,7);g.fill();g.restore();});return P;};
/* spin so the arrow lands in the middle of part i */
const spinTo=(R,P,i,sec)=>{const n=P.parts.length,target=-Math.PI/2+(i+.5)/n*Math.PI*2+Math.PI*6,a0=P.ang;return R.T(sec||1.6,e=>{const k=1-Math.pow(1-e,3);P.ang=a0+(target-a0)*k;});};
const Y='#fcc419',G2='#40c057';
{const B={
 'three yellow parts and one green part':async(R,S)=>{await R.bg('playroom1');S.G=gfx(R);S.P=spinner(S.G,-.4,1.0,.75,[Y,Y,G2,Y]);await R.T(.5,e=>{S.P.s=e;});},
 'yellow covers more space':async(R,S)=>{S.P.hl={0:1,1:1,3:1};await R.wait(.8);S.P.hl={};},
 'landing on yellow is more likely':async(R,S)=>{await spinTo(R,S.P,0,1.6);S.t1=await tag(R,S.G,'yellow: more likely',1.05,1.6,'#e67700',.26);},
 'green covers less space':async(R,S)=>{S.P.hl={2:1};await R.wait(.6);S.P.hl={};},
 'landing on green is less likely':async(R,S)=>{S.t2=await tag(R,S.G,'green: less likely',1.05,1.1,CC.g,.26);}
};
page('chance1',0,{old:mkq(B),neu:mkq(B),tm:{"three yellow parts and one green part": 1.24, "yellow covers more space": 3.98, "landing on yellow is more likely": 7.23, "green covers less space": 9.48, "landing on green is less likely": 12.21}});}
{const B={
 'four marbles are red':async(R,S)=>{await R.bg('playroom1');S.G=gfx(R);S.bag=await drop(R,'pa-marblebag',-.6,.2,.9);S.m=[];
  for(let i=0;i<4;i++)S.m.push(await popIn(R,'pa-marble',.6+i*.25,1.45,.22));},
 'one marble is blue':async(R,S)=>{S.m.push(await popIn(R,'pa-bluebead',1.6,1.45,.22));},
 'reach in without looking':async(R,S)=>{await all(S.m.map((a,i)=>a.go(-.6+(i-2)*.08,.7,.6,{arc:.5})));await all(S.m.map(a=>a.hide(.15)));await S.bag.shiver(.6);},
 'picking red is likely':async(R,S)=>{S.r=await popIn(R,'pa-marble',.8,1.2,.3);S.t1=await tag(R,S.G,'red: likely',.8,1.75,CC.r,.28);},
 'picking blue is unlikely':async(R,S)=>{S.b=await popIn(R,'pa-bluebead',.8,.45,.3);S.t2=await tag(R,S.G,'blue: unlikely',.8,.95,CC.a,.28);},
 'but probably not':async(R,S)=>{await S.b.shiver(.5);}
};
page('chance1',1,{old:mkq(B),neu:mkq(B),tm:{"four marbles are red": 1.15, "one marble is blue": 3.04, "reach in without looking": 5.44, "picking red is likely": 7.23, "picking blue is unlikely": 8.73, "but probably not": 13.01}});}
{const B={
 'pick a green marble from this bag':async(R,S)=>{await R.bg('playroom1');S.G=gfx(R);S.bag=await drop(R,'pa-marblebag',-.7,.2,.9);S.q=await popIn(R,'pa-greenmarble',.8,1.0,.0+.3);},
 'there are no green marbles':async(R,S)=>{await S.q.shiver(.5);S.x=blk(S.G,'X',.8,1.15,CC.r,.5);await tin(R,S.x,.25);},
 'that is impossible':async(R,S)=>{S.t1=await tag(R,S.G,'impossible',.8,1.8,'#495057',.3);},
 'every marble in the bag is red':async(R,S)=>{await all([S.q.hide(.2),bout(R,[S.x,S.t1],.2)]);S.m=[];for(let i=0;i<5;i++)S.m.push(await popIn(R,'pa-marble',.35+i*.25,1.4,.22));},
 'picking red is certain':async(R,S)=>{S.t2=await tag(R,S.G,'red: certain',.85,.85,CC.r,.3);},
 'it will surely happen':async(R,S)=>{await all(S.m.map(a=>a.jump(.15)));R.fx('sparkle',.85,1.4,14,{w:1.2,t:.7});}
};
page('chance1',2,{old:mkq(B),neu:mkq(B),tm:{"pick a green marble from this bag": 0.56, "there are no green marbles": 3.61, "that is impossible": 5.46, "every marble in the bag is red": 8.49, "picking red is certain": 10.71, "it will surely happen": 12.85}});}
{const B={
 'from impossible to certain':async(R,S)=>{await R.bg('sunhill1');S.G=gfx(R);S.l=span(S.G,-1.6,.95,1.5,.95,CC.b);await drawS(R,S.l,.8);},
 'impossible unlikely likely certain':async(R,S)=>{S.w=[];for(const[t,x,c]of[['impossible',-1.5,'#495057'],['unlikely',-.55,CC.a],['likely',.45,CC.c],['certain',1.4,CC.r]]){const b=blk(S.G,t,x,1.3,c,.24);S.w.push(b);await tin(R,b,.2);await R.wait(.35);}},
 'the sun will rise tomorrow':async(R,S)=>{S.sun=await popIn(R,'pa-sunface',1.4,.25,.5);},
 'that is certain':async(R,S)=>{await glowB(R,S.w[3],.8);},
 'will a fish fly':async(R,S)=>{S.f=await popIn(R,'fish',-1.5,.25,.4);await S.f.go(-1.5,.5,.3);await S.f.go(-1.5,.25,.3);},
 'that is impossible':async(R,S)=>{await glowB(R,S.w[0],.8);}
};
page('chance1',3,{old:mkq(B),neu:mkq(B),tm:{"from impossible to certain": 2.5, "impossible unlikely likely certain": 4.27, "the sun will rise tomorrow": 10.45, "that is certain": 12.9, "will a fish fly": 14.64, "that is impossible": 18.41}});}
{const B={
 'impossible unlikely likely and certain':async(R,S)=>{await R.bg('schoolyard1');S.G=gfx(R);S.w=[];for(const[t,x,c]of[['impossible',-1.5,'#495057'],['unlikely',-.55,CC.a],['likely',.45,CC.c],['certain',1.4,CC.r]]){const b=blk(S.G,t,x,1.85,c,.24);S.w.push(b);await tin(R,b,.15);}},
 'more space on a spinner':async(R,S)=>{S.P=spinner(S.G,-.8,.9,.5,[Y,Y,G2,Y]);await R.T(.4,e=>{S.P.s=e;});await spinTo(R,S.P,1,1.2);},
 'more marbles of a colour':async(R,S)=>{S.bag=await popIn(R,'pa-marblebag',.6,.2,.75);},
 'you are a chance champion':async(R,S)=>{await wave(R,S.w);S.k=await popIn(R,'pa-norawave',1.55,.12,1.0);await cheer(R,[S.k],.6,1.4);}
};
page('chance1',4,{old:mkq(B),neu:mkq(B),tm:{"impossible unlikely likely and certain": 0, "more space on a spinner": 3.46, "more marbles of a colour": 6.89, "you are a chance champion": 10.48}});}
P.MU['chance1']=[{"say": "More likely, less likely", "speech": "This spinner has three yellow parts, and one green part. Yellow covers more space. So landing on yellow is more likely. Green covers less space, so landing on green is less likely."}, {"say": "Likely and unlikely", "speech": "In this bag, four marbles are red, and one marble is blue. If we reach in without looking, picking red is likely. Picking blue is unlikely. It could happen, but probably not."}, {"say": "Impossible and certain", "speech": "Can we pick a green marble from this bag? No! There are no green marbles. That is impossible. Now every marble in the bag is red. Picking red is certain. It will surely happen!"}, {"say": "The chance line", "speech": "We can put these words on a line, from impossible to certain. Impossible. Unlikely. Likely. Certain. The sun will rise tomorrow. That is certain! Will a fish fly up into the sky? No! That is impossible!"}, {"say": "Chance champions", "speech": "Impossible, unlikely, likely, and certain. More space on a spinner means more likely. More marbles of a colour means more likely. You are a chance champion!"}];
}
P.DIR.mount();
})();
