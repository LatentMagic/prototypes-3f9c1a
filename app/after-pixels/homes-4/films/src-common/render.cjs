// Draws index.html frame by frame and encodes it. Usage: node render.cjs <out.mp4> <still.jpg>   or, for a look: node render.cjs --at 1.5,4,9 <dir>
// Needs Playwright with Chromium, and ffmpeg. Frames go to a temporary folder and are removed.
const {chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const STILL=23.5;
(async()=>{
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1350}});
 p.on('pageerror',e=>{console.error(e);process.exitCode=1;});
 await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>window.ready);
 const shot=async(t,f)=>{await p.evaluate(t=>window.seek(t),t);await p.screenshot({path:f});};
 const a=process.argv.slice(2);
 if(a[0]==='--at'){fs.mkdirSync(a[2],{recursive:true});for(const t of a[1].split(','))await shot(+t,path.join(a[2],`t${String((+t).toFixed(2)).padStart(5,'0')}.png`));console.log(JSON.stringify(await p.evaluate(()=>window.__edit)));await b.close();return;}
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'common-')),[D,F]=await p.evaluate(()=>[window.DURATION,window.FPS]),N=Math.round(D*F);
 for(let i=0;i<N;i++)await shot(i/F,path.join(tmp,`f${String(i).padStart(5,'0')}.png`));
 await b.close();
 execFileSync('ffmpeg',['-v','error','-y','-framerate',F,'-i',tmp+'/f%05d.png','-vf','scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p','-c:v','libx264','-preset','slow','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-movflags','+faststart','-an',a[0]]);
 if(a[1])execFileSync('ffmpeg',['-v','error','-y','-i',`${tmp}/f${String(STILL*F).padStart(5,'0')}.png`,'-q:v','3',a[1]]);
 fs.rmSync(tmp,{recursive:true});console.log(N,'frames');
})();
