let S=DB.load(),page='overview',filt={q:'',cat:'',st:'',loc:''},range=30,loadT;
const commit=()=>{DB.save();hdr()};
const push=t=>{S.notif.unshift({t,r:0})};
const av=(n,sz=38)=>`<span class="av" style="width:${sz}px;height:${sz}px;background:${COL[n.length%COL.length]}">${esc(n.split(' ').map(x=>x[0]).slice(0,2).join(''))}</span>`;
const toast=m=>{const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),3200)};

/* ---- matching engine ---- */
function matchesList(){const out=[];S.requests.filter(q=>q.status==='Open').forEach(q=>S.resources.filter(r=>r.cat===q.cat&&r.qty>0).forEach(r=>{
 const same=q.loc===r.loc;let s=55+(same?35:18)+({High:8,Medium:4,Low:0})[q.urg];out.push({q,r,s:Math.min(s,99),d:['Category: '+q.cat,same?'Same area · '+q.loc:'Nearby · '+r.loc+' → '+q.loc,q.urg+' urgency']})}));
 return out.sort((a,b)=>b.s-a.s)}
const level=()=>S.pts<100?['Helper',100]:S.pts<300?['Supporter',300]:S.pts<600?['Champion',600]:['Legend',1000];
function hdr(){$('#pts').textContent='⭐ '+S.pts+' pts';const l=level();$('#lvl').textContent=l[0];$('#lvlb').style.width=Math.min(100,S.pts/l[1]*100)+'%';
 const u=S.notif.filter(n=>!n.r).length;$('#nd').style.display=u?'grid':'none';$('#nd').textContent=u;
 $('#np').innerHTML=`<div class="row sp" style="padding:8px 10px"><b>Notifications</b><button class="tag" data-act="readall">Mark read</button></div>`+(S.notif.length?S.notif.slice(0,12).map(n=>`<div class="it" style="${n.r?'opacity:.55':''}">🔔<span>${esc(n.t)}</span></div>`).join(''):'<div class="empty">All caught up</div>');
 if(S.user){$('#uav').textContent=S.user.name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
 $('#pp').innerHTML=`<div style="padding:10px"><b>${esc(S.user.name)}</b><div class="mu">${esc(S.user.email)}</div></div>${['settings:⚙️ Settings','impact:🏆 My rewards'].map(x=>`<button class="it" data-go="${x.split(':')[0]}">${x.split(':')[1]}</button>`).join('')}<button class="it" data-act="logout">🚪 Log out</button>`}}
function nav(){$('#nav').innerHTML=PAGES.map(p=>`<button class="nav ${p[0]===page?'on':''}" data-go="${p[0]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[p[2]]}"/></svg>${p[1]}</button>`).join('')}

