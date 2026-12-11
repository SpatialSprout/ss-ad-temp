/* Grade 1 Math practice, Science style: every question has its own clay scene (backdrop, a cute character, the things to look at tossed in) and three answers on the page.
   r.bg = backdrop, r.act = [picture, height] of the character, r.props = [[picture, x, scale, y]...] things tossed in. ASCII only. */
(function(){
"use strict";
const P=window.PM;if(!P||!P.R)return;const R=P.R;
P.MP=P.MP||{};P.MCFG=P.MCFG||{};
const A='pa-m';
/* a group of n of one picture in rows, between x0 and x1 */
const grp=(pic,n,s,x0,x1,y0,perRow)=>{const out=[],per=perRow||Math.ceil(n/(n>5?2:1)),rows=Math.ceil(n/per);for(let i=0;i<n;i++){const r=Math.floor(i/per),c=i%per,m=Math.min(per,n-r*per);const sp=per>1?(x1-x0)/(per-1):0;const off=(per-m)/2*sp;out.push([pic,x0+off+c*sp,s,y0+(rows>1?(r?-.32:.3):0)]);}return out;};
/* mix the answer positions: the right answer moves to a place picked from the question text (the same every time), so it is not always the first one. Position words and number lists keep their natural order. */
const fh=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;};
/* number stories: show the equation on top of the question (text only, voice unchanged) */
P.eqOf=function(t){try{let q=null;if(!t)return null;
if(q=/^there are \*(\d+)\* [a-z ]+\. how many is \*one (more|less)\*/i.exec(t))return q[1]+(q[2]==='more'?' + 1 = ?':' \u2212 1 = ?');
if(q=/^\*(\d+)\* and \*(\d+)\* make how many/i.exec(t))return q[1]+' + '+q[2]+' = ?';
if(q=/^\*(\d+)\* [a-z]+ and \*(\d+)\* [a-z]+\. how many in all/i.exec(t))return q[1]+' + '+q[2]+' = ?';
if(q=/has \*(\d+)\* [a-z]+\. he adds \*(\d+)\*\. how many now/i.exec(t))return q[1]+' + '+q[2]+' = ?';
if(/^ten and \*4\* more is how many/i.test(t))return '10 + 4 = ?';if(q=/^there are \*(\d+)\* [a-z ]+\. [a-z]+ takes all \*(\d+)\*\. how many are left/i.exec(t))return q[1]+' \u2212 '+q[2]+' = ?';
if(/^\*99\* and one more makes/i.test(t))return '99 + 1 = ?';
if(q=/^cats (\d+), frogs (\d+), pandas (\d+)\. how many pets in/i.exec(t))return q[1]+' + '+q[2]+' + '+q[3]+' = ?';
if(q=/how many \*more\* circles than squares\? circles (\d+), squares (\d+)/i.exec(t))return q[1]+' \u2212 '+q[2]+' = ?';
if(q=/^triangles (\d+), stars (\d+)\. how many \*fewer\*/i.exec(t))return q[2]+' \u2212 '+q[1]+' = ?';
if(/^make a ten and \*3\* more/i.test(t))return '10 + 3 = 13';
if(/^donkey has 2 corn cobs/i.test(t))return '2 + ? = 5';
if(!t||/tens|ones|ten-stick|Make a ten|worth|Which is|Hamster/.test(t)||/add or subtract|^\*?\d+\*?\s/.test(t))return null;let mm=/there are \*(\d+)\* [a-z ]+\. how many more make \*(\d+)\*/i.exec(t);if(mm)return mm[1]+' + ? = '+mm[2];
mm=/make \*(\d+)\* with five.*add \*(\d+)\* more/i.exec(t);if(mm)return '5 + '+mm[2]+' = '+mm[1];
const W={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
let adder=0;const n=[];(t.match(/\*([A-Za-z0-9 ]+)\*/g)||[]).forEach(m=>{const k0=m.slice(1,-1).toLowerCase(),k=k0.replace(/ (more|less)$/,'');if(k!==k0)adder=1;if(/^\d+$/.test(k))n.push(+k);else if(k in W)n.push(W[k]);});
if(n.length<2||n.length>3)return null;const minus=/\b(take|takes|taking|away|eats|eat|leave|left)\b/i.test(t),plus=/\b(more|add|brings|bring|finds|in all|make)\b/i.test(t);
let op=minus&&!/\bmore\b/i.test(t)?'\u2212':plus?'+':null;if(!op)return null;
if(n.length===3)return n[0]+' '+op+' '+n[1]+' = '+n[2];
return adder||/how many/i.test(t)?n[0]+' '+op+' '+n[1]+' = ?':n[0]+' '+op+' ? = '+n[1];}catch(e){return null;}};
const Q=(q,o,a,x)=>{const r=Object.assign(R.q(q,o,a,{}),x||{});const O=r.o;
  if(Array.isArray(O)&&O.length>1&&O.indexOf(r.ans)>=0&&!O.every(v=>L.indexOf(v)>=0)&&!O.every(v=>/^[\d.]+$/.test(String(v)))){const i=O.indexOf(r.ans),t=fh(q)%O.length;if(i!==t){const rest=O.filter((v,j)=>j!==i);rest.splice(t,0,r.ans);r.o=rest;}}
  if(r.props&&r.props.length>=2&&/count|how many/i.test(q)&&r.props.every(pr=>pr[0]===r.props[0][0])){const n=r.props.length,per=n>5?Math.ceil(n/2):n,rows=Math.ceil(n/per),s=n<=3?1.05:n<=5?.9:n<=8?.66:.56,sp=s*1.3;r.props=r.props.map((pr,i)=>{const rw=Math.floor(i/per),c=i%per,m=Math.min(per,n-rw*per);return [pr[0],(c-(m-1)/2)*sp+.35,s,rows>1?(rw?.06:.62):.5];});if(r.nums==null&&r.numAll)r.nums=1;}
  return r;};
const TR0={tray:'pa-basket',ts:1.3};
const L=['the one on the left','the one in the middle','the one on the right'];

/* 1. Comparing: bigger, taller, longer, the same */
P.MCFG.compare1={pop:1,bgs:['playground1'],cast:[[A+'5panda',1.3]],amb:'leaves'};
P.MP.compare1=[
 Q('Which pumpkin is the *biggest*?',L,L[1],{bg:'sunflowergarden1',act:[A+'1owl',1.2],props:[[A+'1pumpkinbig',.15,.45,.3],[A+'1pumpkinbig',.85,.9,.3],[A+'1pumpkinbig',1.55,.65,.3]],ok:'Yes! The middle pumpkin is the biggest.'}),
 R.order('Tap the *longer* one.',[[A+'1snake',0.68],[A+'1caterpillar',0.4]],[0],{pick:true,bg:'playground1',hint:'Look again. Try once more.',ok:'Yes! The snake is longer.'}),
 R.order('Tap the *taller* one.',[[A+'1duckling',0.32],[A+'1flamingo',0.68]],[1],{pick:true,bg:'farm23',hint:'Look again. Try once more.',ok:'Yes! The flamingo is taller.'}),
 Q('We compare just *two* towers. Which word do we use?',['taller','tallest'],'taller',{bg:'playroom1',act:[A+'5raccoon',1.3],props:[[A+'1towertall',.45,1.0,.3],[A+'1towershort',1.3,.55,.3]],ok:'Yes! Two things: taller.'}),
 R.order('Line the animals up from the *shortest* to the *tallest*.',[[A+'1giraffe',1.5],[A+'1mouse',.5],[A+'1bear',1.0],[A+'1bunny',.7]],[1,3,2,0],{bg:'playground1',hint:'Who is shorter? Try again.',ok:'Yes! Mouse, bunny, bear, giraffe.'}),
 R.sort('Drag each one to its box: *long* or *short*.',[[A+'1scarflong',0,.7],[A+'1ribbonshort',1,.6],[A+'1ribbonlong',0,.75],[A+'1scarfshort',1,.6],[A+'1snake',0,.6],[A+'1caterpillar',1,.5]],['long','short'],{bg:'classroom',hint:'Is it long or short?',ok:'Yes! Long things on one side and short things on the other.'}),
 R.order('Tap the *bigger* one.',[[A+'1pizza',0.68],[A+'1cookie',0.32]],[0],{pick:true,bg:'bakery5',hint:'Look again. Try once more.',ok:'Yes! The pizza is bigger.'}),
 Q('There are *three* kites. The kite on the right is the biggest of all. Which word fits? The kite on the right is the ___ kite.',['biggest','bigger'],'biggest',{bg:'playground1',act:[A+'5penguin',1.3],props:[[A+'1kitebig',.1,.4,.3],[A+'1kitebig',.7,.65,.3],[A+'1kitebig',1.5,1.0,.3]],ok:'Yes! With three or more things we say biggest.'}),
 R.order('Tap the *taller* flower.',[[A+'1tulip',0.36],[A+'1sunflower',0.76]],[1],{pick:true,bg:'sunflowergarden1',hint:'Look again. Try once more.',ok:'Yes! The sunflower is taller.'}),
 R.tf('The puppy is *longer* than the sausage dog.',false,{bg:'park',act:[A+'5tiger',1.3],props:[[A+'1sausagedog',.5,.8,.3],[A+'1puppy',1.4,.55,.3]],ok:'No! The sausage dog is the longer one.'})
];

/* 5. Numbers to 10 */
P.MCFG.num10={pop:1,bgs:['lilypond5'],cast:[[A+'5turtle',1.2]],amb:'leaves'};
P.MP.num10=[
 Q('Count the frogs. How many frogs are there?',['5','6','7'],'6',{bg:'lilypond5',act:[A+'5turtle',1.2],props:grp(A+'5frog',6,.5,.2,1.4,.6,3),nums:1,numAll:1,ok:'Yes! Six frogs.'}),
 Q('Count the cupcakes. How many cupcakes?',['4','5','6'],'5',{bg:'bakery5',act:[A+'5panda',1.3],props:grp(A+'5cupcake',5,.55,.15,1.5,.35,5),nums:1,numAll:1,ok:'Yes! Five cupcakes.'}),
 R.build('Fill the basket with exactly *8* strawberries. Tap them one by one.',A+'5strawberry',8,Object.assign({bg:'sunflowergarden1',ok:'Yes! Eight strawberries in the basket.',s:.5,extra:2,big:1,nums:1},TR0)),
 Q('Count the balloons. How many balloons?',['6','7','8'],'7',{bg:'playground1',act:[A+'5fox',1.3],props:grp(A+'5balloon',7,.6,.15,1.5,.6,4),nums:1,numAll:1,ok:'Yes! Seven balloons.'}),
 R.build('Squirrel has *9* acorns. Tap acorns to take some away. Leave *7*.',A+'5acorn',7,Object.assign({bg:'classroom',mode:'take',start:9,ok:'Yes! Seven acorns are left.',s:.55,big:1,nums:1},TR0)),
 Q('Which number is *more*: 4 or 8?',['4','8'],'8',{bg:'lilypond5',act:[A+'5penguin',1.3],props:[].concat(grp(A+'5goldfish',4,.46,-1.0,-.3,.5,2),grp(A+'5goldfish',8,.42,.35,1.95,.5,4)),nums:[1,2,3,4,1,2,3,4,5,6,7,8],ok:'Yes! Eight is more than four.'}),
 R.build('Make *7* with five and some more. Start with 5 shells, then tap to add *2* more.',A+'5shell',7,Object.assign({bg:'lilypond5',start:5,ok:'Yes! Seven is five and two more.',s:.5,extra:2,big:1,nums:1},TR0)),
 R.tf('If we mix up six acorns, there are not six anymore.',false,{bg:'classroom',act:[A+'5squirrel',1.3],props:grp(A+'5acorn',6,.7,-.1,1.7,.4,3),nums:1,ok:'Right! Moving them does not change how many.'}),
 R.build('Hamster needs *10* hearts for the party. Tap to make *10*.',A+'5heart',10,Object.assign({bg:'park',ok:'Yes! Ten hearts.',s:.5,extra:2,big:1,nums:1},TR0)),
 Q('Count the stars. How many stars?',['9','10','11'],'10',{bg:'playground1',act:[A+'5tiger',1.3],props:grp(A+'5star',10,.4,.1,1.5,.6,5),nums:1,numAll:1,ok:'Yes! Ten stars.'})
];

/* 2. Comparing more: wider, thicker, heavier, more */
const F='pa-m2';
P.MCFG.compare2={pop:1,bgs:['farm23'],cast:[[F+'cow',1.5]],amb:'leaves'};
P.MP.compare2=[
 R.order('Tap the *wider* ribbon.',[[F+'ribbonwide',0.6],[F+'ribbonthin',0.6]],[0],{pick:true,bg:'farm23',hint:'Look again. Try once more.',ok:'Yes! The wide ribbon is wider.'}),
 R.order('Tap the *thicker* book.',[[F+'bookthin',0.64],[F+'bookthick',0.64]],[1],{pick:true,bg:'classroom',hint:'Look again. Try once more.',ok:'Yes! The fat book is thicker.'}),
 R.build('Hen needs *4* eggs in the nest box. Tap the eggs to put them in.','pa-m2egg',4,{bg:'farm23',tray:'pa-basket',ts:1.3,ok:'Yes! Four eggs in the box.',s:.55,extra:3}),
 R.order('Tap the *heavier* one.',[['pa-m3balloon',0.8],['pa-m3brick',0.6]],[1],{pick:true,bg:'park',hint:'Look again. Try once more.',ok:'Yes! The brick is heavier.'}),
 R.order('Tap the things from the *lightest* to the *heaviest*.',[['pa-m3anvil',.6],['pa-m3leaf',.5],['pa-m3pumpkin',.6],['pa-m3apple',.5]],[1,3,2,0],{bg:'sunhill1',hint:'Which one is lighter? Try again.',ok:'Yes! Leaf, apple, pumpkin, anvil.'}),
 R.order('Tap the *wider* bridge.',[[F+'bridgenarrow',0.76],[F+'bridgewide',0.76]],[1],{pick:true,bg:'lilypond5',hint:'Look again. Try once more.',ok:'Yes! The wide bridge is wider.'}),
 R.sort('Drag each thing to the box where it belongs: *heavy* or *light*.',[['pa-m3dumbbell',0,.6],['pa-m3paperplane',1,.55],['pa-m3anchor',0,.55],['pa-m3cottonball',1,.5],['pa-m3toolbox',0,.6]],['heavy','light'],{bg:'playroom1',hint:'Would it feel heavy or light in your hands?',ok:'Yes! Heavy things on one side, light on the other.'}),
 R.tf('The watermelon is *heavier* than the grapes.',true,{bg:'picnic5',act:[F+'sheep',1.3],props:[[F+'watermelon',.3,.8,.3],[F+'grapes',1.35,.5,.3]],ok:'Yes! The watermelon is heavier.'}),
 Q('Which group has *more*?',['the left group','the right group','they are the same'],'the right group',{bg:'farm23',act:[F+'rooster',1.3],props:[...grp(F+'carrot',3,.4,-.05,.55,.35,3),...grp(F+'carrot',5,.4,.85,1.55,.35,3)],ok:'Yes! The right group has more carrots.'}),
 R.build('Donkey has 2 corn cobs. Tap to give him *more*: make *5* cobs in the box.','pa-m2corn',5,{bg:'farm23',tray:'pa-basket',ts:1.3,start:2,ok:'Yes! Now Donkey has five. Five is more than two.',s:.6,extra:3})
];

/* 3. Ordering and sorting */
const K='pa-m3';const kid=i=>K+'kid'+i;
P.MCFG.order1={pop:1,bgs:['playroom1'],cast:[[kid(1),1.5]],amb:'leaves'};
P.MP.order1=[
 Q('Two of these are *red*. Which one does *not* belong in the red group?',L,L[2],{bg:'playroom1',act:[kid(3),1.5],props:[[K+'redtomato',.1,.6,.3],[K+'redmitten',.8,.6,.3],[K+'bluewhale',1.5,.7,.3]],ok:'Yes! The whale is blue, so it does not belong.'}),
 R.sort('Sort them by colour. Drag each one to the *red* box or the *blue* box.',[[K+'redwagon',0,.75],[K+'bluebucket',1,.6],[K+'redumbrella',0,.8],[K+'bluehat',1,.55],[K+'redkite',0,.7],[K+'blueboot',1,.65]],['red','blue'],{bg:'playroom1',hint:'Look at the colour. Red or blue?',ok:'Yes! Red things on one side and blue things on the other.'}),
 R.order('Line the kids up from the *shortest* to the *tallest*.',[[kid(5),.95],[kid(9),1.3],[kid(2),.75],[kid(12),1.1]],[2,0,3,1],{bg:'schoolyard1',hint:'Who is shorter? Try again.',ok:'Yes! Shortest first, tallest last.'}),
 Q('How many things are *yellow*?',['two','three','four'],'three',{bg:'playground1',act:[kid(7),1.5],props:[[K+'yellowduck',-.05,.55,.3],[K+'orangecarrot',.45,.55,.3],[K+'yellowbanana',.95,.55,.3],[K+'pinkcupcake',1.4,.5,.3],[K+'yellowtrike',.7,.6,-.05]],ok:'Yes! Three yellow things: the duck, the banana and the trike.'}),
 R.sort('Sort them: drag each one to the *yellow* box or the *green* box.',[[K+'yellowsunhat',0,.6],[K+'greencactus',1,.75],[K+'yellowlemon',0,.6],[K+'greenfrog',1,.6],[K+'yellowbus',0,.65],[K+'greendino',1,.75]],['yellow','green'],{bg:'sunflowergarden1',hint:'Yellow or green? Look again.',ok:'Yes! Yellow on one side and green on the other.'}),
 Q('Why are these three things in one group?',['they are all blue','they are all red','they are all yellow'],'they are all blue',{bg:'lilypond5',act:[kid(14),1.5],props:[[K+'bluecar',.1,.6,.3],[K+'bluemug',.8,.55,.3],[K+'bluebutterfly',1.5,.55,.3]],ok:'Yes! We sorted them by colour. They are all blue.'}),
 R.order('Now line the kids up from the *tallest* to the *shortest*.',[[kid(4),1.0],[kid(11),.75],[kid(16),1.3],[kid(6),.9]],[2,0,3,1],{bg:'schoolyard1',hint:'Who is taller? Try again.',ok:'Yes! Tallest first, shortest last.'}),
 R.tf('We can sort things by colour, by size, or by what they are.',true,{bg:'classroom',act:[kid(10),1.5],ok:'Yes! We can sort in many ways.'}),
 R.sort('Sort them: drag each one to the *red* box or the *green* box.',[[K+'greenbroccoli',1,.6],[K+'redball',0,.6],[K+'greencan',1,.55],[K+'redfiretruck',0,.7],[K+'greenturtle',1,.6]],['red','green'],{bg:'picnic5',hint:'Red or green? Look again.',ok:'Yes! All sorted.'}),
 Q('Which kid is the *tallest*?',L,L[1],{bg:'schoolyard1',act:[kid(13),1.2],props:[[kid(8),.0,.6,.3],[kid(15),.8,1.0,.3],[kid(1),1.5,.75,.3]],ok:'Yes! The kid in the middle is the tallest.'})
];

/* 4. First, next, last and the ordinal numbers */
const S='pa-m4',W='pa-m5';
P.MCFG.seq1={pop:1,bgs:['sunflowergarden1'],cast:[[W+'panda',1.4]],amb:'leaves'};
P.MP.seq1=[
 R.order('Tap the pictures in order: what happens *first*, *next*, then *last*?',[[S+'flower',1.3],[S+'seed',.9],[S+'sprout',1.0]],[1,2,0],{bg:'sunflowergarden1',hint:'What comes before that? Try again.',ok:'Yes! Seed, sprout, flower.'}),
 R.order('Which picture comes *last*?',[[S+'snowpile',1.0],[S+'snowbody',1.0],[S+'snowman',1.0]],[2],{pick:true,bg:'sunhill1',hint:'Look again. Try once more.',ok:'Yes! The finished snowman comes last.'}),
 R.order('Build the snowman in order. Tap what comes *first*, *next*, then *last*.',[[S+'snowman',1.35],[S+'snowball',.9],[S+'snowpile',1.0]],[2,1,0],{bg:'sunhill1',hint:'What happens before that? Try again.',ok:'Yes! Pile, ball, snowman.'}),
 R.order('Count from the left. Tap the *3rd* friend in the line.',[[W+'panda',1],[W+'fox',1],[W+'raccoon',1],[W+'hedgehog',1],[W+'koala',1]],[2],{pick:true,bg:'picnic5',hint:'Count again: 1st, 2nd, 3rd.',ok:'Yes! That is the third friend.'}),
 R.order('Which picture comes *first*?',[[S+'egg',0.5],[S+'chrysalis',0.8],[S+'butterfly',0.9]],[0],{pick:true,bg:'kitchen-day',hint:'Look again. Try once more.',ok:'Yes! The egg comes first.'}),
 R.order('Bake the bread in order. Tap *first*, *next*, then *last*.',[[S+'oven',.95],[S+'bread',1.0],[S+'dough',.95]],[2,0,1],{bg:'bakery5',hint:'What comes before that? Try again.',ok:'Yes! Dough, oven, bread.'}),
 R.order('Tap the *last* friend in the line.',[[W+'lamb',1],[W+'hippo',1],[W+'squirrel',1],[W+'monkey',1],[W+'tiger',1]],[4],{pick:true,bg:'park',hint:'The last one is at the very end.',ok:'Yes! The tiger is last.'}),
 R.tf('The caterpillar comes *before* the butterfly.',true,{bg:'lilypond5',act:[W+'seal',1.3],props:[[S+'caterpillar',.3,.6,.3],[S+'butterfly',1.3,.9,.3]],ok:'Yes! First the caterpillar, then the butterfly.'}),
 R.order('Count from the left. Tap the *2nd* friend in the line.',[[W+'turtle',1],[W+'babyelephant',1],[W+'fawn',1],[W+'lamb',1]],[1],{pick:true,bg:'playground1',hint:'Count again: 1st, 2nd.',ok:'Yes! That is the second friend.'}),
 R.order('Tell the butterfly story. Tap *first*, *next*, then *last*.',[[S+'butterfly',1.1],[S+'egg',.8],[S+'caterpillar',.95]],[1,2,0],{bg:'sunflowergarden1',hint:'What happens before that? Try again.',ok:'Yes! Egg, caterpillar, butterfly.'})
];

/* 6. One more, one less */
const T='pa-m6',O='pa-m6';
P.MCFG.plus1={pop:1,bgs:['beach1'],cast:[[O+'octopus',1.4]],amb:'leaves'};
const BK={tray:'pa-basket',ts:1.3};
P.MP.plus1=[
 Q('There are *3* ducks. How many is *one more*?',['3','4','5'],'4',{bg:'beach1',act:[O+'otter',1.3],props:grp(T+'duck',3,.6,.1,1.4,.35,3),ok:'Yes! One more than three is four.'}),
 R.build('Octopus has *3* drums. Tap a drum to give *one more*. How many drums now?',T+'drum',4,Object.assign({bg:'toyshop1',start:3,ok:'Yes! Three and one more is four.',s:.5,extra:3},BK)),
 Q('There are *5* boats. How many is *one less*?',['4','5','6'],'4',{bg:'beach1',act:[O+'dolphin',1.3],props:grp(T+'boat',5,.5,-.05,1.5,.35),ok:'Yes! One less than five is four.'}),
 R.build('Walrus has *5* teddy bears. Tap a bear to take *one* away. Leave *4*.',T+'teddy',4,Object.assign({bg:'toyshop1',mode:'take',start:5,ok:'Yes! One less than five is four.',s:.5},BK)),
 Q('There are *6* rockets. How many is *one more*?',['5','6','7'],'7',{bg:'beach1',act:[O+'starfish',1.2],props:grp(T+'rocket',6,.55,-.05,1.5,.35,3),ok:'Yes! One more than six is seven.'}),
 R.tf('*One more* than 2 is 3.',true,{bg:'beach1',act:[O+'jelly',1.3],props:grp(T+'yoyo',2,.55,.2,1.1,.3,2),ok:'Yes! Two and one more is three.'}),
 R.build('Seahorse has *5* robots. Tap a robot to give *one more*.',T+'robot',6,Object.assign({bg:'toyshop1',start:5,ok:'Yes! Five and one more is six.',s:.5,extra:3},BK)),
 Q('There are *4* planes. How many is *one less*?',['3','4','5'],'3',{bg:'beach1',act:[O+'seahorse',1.3],props:grp(T+'plane',4,.5,0,1.5,.35,2),ok:'Yes! One less than four is three.'}),
 R.build('Clownfish has *3* rabbits. Take *one* away. Leave *2*.',T+'rabbit',2,Object.assign({bg:'beach1',mode:'take',start:3,ok:'Yes! One less than three is two.',s:.55},BK)),
 Q('There are *2* trucks. How many is *one more*?',['2','3','4'],'3',{bg:'toyshop1',act:[O+'puffer',1.2],props:grp(T+'truck',2,.5,.2,1.1,.3,2),ok:'Yes! One more than two is three.'})
];

/* 7. Adding and subtracting to 6 */
const D7='pa-m7',F7='pa-m7';
P.MCFG.facts6={pop:1,bgs:['teaparty1'],cast:[[F7+'deer',1.5]],amb:'leaves'};
P.MP.facts6=[
 Q('There are *2* apples and *3* pears. How many fruits in all?',['4','5','6'],'5',{bg:'teaparty1',act:[F7+'beaver',1.3],props:[...grp(D7+'apple',2,.4,-.05,.5,.35,2),...grp(D7+'pear',3,.5,.8,1.5,.35,3)],ok:'Yes! Two and three make five.'}),
 R.build('Owl has *2* muffins. Her friend brings *3* more. Tap to add them. Make *5* in all.',D7+'muffin',5,Object.assign({bg:'teaparty1',start:2,ok:'Yes! Two and three make five.',s:.5,extra:2},BK)),
 Q('There are *6* cookies. Skunk eats *2*. How many are left?',['3','4','5'],'4',{bg:'teaparty1',act:[F7+'skunk',1.1],props:grp(D7+'cookie',6,.45,-.05,1.5,.35,3),ok:'Yes! Six take away two leaves four.'}),
 R.build('Moose has *6* carrots. Tap *2* carrots to take them away. Leave *4*.',D7+'carrot',4,Object.assign({bg:'mountain1',mode:'take',start:6,ok:'Yes! Six take away two leaves four.',s:.55},BK)),
 Q('Mountain goat has *4* cherries. Then *2* more come. How many in all?',['5','6','7'],'6',{bg:'mountain1',act:[F7+'goat',1.4],props:[...grp(D7+'cherry',4,.45,-.05,.55,.35,2),...grp(D7+'cherry',2,.45,1.0,1.5,.35,2)],ok:'Yes! Four and two make six.'}),
 R.tf('*5* take away *1* leaves *4*.',true,{bg:'teaparty1',act:[F7+'chipmunk',1.1],props:grp(D7+'peach',5,.45,-.05,1.5,.35,3),ok:'Yes! Five take away one leaves four.'}),
 R.build('Chipmunk has *1* cheese. Tap to add more until there are *6* in all.',D7+'cheese',6,Object.assign({bg:'mountain1',start:1,ok:'Yes! One and five make six.',s:.5,extra:1},BK)),
 Q('*3* and *3* make how many?',['5','6','7'],'6',{bg:'teaparty1',act:[F7+'bear',1.2],props:[...grp(D7+'orange',3,.45,-.05,.5,.35,3),...grp(D7+'banana',3,.4,.85,1.5,.35,3)],ok:'Yes! Three and three make six.'}),
 R.build('Badger has *5* pears. Take *3* away. Leave *2*.',D7+'pear',2,Object.assign({bg:'mountain1',mode:'take',start:5,ok:'Yes! Five take away three leaves two.',s:.55},BK)),
 Q('Wolf pup has *5* sandwiches and eats *1*. How many are left?',['3','4','5'],'4',{bg:'teaparty1',act:[F7+'wolf',1.2],props:grp(D7+'sandwich',5,.4,-.05,1.5,.35,3),ok:'Yes! Five take away one leaves four.'})
];

/* 8. Adding and subtracting to 10 */
const J='pa-m8';
P.MCFG.facts10={pop:1,bgs:['jungle1','jungle2'],cast:[[J+'toucan',1.3]],amb:'leaves'};
P.MP.facts10=[
 Q('The toucan has *6* mangoes and the sloth has *3*. How many mangoes in all?',['8','9','10'],'9',{bg:'jungle1',act:[J+'toucan',1.3],props:[...grp(J+'mango',6,.4,-.05,.55,.35,3),...grp(J+'mango',3,.4,.95,1.5,.35,3)],ok:'Yes! Six and three make nine.'}),
 R.build('Gorilla has *6* mangoes. Tap to add *3* more. Make *9*.',J+'mango',9,Object.assign({bg:'jungle1',start:6,ok:'Yes! Six and three make nine.',s:.45,extra:2},TR0)),
 Q('There are *10* coconuts. Lemur takes *4*. How many are left?',['5','6','7'],'6',{bg:'jungle2',act:[J+'lemur',1.2],props:grp(J+'coconut',10,.35,-.05,1.5,.3,5),ok:'Yes! Ten take away four leaves six.'}),
 R.build('Tapir has *10* limes. Tap *4* limes to take them away. Leave *6*.',J+'lime',6,Object.assign({bg:'jungle2',mode:'take',start:10,ok:'Yes! Ten take away four leaves six.',s:.4},TR0)),
 Q('*5* and *5* make how many?',['9','10','11'],'10',{bg:'jungle1',act:[J+'jaguar',1.2],props:[...grp(J+'pineapple',5,.5,-.05,.65,.35,5),...grp(J+'pineapple',5,.5,.8,1.5,.35,5)],ok:'Yes! Five and five make ten.'}),
 R.build('Sloth has *7* kiwis. Tap to add more and make *10*.',J+'kiwi',10,Object.assign({bg:'jungle2',start:7,ok:'Yes! Seven and three make ten.',s:.4,extra:2},TR0)),
 R.tf('*8* take away *3* leaves *5*.',true,{bg:'jungle1',act:[J+'macaw',1.2],props:grp(J+'dragon',8,.5,-.05,1.5,.3,4),ok:'Yes! Eight take away three leaves five.'}),
 Q('There are *7* pineapples. How many more make *10*?',['2','3','4'],'3',{bg:'jungle2',act:[J+'redpanda',1.1],props:grp(J+'pineapple',7,.5,-.05,1.5,.3,4),ok:'Yes! Seven and three more make ten.'}),
 R.build('Capybara has *9* plums. Take *5* away. Leave *4*.',J+'plum',4,Object.assign({bg:'jungle1',mode:'take',start:9,ok:'Yes! Nine take away five leaves four.',s:.4},TR0)),
 Q('There are *10* star fruits. Orangutan eats *7*. How many are left?',['2','3','4'],'3',{bg:'jungle2',act:[J+'orangutan',1.2],props:grp(J+'starfruit',10,.38,-.05,1.5,.3,5),ok:'Yes! Ten take away seven leaves three.'})
];

/* 9. Zero, and add or subtract? */
const Z='pa-m9';
P.MCFG.zero1={pop:1,bgs:['dinovalley1','dinocave1'],cast:[[Z+'tricera',1.2]],amb:'leaves'};
P.MP.zero1=[
 Q('The nest is empty. How many eggs are in it?',['0','1','2'],'0',{bg:'dinovalley1',act:[Z+'tricera',1.3],props:[[Z+'nest',.7,1.0,.3]],ok:'Yes! There are none, so the number is zero.'}),
 R.build('Stegosaurus has *3* pebbles. Tap every pebble away. Leave *0*.',Z+'pebble',0,Object.assign({bg:'dinovalley1',mode:'take',start:3,ok:'Yes! Three take away three leaves zero.',s:.45},TR0)),
 Q('*4* berries and *0* berries. How many in all?',['0','4','5'],'4',{bg:'dinocave1',act:[Z+'raptor',1.2],props:grp(Z+'berries',4,.55,.0,1.5,.35,4),ok:'Yes! Four and zero make four.'}),
 R.build('Raptor has *0* mushrooms. Tap to add *2*. Zero and two make two.',Z+'mushroom',2,Object.assign({bg:'dinocave1',start:0,ok:'Yes! Zero and two make two.',s:.5,extra:2},TR0)),
 R.tf('*5* take away *0* leaves *5*.',true,{bg:'dinovalley1',act:[Z+'para',1.3],props:grp(Z+'fern',5,.6,-.05,1.5,.3,5),ok:'Yes! Taking away nothing leaves five.'}),
 Q('There are *3* bones. Brachiosaurus takes all *3*. How many are left?',['0','1','3'],'0',{bg:'dinocave1',act:[Z+'brachio',1.5],props:grp(Z+'bone',3,.5,.1,1.4,.35,3),ok:'Yes! None are left, so zero.'}),
 Q('Tricera has *4* pine cones and finds *2* more. Do we add or subtract?',['add','subtract'],'add',{bg:'dinovalley1',act:[Z+'tricera',1.2],props:[...grp(Z+'cone',4,.5,-.05,.65,.35,2),...grp(Z+'cone',2,.5,1.0,1.5,.35,2)],ok:'Yes! Finding more means we add.'}),
 Q('Ankylosaurus has *6* acorns and eats *2*. Do we add or subtract?',['add','subtract'],'subtract',{bg:'dinocave1',act:[Z+'anky',1.0],props:grp(Z+'acorn',6,.45,.0,1.5,.35,3),ok:'Yes! Eating some means we subtract.'}),
 R.build('Baby dino has *4* leaves. Tap every leaf away. Leave *0*.',Z+'leaf',0,Object.assign({bg:'dinovalley1',mode:'take',start:4,ok:'Yes! Four take away four leaves zero.',s:.45},TR0)),
 Q('Spinosaurus has *6* crystals. He adds *0*. How many now?',['0','6','7'],'6',{bg:'dinocave1',act:[Z+'spino',1.3],props:grp(Z+'crystal',6,.5,.0,1.5,.35,3),ok:'Yes! Six and zero make six.'})
];

/* 10. Numbers 1 to 20 */
const B='pa-m10';
P.MCFG.num20={pop:1,bgs:['pond1','craftroom1'],cast:[[B+'robin',1.0]],amb:'leaves'};
P.MP.num20=[
 Q('Count the buttons. How many buttons are there?',['11','12','13'],'12',{bg:'craftroom1',act:[B+'cardinal',1.1],props:grp(B+'button',12,.32,-.05,1.5,.3,6),ok:'Yes! There are twelve buttons.'}),
 R.build('Robin has *10* beads. Tap to add *4* more. Make *14*.',B+'bead',14,Object.assign({bg:'pond1',start:10,ok:'Yes! Ten and four more make fourteen.',s:.35,extra:2},TR0)),
 Q('Which number comes right *after* 14?',['13','15','16'],'15',{bg:'pond1',act:[B+'bluejay',1.1],props:grp(B+'marble',14,.3,-.05,1.5,.3,7),ok:'Yes! After fourteen comes fifteen.'}),
 R.build('Swan has *14* gumdrops. Tap *3* away. Leave *11*.',B+'gumdrop',11,Object.assign({bg:'craftroom1',mode:'take',start:14,ok:'Yes! Fourteen take away three leaves eleven.',s:.35},TR0)),
 Q('Count the pom-poms. How many?',['16','17','18'],'17',{bg:'craftroom1',act:[B+'puffin',1.1],props:grp(B+'pompom',17,.28,-.05,1.5,.3,6),ok:'Yes! There are seventeen pom-poms.'}),
 R.tf('*15* is *more* than *12*.',true,{bg:'pond1',act:[B+'peacock',1.2],props:[...grp(B+'bell',15,.26,-.05,.9,.3,5),...grp(B+'bell',12,.26,.95,1.5,.3,4)],ok:'Yes! Fifteen is more than twelve.'}),
 R.build('Make a ten and *3* more. Start with the ten bows, then add *3*. Make *13*.',B+'bow',13,Object.assign({bg:'craftroom1',start:10,ok:'Yes! Ten and three more make thirteen.',s:.35,extra:2},TR0)),
 Q('Ten and *4* more is how many?',['13','14','15'],'14',{bg:'pond1',act:[B+'pelican',1.3],props:[...grp(B+'crayon',10,.3,-.05,.8,.3,5),...grp(B+'crayon',4,.3,1.05,1.5,.3,2)],ok:'Yes! Ten and four more is fourteen.'}),
 Q('Count all the lanterns. How many in all?',['15','16','17'],'16',{bg:'craftroom1',act:[B+'kiwi',1.0],props:grp(B+'lantern',16,.28,-.05,1.5,.3,8),ok:'Yes! There are sixteen lanterns.'}),
 Q('Count the snowflakes. How many are there?',['19','20','21'],'20',{bg:'pond1',act:[B+'snowyowl',1.1],props:grp(B+'snowflake',20,.26,-.05,1.5,.3,10),ok:'Yes! There are twenty snowflakes.'})
];

/* 11. Numbers 21 to 100 */
const U='pa-m11';
P.MCFG.num100={pop:1,bgs:['meadow1','veggie1'],cast:[[U+'ladybug',.9]],amb:'leaves'};
P.MP.num100=[
 Q('How many in all? *2* tens and *3* ones.',['13','23','32'],'23',{bg:'meadow1',act:[U+'ladybug',1.0],props:[...grp('pa-tenstick',2,.7,-.1,.5,.4,2),...grp('pa-cube',3,.3,.9,1.5,.4,3)],ok:'Yes! Two tens and three ones make twenty-three.'}),
 R.build('Ant needs *30*. Tap *3* ten-sticks to make thirty.','pa-tenstick',3,Object.assign({bg:'meadow1',tag:'Make 30',ok:'Yes! Three tens make thirty.',s:.9,extra:2},TR0)),
 Q('Which number comes right *after* 39?',['38','40','49'],'40',{bg:'veggie1',act:[U+'bee',1.0],ok:'Yes! After thirty-nine comes forty.'}),
 R.build('Beetle needs *50*. Tap *5* ten-sticks to make fifty.','pa-tenstick',5,Object.assign({bg:'veggie1',tag:'Make 50',ok:'Yes! Five tens make fifty.',s:.9,extra:2},TR0)),
 Q('Which is *more*: *45* or *54*?',['45','54'],'54',{bg:'meadow1',act:[U+'dragonfly',1.0],props:[...grp('pa-tenstick',4,.6,-.1,.35,.4,2),...grp('pa-cube',5,.25,.35,.7,.4,3),...grp('pa-tenstick',5,.6,.85,1.2,.4,3),...grp('pa-cube',4,.25,1.25,1.5,.4,2)],ok:'Yes! Fifty-four has more tens.'}),
 Q('Count by tens: 10, 20, 30, what comes next?',['31','40','50'],'40',{bg:'veggie1',act:[U+'hopper',1.0],props:grp('pa-tenstick',3,.8,.1,1.4,.35,3),ok:'Yes! Forty comes next.'}),
 R.build('Snail has *6* ten-sticks. Take *1* away. Leave *5*.','pa-tenstick',5,Object.assign({bg:'meadow1',mode:'take',start:6,tag:'Leave 50',ok:'Yes! Six tens take away one ten leaves five tens, fifty.',s:.8},TR0)),
 R.tf('*60* is the same as *6* tens.',true,{bg:'veggie1',act:[U+'mantis',1.0],props:grp('pa-tenstick',6,.7,-.05,1.5,.35,3),ok:'Yes! Sixty is six tens.'}),
 Q('Which number is the *biggest*?',['27','70','72'],'72',{bg:'meadow1',act:[U+'firefly',1.0],ok:'Yes! Seventy-two is the biggest.'}),
 Q('*99* and one more makes what number?',['90','100','101'],'100',{bg:'veggie1',act:[U+'caterpillar',1.0],ok:'Yes! Ninety-nine and one more make one hundred.'})
];

/* 12. Counting by 2s, 5s and 10s */
const W2='pa-m12';
P.MCFG.skip1={pop:1,bgs:['arcticlake1','tundra1'],cast:[[W2+'polarbear',1.2]],amb:'snow'};
P.MP.skip1=[
 R.fill('Help Beaver cross the pond. Count by *2s*. Drag the missing numbers onto the lily pads.',[2,4,6,8,10,12],{bg:'arcticlake1',stone:W2+'lilypad',known:[0,1],extra:[7,9],ok:'Yes! Two, four, six, eight, ten, twelve. We count by twos.',act:[W2+'beaver',1.0]}),
 R.sort('Sort by how we count. Pairs go left. Five of something goes right.',[[W2+'mittens',0,.7],[W2+'socks',0,.7],[W2+'skates',0,.7],[W2+'hand',1,.7],[W2+'flower',1,.7],[W2+'star',1,.7]],['Count by 2s','Count by 5s'],{bg:'tundra1',ok:'Yes! Pairs count by twos. Hands, stars and flowers here have five.',act:[W2+'fox',1.0]}),
 R.fill('Walrus hops on the stones. Count by *5s*.',[5,10,15,20,25,30],{bg:'arcticlake1',stone:W2+'stone',known:[0,1],extra:[12,35],ok:'Yes! Five, ten, fifteen, twenty, twenty-five, thirty.',act:[W2+'walrus',1.1]}),
 Q('Count the mittens by *2s*. How many mittens are there?',['8','10','12'],'10',{bg:'tundra1',act:[W2+'caribou',1.2],props:grp(W2+'mittens',5,.6,-.05,1.5,.3,3),ok:'Yes! Two, four, six, eight, ten mittens.'}),
 R.pour('Each star is worth *5*. Drop stars into the jar to make *25*.',[[W2+'star',5,.5],[W2+'star',5,.5],[W2+'star',5,.5],[W2+'star',5,.5],[W2+'star',5,.5],[W2+'star',5,.5]],25,{bg:'tundra1',bank:'pa-m13jar',bs:1.5,bx:-.4,ok:'Yes! Five stars of five make twenty-five.',act:[W2+'narwhal',1.0]}),
 R.fill('Narwhal swims on ice. Count by *10s*.',[10,20,30,40,50,60],{bg:'arcticlake1',stone:W2+'floe',known:[0,1],extra:[25,45],ok:'Yes! Ten, twenty, thirty, forty, fifty, sixty.',act:[W2+'seal',1.0]}),
 R.fill('Now count *back* by 2s.',[20,18,16,14,12,10],{bg:'tundra1',stone:W2+'lilypad',known:[0,1],extra:[15],ok:'Yes! Twenty, eighteen, sixteen, fourteen, twelve, ten.',act:[W2+'hare',1.0]}),
 R.tf('*5, 10, 15, 20* We count by fives.',true,{bg:'arcticlake1',act:[W2+'muskox',1.2],props:grp(W2+'hand',4,.6,-.05,1.5,.3,4),ok:'Yes! Each hand is five.'}),
 R.pour('Each carrot bundle is worth *10*. Fill the chest to *40*.',[[W2+'carrots',10,.55],[W2+'carrots',10,.55],[W2+'carrots',10,.55],[W2+'carrots',10,.55],[W2+'carrots',10,.55]],40,{bg:'tundra1',bank:'pa-m13chest',bs:1.6,bx:-.4,ok:'Yes! Four tens make forty.',act:[W2+'lynx',1.0]}),
 Q('Count by tens: *10, 20, 30*. What comes next?',['31','40','50'],'40',{bg:'arcticlake1',act:[W2+'moose',1.3],ok:'Yes! Forty comes next.'})
];

/* 13. Money: Canadian coins */
const M3='pa-m13',W3='pa-m12';
P.MCFG.money1={pop:1,bgs:['market1','shop1'],cast:[[W3+'moose',1.3]],amb:'leaves'};
P.MP.money1=[
 R.match('Match each coin to what it is worth.',[[M3+'nickel','5 cents',.5],[M3+'dime','10 cents',.4],[M3+'quarter','25 cents',.55],[M3+'loonie','1 dollar',.55],[M3+'toonie','2 dollars',.55]],{bg:'market1',ok:'Yes! Nickel five, dime ten, quarter twenty-five, loonie one dollar, toonie two dollars.',act:[W3+'moose',1.3]}),
 R.pour('Fill the owl bank to *30 cents*. Drag coins up to the owl.',[[M3+'dime',10,.4],[M3+'dime',10,.4],[M3+'dime',10,.4],[M3+'nickel',5,.5],[M3+'quarter',25,.55]],30,{bg:'shop1',bank:M3+'owlbank',bs:1.5,vl:1,unit:'\u00a2',ok:'Yes! Thirty cents.',act:[W3+'lynx',1.0]}),
 R.sort('Sort the coins. Cents go left. Dollar coins go right.',[[M3+'nickel',0,.5],[M3+'dime',0,.4],[M3+'quarter',0,.55],[M3+'loonie',1,.55],[M3+'toonie',1,.55]],['Cents','Dollars'],{bg:'market1',ok:'Yes! Nickel, dime and quarter are cents. Loonie and toonie are dollars.',act:[W3+'hare',1.0]}),
 R.pour('Buy the apple for *35 cents*. Drop the right coins in the jar.',[[M3+'quarter',25,.55],[M3+'dime',10,.4],[M3+'nickel',5,.5],[M3+'nickel',5,.5],[M3+'dime',10,.4]],35,{bg:'shop1',bank:M3+'jar',bs:1.4,vl:1,unit:'\u00a2',ok:'Yes! A quarter and a dime make thirty-five cents.',act:[M3+'apple',.8]}),
 Q('Which coin is worth the *most*?',['nickel','quarter','toonie'],'toonie',{bg:'market1',act:[W3+'muskox',1.2],props:[[M3+'nickel',-1.5,.5],[M3+'quarter',-.3,.6],[M3+'toonie',.9,.65]],ok:'Yes! A toonie is worth two dollars.'}),
 R.pour('Fill the chest to *3 dollars*. Loonies are 1. Toonies are 2.',[[M3+'loonie',1,.55],[M3+'toonie',2,.55],[M3+'loonie',1,.55],[M3+'toonie',2,.55]],3,{bg:'shop1',bank:M3+'chest',bs:1.6,vl:1,pre:'$',ok:'Yes! A loonie and a toonie make three dollars.',act:[W3+'caribou',1.2]}),
 R.order('Put the coins in order. Start with the one worth the *least*.',[[M3+'quarter',.7],[M3+'nickel',.6],[M3+'toonie',.7],[M3+'dime',.5]],[1,3,0,2],{bg:'market1',ok:'Yes! Nickel, dime, quarter, toonie.',act:[W3+'seal',1.0]}),
 R.tf('*Two dimes* make *20 cents*.',true,{bg:'shop1',act:[M3+'cookie',.8],props:[[M3+'dime',-.8,.45],[M3+'dime',.2,.45]],ok:'Yes! Ten and ten make twenty.'}),
 R.pour('The kite costs *35 cents*. Pay with coins.',[[M3+'quarter',25,.55],[M3+'dime',10,.4],[M3+'dime',10,.4],[M3+'nickel',5,.5],[M3+'dime',10,.4]],35,{bg:'market1',bank:M3+'owlbank',bs:1.5,vl:1,unit:'\u00a2',ok:'Yes! You paid thirty-five cents.',act:[M3+'kite',1.2]}),
 R.pour('The teddy bear costs *4 dollars*. Pay with loonies and toonies.',[[M3+'toonie',2,.55],[M3+'toonie',2,.55],[M3+'loonie',1,.55],[M3+'loonie',1,.55],[M3+'toonie',2,.55]],4,{bg:'shop1',bank:M3+'jar',bs:1.4,vl:1,pre:'$',ok:'Yes! Two toonies make four dollars.',act:[M3+'teddy',1.0]})
];

/* 14. Measuring with units */
const Y='pa-m14',PN='pa-m10';
P.MCFG.units1={pop:1,bgs:['petshop1','backyard1'],cast:[[Y+'puppy',1.0]],amb:'leaves'};
P.MP.units1=[
 R.measure('How long is the pencil? Lay paper clips end to end with no gaps.',Y+'hpencil',Y+'hclip',6,{bg:'petshop1',name:'clips',ok:'Yes! The pencil is six paper clips long.',act:[Y+'puppy',1.0]}),
 R.measure('Measure the toothbrush with cubes.',Y+'htoothbrush',Y+'cube',5,{bg:'backyard1',name:'cubes',ok:'Yes! The toothbrush is five cubes long.',act:[Y+'kitten',1.0]}),
 R.build('Puppy wants *8* cookies. Tap to add them to the tray.',PN+'bell',8,Object.assign({bg:'petshop1',ok:'Yes! Eight cookies.',s:.35,extra:2,item:'pa-m13cookie'},TR0)),
 R.measure('Measure the spoon with craft sticks.',Y+'hspoon',Y+'hstick',4,{bg:'backyard1',name:'sticks',ok:'Yes! The spoon is four craft sticks long.',act:[Y+'rabbit',1.0]}),
 Q('The turtle is *4* cubes long. The hamster is *6* cubes long. Who is *longer*?',['turtle','hamster'],'hamster',{bg:'petshop1',act:[Y+'hamster',.9],props:[[Y+'turtle',-1.4,.7],[Y+'cube',-.4,.3],[Y+'cube',-.1,.3]],ok:'Yes! Six cubes is longer than four cubes.'}),
 R.measure('Measure the carrot with cubes.',Y+'hcarrot',Y+'cube',4,{bg:'backyard1',name:'cubes',ok:'Yes! The carrot is four cubes long.',act:[Y+'parrot',1.0]}),
 R.measure('Measure the key with paper clips.',Y+'hkey',Y+'hclip',3,{bg:'petshop1',name:'clips',ok:'Yes! The key is three paper clips long.',act:[Y+'guineapig',.9]}),
 R.tf('The key is *3* clips long. The pencil is *6* clips long. The pencil is *longer*.',true,{bg:'backyard1',act:[Y+'goldfish',.9],ok:'Yes! Six is more than three, so the pencil is longer.'}),
 R.measure('Measure the crayon with paper clips.',Y+'hcrayon',Y+'hclip',5,{bg:'petshop1',name:'clips',ok:'Yes! The crayon is five paper clips long.',act:[Y+'kitten',1.0]}),
 R.measure('Measure the feather with craft sticks.',Y+'hfeather',Y+'hstick',5,{bg:'backyard1',name:'sticks',ok:'Yes! The feather is five craft sticks long.',act:[Y+'puppy',1.0]})
];

/* 15. Capacity */
const Z5='pa-m15';
const cups=n=>[...Array(n)].map(()=>[Z5+'cup',1,.45]);
P.MCFG.capacity1={pop:1,bgs:['kitchen1','bakery1'],cast:[[Z5+'chef',1.2]],amb:'leaves'};
P.MP.capacity1=[
 R.pour('How many cups fill the jug? Pour cups into the jug until it says *4*.',cups(6),4,{bg:'kitchen1',bank:Z5+'jug',bs:1.6,unit:' cups',ok:'Yes! The jug holds four cups.',act:[Z5+'chef',1.2]}),
 R.sort('Does it hold *more* than a cup, or *less*?',[[Z5+'bucket',0,.7],[Z5+'thimble',1,.4],[Z5+'bathtub',0,.8],[Z5+'teacup',1,.5],[Z5+'pot',0,.7]],['Holds more','Holds less'],{bg:'bakery1',ok:'Yes! A bucket, a bathtub and a pot hold more. A thimble and a teacup hold less.',act:[Z5+'baker',1.2]}),
 R.pour('Fill the pot with *5* cups.',cups(7),5,{bg:'kitchen1',bank:Z5+'pot',bs:1.6,unit:' cups',ok:'Yes! The pot holds five cups.',act:[Z5+'gardener',1.2]}),
 R.order('Put them in order. Start with the one that holds the *least*.',[[Z5+'bucket',.7],[Z5+'thimble',.4],[Z5+'bathtub',.8],[Z5+'teacup',.5]],[1,3,0,2],{bg:'bakery1',ok:'Yes! Thimble, teacup, bucket, bathtub.',act:[Z5+'painter',1.2]}),
 R.pour('Fill the bottle with *3* cups.',cups(5),3,{bg:'kitchen1',bank:Z5+'bottle',bs:1.5,unit:' cups',ok:'Yes! The bottle holds three cups.',act:[Z5+'farmer',1.2]}),
 Q('Which holds *more*?',['teacup','bucket'],'bucket',{bg:'bakery1',act:[Z5+'dancer',1.2],props:[[Z5+'teacup',-1.3,.6],[Z5+'bucket',-.1,.85]],ok:'Yes! A bucket holds more than a teacup.'}),
 R.pour('Fill the watering can with *6* cups.',cups(8),6,{bg:'kitchen1',bank:Z5+'can',bs:1.6,unit:' cups',ok:'Yes! The watering can holds six cups.',act:[Z5+'gardener',1.2]}),
 R.tf('A bathtub holds *more* than a teacup.',true,{bg:'bakery1',act:[Z5+'chef',1.2],props:[[Z5+'bathtub',-1.2,.9],[Z5+'teacup',.2,.5]],ok:'Yes! A bathtub holds much more.'}),
 R.match('Match each one to how much it holds.',[[Z5+'thimble','a drop',.4],[Z5+'teacup','a little',.5],[Z5+'bucket','a lot',.7],[Z5+'bathtub','the most',.8]],{bg:'kitchen1',ok:'Yes! A thimble holds a drop. A bathtub holds the most.',act:[Z5+'baker',1.2]}),
 R.pour('Fill the fish tank with *6* cups.',cups(8),6,{bg:'bakery1',bank:Z5+'tank',bs:1.6,unit:' cups',ok:'Yes! The tank holds six cups.',act:[Z5+'painter',1.2]})
];

/* 16. Mass: heavier and lighter */
const K6='pa-m16';
const bl=n=>[...Array(n)].map(()=>[K6+'block',1,.4]);
P.MCFG.mass1={pop:1,bgs:['savanna1','waterhole1'],cast:[[K6+'elephant',1.4]],amb:'leaves'};
P.MP.mass1=[
 R.seesaw('Balance the seesaw. Add blocks to the right until it is level.',{bg:'savanna1',plank:K6+'plank',fulc:K6+'fulc',left:[[K6+'ball',3,.6]],items:bl(5),mode:'balance',ok:'Yes! Three blocks balance the bowling ball.'}),
 R.seesaw('Make the right side go *down*. Which one is heavy enough?',{bg:'waterhole1',plank:K6+'plank',fulc:K6+'fulc',left:[[K6+'mouse',1,.35]],items:[[K6+'elephant',6,.9],[K6+'meerkat',1,.5]],mode:'right',ok:'Yes! The elephant is much heavier than the mouse.'}),
 R.sort('Sort by weight. Heavier than a block goes left. Lighter goes right.',[[K6+'ball',0,.6],['pa-m14hfeather',1,.6],[K6+'melon',0,.6],[K6+'brick',0,.5],[K6+'mouse',1,.4],[K6+'pillow',1,.6]],['Heavier','Lighter'],{bg:'savanna1',ok:'Yes! The ball, the melon and the brick are heavier. The mouse and the pillow are lighter.'}),
 R.order('Put them in order. Start with the *lightest*.',[[K6+'brick',.5],[K6+'pillow',.6],[K6+'melon',.65],[K6+'mouse',.4]],[3,1,0,2],{bg:'waterhole1',ok:'Yes! Mouse, pillow, brick, melon.'}),
 R.order('Which is *heavier*?',[[K6+'elephant',0.9],[K6+'mouse',0.35]],[0],{pick:true,bg:'savanna1',hint:'Look again. Try once more.',ok:'Yes! An elephant is much heavier than a mouse.'}),
 R.seesaw('Balance the brick. Add blocks until it is level.',{bg:'waterhole1',plank:K6+'plank',fulc:K6+'fulc',left:[[K6+'brick',2,.5]],items:bl(4),mode:'balance',ok:'Yes! Two blocks balance the brick.'}),
 R.sort('Which animals are *heavy* and which are *light*?',[[K6+'elephant',0,.8],[K6+'mouse',1,.35],[K6+'hippo',0,.8],[K6+'hedgehog',1,.4],[K6+'rhino',0,.8],[K6+'meerkat',1,.45]],['Heavy','Light'],{bg:'savanna1',ok:'Yes! Elephant, hippo and rhino are heavy. Mouse, hedgehog and meerkat are light.'}),
 R.tf('A feather is heavier than a brick.',false,{bg:'waterhole1',act:[K6+'giraffe',1.5],ok:'Right! A brick is much heavier than a feather.'}),
 R.seesaw('Balance the flour bag. Add blocks until it is level.',{bg:'savanna1',plank:K6+'plank',fulc:K6+'fulc',left:[[K6+'flour',4,.55]],items:bl(6),mode:'balance',ok:'Yes! Four blocks balance the flour.'}),
 R.order('Which is *lighter*?',[[K6+'pillow',0.7],[K6+'melon',0.7]],[0],{pick:true,bg:'waterhole1',hint:'Look again. Try once more.',ok:'Yes! The pillow is lighter than the melon.'})
];

/* 17. Seasons and temperature */
const T7='pa-m17';
P.MCFG.temp1={pop:1,bgs:['spring1','summer1','autumn1','winter1'],cast:[[T7+'squirrel',1.0]],amb:'leaves'};
P.MP.temp1=[
 R.sort('Sort the clothes. Cold-day clothes go left. Hot-day clothes go right.',[[T7+'coat',0,.7],[T7+'sunhat',1,.6],[T7+'toque',0,.6],[T7+'shorts',1,.6],[T7+'scarf',0,.6],[T7+'sandals',1,.55]],['Cold day','Hot day'],{bg:'winter1',ok:'Yes! Coats, toques and scarves are for cold days. Sun hats, shorts and sandals are for hot days.'}),
 R.dial('Squirrel climbs the thermometer. Take him to a *hot* summer day.',{bg:'summer1',min:-20,max:30,step:10,target:30,marker:T7+'squirrel',ms:.6,start:0,unit:'°',tagt:'Hot day: 30 degrees',barc:'#ff8787',ok:'Yes! Thirty degrees is a hot summer day.'}),
 R.dial('Take the bear to a very *cold* winter day.',{bg:'winter1',min:-20,max:30,step:10,target:-20,marker:T7+'bear',ms:.6,start:20,unit:'°',tagt:'Cold day: minus 20 degrees',barc:'#74c0fc',ok:'Yes! Minus twenty is very cold.'}),
 Q('What should you wear when it is *cold* and snowy?',['coat','shorts','sandals'],'coat',{bg:'winter1',act:[T7+'deer',1.3],props:[[T7+'coat',-1.4,.7],[T7+'shorts',-.3,.6],[T7+'sandals',.8,.55]],ok:'Yes! Wear a coat when it is cold.'}),
 R.sort('Which season? Sort each one.',[[T7+'leaf',2,.45],['pa-m10snowflake',3,.4],['pa-m12flower',0,.4],['pa-m13icecream',1,.5],[T7+'sunhat',1,.5],[T7+'toque',3,.45],[T7+'umbrella',0,.5],[T7+'coat',3,.55]],['Spring','Summer','Autumn','Winter'],{bg:'autumn1',ok:'Yes! Each thing belongs to its own season.'}),
 R.dial('Take the fox to a *cool* spring day.',{bg:'spring1',min:-20,max:30,step:10,target:10,marker:T7+'fox',ms:.6,start:30,unit:'°',tagt:'Cool spring day: 10 degrees',barc:'#8ce99a',ok:'Yes! Ten degrees is a cool spring day.'}),
 R.match('Match the clothes to the weather.',[[T7+'coat','Snowy day',.65],[T7+'sunhat','Sunny day',.55],[T7+'umbrella','Rainy day',.55]],{bg:'summer1',ok:'Yes! Coat for snow, sun hat for sun, umbrella for rain.'}),
 R.tf('We wear a toque when it is *hot*.',false,{bg:'summer1',act:[T7+'chipmunk',.9],ok:'Right! We wear a toque when it is cold.'}),
 R.dial('Take the chipmunk to a *warm* autumn day.',{bg:'autumn1',min:-20,max:30,step:10,target:20,marker:T7+'chipmunk',ms:.55,start:-10,unit:'°',tagt:'Warm day: 20 degrees',barc:'#ffd43b',ok:'Yes! Twenty degrees is a warm day.'}),
 Q('Which season has snow and ice?',['spring','summer','winter'],'winter',{bg:'winter1',act:[T7+'woodpecker',1.0],props:[['pa-m10snowflake',-1.2,.5],['pa-m10snowflake',-.2,.5],['pa-m10snowflake',.8,.5]],ok:'Yes! Winter has snow and ice.'})
];

/* 18. Days, months and clocks */
const D8='pa-m18';
P.MCFG.time1={pop:1,bgs:['farm1','barn1'],cast:[[D8+'rooster',1.0]],amb:'leaves'};
P.MP.time1=[
 R.clock('Set the clock to *3 o\'clock*. Drag the orange ball around the clock.',{bg:'barn1',face:D8+'face',hour:3,drag:'h',startH:12,ok:'Yes! The short hand points to three. It is three o\'clock.'}),
 R.fill('Help Rooster fill the days of the week.',['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],{bg:'farm1',stone:D8+'calendar',ss:.4,known:[0,1],ks:.26,cs:.3,extra:['Jan'],ok:'Yes! Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.'}),
 R.order('Put the day in order. What happens first?',[[D8+'backpack',.5],[D8+'moon',.5],[D8+'sunrise',.6],[D8+'bowl',.5]],[2,3,0,1],{bg:'barn1',ok:'Yes! Sunrise, breakfast, school, then night.'}),
 R.clock('Set the clock to *7 o\'clock*.',{bg:'farm1',face:D8+'face',hour:7,drag:'h',startH:12,ok:'Yes! The short hand points to seven.'}),
 Q('Which is *longer*?',['a day','a week'],'a week',{bg:'barn1',act:[D8+'cow',1.2],props:[[D8+'calendar',-1.2,.8]],ok:'Yes! A week has seven days.'}),
 R.sort('Morning or night? Sort each one.',[[D8+'sunrise',0,.55],[D8+'moon',1,.5],[D8+'bowl',0,.5],[D8+'bed',1,.55],[D8+'backpack',0,.5]],['Morning','Night'],{bg:'farm1',ok:'Yes! Sunrise, breakfast and school are in the morning. The moon and bed are for night.'}),
 R.fill('Fill in the months.',['Jan','Feb','Mar','Apr','May','Jun'],{bg:'barn1',stone:D8+'calendar',ss:.4,known:[0,1],ks:.26,cs:.3,extra:['Mon'],ok:'Yes! January, February, March, April, May, June.'}),
 R.clock('Set the long hand for *half past 4*. Drag the blue ball to the six.',{bg:'farm1',face:D8+'face',hour:4,half:true,drag:'m',ok:'Yes! The long hand points to six. It is half past four.'}),
 R.tf('There are *7* days in a week.',true,{bg:'barn1',act:[D8+'sheep',1.0],props:[[D8+'calendar',-.8,.8]],ok:'Yes! Seven days make a week.'}),
 Q('Which comes *after* Tuesday?',['Monday','Wednesday','Friday'],'Wednesday',{bg:'farm1',act:[D8+'duck',.9],ok:'Yes! Wednesday comes after Tuesday.'})
];

/* 19. 2-D shapes */
const S9='pa-s19';
P.MCFG.shapes2d={pop:1,bgs:['toyroom1','artroom1'],cast:[[S9+'owl',1.2]],amb:'leaves'};
P.MP.shapes2d=[
 R.match('Match each shape to its shadow.',[[S9+'circle',null,.6],[S9+'square',null,.6],[S9+'triangle',null,.6]],{bg:'toyroom1',sil:true,ok:'Yes! Every shape fits its own shadow.'}),
 R.sort('Sort by sides. How many sides does each shape have?',[[S9+'triangle',0,.5],[S9+'square',1,.5],[S9+'rect',1,.5],[S9+'pent',2,.5],[S9+'hex',2,.5],[S9+'diamond',1,.5]],['3 sides','4 sides','5 or 6 sides'],{bg:'artroom1',ok:'Yes! A triangle has 3 sides. Squares, rectangles and diamonds have 4. The pentagon has 5 and the hexagon has 6.'}),
 Q('How many sides does a *triangle* have?',['3','4','5'],'3',{bg:'toyroom1',act:[S9+'owl',1.2],props:[[S9+'triangle',-1.3,.7],[S9+'triangle',-.2,.55],[S9+'triangle',.9,.45]],ok:'Yes! A triangle has three sides.'}),
 R.match('Match each shape to its name.',[[S9+'circle','circle',.55],[S9+'star','star',.55],[S9+'heart','heart',.55]],{bg:'artroom1',ok:'Yes! Circle, star and heart.'}),
 R.sort('Curved or straight? Sort the shapes.',[[S9+'circle',0,.5],[S9+'oval',0,.5],[S9+'square',1,.5],[S9+'triangle',1,.5],[S9+'hex',1,.5]],['curved','straight sides'],{bg:'toyroom1',ok:'Yes! The circle and the oval are curved. The others have straight sides.'}),
 R.tf('A square has *4* corners.',true,{bg:'artroom1',act:[S9+'cat',1.0],props:[[S9+'square',-1.0,.7]],ok:'Yes! A square has four corners.'}),
 R.order('Which shape has *no* corners?',[[S9+'circle',0.6],[S9+'square',0.6],[S9+'triangle',0.6]],[0],{pick:true,bg:'toyroom1',hint:'Look again. Try once more.',ok:'Yes! A circle is round. It has no corners.'}),
 R.match('Match each shape to its shadow.',[[S9+'pent',null,.55],[S9+'hex',null,.55],[S9+'star',null,.55],[S9+'oval',null,.5]],{bg:'artroom1',sil:true,ok:'Yes! You matched all four shadows.'}),
 R.order('Put the shapes in order. Start with the *fewest* sides.',[[S9+'pent',.5],[S9+'triangle',.5],[S9+'hex',.5],[S9+'square',.5]],[1,3,0,2],{bg:'toyroom1',ok:'Yes! Triangle 3, square 4, pentagon 5, hexagon 6.'}),
 R.order('Which shape has *6* sides?',[[S9+'hex',0.6],[S9+'pent',0.6],[S9+'oct',0.6]],[0],{pick:true,bg:'artroom1',hint:'Look again. Try once more.',ok:'Yes! A hexagon has six sides.'})
];

/* 20. Symmetry and fair shares */
const Y0='pa-s19',Y1='pa-s20';
P.MCFG.shapes2={pop:1,bgs:['park1','livingroom1'],cast:[[Y0+'panda',1.2]],amb:'leaves'};
P.MP.shapes2=[
 R.sort('Which are *symmetrical*? Both halves match when you fold.',[[Y0+'butterfly',0,.6],[Y0+'wonkycookie',1,.55],[Y0+'leaf',0,.6],[Y0+'wonkykite',1,.6],[Y0+'heart',0,.5],[Y0+'bitecookie',1,.55]],['symmetrical','not symmetrical'],{bg:'park1',ok:'Yes! The butterfly, leaf and heart match on both sides. The wonky ones do not.'}),
 R.match('Match each pizza to how it is cut.',[[Y0+'pizza2','halves',.6],[Y0+'pizza3','thirds',.6],[Y0+'pizza4','fourths',.6]],{bg:'livingroom1',ok:'Yes! Two equal parts are halves, three are thirds and four are fourths.'}),
 R.share('Share the cookies *fairly*. Give each plate the same.',{bg:'livingroom1',plate:Y1+'plate',item:Y0+'cookie',k:6,plates:2,s:.4,ok:'Yes! Three cookies on each plate. That is fair.'}),
 Q('The sandwich is cut in *half*. How many equal parts?',['2','3','4'],'2',{bg:'park1',act:[Y0+'frog',1.0],props:[[Y0+'sandwich2',-1.1,.8]],ok:'Yes! Halves are two equal parts.'}),
 R.tf('The butterfly is *symmetrical*.',true,{bg:'park1',noact:1,props:[[Y0+'butterfly',0,1.55,.02]],ok:'Yes! Both wings match.'}),
 R.share('Share the cookies *fairly* with three plates.',{bg:'park1',plate:Y1+'plate',item:Y0+'cookie',k:6,plates:3,s:.4,ok:'Yes! Two cookies on each plate. That is fair.'}),
 R.order('Which one is cut into *fourths*?',[[Y0+'pizza2',0.7],[Y0+'pizza3',0.7],[Y0+'pizza4',0.7]],[2],{pick:true,bg:'livingroom1',hint:'Look again. Try once more.',ok:'Yes! Four equal parts are fourths.'}),
 R.sort('Whole or cut? Sort each one.',[[Y0+'sandwich',0,.55],[Y0+'sandwich2',1,.55],[Y0+'pizza',0,.55],[Y0+'pizza4',1,.55],[Y0+'cookie',0,.5],[Y0+'pizza2',1,.55]],['whole','cut in equal parts'],{bg:'park1',ok:'Yes! Whole things are in one piece. The others are cut into equal parts.'}),
 R.tf('The lopsided cookie is *symmetrical*.',false,{bg:'livingroom1',act:[Y0+'panda',1.1],props:[[Y0+'wonkycookie',-1.0,.7]],ok:'Right! The two halves do not match.'}),
 R.share('Share the cookies *fairly*. Four plates!',{bg:'livingroom1',plate:Y1+'plate',item:Y0+'cookie',k:8,plates:4,s:.35,ok:'Yes! Two cookies on each plate. Eight shared fairly between four.'})
];

/* 21. 3-D solids */
const V0='pa-s20',V1='pa-s19';
P.MCFG.solids={pop:1,bgs:['toyroom1','livingroom1'],cast:[[V1+'owl',1.2]],amb:'leaves'};
P.MP.solids=[
 R.sort('Which things *roll*? Which ones only *slide*?',[[V0+'ball',0,.55],[V0+'dice',1,.5],[V0+'can',0,.55],[V0+'tissue',1,.55],[V0+'orange',0,.5],[V0+'shoebox',1,.55]],['rolls','slides'],{bg:'toyroom1',ok:'Yes! Balls, cans and oranges roll. Boxes slide.'}),
 R.order('Which one is a *sphere*?',[[V0+'ball',0.6],[V0+'dice',0.55],[V0+'can',0.6]],[0],{pick:true,bg:'livingroom1',hint:'Look again. Try once more.',ok:'Yes! A sphere is round like a ball.'}),
 R.match('Match each solid to its name.',[[V0+'ball','sphere',.55],[V0+'dice','cube',.5],[V0+'can','cylinder',.55]],{bg:'toyroom1',ok:'Yes! Sphere, cube and cylinder.'}),
 R.sort('Which things *stack* well?',[[V0+'dice',0,.5],[V0+'ball',1,.55],[V0+'shoebox',0,.55],[V0+'orange',1,.5],[V0+'tissue',0,.55],[V0+'cone',1,.55]],['stack','do not stack'],{bg:'livingroom1',ok:'Yes! Flat faces stack. Round things roll off.'}),
 R.order('Which one is a *cone*?',[[V0+'trafficcone',0.6],[V0+'drum',0.6],[V0+'globe',0.6]],[0],{pick:true,bg:'toyroom1',hint:'Look again. Try once more.',ok:'Yes! A cone has a point and a round flat bottom.'}),
 R.tf('A cube has *6* flat faces.',true,{bg:'livingroom1',act:[V1+'panda',1.1],props:[[V0+'block',-1.0,.6]],ok:'Yes! A cube has six flat faces.'}),
 R.build('Build a tower of *4* blocks. Tap the pile to add blocks.',V0+'block',4,{bg:'toyroom1',ok:'Yes! A tower of four blocks. Cubes stack.'}),
 R.match('Match each solid to its name.',[[V0+'tent','prism',.6],[V0+'globe','sphere',.55],[V0+'trafficcone','cone',.55]],{bg:'livingroom1',ok:'Yes! The tent is a prism.'}),
 Q('Which solid has *two round flat faces*?',['cylinder','sphere','cube'],'cylinder',{bg:'toyroom1',act:[V1+'owl',1.1],props:[[V0+'drum',-1.2,.7],[V0+'tube',-.2,.7]],ok:'Yes! A cylinder has a round flat top and bottom.'}),
 R.tf('A *sphere* can roll.',true,{bg:'livingroom1',act:[V1+'cat',1.0],props:[[V0+'globe',-1.0,.7]],ok:'Yes! A sphere rolls in every direction.'})
];

/* 22. In front of, behind, left, right */
const W1='pa-s21',W0='pa-s19',Wt='pa-s20';
const ZF=(l,r,f,b)=>[[ 'in front of',0,-1.75,1.0,.6],['behind',0,-3.5,1.0,.6],['left',-1.6,-2.65,.9,.9],['right',1.6,-2.65,.9,.9]];
P.MCFG.where1={pop:1,bgs:['park1','artroom1'],cast:[[W1+'penguin',1.1]],amb:'leaves'};
P.MP.where1=[
 R.zone('Put the cat *in front of* the tent.',{bg:'park1',land:Wt+'tent',ls:.8,pet:W0+'cat',ps:.5,zones:ZF(),target:'in front of',tagt:'In front of the tent',ok:'Yes! The cat is in front of the tent.'}),
 R.zone('Hide the frog *behind* the gift.',{bg:'artroom1',land:Wt+'gift',ls:.8,pet:W0+'frog',ps:.5,zones:ZF(),target:'behind',tagt:'Behind the gift',ok:'Yes! The frog is hiding behind the gift.'}),
 R.order('Which animal is on the *left*?',[[W1+'penguin',0.65],[W1+'bunny',0.6],[W1+'turtle',0.5]],[0],{pick:true,bg:'park1',hint:'Look again. Try once more.',ok:'Yes! The penguin is on the left.'}),
 R.zone('Put the panda on the *left* of the doghouse.',{bg:'park1',land:W1+'doghouse',ls:.8,pet:W0+'panda',ps:.55,zones:ZF(),target:'left',tagt:'Left of the doghouse',ok:'Yes! The panda is on the left.'}),
 R.zone('Put the owl on the *right* of the tent.',{bg:'artroom1',land:Wt+'tent',ls:.8,pet:W0+'owl',ps:.55,zones:ZF(),target:'right',tagt:'Right of the tent',ok:'Yes! The owl is on the right.'}),
 R.tf('The turtle is on the *right* of the bunny.',true,{bg:'park1',props:[[W1+'bunny',-.9,.65],[W1+'turtle',.7,.5]],ok:'Yes! The turtle is on the right.'}),
 R.zone('Put the lion cub *behind* the doghouse.',{bg:'park1',land:W1+'doghouse',ls:.8,pet:W1+'lion',ps:.5,zones:ZF(),target:'behind',tagt:'Behind the doghouse',ok:'Yes! The lion cub is behind the doghouse.'}),
 R.order('Which animal is on the *right*?',[[W1+'penguin',0.65],[W1+'bunny',0.6],[W1+'turtle',0.5]],[2],{pick:true,bg:'artroom1',hint:'Look again. Try once more.',ok:'Yes! The turtle is on the right.'}),
 R.zone('Put the bunny *in front of* the gift.',{bg:'park1',land:Wt+'gift',ls:.8,pet:W1+'bunny',ps:.5,zones:ZF(),target:'in front of',tagt:'In front of the gift',ok:'Yes! The bunny is in front.'}),
 R.zone('Put the penguin on the *left* of the tent.',{bg:'artroom1',land:Wt+'tent',ls:.8,pet:W1+'penguin',ps:.55,zones:ZF(),target:'left',tagt:'Left of the tent',ok:'Yes! The penguin is on the left.'})
];

/* 23. Inside, outside, over, under */
P.MCFG.where2={pop:1,bgs:['toyroom1','livingroom1'],cast:[[W1+'bunny',1.1]],amb:'leaves'};
const ZI=()=>[['inside',-.1,-2.7,.7,.7],['outside',1.7,-2.7,.9,.9]];
const ZO=()=>[['on',0,-3.1,1.0,.45,.85],['under',0,-2.3,1.0,.45,0]];
P.MP.where2=[
 R.zone('Put the bunny *inside* the box.',{bg:'toyroom1',land:W1+'box',ls:.8,pet:W1+'bunny',ps:.4,zones:ZI(),target:'inside',tagt:'Inside the box',ok:'Yes! The bunny is inside the box.'}),
 R.zone('Put the turtle *under* the table.',{bg:'livingroom1',land:W1+'table',ls:1.0,pet:W1+'turtle',ps:.45,zones:ZO(),target:'under',tagt:'Under the table',ok:'Yes! The turtle is under the table.'}),
 Q('Where is the cat? It is *inside* the...',['box','table','cloud'],'box',{bg:'toyroom1',act:[W0+'cat',.8],props:[[W1+'box',-1.2,.9]],ok:'Yes! The cat is inside the box.'}),
 R.zone('Put the lion cub *on* the table.',{bg:'livingroom1',land:W1+'table',ls:1.0,pet:W1+'lion',ps:.45,zones:ZO(),target:'on',tagt:'On the table',ok:'Yes! The lion cub is on the table.'}),
 R.zone('Put the penguin *outside* the doghouse.',{bg:'toyroom1',land:W1+'doghouse',ls:.8,pet:W1+'penguin',ps:.5,zones:ZI(),target:'outside',tagt:'Outside the doghouse',ok:'Yes! The penguin is outside.'}),
 R.tf('The treasure is *inside* the chest.',true,{bg:'livingroom1',props:[[W1+'chest',-.9,.8],[Wt+'gift',.7,.5]],ok:'Yes! It is inside the chest.'}),
 R.zone('Put the frog *on* the bridge.',{bg:'toyroom1',land:W1+'bridge',ls:1.1,pet:W0+'frog',ps:.45,zones:ZO(),target:'on',tagt:'On the bridge',ok:'Yes! The frog is on the bridge.'}),
 Q('The cloud is *over* the log. Which picture shows that?',['the cloud above','the cloud below'],'the cloud above',{bg:'livingroom1',props:[[W1+'cloud',-1.0,.8],[W1+'log',.3,.7]],ok:'Yes! Over means above.'}),
 R.zone('Put the panda *under* the bridge.',{bg:'toyroom1',land:W1+'bridge',ls:1.1,pet:W0+'panda',ps:.5,zones:ZO(),target:'under',tagt:'Under the bridge',ok:'Yes! The panda is under the bridge.'}),
 R.zone('Put the owl *inside* the birdhouse.',{bg:'livingroom1',land:W1+'birdhouse',ls:.8,pet:W0+'owl',ps:.35,zones:ZI(),target:'inside',tagt:'Inside the birdhouse',ok:'Yes! The owl is inside the birdhouse.'})
];

/* 24. Patterns */
const N0='pa-s19',N1='pa-s21',N2='pa-s22';
const PT=[N0+'circle',N0+'square',N0+'triangle',N0+'star'];
P.MCFG.patterns1={pop:1,bgs:['artroom1','toyroom1'],cast:[[N0+'owl',1.1]],amb:'leaves'};
P.MP.patterns1=[
 R.pat('Finish the pattern. Drag the shapes into the empty spots.',{bg:'artroom1',pics:PT,seq:[0,1,0,1,0,1],known:[0,1,2,3],s:.45,ok:'Yes! Circle, square, circle, square. It is an AB pattern.'}),
 R.pat('What comes next? Finish the pattern.',{bg:'toyroom1',pics:PT,seq:[0,0,1,0,0,1,0,0,1],known:[0,1,2,3,4,5],s:.4,ok:'Yes! Two circles, then a square, again and again.'}),
 Q('Circle, square, circle, square, circle... What comes *next*?',['square','circle','triangle'],'square',{bg:'artroom1',act:[N0+'cat',1.0],props:[[N0+'circle',-1.5,.45],[N0+'square',-.8,.45],[N0+'circle',-.1,.45],[N0+'square',.6,.45],[N0+'circle',1.3,.45]],ok:'Yes! Square comes next.'}),
 R.pat('Finish this *ABC* pattern.',{bg:'toyroom1',pics:PT,seq:[0,1,2,0,1,2],known:[0,1,2],s:.45,ok:'Yes! Circle, square, triangle. It repeats.'}),
 R.tf('Circle, square, circle, circle is an *AB* pattern.',false,{bg:'artroom1',act:[N0+'frog',1.0],props:[[N0+'circle',-1.5,.45],[N0+'square',-.8,.45],[N0+'circle',-.1,.45],[N0+'circle',.6,.45]],ok:'Right! The last circle breaks the pattern.'}),
 R.pat('Animal pattern! Finish it.',{bg:'toyroom1',pics:[N0+'cat',N0+'frog',N0+'panda'],seq:[0,1,0,1,0,1],known:[0,1,2,3],s:.45,ok:'Yes! Cat, frog, cat, frog.'}),
 Q('What is the *core* of this pattern? Star, heart, star, heart...',['star, heart','heart, star, star','star'],'star, heart',{bg:'artroom1',act:[N0+'owl',1.1],props:[[N0+'star',-1.5,.45],[N0+'heart',-.8,.45],[N0+'star',-.1,.45],[N0+'heart',.6,.45]],ok:'Yes! The core is the part that repeats: star, heart.'}),
 R.pat('Finish the *ABB* pattern.',{bg:'toyroom1',pics:[N0+'heart',N0+'star'],seq:[0,1,1,0,1,1],known:[0,1,2],s:.45,ok:'Yes! Heart, star, star. It repeats.'}),
 R.tf('Cat, frog, cat, frog, cat is a *repeating* pattern.',true,{bg:'artroom1',act:[N0+'panda',1.1],ok:'Yes! The cat and frog repeat.'}),
 R.pat('Last one. Finish the long pattern!',{bg:'toyroom1',pics:PT,seq:[0,1,2,3,0,1,2,3],known:[0,1,2,3],s:.4,ok:'Yes! Circle, square, triangle, star. Then it starts again.'})
];

/* 25. Sorting and tally marks */
P.MCFG.data1={pop:1,bgs:['livingroom1','park1'],cast:[[N2+'banana',1.0]],amb:'leaves'};
P.MP.data1=[
 R.tally('Count the apples. Lay one tally stick for each.',{bg:'livingroom1',item:N2+'apple',n:4,stick:N2+'tstroke',s:.4,ok:'Yes! Four apples. Four tally marks.'}),
 R.sort('Sort by colour: *red* or *yellow*.',[[N2+'apple',0,.5],[N2+'banana',1,.5],[N2+'crayonr',0,.5],[N2+'crayony',1,.5],[N2+'marblered',0,.35],[N2+'sun',1,.5]],['red','yellow'],{bg:'park1',ok:'Yes! Apples, red crayons and marbles are red. Bananas and the sun are yellow.'}),
  Q('What number does this tally show?',['4','5','6'],'5',{bg:'livingroom1',noact:1,props:[[N2+'tally5',0,1.5,.3]],ok:'Yes! Five. One group of five.'}),
  Q('What number does this tally show?',['5','6','7'],'6',{bg:'park1',noact:1,props:[[N2+'tally6',0,1.4,.3]],ok:'Yes! Five and one more is six.'}),
 R.sort('Sort in a new way: *fruit* or *not fruit*.',[[N2+'apple',0,.5],[N2+'crayonb',1,.5],[N2+'pear',0,.5],[N2+'marbleblue',1,.35],[N2+'banana',0,.5],[N2+'sun',1,.5]],['fruit','not fruit'],{bg:'livingroom1',ok:'Yes! Apples, pears and bananas are fruit.'}),
  Q('What number does this tally show?',['7','8','9'],'8',{bg:'park1',noact:1,props:[[N2+'tally8',0,1.25,.3]],ok:'Yes! One group of five and three more is eight.'}),
 Q('Which group has the *most*? Apples 5, pears 3, grapes 2.',['apples','pears','grapes'],'apples',{bg:'livingroom1',act:[N2+'apple',.9],ok:'Yes! Five is more than three and two.'}),
  Q('What number does this tally show?',['8','9','10'],'9',{bg:'livingroom1',noact:1,props:[[N2+'tally9',0,1.2,.3]],ok:'Yes! One group of five and four more is nine.'}),
 R.tf('A tally group of *5* has a stick across it.',true,{bg:'park1',noact:1,props:[[N2+'tally5',0,1.5,.3]],ok:'Yes! The fifth mark goes across the four.'}),
  Q('What number does this tally show?',['10','15','20'],'15',{bg:'park1',noact:1,props:[[N2+'tally15',0,1.0,.3]],ok:'Yes! Three groups of five make fifteen.'})
];

/* 26. Picture graphs */
P.MCFG.picto1={pop:1,bgs:['toyroom1','artroom1'],cast:[[N1+'bunny',1.1]],amb:'leaves'};
const G3=(a,b,c)=>[].concat(Array(a).fill(0),Array(b).fill(1),Array(c).fill(2));
P.MP.picto1=[
 R.graph('Make a picture graph. Put each fruit in its row.',{bg:'toyroom1',cats:['apples','bananas'],items:[[N2+'apple',0,.35],[N2+'banana',1,.35],[N2+'apple',0,.35],[N2+'banana',1,.35],[N2+'apple',0,.35]],ok:'Yes! Three apples and two bananas.'}),
 Q('Look at the graph: apples 3, bananas 2. Which has the *most*?',['apples','bananas'],'apples',{bg:'artroom1',act:[N2+'apple',.9],ok:'Yes! Apples have more.'}),
 R.graph('Graph the animals. Drag each one to its row.',{bg:'artroom1',cats:['bunnies','turtles','penguins'],items:[[N1+'bunny',0,.3],[N1+'turtle',1,.3],[N1+'penguin',2,.3],[N1+'bunny',0,.3],[N1+'bunny',0,.3],[N1+'turtle',1,.3]],ok:'Yes! Three bunnies, two turtles and one penguin.'}),
 Q('Which animal has the *fewest*? Bunnies 3, turtles 2, penguins 1.',['bunnies','turtles','penguins'],'penguins',{bg:'toyroom1',act:[N1+'penguin',1.0],ok:'Yes! One is the fewest.'}),
 R.graph('Graph the shapes. Put each shape in its row.',{bg:'toyroom1',cats:['circles','squares'],items:[[N0+'circle',0,.3],[N0+'square',1,.3],[N0+'circle',0,.3],[N0+'circle',0,.3],[N0+'square',1,.3],[N0+'circle',0,.3]],ok:'Yes! Four circles and two squares.'}),
 Q('How many *more* circles than squares? Circles 4, squares 2.',['2','4','6'],'2',{bg:'artroom1',act:[N0+'owl',1.1],ok:'Yes! Four take away two is two more.'}),
 R.graph('Graph the pets. Drag each pet to its row.',{bg:'artroom1',cats:['cats','frogs','pandas'],items:[[N0+'cat',0,.3],[N0+'frog',1,.3],[N0+'panda',2,.3],[N0+'frog',1,.3],[N0+'frog',1,.3],[N0+'cat',0,.3]],ok:'Yes! Two cats, three frogs and one panda.'}),
 R.tf('Frogs have the *most* in the pet graph (3).',true,{bg:'toyroom1',act:[N0+'frog',1.0],ok:'Yes! Three is more than two or one.'}),
 Q('Cats 2, frogs 3, pandas 1. How many pets in *all*?',['5','6','7'],'6',{bg:'artroom1',act:[N0+'panda',1.1],ok:'Yes! Two and three and one make six.'}),
 R.graph('Last graph! Put each crayon in its colour row.',{bg:'toyroom1',cats:['blue','red','yellow'],items:[[N2+'crayonb',0,.35],[N2+'crayonr',1,.35],[N2+'crayony',2,.35],[N2+'crayonb',0,.35],[N2+'crayonr',1,.35],[N2+'crayonr',1,.35]],ok:'Yes! Two blue, three red and one yellow.'})
];

/* 27. Concrete graphs */
P.MCFG.cgraph1={pop:1,bgs:['artroom1','livingroom1'],cast:[[N1+'lion',1.1]],amb:'leaves'};
P.MP.cgraph1=[
 R.graph('Build a real-object graph. Line up the fruit in rows.',{bg:'livingroom1',cats:['apples','pears'],items:[[N2+'apple',0,.35],[N2+'pear',1,.35],[N2+'apple',0,.35],[N2+'apple',0,.35]],ok:'Yes! Three apples and one pear.'}),
 Q('Which row is *longer*? Apples 3, pears 1.',['apples','pears'],'apples',{bg:'artroom1',act:[N2+'apple',.9],ok:'Yes! The apple row is longer.'}),
 R.graph('Line up the crayons by colour.',{bg:'artroom1',cats:['blue','red','yellow'],items:[[N2+'crayonb',0,.35],[N2+'crayonr',1,.35],[N2+'crayony',2,.35],[N2+'crayonr',1,.35]],ok:'Yes! One blue, two red and one yellow.'}),
 Q('Blue 1, red 2, yellow 1. Which colour has the *most*?',['blue','red','yellow'],'red',{bg:'livingroom1',act:[N2+'crayonr',.9],ok:'Yes! Red has the most.'}),
 R.graph('Line up the marbles by colour.',{bg:'livingroom1',cats:['red marbles','blue marbles'],items:[[N2+'marblered',0,.28],[N2+'marbleblue',1,.28],[N2+'marblered',0,.28],[N2+'marbleblue',1,.28],[N2+'marblered',0,.28]],ok:'Yes! Three red and two blue.'}),
 R.tf('There are *more* red marbles than blue marbles (3 and 2).',true,{bg:'artroom1',act:[N2+'marblered',.7],ok:'Yes! Three is more than two.'}),
 R.graph('Line up the toys by kind.',{bg:'artroom1',cats:['balls','blocks','cans'],items:[[N2+'ball',0,.3],[N2+'block',1,.3],[N2+'can',2,.3],[N2+'ball',0,.3],[N2+'ball',0,.3]],ok:'Yes! Three balls, one block and one can.'}),
 Q('Balls 3, blocks 1, cans 1. Which two are *equal*?',['blocks and cans','balls and blocks','balls and cans'],'blocks and cans',{bg:'livingroom1',act:[N1+'lion',1.1],ok:'Yes! Blocks and cans are both one.'}),
 R.graph('Line up the shapes.',{bg:'livingroom1',cats:['triangles','stars'],items:[[N0+'triangle',0,.3],[N0+'star',1,.3],[N0+'triangle',0,.3],[N0+'star',1,.3],[N0+'star',1,.3],[N0+'star',1,.3]],ok:'Yes! Two triangles and four stars.'}),
 Q('Triangles 2, stars 4. How many *fewer* triangles than stars?',['1','2','3'],'2',{bg:'artroom1',act:[N0+'owl',1.1],ok:'Yes! Four take away two is two fewer.'})
];

/* 28. Probability */
P.MCFG.chance1={pop:1,bgs:['park1','livingroom1'],cast:[[N2+'horse',1.1]],amb:'leaves'};
P.MP.chance1=[
 R.sort('How likely? Sort each one.',[[N2+'horse',0,.6],[N2+'snowman',1,.6],[N2+'rain',2,.55],[N2+'sun',3,.55]],['impossible','unlikely','likely','certain'],{bg:'park1',ok:'Yes! A flying horse is impossible. Snow in summer is unlikely. Rain is likely. The sun rising is certain.'}),
 Q('You pick a marble from a bag with *5 red* and *1 blue*. Which is more likely?',['red','blue','the same'],'red',{bg:'livingroom1',act:[N2+'bag',1.0],props:[[N2+'marblered',-1.5,.3],[N2+'marblered',-1.1,.3],[N2+'marblered',-.7,.3],[N2+'marblered',-.3,.3],[N2+'marblered',.1,.3],[N2+'marbleblue',.6,.3]],ok:'Yes! Red is more likely because there are more red marbles.'}),
 R.match('Match each picture to how likely it is.',[[N2+'horse','impossible',.55],[N2+'rain','likely',.55],[N2+'sun','certain',.55]],{bg:'park1',ok:'Yes! Impossible, likely and certain.'}),
 Q('The spinner has a red half and a blue half. Is red *likely*, *unlikely* or *equally* likely?',['equally likely','unlikely','impossible'],'equally likely',{bg:'livingroom1',act:[N2+'spinner',1.1],ok:'Yes! The halves are the same size, so red and blue are equally likely.'}),
 R.tf('It is *certain* that the sun will rise tomorrow.',true,{bg:'park1',act:[N2+'sun',1.0],ok:'Yes! The sun always rises.'}),
 R.sort('How likely? Sort each one.',[[N2+'horse',0,.55],[N2+'snowman',1,.55],[N2+'rain',2,.55],[N2+'sun',3,.55]],['impossible','unlikely','likely','certain'],{bg:'livingroom1',ok:'Yes! You sorted every one.'}),
 Q('A bag has *6 blue* marbles. You pick one. What colour is *certain*?',['blue','red','green'],'blue',{bg:'park1',act:[N2+'bag',1.0],props:[[N2+'marbleblue',-1.4,.3],[N2+'marbleblue',-1.0,.3],[N2+'marbleblue',-.6,.3],[N2+'marbleblue',-.2,.3],[N2+'marbleblue',.2,.3],[N2+'marbleblue',.6,.3]],ok:'Yes! Every marble is blue, so blue is certain.'}),
 R.tf('A horse with wings that really flies is *impossible*.',true,{bg:'livingroom1',act:[N2+'horse',1.1],ok:'Yes! Horses cannot fly.'}),
 Q('A bag has *1 red* and *5 blue*. Picking red is...',['unlikely','certain','impossible'],'unlikely',{bg:'park1',act:[N2+'bag',1.0],props:[[N2+'marblered',-1.4,.3],[N2+'marbleblue',-1.0,.3],[N2+'marbleblue',-.6,.3],[N2+'marbleblue',-.2,.3],[N2+'marbleblue',.2,.3],[N2+'marbleblue',.6,.3]],ok:'Yes! There is only one red, so it is unlikely.'}),
 R.tf('If it is snowing, wearing sandals is *likely*.',false,{bg:'livingroom1',act:[N2+'snowman',1.0],ok:'Right! Sandals are not likely in the snow.'})
];
})();
