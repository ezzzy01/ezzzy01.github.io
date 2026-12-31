/* the search menu. The page loads this file the first time someone opens it. */
(()=>{
const D=document,root=new URL('../',D.currentScript.src).href,home=!!D.getElementById('scene'),LIVE='https://ezzzy01.github.io/',MAIL='idhamproaqw98@gmail.com';
const at=h=>(home?'':root+'index.html')+h,pr=p=>root+'projects/'+p+'.html';
/* name, address, a few words, what else finds it */
const G=[
['Projects',[
['Pylon AI',pr('pylon-ai'),'Answers questions from SAP','Python,SQL,SQL Server,SAP Business One,FastAPI,pandas,DuckDB,Ollama,Local AI model,AI assistant,LLM tool calling,Linux,Docker,Caddy,systemd,Tailscale,Git,Dashboard,Reports,Video'],
['Quotation & Mailer',pr('quotation-mailer'),'Writes and sends SAP quotations','Python,SQL,SQL Server,SAP Business One,Tkinter,Word,Excel,Outlook,Email,PyInstaller,Desktop app'],
['ClientConnect CRM',pr('clientconnect-crm'),'Customers and helpdesk','PHP,Laravel,MySQL,SQL,JavaScript,Tailwind CSS,Alpine.js,Chart.js,Docker,Ollama,Local AI model,AI assistant,Git,Tickets'],
['Darnoc IT',pr('darnoc-it'),'An online computer store','PHP,MySQL,SQL,JavaScript,Chart.js,Git,E-commerce,PC builder,Final year project'],
['Riing Catering',pr('riing-catering'),'A catering website','PHP,MySQL,SQL,HTML,CSS,Apache,Group project'],
['Zen Birthday',pr('zen-birthday'),'A hall booking app','Flutter,Dart,Android,iOS,Mobile app,Phone app'],
['Gaji Survivor',pr('gaji-survivor'),'An action game about one salary and 30 days','JavaScript,HTML,CSS,Canvas,Game,Budget,Money,Malaysia'],
['Build my PC',root+'pc/index.html','Put the parts in and press power','Computer,Hardware,Workbench']]],
['On the home page',[
['All projects',at('#projects'),'','Work'],
['Safety rules',at('#rules'),'What Pylon AI may and may not do','Security,Read-only,Roles,Sign-in'],
['See it find an answer',at('#search'),'A question, followed into SAP','Search,Question,Animation,Suppliers'],
['Pylon AI in figures',at('#figures'),'','Numbers,Statistics,Tools,Tables'],
['Work and studies',at('#experience'),'','Experience,Education,Job,Internship,TFP Digital,Q At Work,Talend,Tableau,Snowflake,UiPath,UniKL MIIT,MSU,Degree,Diploma,University'],
['Skills',at('#skills'),'','Java,Redshift,Prompt design,Languages'],
['Contact',at('#contact'),'','Hire,Message']]],
['Try it yourself',[
['Pylon AI as a guest','https://archlinux.taila38d1a.ts.net:8443/portal/guest','Opens the live app','Demo,Ask the AI'],
['ClientConnect CRM, live','https://archlinux.taila38d1a.ts.net:10000/','Opens the live app','Demo'],
['Darnoc IT store',LIVE+'darnoc/demo/','Opens the demo','Demo,Shop'],
['Riing Catering site',LIVE+'riing/demo/','Opens the demo','Demo,Menu'],
['Gaji Survivor game',LIVE+'gaji-survivor/','Opens the game','Demo,Play,Game']]],
['Get in touch',[
['Email me','mailto:'+MAIL,'','Contact,Mail,Message,Hire'],
['Copy my email address',0,'','Contact,Mail'],
['Résumé (PDF)',LIVE+'assets/Resume_Idham_Hakim.pdf','','CV,Curriculum vitae,Download,Hire'],
['LinkedIn','https://www.linkedin.com/in/idham-hakim-29b676270','','Contact,Profile'],
['GitHub','https://github.com/ezzzy01','','Code,Profile,Repositories']]]];
const st=D.createElement('style');st.textContent=`
dialog.fm{border:0;margin:0 0 auto;padding:0;width:100%;max-width:none;height:fit-content;max-height:100vh;max-height:100dvh;background:var(--deep,#17191b);color:var(--on,#efe6dc);overflow:auto;overscroll-behavior:contain;cursor:auto}
dialog.fm[open]{display:block}dialog.fm::backdrop{background:color-mix(in srgb,var(--deep,#17191b) 55%,transparent)}
.fm>div{max-width:1720px;margin-inline:auto;padding:clamp(14px,2.2vw,30px) clamp(20px,4.4vw,80px) clamp(34px,4.4vw,72px)}
.fm header{display:flex;align-items:center;gap:20px;position:sticky;top:0;z-index:1;background:var(--deep,#17191b);border-bottom:1px solid color-mix(in srgb,var(--on,#efe6dc) 32%,var(--deep,#17191b));padding-top:4px}.fm header:focus-within{border-color:var(--hot,#d9935f)}
.fm button,.fm input,.fm a{font:inherit;color:inherit;background:none;border:0;border-radius:0;text-decoration:none;letter-spacing:inherit}.fm button{cursor:pointer}
.fm input{order:-1;flex:1;padding:8px 0 14px;font-size:clamp(24px,4.4vw,62px);line-height:1.2;font-weight:280;outline:0;-webkit-appearance:none;appearance:none}.fm input::placeholder{color:color-mix(in srgb,var(--on,#efe6dc) 66%,var(--deep,#17191b));opacity:1}
.fm .x{min-height:44px;padding:0;font-size:calc(19px*var(--t,1));font-weight:460}.fm .x:hover{text-decoration:underline}
.fm .l{display:grid;grid-template-columns:repeat(4,minmax(max-content,1fr));gap:34px 40px;padding-top:clamp(26px,3vw,48px)}
.fm h2{font-size:calc(18px*var(--t,1));line-height:1.4;font-weight:430;color:var(--dsoft,#c2b09f);margin:0 0 8px;letter-spacing:0}
.fm [role=option]{display:flex;align-items:baseline;gap:6px 26px;min-height:44px;padding:7px 0;width:100%;text-align:left;font-size:calc(23px*var(--t,1));line-height:1.3;font-weight:340;cursor:pointer;scroll-margin:110px 0 20px}
.fm [role=option] b{font-weight:inherit;transition:transform .35s cubic-bezier(.2,.7,.1,1)}.fm [role=option] small{font-size:calc(18px*var(--t,1));font-weight:420;color:var(--dsoft,#c2b09f)}
.fm [aria-selected=true],.fm [role=option]:hover{color:var(--hot,#d9935f)}.fm [aria-selected=true] b{transform:translateX(12px)}
.fm .q{display:block}.fm .q [role=option]{font-size:clamp(23px,2.2vw,31px);border-bottom:1px solid var(--dline,#3d3a37);padding-block:11px;justify-content:space-between}.fm .q small{text-align:right}
.fm .n{font-size:calc(21px*var(--t,1));color:var(--dsoft,#c2b09f);padding-bottom:12px}.fm .s{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media (max-width:1099px){.fm .l{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:599px){.fm .l{grid-template-columns:minmax(0,1fr);gap:28px}}
@media (prefers-reduced-motion:no-preference){dialog.fm[open]{animation:fm .55s cubic-bezier(.2,.7,.1,1)}dialog.fm[open]::backdrop{animation:fb .4s}@keyframes fm{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}@keyframes fb{from{opacity:0}}}`;
D.head.append(st);
const el=(t,p={},...k)=>{const e=Object.assign(D.createElement(t),p);e.append(...k);return e},at2=(e,a)=>{for(const k in a)e.setAttribute(k,a[k]);return e};
const flat=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const x=el('button',{type:'button',className:'x',textContent:'Close'}),q=at2(el('input',{type:'text',placeholder:'Find a project or skill',autocomplete:'off',spellcheck:false,enterKeyHint:'go'}),{role:'combobox','aria-expanded':'true','aria-controls':'fml','aria-autocomplete':'list','aria-label':'Find a project, a skill or a section'}),
l=at2(el('div',{id:'fml',className:'l'}),{role:'listbox','aria-label':'Places to go'}),say=at2(el('p',{className:'s'}),{'aria-live':'polite'}),d=at2(el('dialog',{className:'fm'},el('div',{},el('header',{},x,q),l,say)),{'aria-label':'Search'});
D.body.append(d);
let O=[],k=-1;
const opt=(i,n)=>{const e=at2(el(i[1]===0?'button':'a',{},el('b',{textContent:i[0]})),{role:'option',tabindex:-1,'aria-selected':'false',id:'fm'+O.length});
if(i[1]===0){e.type='button';e.onclick=async()=>{const b=e.firstChild;try{await navigator.clipboard.writeText(MAIL);b.textContent='Copied'}catch{b.textContent=MAIL}say.textContent=b.textContent}}
else{e.href=i[1];if(/^https/.test(i[1])&&!i[1].startsWith(root)||/demo\/$|\.pdf$/.test(i[1])){e.target='_blank';e.rel='noopener'}e.onclick=()=>d.close()}
if(n)e.append(el('small',{textContent:n}));O.push(e);return e};
const pick=(n,see=1)=>{O[k]&&O[k].setAttribute('aria-selected','false');k=n;const e=O[k];if(e){e.setAttribute('aria-selected','true');q.setAttribute('aria-activedescendant',e.id);see&&e.scrollIntoView({block:'nearest'})}else q.removeAttribute('aria-activedescendant')};
const draw=()=>{const s=flat(q.value);O=[];k=-1;l.className=s?'l q':'l';
if(!s){l.replaceChildren(...G.map(([h,I],n)=>at2(el('div',{},el('h2',{id:'fmh'+n,textContent:h}),...I.map(i=>opt(i))),{role:'group','aria-labelledby':'fmh'+n})));say.textContent='';pick(-1);return}
const R=[];G.forEach(([h,I],n)=>I.forEach(i=>{const t=flat(i[0]),w=i[3].split(',').find(a=>flat(a)===s)||i[3].split(',').find(a=>flat(a).startsWith(s))||i[3].split(',').find(a=>flat(a).split(/[ -]/).some(y=>y.startsWith(s)));
const v=t.startsWith(s)?0:t.split(/[ (]/).some(y=>y.startsWith(s))?1:w&&flat(w)===s?2:w?3:s.length>2&&t.includes(s)?4:s.length>2&&flat(i[2]).includes(s)?5:9;
if(v<9)R.push([v,R.length,i,(v===2||v===3)?w:i[2]||h])}));
R.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
if(R.length)l.replaceChildren(...R.map(r=>opt(r[2],r[3])));
else l.replaceChildren(el('p',{className:'n',textContent:'Nothing here matches that. You can ask me instead.'}),opt(['Email me about it','mailto:'+MAIL+'?subject='+encodeURIComponent(q.value.trim())]));
say.textContent=R.length?R.length+(R.length>1?' results':' result'):'Nothing matches';d.scrollTop=0;pick(0,0)};
q.oninput=draw;x.onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
d.onkeydown=e=>{const n=O.length;if(e.key==='ArrowDown')pick((k+1)%n);else if(e.key==='ArrowUp')pick((k<1?n:k)-1);else if(e.key==='Enter'&&e.target===q){if(O[k])O[k].click()}else return;e.preventDefault()};
window.siteMenu=()=>{if(d.open)return d.close();q.value='';draw();d.showModal();d.scrollTop=0;matchMedia('(pointer:coarse)').matches||q.focus()};
})();
