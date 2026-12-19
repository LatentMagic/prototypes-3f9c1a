import React from 'react';
import {Icon} from '../media/Icon.jsx';
// The game page's Streak card, as the deployed streak-card.component draws it: the streak figure, then the strip of recent editions with its legend.
const DAY_MONTH=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',timeZone:'UTC'});
const NARROW_CELLS=6;
const MARK_READ={'not-played':'not played',played:'failed',won:'completed'};
const plural=(n,word)=>n===1?word:word+'s';
const dayMonth=(iso)=>DAY_MONTH.format(new Date(iso));
// The long month's first three letters ("Sep", not "Sept").
const shortMonth=(iso)=>dayMonth(iso).split(' ')[1].slice(0,3);
// Mapping: streakCells in game-records.ts. Completed days in a row join into one bar; under 480px only the last six show.
function cellsOf(recent){
  const cut=recent.length-NARROW_CELLS;
  const won=(i)=>recent[i]?.mark==='won';
  return recent.map((e,i)=>{
    const month=shortMonth(e.day);
    const newMonth=i===0||shortMonth(recent[i-1].day)!==month;
    const early=i<cut;
    return {key:e.day,day:Number(e.day.slice(8)),early,mark:e.mark,now:!!e.now,
      joinsNext:won(i)&&won(i+1),joinsPrevious:won(i)&&won(i-1),
      month:newMonth?month:'',narrowMonth:!early&&(newMonth||i===cut)?month:''};
  });
}
export function StreakCard({streak,headingId='streak-heading',className=''}){
  const {play,unit='day',recent=[]}=streak;
  const cells=cellsOf(recent);
  const label='The last '+recent.length+' '+plural(recent.length,unit)+', oldest first: '+recent.map((e)=>dayMonth(e.day)+' '+MARK_READ[e.mark]).join(', ');
  return <section className={('mcp-card mcp-streak '+className).trim()} aria-labelledby={headingId}>
    <h2 className="mcp-streak-head" id={headingId}><span className="mcp-streak-figure">{play}</span> <span className="mcp-streak-label">{plural(play,unit)+' in a row'}</span></h2>
    <div className="mcp-streak-body">
      <div className="mcp-streak-run" role="img" aria-label={label}>
        {cells.map((c)=><span key={c.key} className={'mcp-streak-wk'+(c.early?' is-early':'')+(c.mark==='played'?' is-fail':'')+(c.joinsNext?' is-join-next':'')+(c.joinsPrevious?' is-join-prev':'')+(c.now?' is-now':'')+(c.mark==='won'?' is-on':'')}>
          <span className="mcp-streak-month"><b className="is-wide">{c.month}</b><b className="is-narrow">{c.narrowMonth}</b></span>
          <i>{c.mark==='played'&&<Icon name="close" size={14}/>}</i>
          <span className="mcp-streak-day">{c.day}</span>
        </span>)}
      </div>
      <ul className="mcp-streak-legend">
        <li><i className="is-on"></i>Completed</li>
        <li><i className="is-fail"><svg aria-hidden="true" viewBox="0 0 12 12"><path d="M0 0L12 12M12 0L0 12" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg></i>Failed</li>
        <li><i></i>Not played</li>
      </ul>
    </div>
  </section>;
}
