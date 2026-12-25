// Mounts the design system's own ChatPicture and SpeechBubble in headless Chromium and writes their markup into ../index.html, between
// <!--mount:chat--> and <!--/mount:chat-->, so the film holds the real parts and needs no React. Run after changing a line of the chat:
//   DS=<app/after-pixels/design-system> REACT=<folder with react@18 and react-dom@18 UMD files> node build/mount.cjs
// Changed on the mounted parts: the play line's turn holds a SpeechBubble (DESIGN.md, Shapes), as in the connection videos; and "@board"
// becomes Common's own item tiles (.cm-tiles, .cm-t from the design system's common.css), which ChatPicture has no block for.
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const DS=process.env.DS||path.join(__dirname,'../../../../design-system'),RE=process.env.REACT;
const find=(d,n)=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory()){const r=find(p,n);if(r)return r;}else if(e.name===n&&(d.endsWith('umd')||!d.endsWith('cjs')))return p;}};
/* ---------- the play: an invented edition, the site's own sample thread (in-common.page.ts) ---------- */
const ITEMS=['A RIVER','A BOTTLE','A CAVE','A FACE'];
const TURNS=[
 {from:'user',text:'Play Common on After Pixels'},
 {from:'ai',tool:'Common',text:['@board1','Here’s the first of four things.']},
 {from:'user',text:'Another item'},
 {from:'ai',tool:'Common',text:['@board2','What’s the connection?']},
 {from:'user',text:'Things that hold water'},
 {from:'ai',tool:'Common',text:['@board3','“Things that hold water” wasn’t it.']},
 {from:'user',text:'Hmm, a cave. I’m stuck'},
 {from:'ai',text:['What do you call the end of a river?','The top of a bottle?','The way into a cave?']},
 {from:'user',text:'Oh. River mouth, bottle mouth, cave mouth. Things with a mouth'},
 {from:'ai',tool:'Common',text:['@board4','Correct. A river, a bottle, a cave and a face all have a mouth.']}];
(async()=>{
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:400,height:900}});
 await p.setContent('<div id="c" style="width:339px;height:391px"></div><div id="s"></div>');
 for(const f of [find(RE,'react.production.min.js'),find(RE,'react-dom.production.min.js'),path.join(DS,'_ds_bundle.js')])await p.addScriptTag({path:f});
 const html=await p.evaluate(async({TURNS,ITEMS})=>{
  const ds=window.MCPGameStoreDesignSystem_ef1abd,h=React.createElement,put=(id,el)=>ReactDOM.createRoot(document.getElementById(id)).render(el);
  put('c',h(ds.ChatPicture,{fill:true,inverted:true,start:'top',toolBy:'After Pixels',mark:'assets/img/mark.svg',label:'Common, played in a chat',turns:TURNS}));
  put('s',h(ds.SpeechBubble,null,TURNS[0].text));await new Promise(r=>setTimeout(r,900));
  const c=document.querySelector('#c .mcp-chat');c.querySelector('.mcp-chat-up')?.remove();
  const t=c.querySelector('.mcp-chat-me');t.className='say-turn';t.replaceChildren(document.querySelector('#s .mcp-say').cloneNode(true));
  c.querySelectorAll('.mcp-chat-ai p').forEach(q=>{const m=/^@board(\d)$/.exec(q.textContent);if(!m)return;
   const d=document.createElement('div');d.className='board cm-card';d.dataset.n=m[1];
   d.innerHTML='<div class="th-0"><div class="cm-tiles">'+ITEMS.map((w,i)=>`<div class="tile"><div class="cm-t is-hidden">?</div>${i<m[1]?`<div class="cm-t is-seen">${w}</div>`:''}${m[1]==='4'?`<div class="cm-row is-found"><div class="cm-t is-seen">${w}</div></div>`:''}</div>`).join('')+'</div></div>';q.replaceWith(d);});
  const last=c.querySelectorAll('.mcp-chat-me');const me=last[last.length-1];me.innerHTML=me.innerHTML.replace(/\bmouth\b/g,'<b>mouth</b>');
  return c.outerHTML;},{TURNS,ITEMS});
 await b.close();
 const f=path.join(__dirname,'../index.html');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/<!--mount:chat-->[\s\S]*?<!--\/mount:chat-->/,()=>`<!--mount:chat-->${html}<!--/mount:chat-->`));console.log('chat',html.length);
})();
