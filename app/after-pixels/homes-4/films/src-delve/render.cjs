// Renders the film. Usage: node render.cjs <out.mp4> <still.jpg>   |   node render.cjs --at 1,5.5,9 <folder>  (a few frames, to look at)
// Needs Playwright with Chromium, and ffmpeg. The encode is the connection videos' own (build/render.sh), so the colours match theirs.
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),path=require('path'),fs=require('fs');
const FPS=30,FF=process.env.FFMPEG||'ffmpeg';
(async()=>{
 const b=await chromium.launch({args:['--allow-file-access-from-files','--force-color-profile=srgb']}),pg=await b.newPage({viewport:{width:1080,height:1350}});
 pg.on('pageerror',e=>{console.error(String(e));process.exit(1)});
 await pg.goto('file://'+path.join(__dirname,'index.html')+'#render');await pg.evaluate(()=>window.ready);
 const shot=async(t,o={})=>{await pg.evaluate(t=>window.seek(t),t);return pg.screenshot({type:'png',...o})};
 if(process.argv[2]==='--at'){fs.mkdirSync(process.argv[4],{recursive:true});for(const t of process.argv[3].split(','))fs.writeFileSync(path.join(process.argv[4],`f${(+t).toFixed(2).padStart(5,'0')}.png`),await shot(+t));await b.close();return}
 const [mp4,still]=process.argv.slice(2),N=Math.round(await pg.evaluate(()=>window.DURATION)*FPS);
 const ff=spawn(FF,['-v','error','-y','-f','image2pipe','-framerate',FPS,'-c:v','png','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p','-c:v','libx264','-preset','slow','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-movflags','+faststart','-an',mp4],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<N;i++){const f=await shot(i/FPS);if(!ff.stdin.write(f))await new Promise(r=>ff.stdin.once('drain',r));if(i%150===0)console.log(i+'/'+N)}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));
 if(still)await pg.evaluate(()=>window.still()),await pg.screenshot({type:'jpeg',quality:90,path:still});
 await b.close();
})();
