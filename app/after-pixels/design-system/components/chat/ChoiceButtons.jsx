import React from 'react';
import { Icon } from '../media/Icon.jsx';
import { cbPress, cbState } from './chat-press.js';
// Moves offered at the foot of an AI turn. Each sends the move it names. Once one is taken (picked), it shows pressed and the rest are spent.
export function ChoiceButtons({items=[],picked,pressed,onChoose,label,className=''}){
  const done=picked!=null;
  return <div className={('mcp-cb mcp-cb-choices '+className).trim()} role="group" aria-label={label||'Moves'}>
    {items.map((it,i)=>{const t=typeof it==='string'?it:it.label;const s=cbState(i,t,picked,pressed),p=s===' is-picked';
      return cbPress(onChoose&&!done&&(()=>onChoose(t,i)),{key:i,className:'mcp-cb-choice'+s,'aria-pressed':p},<>{p&&<Icon name="check" size={14}/>}{t}</>);})}
  </div>;
}
