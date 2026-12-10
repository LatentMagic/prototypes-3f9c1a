import React from 'react';
import { StatusTag } from './StatusTag.jsx';
import { DelveDie, DelveUseDie } from '../delve/DelveDie.jsx';
import { DelveFoeDie } from '../delve/DelveFoeDie.jsx';
const KIND={hit:'strong',weak:'weak',miss:'miss'};
const WORD={hit:'Hit',weak:'Weak hit',miss:'Miss',use:'Used'};
const FOE_WORD={hit:'You’re hit',miss:'They miss'};
// The tag reads from the player's side: a foe's hit is bad news, a foe's miss good.
const TONE={hit:'won',weak:'warn',miss:'lost',use:'idle'};
const FOE_TONE={hit:'lost',miss:'won'};
// Sized so the die's number and the boxed total share one face and size.
const DIE=34;
const FOE=Math.round(DIE*40/46);
// The die, bonus, total and target stay together on one line, so a narrow chat wraps only after the label.
export function RollLine({label,die='d20',roll,other,mod=0,total,target,result='hit',by='you',outcome,className=''}){
  const foe=by==='foe';
  const use=result==='use';
  const sum=total??(roll+mod);
  const text=outcome||(foe?FOE_WORD[result]:WORD[result])||'';
  const say=use?(label?label+': ':'')+text+'.'
    :(label?label+': ':'')+(foe?'The foe rolled ':'')+die+(foe?' ':' rolled ')+roll+(other!=null?' and '+other+' with advantage':'')+(mod?(mod>0?' plus ':' minus ')+Math.abs(mod):'')+', '+sum+(target!=null?' against '+target:'')+'. '+text+'.';
  const nat20=die==='d20'&&roll===20;
  const nat1=die==='d20'&&roll===1;
  const face=use?<DelveUseDie size={DIE}/>
    :foe?<DelveFoeDie value={roll} other={other} hit={result==='hit'} size={FOE} className={nat1?'is-nat1':''}/>
    :<DelveDie kind={KIND[result]||'miss'} value={roll} other={other} behind={other!=null} crit={nat20&&result==='hit'} fumble={nat1} size={DIE} num={13}/>;
  return <p className={('mcp-cb mcp-cb-roll '+(foe?'is-foe ':'')+className).trim()}>
    <span className="mcp-cb-sr">{say}</span>
    <span className="mcp-cb-roll-in" aria-hidden="true">{label&&<b>{label}</b>}<span className="mcp-cb-roll-eq"><span className="mcp-cb-roll-die">{face}</span>{!use&&mod!==0&&<span>{mod>0?'+ '+mod:'− '+Math.abs(mod)}</span>}{!use&&<span className="mcp-cb-roll-sum">= <b>{sum}</b></span>}{!use&&target!=null&&<span className="mcp-cb-roll-vs">vs {target}</span>}</span></span>
    <StatusTag tone={(foe?FOE_TONE[result]:TONE[result])||'idle'} className="mcp-cb-roll-out">{text}</StatusTag>
  </p>;
}
