// Numbers from the engine's hero classes and dice; names, lines and gear from delve/1.v1.json.
window.AP_HEROES = (() => {
  const stats = o => Object.entries(o).map(([k,n]) => ({ k, ab:k.slice(0,3).toUpperCase(), say:(n<0?'−':'+')+Math.abs(n) }));
  const skills = list => list.map(([name,n]) => ({ name, say:'+'+n+' '+n }));
  const gear = (...g) => g.map(([name,kind,does]) => ({ name, kind, does, state:'held', label:'Held' }));
  const draught = ['Healing draught','once','Heals 10'];
  const base = { threat:0, threatMax:18, carry:3, insp:false, adv:{streak:0,longest:0} };
  return [
    { ...base, name:'Halvard', cls:'Fighter', hp:24, hpMax:24, gear:gear(draught,['Guild pry bar','key','']),
      abilities:[{name:'Master stroke',of:1,left:1,ult:true,does:''}],
      fight:{defence:16,acGear:0,protection:'Plate and shield',heavy:{name:'Hew',die:'d4',modifier:3,bonus:2}},
      stats:stats({Strength:3,Dexterity:1,Constitution:2,Intelligence:0,Wisdom:0,Charisma:0}),
      skills:skills([['Athletics',5],['Perception',2],['Survival',2],['Intimidation',2]]) },
    { ...base, name:'Wren', cls:'Rogue', hp:22, hpMax:22, gear:gear(draught,['Roll of lockpicks','key','']),
      abilities:[{name:'Alley gambit',of:1,left:1,ult:true,does:''}],
      fight:{defence:14,acGear:0,protection:'Leather jerkin',heavy:{name:'Needle',die:'d4',modifier:3,bonus:4}},
      stats:stats({Strength:0,Dexterity:3,Constitution:1,Intelligence:1,Wisdom:0,Charisma:2}),
      skills:skills([['Acrobatics',5],['Sleight of Hand',5],['Stealth',5],['Investigation',3],['Perception',2],['Deception',4],['Persuasion',4]]) },
    { ...base, name:'Isolde', cls:'Fire mage', hp:20, hpMax:20, gear:gear(draught,['Book of fire cantrips','key','']),
      abilities:[{name:'Inferno',of:1,left:1,ult:true,does:''}],
      fight:{defence:12,acGear:0,protection:'No armour',heavy:{name:'Fire bolt',die:'d8',modifier:3,bonus:4}},
      stats:stats({Strength:0,Dexterity:1,Constitution:0,Intelligence:3,Wisdom:2,Charisma:0}),
      skills:skills([['Investigation',5],['Lore',5],['Insight',4],['Medicine',4]]) }
  ];
})();
