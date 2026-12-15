import React from 'react';
import { Icon } from '../media/Icon.jsx';
import { cbPress, cbState } from './chat-press.js';
// Buttons that go somewhere instead of playing: Show games, Back to games, Play again, Open in browser. out: leaves the chat, and says so with a second line; its icon is the item's own, else the open arrow, on the left like every button's.
export function NavButtons({items=[],stack=false,picked,pressed,onGo,label,className=''}){
  return <div className={('mcp-cb mcp-cb-nav'+(stack?' is-stack':'')+' '+className).trim()} role="group" aria-label={label||'Go to'}>
    {items.map((it,i)=>{
      const s=cbState(i,it.label,picked,pressed);
      const cls='mcp-cb-go'+(it.out?' is-out':'')+s;
      const body=<>{s===' is-picked'?<Icon name="check" size={14}/>:(it.icon||it.out)&&<Icon name={it.icon||'out'} size={16}/>}<span className="mcp-cb-go-t">{it.label}{it.out&&<small>{it.note||'Opens in your browser'}</small>}</span></>;
      if(it.href) return <a key={i} className={cls} href={it.href} target={it.out?'_blank':undefined} rel={it.out?'noopener':undefined}>{body}</a>;
      return cbPress(onGo&&(()=>onGo(it,i)),{key:i,className:cls},body);})}
  </div>;
}
