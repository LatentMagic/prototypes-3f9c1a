import React from 'react';
// One achievement as the game page's Achievements card lists it, as the deployed library-game-layout draws it: the badge, then the name, the line and the status.
// Mapping: achievement-badge.component.ts (the art) and achievementStatus in game-records.ts (the status line).
// The badge art is the deployed auto set, drawn on a 48 grid and cycled by the achievement's place in its game's order; its colours are art, not tokens.
const GROUNDS=['#1D1B3A','#421A28','#163328'];
const INKS=['#E5A63B','#328A88','#D66847','#A390B2','#4CC38A'];
const PAPER='#F2EBE0';
const TODO_STROKE='#918B80';
const circle=(cx,cy,r)=>'M'+(cx-r)+' '+cy+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z';
const rect=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'Z';
const SHAPES=[
  (ink)=>[{d:rect(10,10,20,20),ink},{d:circle(34,34,7),ink:PAPER}],
  (ink)=>[{d:'M8 40L24 10L40 40Z',ink}],
  (ink)=>[{d:circle(24,24,13),ink},{d:rect(8,38,32,4),ink:PAPER}],
  (ink)=>[5,15,25,35].map((x)=>({d:rect(x,14,6,20),ink})),
];
const DAY_MONTH=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',timeZone:'UTC'});
export function AchievementBadge({index=0,earned=false,size=40,className=''}){
  const shapes=SHAPES[index%SHAPES.length](INKS[index%INKS.length]);
  return <span className={('mcp-ach-badge'+(earned?'':' is-todo')+' '+className).trim()} style={{width:size,height:size}}>
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {earned&&<rect width="48" height="48" fill={GROUNDS[index%GROUNDS.length]}/>}
      {shapes.map((s,i)=><path key={i} d={s.d} fill={earned?s.ink:'none'} stroke={earned?undefined:TODO_STROKE} strokeWidth={earned?undefined:1.5}/>)}
    </svg>
  </span>;
}
// The status the pop-up shows; the list shows it only while the achievement is not earned.
export function achievementStatus({earnedAt=null,progress=null,target=null}){
  if(earnedAt!=null)return 'Earned '+DAY_MONTH.format(new Date(earnedAt));
  if(target==null)return 'Not earned yet';
  return Math.min(progress??0,target)+' of '+target;
}
export function Achievement({name,line,index=0,earnedAt=null,progress=null,target=null,className=''}){
  const earned=earnedAt!=null;
  return <div className={('mcp-ach '+className).trim()}>
    <AchievementBadge index={index} earned={earned}/>
    <span className="mcp-ach-text">
      <span className="mcp-ach-name">{name}</span>
      <span className="mcp-ach-line">{line}</span>
      {!earned&&<span className="mcp-ach-status">{achievementStatus({earnedAt,progress,target})}</span>}
    </span>
  </div>;
}
