import React from 'react';
import { Icon } from '../media/Icon.jsx';
import { StatRow } from './StatRow.jsx';
import { FactRows } from './FactRows.jsx';
import { cbPress, cbState } from './chat-press.js';
// A game's turn as one fenced unit you could screenshot: a kind line (Common's "Thread 1 of 3"), counters, the items shown so far, then the moves.
// Common draws it: its items are the clues revealed, its moves are Next clue and Pass. Moves sit side by side, the main one first in ink; a lone move takes the full width.
export function PlayCard({kind,stats=[],items=[],actions=[],picked,pressed,onChoose,label,className=''}){
  const live=onChoose&&picked==null;
  return <div className={('mcp-cb mcp-cb-fence mcp-cb-card mcp-cb-play '+className).trim()} role="group" aria-label={label||kind||'Turn'}>
    {kind&&<p className="mcp-cb-kind">{kind}</p>}
    {stats.length>0&&<StatRow items={stats}/>}
    {items.length>0&&<FactRows items={items} plain/>}
    {actions.length>0&&<div className="mcp-cb-play-moves" role="group" aria-label="Moves">
      {actions.map((it,i)=>{const t=it.label,s=cbState(i,t,picked,pressed),p=s===' is-picked';
        return cbPress(live&&(()=>onChoose(t,i)),{key:i,className:'mcp-cb-choice'+(it.main?' is-main':'')+s,'aria-pressed':p},<>{p&&<Icon name="check" size={14}/>}{t}</>);})}
    </div>}
  </div>;
}
