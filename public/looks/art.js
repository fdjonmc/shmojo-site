/* The pictures for the Glass and Modern looks. look.js loads this file only when one of them is on.
   One set of drawings, two paint boxes (PAL): natural color for Glass, cobalt and pale yellow for Modern.
   Part 1 is the drawings. Part 2, at the end, swaps them in for the pictures in the pages. */
(function () {
const PAL={glass:{
 coral:['#ffa283','#f75a30','#c23210'],wood:['#f7cb98','#dd9654','#a4622c'],leaf:['#b9e58b','#63b64e','#2c7a36'],cream:['#fffdf7','#fbe9d2','#e2c19b'],ink:['#5b5e67','#292b31','#0d0e11'],blue:['#b5d8ff','#4f90f7','#2355c0'],yellow:['#fff0a8','#ffc83f','#df9310'],fur:['#d8d4dd','#a09aa8','#6d6677'],pink:['#ffd0df','#fa6d9f','#c8356c'],lav:['#f3f0ff','#cdc4fb','#9d90ea'],white:['#ffffff','#f4f5f8','#cfd3dc'],lens:['#eaf7ff','#b9e0fb','#7fb9ea'],red:['#ff8a7a','#e23b2e','#a01c14'],green:['#9be6a8','#2fa552','#14703a']},
modern:{
 coral:['#7f9fff','#2f56f2','#1530ae'],wood:['#b4c9ff','#6c90fd','#3357da'],leaf:['#9db7ff','#4b72f8','#2341c4'],cream:['#ffffff','#e4ecff','#b1c6fb'],ink:['#3f59be','#1b2d80','#0b1444'],blue:['#d3e0ff','#8eacff','#4a6df0'],yellow:['#fffbd0','#f7e873','#d6bd3c'],fur:['#dbe6ff','#97b2fd','#5073e6'],pink:['#a9c1ff','#4f77fb','#2443cc'],lav:['#eef3ff','#c3d4ff','#8ca9f8'],white:['#ffffff','#eef3ff','#c0d0f7'],lens:['#ffffff','#d5e3ff','#93b3ff'],red:['#7f9fff','#2f56f2','#1530ae'],green:['#9db7ff','#4b72f8','#2341c4']}};
let reg={},P,look,dark,mood='';
const start=(l,d)=>{look=l;dark=d;P={...PAL[l]};if(d)P.ink=l==='glass'?['#8d919d','#383b43','#17181c']:['#6b88f0','#2a43ad','#121d5a']};
const id=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return 'g'+h.toString(36)};
const grad=(type,at,stops)=>{const s=`<${type} ATTR ${at}>${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</${type}>`,k=id(s);reg[k]=s.replace('ATTR',`id="${k}"`);return `url(#${k})`};
const lg=(stops,v='x1=".1" y1="0" x2=".5" y2="1"')=>grad('linearGradient',v,stops);
const rg=(stops,v='cx=".34" cy=".26" r=".82"')=>grad('radialGradient',v,stops);
const L=m=>lg([[0,P[m][0]],[.45,P[m][1]],[1,P[m][2]]]);            // flat face, lit from the top left
const F=m=>lg([[0,P[m][0]],[1,P[m][1]]]);                          // bright face
const S=m=>lg([[0,P[m][1]],[1,P[m][2]]],'x1="0" y1="0" x2="1" y2="1"'); // side in shadow
const R=m=>rg([[0,P[m][0]],[.5,P[m][1]],[1,P[m][2]]]);             // ball
const c=(m,i=1)=>P[m][i];
const shade=(cx,cy,rx,ry=rx*.16,o)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${rg([[0,look==='modern'?'#0b1c6e':'#1a1020',o||(dark?.6:.34)],[1,look==='modern'?'#0b1c6e':'#1a1020',0]],'cx=".5" cy=".5" r=".5"')}"/>`;
const shine=(d,o=.55)=>`<path d="${d}" fill="none" stroke="#fff" stroke-opacity="${o}" stroke-width="2.4" stroke-linecap="round"/>`;
const eye=(x,y,r=5)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.12}" fill="#fff"/><circle cx="${x+r*.12}" cy="${y+r*(mood==='hm'?-.3:.1)}" r="${r*.62}" fill="#12131a"/><circle cx="${x+r*.36}" cy="${y-r*(mood==='hm'?.5:.22)}" r="${r*.22}" fill="#fff"/>`;
const smile=(x,y,w,col='#fff',s=2.6)=>`<path d="${mood==='yay'?`M${x-w} ${y-1}h${2*w}q${-w*.12} ${w*1.15} ${-w} ${w*1.15}t${-w} ${-w*1.15}Z`:mood==='hm'?`M${x-w*.8} ${y+w*.35}q${w*.8} ${-w*.45} ${1.6*w} 0`:`M${x-w} ${y}q${w} ${w*.85} ${2*w} 0`}" fill="${mood==='yay'?(look==='modern'?'#f7e873':'#ff8fa3'):'none'}" stroke="${col}" stroke-width="${s}" stroke-linecap="round"/>`;
const tree=(x,y,s=1,m='leaf')=>`<g transform="translate(${x} ${y}) scale(${s})">${shade(0,0,17,3)}<path d="M-2.200 0L-1.500-16H1.500L2.200 0Z" fill="${S('wood')}"/><circle cx="-8" cy="-19" r="10" fill="${R(m)}"/><circle cx="9" cy="-20" r="11" fill="${R(m)}"/><circle cx="0" cy="-30" r="13" fill="${R(m)}"/></g>`;
const cloud=(x,y,s=1,o=.92)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M-22 8a8 8 0 0 1 2-15.600A13 13 0 0 1 5-12 10 10 0 0 1 20-5 7 7 0 0 1 22 8Z" fill="${lg([[0,'#fff'],[1,look==='modern'?(dark?'#7f9cf5':'#c9d9ff'):(dark?'#8d8aa8':'#e6e4f8')]],'x1="0" y1="0" x2="0" y2="1"')}"/></g>`;
const note=(x,y,s,m)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M3 0V-20L17-24V-4" fill="none" stroke="${c(m)}" stroke-width="3.400" stroke-linejoin="round"/><ellipse cx="-1" cy="0" rx="5" ry="4" transform="rotate(-18)" fill="${R(m)}"/><ellipse cx="13" cy="-4" rx="5" ry="4" fill="${R(m)}"/></g>`;
const block=(x,y,w,m,ch,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M${w-3} 3L${w+7}-4V${w-9}L${w-3} ${w-2}Z" fill="${S(m)}"/><path d="M3 1L12-7H${w+6}L${w-2} 2Z" fill="${c(m,0)}"/><rect width="${w}" height="${w}" rx="5" fill="${L(m)}"/><rect x="3.500" y="3.500" width="${w-7}" height="${w-7}" rx="3.500" fill="${F('cream')}"/><path d="${ch}" transform="translate(${w/2} ${w/2}) scale(${w/30})" fill="none" stroke="${c(m,2)}" stroke-width="3.800" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const chA='M-6.500 7L0-7.500 6.500 7M-4 2.500H4',chB='M-4.500-7V7H1.500a3.800 3.800 0 0 0 0-7.600H-4.500H.8a3.200 3.200 0 0 0 0-6.400Z';
const pencil=(x,y,rot,s=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0L-5-12H5Z" fill="${F('cream')}"/><path d="M0 0L-1.900-4.600H1.900Z" fill="${c('ink')}"/><rect x="-5" y="-48" width="3.600" height="36" fill="${c('yellow',0)}"/><rect x="-1.600" y="-48" width="3.600" height="36" fill="${c('yellow')}"/><rect x="1.800" y="-48" width="3.200" height="36" fill="${c('yellow',2)}"/><rect x="-5" y="-53" width="10" height="5.500" fill="${S('fur')}"/><path d="M-5-53v-3q0-5 5-5t5 5v3Z" fill="${S('coral')}"/></g>`;
// ---- objects ----
const O={
amp:()=>`${shade(84,102,46,6)}<path d="M66 29q2-13 15-13h10q12 0 14 12" fill="none" stroke="${c('ink',2)}" stroke-width="6" stroke-linecap="round"/><path d="M67 27q3-10 14-10h9" fill="none" stroke="${c('ink',0)}" stroke-width="2" stroke-linecap="round"/>
<path d="M112 32l12-7q3 0 3 5v57q0 4-3 6l-14 8Z" fill="${S('coral')}"/><path d="M54 30l12-8h54q4 0 4 4l-13 7Z" fill="${c('coral',0)}"/><rect x="60" y="98" width="11" height="5" rx="2" fill="${c('ink',2)}"/><rect x="98" y="98" width="11" height="5" rx="2" fill="${c('ink',2)}"/>
<rect x="50" y="28" width="66" height="72" rx="12" fill="${L('coral')}"/>${shine('M55 44V40q0-7 7-7h12',.7)}<rect x="56" y="34.500" width="54" height="12" rx="6" fill="${F('cream')}"/>${[65,76,87].map(x=>`<circle cx="${x}" cy="40.500" r="4" fill="${R('yellow')}"/><path d="M${x} 40.500l1.500-2.600" stroke="${c('ink',2)}" stroke-width="1.300" stroke-linecap="round"/>`).join('')}<circle cx="102" cy="40.500" r="2.300" fill="${R('red')}"/>
<rect x="56" y="51" width="54" height="43" rx="9" fill="${L('ink')}"/><path d="M59 58H107M59 64H107M59 70H107M59 76H107M59 82H107M59 88H107" stroke="#fff" stroke-opacity=".09" stroke-width="1.600"/>${eye(72,68,6.6)}${eye(94,68,6.6)}${smile(83,80,8)}`,
raccoon:()=>`<path d="M42 122q0-25 40-25t40 25Z" fill="${L('wood')}"/><path d="M82 100l-15 5 10 17h10l10-17Z" fill="${F('cream')}"/><path d="M82 103l-5 5 5 14 5-14Z" fill="${S('coral')}"/><path d="M66 101l-13 6 17 13ZM98 101l13 6-17 13Z" fill="${S('wood')}"/>
<circle cx="55" cy="49" r="11" fill="${R('fur')}"/><circle cx="109" cy="49" r="11" fill="${S('fur')}"/><circle cx="55" cy="50" r="5.500" fill="${c('ink')}"/><circle cx="109" cy="50" r="5.500" fill="${c('ink')}"/>
<path d="M44 70c0-21 17-32 38-32s38 11 38 32c0 7-5 9-3 13-5 1-6 5-10 8-7 7-14 11-25 11s-18-4-25-11c-4-3-5-7-10-8 2-4-3-6-3-13Z" fill="${R('fur')}"/>
<path d="M46 71c7-17 25-15 36-8 11-7 29-9 36 8-1 10-9 14-16 13-8-1-13-9-20-9s-12 8-20 9c-7 1-15-3-16-13Z" fill="${L('ink')}"/><path d="M76 45h12l-3 24h-6Z" fill="${c('ink')}" opacity=".5"/><path d="M52 60q8-7 20-5M112 60q-8-7-20-5" stroke="#fff" stroke-width="3.500" stroke-linecap="round" fill="none"/>
<path d="M67 88c3-9 9-13 15-13s12 4 15 13c-3 8-9 12-15 12s-12-4-15-12Z" fill="${F('white')}"/>${eye(68,70,6)}${eye(96,70,6)}<ellipse cx="82" cy="82" rx="5" ry="3.700" fill="#15131b"/><ellipse cx="80.500" cy="81" rx="1.600" ry="1" fill="#fff" opacity=".7"/>${smile(82,88,6,'#15131b',2.2)}
<path d="M46 56q36-13 72 0l-4 6q-32-10-64 0Z" fill="#000" opacity=".28"/><path d="M36 48c13-8 28-11 46-11s33 3 46 11c-12 6-28 8-46 8s-34-2-46-8Z" fill="${L('wood')}"/><path d="M56 43c0-20 6-31 14-31 5 0 8 4 12 4s7-4 12-4c8 0 14 11 14 31-15 5-37 5-52 0Z" fill="${L('wood')}"/><path d="M56 36c16 5 36 5 52 0v7c-15 5-37 5-52 0Z" fill="${S('coral')}"/>${shine('M62 30q1-10 6-12',.5)}
<path d="M129 94l12 15" stroke="${c('wood',2)}" stroke-width="7" stroke-linecap="round"/><circle cx="121" cy="83" r="14" fill="${F('lens')}" fill-opacity=".85" stroke="${c('yellow')}" stroke-width="4.500"/>${shine('M112 80q2-7 9-7',.95)}`,
car:()=>`${shade(80,96,62,6)}<rect x="62" y="24" width="30" height="16" rx="4" fill="${L('wood')}"/><path d="M69 24v16M85 24v16" stroke="${c('wood',2)}" stroke-width="2"/><path d="M72 24q0-4 5-4t5 4" fill="none" stroke="${c('wood',2)}" stroke-width="2"/><path d="M52 41H104" stroke="${c('ink')}" stroke-width="2.600" stroke-linecap="round"/>
<path d="M16 86q-3 0-3-5V70q0-9 10-11l16-3 12-13q3-3 8-3h34q5 0 8 4l11 13 18 4q13 3 14 14v6q0 5-4 5Z" fill="${L('coral')}"/><path d="M13 76h131v5q0 5-4 5H16q-3 0-3-5Z" fill="${c('coral',2)}" opacity=".55"/>
<path d="M45 57l10-11q2-2 5-2h13v13ZM78 44h13q4 0 6 3l8 10H78Z" fill="${F('lens')}"/><path d="M58 57l8-13h5l-8 13ZM88 57l5-13h2l-4 13Z" fill="#fff" opacity=".6"/>${shine('M22 64q8-3 18-4M108 61l12 3',.6)}<path d="M76 60v22M82 65h7" stroke="${c('coral',2)}" stroke-width="1.800" stroke-linecap="round" fill="none"/>
<path d="M136 66q8 2 8 9h-7q-4-3-1-9Z" fill="${R('yellow')}"/><rect x="11" y="66" width="5" height="9" rx="2.500" fill="${R('red')}"/><rect x="126" y="79" width="21" height="5" rx="2.500" fill="${F('white')}"/><rect x="9" y="79" width="17" height="5" rx="2.500" fill="${F('white')}"/>
${[43,113].map(x=>`<path d="M${x-15} 86a15 15 0 0 1 30 0Z" fill="${c('ink',2)}"/><circle cx="${x}" cy="85" r="12" fill="${R('ink')}"/><circle cx="${x}" cy="85" r="6.500" fill="${R('white')}"/><circle cx="${x}" cy="85" r="2" fill="${c('ink')}"/>`).join('')}`,
sign:(x=0,y=0,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${shade(0,0,12,2.5)}<rect x="-1.800" y="-34" width="3.600" height="34" fill="${S('fur')}"/><path d="M-7-62H7l10 10v14L7-28H-7l-10-10v-14Z" fill="#fff"/><path d="M-6-59.500H6l8.500 8.500v12L6-30.500H-6l-8.500-8.500v-12Z" fill="${L('red')}"/><circle cx="0" cy="-41" r="4" fill="#fff"/></g>`,
diagram:()=>{const t=(x,y,w,h,m)=>`<rect x="${x+2}" y="${y+4}" width="${w}" height="${h}" rx="${h*.36}" fill="${c(m,2)}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h*.36}" fill="${L(m)}"/>${shine(`M${x+8} ${y+5}H${x+w*.5}`,.6)}`;const ln=dark?'#ffffff':c('ink');return `<path d="M14 58H146M78 34V78M46 58L64 92M106 58L124 92" stroke="${ln}" stroke-width="4.500" stroke-linecap="round"/>${t(20,28,48,23,'blue')}${t(90,28,48,23,'coral')}${t(17,76,34,18,'leaf')}${t(80,76,32,18,'yellow')}${pencil(127,95,32,.95)}`},
jobs:()=>`${shade(80,104,62,6)}${pencil(56,62,-10,.95)}<g transform="rotate(12 104 40)"><rect x="98" y="8" width="13" height="50" rx="2" fill="${L('blue')}"/><path d="M98 16h5M98 23h7M98 30h5M98 37h7" stroke="${c('blue',2)}" stroke-width="1.600"/></g><path d="M66 45V34q0-9 9-9h12q9 0 9 9v11" fill="none" stroke="${c('wood',2)}" stroke-width="7"/><path d="M68 34q0-7 8-7h10" fill="none" stroke="${c('wood',0)}" stroke-width="2.200" stroke-linecap="round"/>
<path d="M120 47l14-6v46l-14 14Z" fill="${S('coral')}"/><path d="M30 46l12-6h92l-14 8Z" fill="${c('coral',0)}"/><rect x="28" y="45" width="94" height="56" rx="9" fill="${L('coral')}"/><path d="M28 65H122V71H28Z" fill="${c('coral',2)}" opacity=".6"/>${shine('M34 60v-3q0-6 6-6h14',.65)}<rect x="66" y="58" width="19" height="19" rx="5" fill="${R('yellow')}"/><rect x="71" y="66" width="9" height="4" rx="2" fill="${c('yellow',2)}"/>${block(8,72,30,'blue',chA,-5)}${block(112,73,29,'leaf',chB,5)}`,
dragon:()=>`${shade(80,113,46,6)}<path d="M108 96q26 4 25-15-1-9-9-6 2 9-13 7Z" fill="${S('leaf')}"/><path d="M121 77l10-9 3 14Z" fill="${R('yellow')}"/>
${[1,-1].map(s=>`<g transform="translate(80 0) scale(${s} 1)"><path d="M18 72Q32 40 66 36 58 45 60 54 50 53 49 63 40 61 37 72 28 72 22 82Z" fill="${L('lav')}"/><path d="M20 73Q36 50 62 39M22 75Q36 58 50 56M23 78q8-10 14-11" stroke="${c('lav',2)}" stroke-width="1.700" fill="none" stroke-linecap="round"/></g>`).join('')}
<path d="M53 112Q48 70 80 68T107 112Z" fill="${L('leaf')}"/><path d="M64 112Q62 82 80 80T96 112Z" fill="${F('cream')}"/>
<path d="M56 28Q50 13 57 5 66 14 67 26ZM104 28Q110 13 103 5 94 14 93 26Z" fill="${L('yellow')}"/><path d="M80 9l6 14H74Z" fill="${S('leaf')}"/><path d="M80 18c22 0 31 13 31 28 0 17-13 27-31 27S49 63 49 46c0-15 9-28 31-28Z" fill="${R('leaf')}"/>${shine('M57 36q4-10 14-12',.6)}<ellipse cx="80" cy="57" rx="20" ry="13" fill="${F('leaf')}"/><ellipse cx="73" cy="52" rx="1.700" ry="2.200" fill="${c('leaf',2)}"/><ellipse cx="87" cy="52" rx="1.700" ry="2.200" fill="${c('leaf',2)}"/>${eye(66,41,6.4)}${eye(94,41,6.4)}${smile(80,60,8,look==='modern'?'#0b1444':'#174a22',2.4)}
<path d="M80 92Q66 84 48 88V112Q66 108 80 115Z" fill="${F('white')}" stroke="${c('coral')}" stroke-width="2.500" stroke-linejoin="round"/><path d="M80 92Q94 84 112 88V112Q94 108 80 115Z" fill="${lg([[0,P.white[1]],[1,P.white[0]]])}" stroke="${c('coral')}" stroke-width="2.500" stroke-linejoin="round"/><path d="${chA}" transform="translate(64 99) scale(.85)" fill="none" stroke="${c('blue',2)}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/><path d="${chB}" transform="translate(96 99) scale(.85)" fill="none" stroke="${c('coral')}" stroke-width="3.600" stroke-linejoin="round"/><ellipse cx="50" cy="101" rx="5" ry="6.500" fill="${R('leaf')}"/><ellipse cx="110" cy="101" rx="5" ry="6.500" fill="${R('leaf')}"/>`,
candy:()=>`${shade(54,108,24,4)}${shade(112,108,38,6)}<rect x="50.500" y="58" width="6" height="50" rx="3" fill="${lg([[0,'#fff'],[1,P.white[2]]],'x1="0" y1="0" x2="1" y2="0"')}"/><circle cx="53" cy="40" r="29" fill="${R('pink')}"/><path d="M53 40a4 4 0 0 1 8 0 11 11 0 0 1-22 0 17 17 0 0 1 34 0 21 21 0 0 1-21 21" fill="none" stroke="#fff" stroke-width="5.500" stroke-linecap="round"/><circle cx="53" cy="40" r="29" fill="${rg([[0,'#fff',.75],[.35,'#fff',.1],[.8,'#000',0],[1,'#000',.2]])}"/>
<path d="M101 32h22v22l19 40q5 13-9 13H91q-14 0-9-13l19-40Z" fill="${lg([[0,c('lens',0),.95],[1,c('lens'),.75]])}"/><path d="M91 75q10-6 21 0t21 0l9 19q5 13-9 13H91q-14 0-9-13Z" fill="${L(look==='modern'?'coral':'lav')}"/><ellipse cx="112" cy="75" rx="20.500" ry="3" fill="${c(look==='modern'?'coral':'lav',0)}" opacity=".7"/><path d="M101 32h22v22l19 40q5 13-9 13H91q-14 0-9-13l19-40Z" fill="none" stroke="${c('lens',2)}" stroke-width="2.200"/>${shine('M105 38v18L91 86',.95)}<rect x="96" y="26" width="32" height="8" rx="4" fill="${F('lens')}" stroke="${c('lens',2)}" stroke-width="1.500"/>
${[[103,92,4],[118,86,3],[125,97,4.5],[112,64,3],[110,17,4.5],[119,7,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${rg([[0,'#fff'],[.6,look==='modern'?'#fbf3a6':'#ffd1e2'],[1,look==='modern'?'#d6bd3c':'#f58ab2']])}"/>`).join('')}<path d="M66 98l-10-5v13l10-4ZM84 98l10-5v13l-10-4Z" fill="${F('yellow')}"/><circle cx="75" cy="99" r="8.500" fill="${R('yellow')}"/>`,
court:()=>`${shade(54,107,32,5)}<rect x="117" y="52" width="6" height="56" rx="2" fill="${S(dark?'fur':'ink')}"/><path d="M147 15l5-4v42l-5 4Z" fill="${c('white',2)}"/><path d="M91 14l6-4h55l-5 5Z" fill="#fff"/><rect x="90" y="14" width="58" height="43" rx="4" fill="${L('white')}" stroke="${c('white',2)}" stroke-width="1"/><rect x="94" y="18" width="50" height="35" rx="2" fill="none" stroke="${c('coral')}" stroke-width="2.500"/><rect x="108" y="27" width="22" height="17" rx="1.500" fill="none" stroke="${c('ink')}" stroke-width="2.500"/>
<path d="M105 56l6 25h16l6-25M112 57l5 24M126 57l-5 24M107 63l20 14M131 63l-20 14M109 72l12 9M129 72l-12 9" fill="none" stroke="${dark?'#fff':c('lav',2)}" stroke-width="1.700" stroke-linejoin="round"/><ellipse cx="119" cy="54.500" rx="16" ry="4" fill="none" stroke="${c('coral',2)}" stroke-width="4"/><path d="M103 54.500a16 4 0 0 0 32 0" fill="none" stroke="${c('coral',0)}" stroke-width="2.600"/>
<circle cx="54" cy="74" r="33" fill="${rg([[0,P.wood[0]],[.35,look==='glass'?'#f98a3c':P.coral[1]],[1,look==='glass'?'#b8480f':P.coral[2]]])}"/><path d="M22 67Q54 80 86 65M50 41Q62 72 53 107M31 50q18 15 13 53M75 49q-9 20 3 47" fill="none" stroke="${c('ink',2)}" stroke-width="2.300"/><ellipse cx="42" cy="55" rx="11" ry="7" transform="rotate(-34 42 55)" fill="#fff" opacity=".4"/>`,
// guide characters
light:()=>`${shade(40,113,24,4)}<path d="M31 100v10M49 100v10" stroke="${c('ink')}" stroke-width="6" stroke-linecap="round"/><path d="M27 111h8M46 111h8" stroke="${c('coral')}" stroke-width="7" stroke-linecap="round"/><path d="M14 58q-12 8-8 22M66 56q14-5 10-23" fill="none" stroke="${c('ink')}" stroke-width="6" stroke-linecap="round"/><circle cx="6" cy="81" r="5" fill="${R('white')}"/><circle cx="76" cy="31" r="5" fill="${R('white')}"/><path d="M62 10l7 5v78l-7 8Z" fill="${c('ink',2)}"/><rect x="14" y="6" width="50" height="96" rx="16" fill="${L('ink')}"/>${shine('M19 40V22q0-10 10-10',.35)}
${[[23,'red',9],[54,'yellow',17],[86,'green',9]].map(([y,m,r])=>`<circle cx="39" cy="${y}" r="${r+2.5}" fill="#000" opacity=".35"/><circle cx="39" cy="${y}" r="${r}" fill="${R(look==='modern'&&m==='red'?'white':m)}"/>`).join('')}<path d="M29 18q10-10 20 0" fill="none" stroke="${c('ink',2)}" stroke-width="4" stroke-linecap="round"/><path d="M29 81q10-10 20 0" fill="none" stroke="${c('ink',2)}" stroke-width="4" stroke-linecap="round"/><circle cx="33" cy="51" r="2.900" fill="#12131a"/><circle cx="46" cy="51" r="2.900" fill="#12131a"/><circle cx="34" cy="50" r="1" fill="#fff"/><circle cx="47" cy="50" r="1" fill="#fff"/>${smile(39.5,58,6,'#12131a',2.5)}`,
bot:()=>`${shade(40,79,24,4)}<path d="M40 9V18" stroke="${c('fur')}" stroke-width="3"/><circle cx="40" cy="7" r="5" fill="${R(look==='modern'?'yellow':'coral')}"/><path d="M13 60q-9 2-8 10M67 60q9 2 8 10" stroke="${c('lav',2)}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24 57h32l3 16q1 6-6 6H27q-7 0-6-6Z" fill="${L('white')}"/><circle cx="40" cy="68" r="4" fill="${R(look==='modern'?'coral':'coral')}"/><rect x="5" y="31" width="9" height="16" rx="4.500" fill="${S('lav')}"/><rect x="66" y="31" width="9" height="16" rx="4.500" fill="${S('lav')}"/><rect x="10" y="17" width="60" height="44" rx="18" fill="${L('white')}"/><rect x="16" y="24" width="48" height="30" rx="13" fill="${L('ink')}"/>${shine('M22 33q2-5 8-5',.5)}<rect x="27" y="33" width="6" height="9" rx="3" fill="${look==='modern'?'#f7e873':'#7ce0ff'}"/><rect x="47" y="33" width="6" height="9" rx="3" fill="${look==='modern'?'#f7e873':'#7ce0ff'}"/>${smile(40,45,5,look==='modern'?'#f7e873':'#7ce0ff',2.2)}`,
// subject icons
pen:()=>pencil(10,58,40,1.05),book:()=>`<path d="M32 18Q18 10 4 14V48Q18 44 32 52Z" fill="${F('white')}" stroke="${c('coral')}" stroke-width="3" stroke-linejoin="round"/><path d="M32 18Q46 10 60 14V48Q46 44 32 52Z" fill="${L('white')}" stroke="${c('coral')}" stroke-width="3" stroke-linejoin="round"/><path d="M10 22q8-1 16 2M10 30q8-1 16 2M10 38q8-1 16 2M54 22q-8-1-16 2M54 30q-8-1-16 2M54 38q-8-1-16 2" stroke="${c('fur')}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
abc:()=>block(4,26,28,'blue',chA,-4)+block(30,14,26,'coral',chB,6),flask:()=>`<path d="M25 8h14v16l14 26q4 8-5 8H16q-9 0-5-8l14-26Z" fill="${F('lens')}"/><path d="M19 36q6-4 13 0t13 0l8 14q4 8-5 8H16q-9 0-5-8Z" fill="${L('pink')}"/><path d="M25 8h14v16l14 26q4 8-5 8H16q-9 0-5-8l14-26Z" fill="none" stroke="${c('lens',2)}" stroke-width="2.200"/><rect x="21" y="4" width="22" height="6" rx="3" fill="${F('white')}" stroke="${c('lens',2)}" stroke-width="1.300"/><circle cx="27" cy="46" r="3" fill="#fff" opacity=".8"/><circle cx="37" cy="51" r="2.200" fill="#fff" opacity=".8"/>`};
// ---- places ----
const sky=(w,h,cs)=>`<rect x="-300" y="-160" width="${w+600}" height="${h+360}" fill="${lg(cs,'x1="0" y1="0" x2="0" y2="1"')}"/>`;
const col=()=>look==='modern'?(dark?{sky:[[0,'#0c1650'],[.6,'#2743c4'],[1,'#5f84f5']],far:['#3350cf','#1c2f94'],mid:['#2338ad','#111f6e'],near:['#16257e','#0a1343'],road:'#070c28',sun:'yellow'}:{sky:[[0,'#2149e6'],[.42,'#2c57f0'],[.75,'#7ea3ff'],[1,'#dfe9ff']],far:['#a3bcff','#6d90f8'],mid:['#5f84f8','#3458de'],near:['#3d63ea','#1f3cb8'],road:'#13226b',sun:'yellow'}):(dark?{sky:[[0,'#050507'],[.7,'#17142c'],[1,'#3a2c55']],far:['#3b3364','#211c3e'],mid:['#24513a','#123021'],near:['#1d4430','#0b2116'],road:'#0b0b0e',sun:'cream'}:{sky:[[0,'#ffffff'],[.5,'#f1efff'],[1,'#dfe9ff']],far:['#e4defd','#cdc6f7'],mid:['#d3f0cf','#a5dba3'],near:['#b9e6ae','#7fc67c'],road:'#26282d',sun:'yellow'});
const hill=(d,cc)=>`<path d="${d}" fill="${lg([[0,cc[0]],[1,cc[1]]],'x1="0" y1="0" x2="0" y2="1"')}"/>`;
const stars=(w,h)=>!dark?'':[[.1,.12],[.22,.3],[.38,.1],[.5,.25],[.64,.08],[.93,.2],[.3,.17],[.78,.32]].map(([x,y])=>`<circle cx="${x*w}" cy="${y*h}" r="${w>400?2:.9}" fill="#fff" opacity=".85"/>`).join('');
const place=(o,x=0,y=0,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${o}</g>`;
const scene={
 road:()=>{const k=col();return sky(160,120,k.sky)+stars(160,120)+`<circle cx="118" cy="30" r="12" fill="${R(k.sun)}"/>`+cloud(40,24,.62)+hill('M0 78Q40 44 84 66T160 52V180H0Z',k.far)+hill('M0 88Q50 66 96 82T160 72V180H0Z',k.mid)+tree(22,92,.62)+tree(148,90,.7)+`<path d="M0 96H160V180H0Z" fill="${k.road}"/><path d="M4 107H156" stroke="#fff" stroke-width="2.600" stroke-dasharray="12 9" stroke-linecap="round"/>`+O.sign(132,97,.66)+place(O.car(),22,33,.72)},
 dragon:()=>{const k=col();return sky(160,120,k.sky)+stars(160,120)+cloud(24,56,.55)+cloud(146,24,.45)+hill('M0 86L28 52 48 74 74 46 104 78 130 50 160 80V180H0Z',k.far)+hill('M0 102Q40 86 84 98T160 92V180H0Z',k.mid)+place(O.dragon(),30,21,.8)},
 court:()=>{const k=col();return sky(160,120,look==='glass'&&!dark?[[0,'#fff6ee'],[1,'#ffe3cc']]:k.sky)+`<path d="M0 90H160V180H0Z" fill="${lg([[0,P.wood[0]],[1,P.wood[1]]],'x1="0" y1="0" x2="0" y2="1"')}"/><path d="M0 98H160M0 108H160M30 90L10 130M70 90L62 130M110 90L122 130M144 90L168 130" stroke="${c('wood',2)}" stroke-opacity=".35" stroke-width="1"/>`+O.court()},
 candy:()=>sky(160,120,look==='modern'?[[0,dark?'#0c1650':'#2c57f0'],[1,dark?'#3557e6':'#a9c4ff']]:dark?[[0,'#1b0d16'],[1,'#4a1c36']]:[[0,'#fff5f9'],[1,'#ffdbe8']])+hill('M0 98Q80 88 160 98V200H0Z',look==='modern'?[P.lav[1],P.lav[2]]:dark?['#6b2a4e','#3a142a']:['#ffc4da','#ffa9c9'])+place(O.candy(),11,16,.86),
 verbs:()=>{const k=col();return (look==='modern'?sky(160,120,[[0,dark?'#0c1650':'#1230c0'],[.5,dark?'#2039ab':'#2149e6'],[1,dark?'#3557e6':'#7ea3ff']]):sky(160,120,[[0,'#17181c'],[1,'#2a2b31']]))+`<path d="M18-60h16l44 240H-6Z" fill="${lg([[0,'#fff',.11],[1,'#fff',.22]],'x1="0" y1="0" x2="0" y2="1"')}"/><path d="M126-60h16l24 240H82Z" fill="${lg([[0,'#fff',.11],[1,'#fff',.22]],'x1="0" y1="0" x2="0" y2="1"')}"/><ellipse cx="82" cy="106" rx="70" ry="12" fill="${look==='modern'?'#0b1c6e':'#000'}" opacity=".35"/>`+O.amp()+note(26,66,1,'yellow')+note(136,50,.85,look==='modern'?'cream':'blue')}
};
const plain={verbs:()=>O.amp()+note(26,66,1,'yellow')+note(138,52,.85,'blue'),subjects:O.raccoon,road:()=>O.sign(142,98,.9)+place(O.car(),-4,12,.95),diagram:O.diagram,jobs:O.jobs,spell:O.dragon,candy:O.candy,court:O.court};
const art=(k,mode,pad=0)=>`<svg class="art" viewBox="0 ${-pad} 160 ${(mode?114:120)+pad}" preserveAspectRatio="xMidYM${mode?(mode==='verbs'?'ax meet':'ax slice'):'id meet'}" ${mode==='verbs'?'style="overflow:visible"':''} aria-hidden="true">${mode?scene[mode]():plain[k]()}</svg>`;
const who=(k)=>({amp:`<svg class="who" viewBox="44 10 88 98" aria-hidden="true">${O.amp()}</svg>`,light:`<svg class="who" viewBox="-2 2 86 116" aria-hidden="true">${O.light()}</svg>`,bot:`<svg class="who" viewBox="0 0 80 84" aria-hidden="true">${O.bot()}</svg>`})[k];
const icon=k=>`<svg class="pi" viewBox="0 0 64 64" aria-hidden="true">${O[{g:'pen',s:'abc',m:'flask',r:'book'}[k]]()}</svg>`;
function land(){const k=col();return `<svg class="land" viewBox="0 0 1280 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${sky(1280,300,k.sky)}${stars(1280,300)}<circle cx="930" cy="92" r="40" fill="${R(k.sun)}"/>${cloud(700,70,2.2)}${cloud(1140,104,1.8,.8)}${cloud(300,64,1.500,.8)}${hill('M0 190Q180 80 420 160T860 150 1280 110V400H0Z',k.far)}${hill('M0 226Q240 150 540 208T1040 178 1280 196V400H0Z',k.mid)}
${place(`<path d="M0 0V-34L30-58 60-34V0Z" fill="${L('cream')}"/><path d="M60 0V-34L78-42V-6Z" fill="${S('cream')}"/><path d="M-7-32L30-62 67-32 60-28 30-52 0-28Z" fill="${S('coral')}"/><path d="M30-62L50-70 88-42 67-32Z" fill="${L('coral')}"/><rect x="22" y="-22" width="16" height="22" rx="3" fill="${S('wood')}"/>`,1050,236,.95)}${tree(980,240,1.7)}${tree(1180,242,2)}${tree(420,240,1.5)}${tree(465,243,1.1)}${tree(60,244,1.9)}<path d="M0 238H1280V400H0Z" fill="${k.road}"/><path d="M0 238H1280V243H0Z" fill="#fff" opacity=".22"/><path d="M0 272H1280" stroke="#fff" stroke-width="5" stroke-dasharray="36 26" stroke-linecap="round"/>${O.sign(832,240,1.2)}${place(O.car(),556,140,1.35)}</svg>`}
function stage(){const mo=look==='modern',b=(x,x2,w,cl)=>`<path d="M${x-22}-20h44L${x2+w} 420H${x2-w}Z" fill="${lg([[0,cl,dark||mo?.62:.6],[1,cl,0]],'x1="0" y1="0" x2="0" y2="1"')}"/>`;
 const bgc=mo?[[0,dark?'#0a1246':'#1436cc'],[1,dark?'#2744c8':'#6f97ff']]:dark?[[0,'#060608'],[1,'#17171c']]:[[0,'#ffffff'],[1,'#f3efff']];
 const cl=mo?['#dfe9ff','#f7e873','#dfe9ff','#8fb0ff']:['#ff8a62','#ffd05c','#7ab4ff','#f78bb4'];const ink=mo?(dark?'#060b2c':'#0e1d6b'):dark?'#000':'#1d1f24';
 let cr='';for(let i=0;i<27;i++){const x=i*50+((i*37)%19)-10,h=356+((i*53)%23);cr+=`<circle cx="${x}" cy="${h}" r="19"/><path d="M${x-27} 440q0-54 27-54t27 54Z"/>`;if(i%4===1)cr+=`<path d="M${x+20} ${h+44}L${x+34} ${h-34}" stroke="${ink}" stroke-width="12" stroke-linecap="round"/>`}
 return `<svg class="stg" viewBox="0 0 1240 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect y="-400" width="1240" height="820" fill="${lg(bgc,'x1="0" y1="0" x2="0" y2="1"')}"/>${b(180,330,130,cl[0])}${b(480,430,120,cl[1])}${b(760,820,120,cl[2])}${b(1060,900,130,cl[3])}<ellipse cx="620" cy="352" rx="560" ry="46" fill="${lg([[0,P.wood[0]],[1,P.wood[1]]])}" opacity="${dark?.5:.9}"/>${place(O.amp(),110,180,1.35)}${place(O.amp(),900,180,1.35)}${note(400,110,1.7,'yellow')}${note(850,92,1.8,mo?'cream':'coral')}${note(560,72,1.2,mo?'cream':'blue')}<g fill="${ink}">${cr}</g></svg>`}

/* ===== Part 2: put the pictures on the page =====
   Every cute picture stays in its page. When one appears, it is recognized and repainted in place, at the same size:
   - pictures in REDRAWN get the new drawing;
   - every other picture keeps its shapes, and its flat colors get the look's own shading.
   Teaching colors (road signs, diagram colors) and icons that use the text color are left alone.
   To keep any other picture as it is, put data-lk-keep on it. */
const root=document.documentElement,NS='http://www.w3.org/2000/svg',done=new WeakMap();
const GAMES={'verbs-on-tour':'verbs','usual-subjects-v2':'subjects','punctuation-patrol-road-trip':'road','diagram-quest-v3':'diagram','word-jobs-v2':'jobs','spell-quest-v2':'spell','candy-lab':'candy','court-legends':'court'};
const SCENES={modern:{verbs:'verbs',road:'road',spell:'dragon',court:'court'},glass:{spell:'dragon',candy:'candy',court:'court'}};
/* name: [how to recognize it, the drawing, the part of the drawing to show: x y width height, signs of a happy or puzzled face] */
const REDRAWN={
 amp:['svg.amp','amp',[44,10,88,98],/#FF9DC6/i,/M52 97/],
 rac:['svg.rac','raccoon',[34,8,112,116],/#7d1f35/i,/M45 75q5-3/],
 bot:['svg.bot[viewBox="0 0 80 80"]','bot',[0,0,80,84]],
 dot:['svg.bot[viewBox="0 0 62 84"],.dotbox svg,.homedot svg','light',[-2,2,86,116],/M64 101 h22/,/r="7.500" fill="#fff"/],
 car:['svg.car,.car>svg,.mapcar svg,svg.mapcar','car',[6,14,146,90]]};
let defs;
function tint(){ /* Modern turns emoji into one-blue pictures: looks.css uses this filter */
 const c=dark?[[0,'#2f56f2'],[.5,'#8eacff'],[1,'#ffffff']]:[[0,'#0b1444'],[.35,'#2447dc'],[.6,'#5f86fb'],[.85,'#c3d4ff'],[1,'#ffffff']],at=l=>{let i=1;while(c[i][0]<l)i++;return mix(rgb(c[i-1][1]),rgb(c[i][1]),(l-c[i-1][0])/(c[i][0]-c[i-1][0]))},v=[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1].map(at);
 return'<filter id="lk-tint" color-interpolation-filters="sRGB"><feColorMatrix values=".3 .59 .11 0 0 .3 .59 .11 0 0 .3 .59 .11 0 0 0 0 0 1 0"/><feComponentTransfer>'+['R','G','B'].map((n,i)=>`<feFunc${n} type="table" tableValues="${v.map(x=>(x[i]/255).toFixed(3)).join(' ')}"/>`).join('')+'</feComponentTransfer></filter>'}
function flush(){
 if(!defs){defs=document.createElementNS(NS,'svg');defs.setAttribute('width',0);defs.setAttribute('height',0);defs.setAttribute('aria-hidden','true');defs.setAttribute('data-lk','defs');defs.style.cssText='position:absolute;width:0;height:0;overflow:hidden';defs.innerHTML='<defs></defs><defs></defs>'}
 if(!defs.isConnected)(document.body||root).appendChild(defs);
 let s='';for(const k in reg)if(!flush[k]){flush[k]=1;s+=reg[k]}
 if(s)defs.firstChild.insertAdjacentHTML('beforeend',s)}

/* ---- shading for pictures that have no new drawing ---- */
const rgb=h=>{h=h.slice(1);if(h.length<5)h=[...h].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const hex=v=>'#'+v.map(x=>Math.round(Math.max(0,Math.min(255,x))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const RAMP=[[0,'#0b1444'],[.16,'#1b2d80'],[.4,'#2f56f2'],[.66,'#8eacff'],[.9,'#e4ecff'],[1,'#ffffff']];
let natural=0; /* on while painting candy: orders name its color, so it keeps it */
function tone(h){ /* the look's version of one flat color */
 const v=rgb(h);if(look==='glass'||natural)return v;
 const mx=Math.max(...v),mn=Math.min(...v),l=(v[0]*.3+v[1]*.59+v[2]*.11)/255;
 if(mx-mn>70&&l>.55&&v[0]>=v[1]&&v[1]-v[2]>90&&v[1]/v[0]>.68)return mix(rgb('#f7e873'),rgb('#d6bd3c'),Math.max(0,Math.min(1,(.82-l)*3)));
 let i=1;while(RAMP[i][0]<l)i++;const[a,ca]=RAMP[i-1],[b,cb]=RAMP[i];return mix(rgb(ca),rgb(cb),(l-a)/(b-a))}
function shaded(h,ball,flat){
 const v=tone(h);if(flat)return hex(v);
 const stops=[[0,hex(mix(v,[255,255,255],.34))],[.5,hex(v)],[1,hex(mix(v,look==='modern'?[11,20,68]:[20,10,30],.2))]];
 return ball?rg(stops):lg(stops)}
function reshade(svg){
 svg.querySelectorAll('[fill^="#"],[stroke^="#"],[stop-color^="#"]').forEach(e=>{
  if(e.closest('svg')!==svg||e.closest('[data-lk-keep]'))return;
  const f=e.getAttribute('fill'),s=e.getAttribute('stroke'),t=e.tagName;
  if(s&&s[0]==='#')e.setAttribute('stroke',shaded(s,0,1));
  if(f&&f[0]==='#')e.setAttribute('fill',shaded(f,t==='circle'||t==='ellipse',t==='text'||t==='g'));
 });
 /* a color set on a group reaches each shape inside it */
 svg.querySelectorAll('g[fill^="#"]').forEach(g=>g.querySelectorAll('path,rect,circle,ellipse').forEach(e=>{if(!e.hasAttribute('fill')&&e.closest('g[fill]')===g&&e.closest('svg')===svg)e.setAttribute('fill',shaded0(g,e))}))}
/* the road trip's hills take the look's own sky and land colors, except by day in Glass, where every lesson keeps its own */
function landscape(svg){
 if(look==='glass'&&!dark)return;
 const k=col(),h=[...svg.children].filter(e=>e.tagName==='path'&&/[zZ]$/.test(e.getAttribute('d')));
 h.forEach((e,i)=>{const c=i%2?k.mid:k.far;e.setAttribute('fill',lg([[0,c[0]],[1,c[1]]],'x1="0" y1="0" x2="0" y2="1"'))});
 svg.querySelectorAll('.night').forEach(e=>e.remove())}
const shaded0=(g,e)=>{const v=g.getAttribute('fill'),b=/circle|ellipse/.test(e.tagName),st=[[0,hex(mix(rgb(v),[255,255,255],.3))],[1,v]];return b?rg(st):lg(st)};

/* ---- recognize and paint ---- */
/* The first version of every painted picture is kept, so that switching looks, or going back to cute, starts from the original. */
const OUTER=['viewBox','preserveAspectRatio','stroke','style'],ids=new Map(),firsts={},seen=new WeakMap(),coat=()=>look+dark;
function unpaint(svg){
 const o=done.get(svg)||firsts[svg.getAttribute('data-lk')];if(!o)return;
 svg.innerHTML=o.html;OUTER.forEach((n,i)=>o.at[i]===null?svg.removeAttribute(n):svg.setAttribute(n,o.at[i]));svg.removeAttribute('data-lk');done.delete(svg)}
function kindOf(svg){
 for(const k in REDRAWN)if(svg.matches(REDRAWN[k][0]))return k;
 const a=svg.closest('a[href]');
 if(root.dataset.game==='home'&&a){
  if(svg.matches('.art'))return'tile:'+GAMES[(/([\w-]+)\.html/.exec(a.getAttribute('href'))||[])[1]];
  if(svg.matches('nav .ico'))return'icon:'+a.className.trim()}
 return''}
function paint(svg){
 let o=done.get(svg);
 if(!o){
  if(svg.hasAttribute('data-lk-keep')||svg.closest('.sign,.shbar,.sh-dlg,[data-lk=defs]'))return;
  o=firsts[svg.getAttribute('data-lk')];if(o)done.set(svg,o)}                 /* a copy of a painted picture */
 if(!o){
  const kind=kindOf(svg);
  if(!kind&&!/(fill|stroke)="#/.test(svg.innerHTML))return;                   /* an icon in the text color */
  if(!kind&&svg.innerHTML.indexOf('#C92A2A')>=0)return;                       /* a road sign */
  const at=OUTER.map(n=>svg.getAttribute(n)),key=JSON.stringify([kind,at,svg.innerHTML]);
  let id=ids.get(key);if(!id){id=String(ids.size+1);ids.set(key,id);firsts[id]={kind,at,html:svg.innerHTML,box:at[0]||''}}
  o=firsts[id];done.set(svg,o);svg.setAttribute('data-lk',id)}
 seen.set(svg,coat());
 const[k,v]=o.kind.split(':');
 if(k==='tile'){
  const sc=(SCENES[look]||{})[v],pad=sc?(look==='modern'?40:24):0;
  if(!plain[v])return;
  const hot=look==='glass'&&!dark&&svg.closest('[data-newest]');              /* the newest game sits on black, so its dark parts are lighter */
  const keep=P.ink;if(hot)P.ink=['#a4a8b4','#565a66','#2a2c33'];
  const t=document.createElement('div');t.innerHTML=art(v,sc,pad);P.ink=keep;const n=t.firstChild;
  ['viewBox','preserveAspectRatio'].forEach(x=>svg.setAttribute(x,n.getAttribute(x)));svg.style.overflow=n.style.overflow;svg.innerHTML=n.innerHTML;
  svg.closest('li').setAttribute('data-scene',sc?'yes':'no');return}
 if(k==='icon'){const n=O[{g:'pen',s:'abc',m:'flask',r:'book'}[v]];if(n){svg.setAttribute('viewBox','0 0 64 64');svg.removeAttribute('stroke');svg.innerHTML=n()}return}
 const d=REDRAWN[k];
 if(d){
  mood=d[3]&&d[3].test(o.html)?'yay':d[4]&&d[4].test(o.html)?'hm':'';
  const b=o.box.split(/[\s,]+/).map(Number),w=d[2],s=Math.min(b[2]/w[2],b[3]/w[3]);
  svg.innerHTML=`<g transform="translate(${b[0]+(b[2]-w[2]*s)/2-w[0]*s} ${b[1]+b[3]-(w[1]+w[3])*s}) scale(${s})">${O[d[1]]()}</g>`;mood='';return}
 if(svg.querySelector('svg'))return reshade(svg);                             /* holds other pictures, painted on their own */
 natural=svg.matches('.cell svg,.candyrow svg')?1:0;svg.innerHTML=o.html;reshade(svg);natural=0;if(svg.matches('.land'))landscape(svg)}

/* ---- backdrops that looks.css places ---- */
function backdrop(name,draw){const keep=reg;reg={};const s=draw(),d=Object.values(reg).join('');reg=keep;
 root.style.setProperty(name,'url("data:image/svg+xml,'+encodeURIComponent(s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"').replace('>','><defs>'+d+'</defs>'))+'")')}

let open=[]; /* pictures still arriving */
const each=f=>document.querySelectorAll('svg').forEach(f);
function newest(){ /* the home page marks the game that changed last */
 if(root.dataset.game!=='home'||newest.done||document.readyState==='loading')return;newest.done=1;
 let m='';const li=[...document.querySelectorAll('li[data-updated]')];li.forEach(x=>{if(x.dataset.updated>m)m=x.dataset.updated});li.forEach(x=>{if(x.dataset.updated===m)x.setAttribute('data-newest','')})}
function all(){
 mo.takeRecords().forEach(stale);
 start(root.dataset.look,root.dataset.mode==='dark'?1:0);newest();each(paint);
 if(root.dataset.game==='verbs-on-tour')backdrop('--lk-stage',stage);
 flush();defs.lastChild.innerHTML=look==='modern'?tint():'';mo.takeRecords()}
const stale=r=>{const s=r.type==='childList'&&r.target.closest&&r.target.closest('svg');if(s&&s!==defs){if(done.delete(s))s.removeAttribute('data-lk');return s}};
const painted=()=>!!PAL[root.dataset.look]; /* a look without a palette above keeps the cute pictures */
function restore(){mo.takeRecords().forEach(stale);each(unpaint);root.style.removeProperty('--lk-stage');mo.takeRecords()}
const update=()=>painted()?all():restore();
const mo=new MutationObserver(list=>{
 let modeChanged=false,add=open;open=[];
 list.forEach(r=>{if(r.type==='attributes')modeChanged=true;else{const s=stale(r);if(s)add.push(s);r.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.localName==='svg')add.push(n);if(n.querySelectorAll)n.querySelectorAll('svg').forEach(x=>add.push(x))}})}});
 if(modeChanged)return update();
 if(!painted()){add.forEach(unpaint);mo.takeRecords();return}
 add=add.filter(s=>{ /* while the page is still arriving, wait for a picture's last shape */
  if(document.readyState!=='loading')return true;
  let n=s;while(n&&!n.nextSibling)n=n.parentNode;if(n)return true;open.push(s);return false});
 if(add.length){add.forEach(s=>{if(s.isConnected&&!(done.has(s)&&seen.get(s)===coat()))paint(s)});flush();mo.takeRecords()}
});
mo.observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['data-mode']});
if(painted())start(root.dataset.look,root.dataset.mode==='dark'?1:0);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update);else update();
window.shmojoArt=update; /* look.js calls this when the look changes */
})();