/* ---- components ---- */
const reqCard=q=>`<div class="card hv view"><div class="row sp"><span class="tag">${CATS[q.cat]} ${q.cat}</span><span class="tag ${q.urg}">${q.urg}</span></div>
<h2 style="margin:12px 0 6px;font-size:16px">${esc(q.title)}</h2><p class="mu" style="min-height:40px">${esc(q.desc)}</p>
<div class="row sp mt"><div class="row">${av(q.by,30)}<div><b style="font-size:13px">${esc(q.by)}</b><div class="mu" style="font-size:12px">📍 ${esc(q.loc)}</div></div></div><span class="tag ${q.status}">${q.status}</span></div>
<button class="btn gh sm mt" style="width:100%;justify-content:center" data-act="reqd" data-id="${q.id}">View Details</button></div>`;
const resCard=r=>`<div class="card hv view"><div class="row sp"><div style="font-size:34px">${CATS[r.cat]}</div><span class="tag">${r.qty} available</span></div>
<h2 style="margin:10px 0 6px;font-size:16px">${esc(r.name)}</h2><p class="mu" style="min-height:40px">${esc(r.desc)}</p>
<div class="row mt">${av(r.by,30)}<div><b style="font-size:13px">${esc(r.by)}</b><div class="mu" style="font-size:12px">📍 ${esc(r.loc)} · ${r.cat}</div></div></div></div>`;
const empty=(i,t,s)=>`<div class="card empty"><div>${i}</div><h2>${t}</h2><p>${s}</p></div>`;
function matchCard(m,full){return `<div class="card hv match view"><div class="row"><div class="ring" style="--p:${m.s}"><b>${m.s}%</b></div><div style="min-width:0"><b>${esc(m.q.title)}</b><div class="mu" style="font-size:12px">Requested by ${esc(m.q.by)}</div></div></div>
<div class="row mt"><span class="arrow">⇄</span><div><b style="font-size:13px">${CATS[m.r.cat]} ${esc(m.r.name)}</b><div class="mu" style="font-size:12px">Offered by ${esc(m.r.by)}</div></div></div>
<div class="row wrapf mt">${m.d.map(x=>`<span class="tag">✓ ${esc(x)}</span>`).join('')}</div>
<button class="btn pri sm mt" style="width:100%;justify-content:center" data-act="connect" data-q="${m.q.id}" data-r="${m.r.id}">Connect ⚡</button></div>`}
function chart(){const d={7:[12,18,15,24,22,30,34],30:[20,28,25,40,38,52,48,60,55,70],90:[30,45,40,62,58,80,76,95,90,110]}[range];const W=640,H=220,mx=Math.max(...d)*1.15,
 pts=d.map((v,i)=>[40+i*(W-60)/(d.length-1),H-30-v/mx*(H-50)]);const line=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
 return `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0FA895" stop-opacity=".35"/><stop offset="1" stop-color="#0FA895" stop-opacity="0"/></linearGradient></defs>
 ${[0,1,2,3].map(i=>`<line x1="40" x2="${W-20}" y1="${20+i*(H-50)/3}" y2="${20+i*(H-50)/3}" stroke="#e5eaec"/>`).join('')}
 <path d="${line} L${pts.at(-1)[0]},${H-30} L40,${H-30}Z" fill="url(#g)"/><path d="${line}" fill="none" stroke="#0FA895" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1500" stroke-dashoffset="1500"><animate attributeName="stroke-dashoffset" to="0" dur="1.4s" fill="freeze"/></path>
 ${pts.map((p,i)=>`<g><circle cx="${p[0]}" cy="${p[1]}" r="14" fill="transparent"><title>${d[i]} activities</title></circle><circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#fff" stroke="#0FA895" stroke-width="2.5" pointer-events="none"/></g>`).join('')}</svg>`}
const stats=()=>({req:S.requests.length,res:S.resources.reduce((a,r)=>a+r.qty,0),mat:S.deals.length+14,vol:S.volunteers.length+(S.vol?1:0)+120});
function statCards(){const s=stats();return [['📨','Total Help Requests',s.req+86],['📦','Available Resources',s.res+212],['🤝','Successful Matches',s.mat+231],['🙋','Active Volunteers',s.vol]].map(x=>`<div class="card hv stat"><div class="ico">${x[0]}</div><div><b data-n="${x[2]}">0</b><small>${x[1]}</small></div></div>`).join('')}
const count=()=>$$('[data-n]').forEach(e=>{const t=+e.dataset.n;let c=0;const st=Math.ceil(t/30);const iv=setInterval(()=>{c=Math.min(t,c+st);e.textContent=c.toLocaleString();if(c>=t)clearInterval(iv)},25)});
function dealCard(d){const q=S.requests.find(x=>x.id===d.q),r=S.resources.find(x=>x.id===d.r)||{name:'Resource',by:'Donor'};const rv=S.reviews.find(x=>x.deal===d.id);
 return `<div class="card view"><div class="row sp"><b>${esc(q.title)}</b><span class="tag ${q.status}">${q.status}</span></div>
 <div class="mu" style="font-size:12px">${esc(r.by)} ⇄ ${esc(q.by)} · ${esc(r.name)}</div>
 <div class="pipe"><span class="on"></span><span class="${d.st>1?'on':''}"></span><span class="${d.st>2?'on':''}"></span></div>
 <div class="row sp mu" style="font-size:11px"><span>Connected</span><span>Given</span><span>Reviewed</span></div>
 ${d.st===1?`<button class="btn pri sm mt" data-act="give" data-id="${d.id}">📦 Sender: Mark as Given</button>`:''}
 ${d.st===2?`<button class="btn pri sm mt" data-act="rate" data-id="${d.id}">⭐ Receiver: Rate & Review</button>`:''}
 ${rv?`<div class="rv">${'★'.repeat(rv.s)}${'☆'.repeat(5-rv.s)} <b>${esc(rv.by)}:</b> “${esc(rv.t)}”<div style="color:var(--em);font-weight:800;margin-top:4px">+${rv.p} reward points earned by sender</div></div>`:''}</div>`}
function rewards(){const R=[['🏅','Featured Donor Badge',100],['🎟️','₹100 Partner Voucher',250],['🚀','Priority Matching Boost',400]];
 return `<div class="card"><h2>🏆 Sender Rewards</h2><p class="mu sub" style="margin-bottom:10px">Give help, get 5-star reviews, earn points: 50 base + 10 per star.</p>
 <div class="row wrapf">${['First Give','5-Star Giver','Trusted Helper'].map((b,i)=>`<span class="tag" style="${S.badges.includes(b)?'':'opacity:.35'}">${['🌱','🌟','🛡️'][i]} ${b}</span>`).join('')}</div>
 ${R.map(x=>`<div class="item"><span style="font-size:26px">${x[0]}</span><div style="flex:1"><b>${x[1]}</b><div class="mu" style="font-size:12px">${x[2]} pts</div></div>${S.redeemed.includes(x[1])?'<span class="tag Completed">Redeemed</span>':`<button class="btn gh sm" data-act="redeem" data-n="${x[1]}" data-c="${x[2]}">Redeem</button>`}</div>`).join('')}</div>`}

/* ---- pages ---- */
const P={
overview(){const m=matchesList().slice(0,3),acts=S.notif.slice(0,5);
 return `<div class="view"><div class="hero"><div class="bub"><span>🍲</span><span>📚</span><span>👕</span><span>💊</span></div><span class="tag" style="background:rgba(255,255,255,.18);color:#fff">Hi ${esc(S.user.name.split(' ')[0])} 👋 Welcome back</span>
 <h1 style="margin-top:12px">Together, We Make Communities Stronger.</h1><p>Request essentials or share what you can spare. CareConnect matches needs with neighbours in seconds.</p>
 <div class="row wrapf"><button class="btn wh" data-act="newreq">🙏 Request Help</button><button class="btn pri" data-act="newres">💚 Offer Support</button></div></div>
 <div class="grid g4">${statCards()}</div>
 <div class="grid g2 mt"><div class="card chart"><div class="row sp wrapf"><h2>Community activity</h2><div class="row">${[7,30,90].map(r=>`<button class="tag ${r===range?'':'Open'}" style="${r===range?'background:var(--em);color:#fff':''}" data-act="range" data-v="${r}">${r}d</button>`).join('')}</div></div>${chart()}</div>
 <div class="card"><h2>Community impact</h2>${[['🍽️','Meals shared','4,820'],['📚','Books donated','1,296'],['👕','Clothes given','2,140'],['💊','Medicine kits','388']].map(x=>`<div class="item"><span style="font-size:24px">${x[0]}</span><b style="flex:1">${x[1]}</b><b style="color:var(--em)">${x[2]}</b></div>`).join('')}</div></div>
 <div class="card mt"><h2>One Community. Many Helping Hands.</h2><p class="sub">Every act of help follows a simple journey.</p><div class="journey" id="jr">${[['📝','Someone posts a help request','Needs are shared with the community'],['✨','CareConnect finds a resource','Smart matching by category & location'],['🚴','A volunteer connects them','Sender and receiver get linked'],['🎉','The request is completed','Rated, reviewed and rewarded']].map((s,i)=>`<div class="step"><em>STEP ${i+1}</em><i>${s[0]}</i><b>${s[1]}</b><p class="mu" style="font-size:12px;margin-top:4px">${s[2]}</p></div>`).join('')}</div></div>
 <div class="grid g2 mt"><div class="card"><div class="row sp"><h2>Recent requests</h2><button class="tag" data-go="requests">View all</button></div>${S.requests.slice(0,4).map(q=>`<div class="item">${av(q.by)}<div style="flex:1;min-width:0"><b>${esc(q.title)}</b><div class="mu" style="font-size:12px">${q.cat} · ${esc(q.loc)}</div></div><span class="tag ${q.status}">${q.status}</span></div>`).join('')}</div>
 <div class="card"><div class="row sp"><h2>⚡ Smart recommendations</h2><button class="tag" data-go="matches">All</button></div>${m.length?m.map(x=>`<div class="item"><div class="ring" style="--p:${x.s};width:46px;height:46px"><b style="width:36px;height:36px;font-size:11px">${x.s}%</b></div><div style="flex:1;min-width:0"><b style="font-size:13px">${esc(x.q.title)}</b><div class="mu" style="font-size:12px">← ${esc(x.r.name)}</div></div></div>`).join(''):'<div class="empty">No matches right now</div>'}</div></div></div>`},
requests(){const l=S.requests.filter(q=>(!filt.q||(q.title+q.desc+q.by+q.loc).toLowerCase().includes(filt.q))&&(!filt.cat||q.cat===filt.cat)&&(!filt.st||q.status===filt.st)&&(!filt.loc||q.loc===filt.loc));
 return `<div class="row sp wrapf"><div><h1>Help Requests</h1><p class="sub">Discover needs in your neighbourhood.</p></div><button class="btn pri" data-act="newreq">＋ New Request</button></div>${filters()}<div class="grid ga">${l.map(reqCard).join('')||''}</div>${l.length?'':empty('🔎','No requests found','Try a different search or filter.')}`},
offers(){const l=S.resources.filter(r=>(!filt.q||(r.name+r.desc+r.by).toLowerCase().includes(filt.q))&&(!filt.cat||r.cat===filt.cat)&&(!filt.loc||r.loc===filt.loc)&&r.qty>0);
 return `<div class="row sp wrapf"><div><h1>Offer Resources</h1><p class="sub">Publish what you can share with someone who needs it.</p></div><button class="btn pri" data-act="newres">💚 Offer Support</button></div>${filters(1)}<div class="grid ga">${l.map(resCard).join('')}</div>${l.length?'':empty('📦','Nothing available yet','Be the first to offer support.')}`},
matches(){const m=matchesList();return `<h1>Smart Matches</h1><p class="sub">Requests paired with resources by category, area and urgency.</p><div class="grid ga">${m.map(matchCard).join('')}</div>${m.length?'':empty('⚡','No open matches','New requests and offers will be paired automatically.')}
 <h2 class="mt" style="margin:28px 0 12px">Active exchanges</h2><div class="grid ga">${S.deals.map(dealCard).join('')}</div>${S.deals.length?'':empty('🤝','No exchanges yet','Press Connect on a match to begin. Flow: Matched → Given → Reviewed → Rewarded.')}`},
volunteers(){const l=S.volunteers.filter(v=>!filt.q||(v.n+v.sk+v.loc).toLowerCase().includes(filt.q));
 return `<div class="row sp wrapf"><div><h1>Volunteer Network</h1><p class="sub">Neighbours ready to deliver, teach and support.</p></div>${S.vol?'<span class="tag Completed" style="padding:11px 16px">✓ You are a volunteer</span>':'<button class="btn pri" data-act="joinvol">🙋 Join as Volunteer</button>'}</div>
 <div class="grid ga">${l.map(v=>`<div class="card hv view" style="text-align:center"><div class="row" style="justify-content:center">${av(v.n,64)}</div><h2 style="margin-top:10px">${esc(v.n)}</h2><div class="mu">📍 ${esc(v.loc)} · 🕒 ${v.av}</div><div class="row wrapf mt" style="justify-content:center">${v.sk.map(s=>`<span class="tag">${s}</span>`).join('')}</div><div class="mt"><b style="color:var(--em);font-size:20px">${v.h}</b> <span class="mu">hours given</span></div><button class="btn gh sm mt" data-act="msgvol" data-n="${esc(v.n)}">Say thanks 💬</button></div>`).join('')}</div>${l.length?'':empty('🙋','No volunteers found','Try another search.')}`},
impact(){const g=S.deals.filter(d=>d.st>1).length;const bars=[['Food',38],['Clothes',26],['Books',21],['Meds',14],['Edu',18]];
 return `<h1>Community Impact</h1><p class="sub">Measuring the difference we make together.</p><div class="grid g4">${statCards()}</div>
 <div class="grid g2 mt"><div class="card"><h2>Resources shared by category</h2><div class="bars mt" style="margin-bottom:30px">${bars.map((b,i)=>`<div style="height:${b[1]*2.3}px;animation-delay:${i*.1}s"><small>${b[0]}</small></div>`).join('')}</div></div>
 <div class="card" style="text-align:center"><h2>Participation</h2><div class="ring" style="--p:78;width:150px;height:150px;margin:18px auto"><b style="width:118px;height:118px;font-size:28px">78%</b></div><p class="mu">of neighbourhood households engaged this month</p><div class="mt"><b style="font-size:24px;color:var(--em)">${g+231}</b><div class="mu">connections completed</div></div></div></div>
 <div class="grid g2 mt">${rewards()}<div class="card"><h2>⭐ Recent reviews</h2>${S.reviews.length?S.reviews.slice(0,5).map(r=>`<div class="rv"><b>${'★'.repeat(r.s)}</b> ${esc(r.t)}<div class="mu">— ${esc(r.by)}</div></div>`).join(''):empty('💬','No reviews yet','Complete an exchange to see reviews.')}</div></div>`},
settings(){return `<h1>Settings</h1><p class="sub">Manage your profile and prototype data.</p><div class="grid g2"><div class="card"><h2>Profile</h2><label>Name</label><input class="fi" id="sn" value="${esc(S.user.name)}"><label>Email</label><input class="fi" id="se" value="${esc(S.user.email)}"><label>Home area</label><select class="fi" id="sl" style="width:100%">${AREAS.map(a=>`<option>${a}</option>`).join('')}</select><button class="btn pri mt" data-act="savep">Save changes</button></div>
 <div class="card"><h2>Preferences</h2><div class="item"><b style="flex:1">Match notifications</b><button class="sw ${S.notifOn?'on':''}" data-act="tnotif"></button></div><div class="item"><b style="flex:1">Reset demo data</b><button class="btn out sm" data-act="reset">Reset</button></div><p class="mu mt" style="font-size:12px">Data lives in localStorage under “careconnect_v1”. Replace the DB object with API calls to connect a shared backend.</p></div></div>`}};
function filters(off){return `<div class="tb"><div class="search"><span>🔍</span><input data-f="q" placeholder="Search…" value="${esc(filt.q)}"></div>
 <select data-f="cat"><option value="">All categories</option>${Object.keys(CATS).map(c=>`<option ${filt.cat===c?'selected':''}>${c}</option>`).join('')}</select>
 <select data-f="loc"><option value="">All locations</option>${AREAS.map(c=>`<option ${filt.loc===c?'selected':''}>${c}</option>`).join('')}</select>
 ${off?'':`<select data-f="st"><option value="">Any status</option>${['Open','In Progress','Completed'].map(c=>`<option ${filt.st===c?'selected':''}>${c}</option>`).join('')}</select>`}</div>`}

/* ---- router ---- */
function go(p,instant){page=p;filt={q:'',cat:'',st:'',loc:''};$('#gs').value='';nav();$('#sb').classList.remove('on');$$('.pop').forEach(x=>x.classList.remove('on'));window.scrollTo({top:0,behavior:'smooth'});
 if(instant)return draw();$('#root').innerHTML='<div class="sk" style="height:200px"></div><div class="grid g4"><div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div></div>';clearTimeout(loadT);loadT=setTimeout(draw,380)}
function draw(){$('#root').innerHTML=P[page]();count();hdr()}
let jt;function journey(){clearInterval(jt);let i=0;jt=setInterval(()=>{const s=$$('#jr .step');if(!s.length)return;s.forEach((e,j)=>e.classList.toggle('on',j===i%4));i++},1400)}
const modal=h=>{$('#modc').innerHTML=h;$('#mod').classList.add('on')},closeM=()=>$('#mod').classList.remove('on');
const opts=a=>a.map(x=>`<option>${x}</option>`).join('');
function succ(q,r){const cf=Array.from({length:60},(_,i)=>`<i class="cf" style="left:${Math.random()*100}%;background:${COL[i%6]};animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()}s"></i>`).join('');
 $('#succ').innerHTML=cf+`<div><svg viewBox="0 0 120 120" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="60" cy="60" r="50"/><path d="M38 62l16 16 30-34"/></svg><h1 style="margin-top:12px">It's a Match! 🎉</h1><div class="pair">${av(r.by,56)}<span style="font-size:30px">💞</span>${av(q.by,56)}</div><p>${esc(r.by)} will share <b>${esc(r.name)}</b> with ${esc(q.by)}.<br>Mark it as given once handed over, and earn rewards after a review.</p><button class="btn wh mt" data-act="closes">Track exchange →</button></div>`;$('#succ').classList.add('on')}

/* ---- actions ---- */
const A={
menu:()=>$('#sb').classList.toggle('on'),
bell:()=>{$('#pp').classList.remove('on');$('#np').classList.toggle('on')},prof:()=>{$('#np').classList.remove('on');$('#pp').classList.toggle('on')},
readall:()=>{S.notif.forEach(n=>n.r=1);commit()},
range:e=>{range=+e.dataset.v;draw()},
newreq:()=>modal(`<h2>🙏 Request help</h2><label>What do you need?</label><input class="fi" id="f1" placeholder="e.g. Groceries for 3 days"><div class="row"><div style="flex:1"><label>Category</label><select class="fi" id="f2" style="width:100%">${opts(Object.keys(CATS))}</select></div><div style="flex:1"><label>Urgency</label><select class="fi" id="f3" style="width:100%">${opts(['High','Medium','Low'])}</select></div></div><label>Location</label><select class="fi" id="f4" style="width:100%">${opts(AREAS)}</select><label>Description</label><textarea class="fi" id="f5" rows="3"></textarea><div class="row mt"><button class="btn out" data-act="closem">Cancel</button><button class="btn pri" data-act="subreq" style="flex:1;justify-content:center">Post request</button></div>`),
subreq:()=>{const t=$('#f1').value.trim();if(!t){$('#f1').style.borderColor='var(--red)';return}S.requests.unshift({id:Date.now(),title:t,cat:$('#f2').value,urg:$('#f3').value,loc:$('#f4').value,desc:$('#f5').value||'No extra details.',by:S.user.name,status:'Open'});push('Your request “'+t+'” is live. Looking for matches…');
 const m=matchesList().find(x=>x.q.title===t);if(m)push(`✨ ${m.s}% match found: ${m.r.name}`);commit();closeM();toast('Request posted ✅');if(page==='overview'||page==='requests')draw();else go('requests')},
newres:()=>modal(`<h2>💚 Offer support</h2><label>Item name</label><input class="fi" id="f1" placeholder="e.g. Winter jackets"><div class="row"><div style="flex:1"><label>Category</label><select class="fi" id="f2" style="width:100%">${opts(Object.keys(CATS))}</select></div><div style="flex:1"><label>Quantity</label><input class="fi" id="f3" type="number" min="1" value="1"></div></div><label>Location</label><select class="fi" id="f4" style="width:100%">${opts(AREAS)}</select><label>Description</label><textarea class="fi" id="f5" rows="3"></textarea><div class="row mt"><button class="btn out" data-act="closem">Cancel</button><button class="btn pri" data-act="subres" style="flex:1;justify-content:center">Publish</button></div>`),
subres:()=>{const t=$('#f1').value.trim();if(!t){$('#f1').style.borderColor='var(--red)';return}S.resources.unshift({id:Date.now(),name:t,cat:$('#f2').value,qty:Math.max(1,+$('#f3').value||1),loc:$('#f4').value,desc:$('#f5').value||'Available for pickup.',by:S.user.name});push('Your offer “'+t+'” is published.');commit();closeM();toast('Resource published 💚');if(page==='overview'||page==='offers')draw();else go('offers')},
closem:closeM,
reqd:e=>{const q=S.requests.find(x=>x.id==e.dataset.id),m=matchesList().filter(x=>x.q.id===q.id);modal(`<div class="row sp"><span class="tag">${CATS[q.cat]} ${q.cat}</span><span class="tag ${q.status}">${q.status}</span></div><h2 style="margin:12px 0;font-size:20px">${esc(q.title)}</h2><p class="mu">${esc(q.desc)}</p><div class="row mt">${av(q.by)}<div><b>${esc(q.by)}</b><div class="mu">📍 ${esc(q.loc)} · <span class="tag ${q.urg}">${q.urg}</span></div></div></div>
 <h2 class="mt" style="font-size:15px;margin-top:20px">Suggested resources</h2>${m.length?m.slice(0,2).map(x=>`<div class="item"><div class="ring" style="--p:${x.s};width:46px;height:46px"><b style="width:36px;height:36px;font-size:11px">${x.s}%</b></div><b style="flex:1">${esc(x.r.name)}</b><button class="btn pri sm" data-act="connect" data-q="${x.q.id}" data-r="${x.r.id}">Connect</button></div>`).join(''):'<p class="mu">No matches for this request yet.</p>'}<button class="btn out mt" style="width:100%;justify-content:center" data-act="closem">Close</button>`)},
connect:e=>{const q=S.requests.find(x=>x.id==e.dataset.q),r=S.resources.find(x=>x.id==e.dataset.r);if(!q||!r)return;closeM();r.qty--;q.status='In Progress';S.deals.unshift({id:Date.now(),q:q.id,r:r.id,st:1});push(`🎉 Match confirmed: ${r.by} ⇄ ${q.by}`);commit();succ(q,r)},
closes:()=>{$('#succ').classList.remove('on');go('matches')},
give:e=>{const d=S.deals.find(x=>x.id==e.dataset.id);d.st=2;push('📦 Sender marked the item as Given. Waiting for receiver review.');commit();toast('Marked as given 📦');draw()},
rate:e=>{modal(`<h2>⭐ Rate your experience</h2><p class="mu">Your review helps the sender earn rewards and builds community trust.</p><div class="stars mt" id="st" data-v="0">${[1,2,3,4,5].map(i=>`<button data-act="star" data-v="${i}">★</button>`).join('')}</div><label>Review</label><textarea class="fi" id="rt" rows="3" placeholder="How was the item and the handover?"></textarea><div class="row mt"><button class="btn out" data-act="closem">Later</button><button class="btn pri" style="flex:1;justify-content:center" data-act="subrev" data-id="${e.dataset.id}">Submit review</button></div>`)},
star:e=>{const v=+e.dataset.v;$('#st').dataset.v=v;$$('#st button').forEach((b,i)=>b.classList.toggle('on',i<v))},
subrev:e=>{const s=+$('#st').dataset.v;if(!s){toast('Please pick a star rating');return}const d=S.deals.find(x=>x.id==e.dataset.id),q=S.requests.find(x=>x.id===d.q),p=50+s*10;d.st=3;q.status='Completed';
 S.reviews.unshift({deal:d.id,s,t:$('#rt').value.trim()||'Great help, thank you!',by:q.by,p});S.pts+=p;if(!S.badges.includes('First Give'))S.badges.push('First Give');if(s===5&&!S.badges.includes('5-Star Giver'))S.badges.push('5-Star Giver');if(S.reviews.length>=3&&!S.badges.includes('Trusted Helper'))S.badges.push('Trusted Helper');
 push(`⭐ ${q.by} rated you ${s}/5. You earned +${p} reward points!`);commit();closeM();toast(`Request completed! Sender earned +${p} pts 🏆`);draw()},
redeem:e=>{const c=+e.dataset.c;if(S.pts<c){toast(`Need ${c-S.pts} more points to redeem`);return}S.pts-=c;S.redeemed.push(e.dataset.n);push('🎁 Redeemed: '+e.dataset.n);commit();toast('Reward unlocked 🎁');draw()},
joinvol:()=>{S.vol=true;S.volunteers.unshift({n:S.user.name,sk:['Community help'],av:'Flexible',loc:'RS Puram',h:0});push('You joined the Volunteer Network 🙌');commit();toast('Welcome to the volunteer team! 🙌');draw()},
msgvol:e=>toast('Thank-you sent to '+e.dataset.n+' 💚'),
savep:()=>{S.user.name=$('#sn').value||S.user.name;S.user.email=$('#se').value;commit();toast('Profile saved ✅')},
tnotif:()=>{S.notifOn=!S.notifOn;commit();draw()},
reset:()=>{DB.reset();S=DB.seed();S.user={name:'Demo User',email:'demo@careconnect.app'};commit();toast('Demo data reset');go('overview')},
logout:()=>{S.user=null;DB.save();$('#auth').classList.add('on')},
atab:e=>{$$('.tabs button').forEach(b=>b.classList.toggle('on',b===e));$('#nmw').style.display=e.dataset.v==='up'?'block':'none'},
login:()=>{const em=$('#ae').value.trim();if(!em||!$('#ap').value){toast('Enter email and password');return}const nm=$('#an').value.trim()||S.user?.name||'Demo User';S.user={name:nm,email:em};S.notifOn&&push('Signed in as '+nm);commit();$('#auth').classList.remove('on');go('overview',1);journey()}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-act],[data-go]');if(!t){if(!e.target.closest('.pop'))$$('.pop').forEach(x=>x.classList.remove('on'));if(e.target.id==='mod')closeM();return}
 if(t.dataset.go){go(t.dataset.go);journey();return}A[t.dataset.act]?.(t)});
document.addEventListener('input',e=>{const f=e.target.dataset.f;if(f){filt[f]=f==='q'?e.target.value.toLowerCase():e.target.value;const p=e.target.selectionStart;draw();const n=$(`[data-f="${f}"]`);if(f==='q'&&n){n.focus();n.setSelectionRange(p,p)}}});
$('#gs').addEventListener('input',e=>{const v=e.target.value.toLowerCase();if(!['requests','offers','volunteers'].includes(page)){if(!v)return;page='requests';nav()}filt.q=v;draw()});
nav();hdr();if(S.user){$('#auth').classList.remove('on');go('overview',1);journey()}else{$('#auth').classList.add('on');$('#root').innerHTML=''}
