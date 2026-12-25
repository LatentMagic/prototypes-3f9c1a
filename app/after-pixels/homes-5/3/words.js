/* The passage, written once and read at five lengths: 0 almost nothing, 1 how it opens, 4 everything.
   [n words]    arrive at length n and stay.      [n-m words]  are there from n to m, then make way.
   [!n words]   arrive the moment the pull starts, for a comma or a small letter taking another's place.
   |  a line break in a narrow column       \  a line break in a wider one       /  a line break in both
   *words*  come back in colour     @id@  a game you can put into the passage     {words}  what you type to start
   ~words~  a link to the Pass      <>  the small grip on the player's line, there only until it is first pulled
   Longer lengths only ever add words between the ones already there, so no line you have read is re-set. */
const NAMES = { delve: 'Delve', guess: 'Guess', accuse: 'Accuse', where: 'Where', salvage: 'Salvage', chain: 'Chain', common: 'Common' };

const GAMES = {
  /* The longest move and answer are a real play, try-12 of 24 December: Halvard rolled a 3 against 10. The shorter ones are cut from it. */
  delve: {
    set: '[1 Say this in @delve@, a weekly adventure][1-1 :][!2 , ]/[2 as Halvard, a fighter in full plate][2-2 :][!3 , ]/[3 eyeing a pot of salve in a sea wall:]',
    move: '[2 “I pull off one gauntlet ]|[3 with my teeth ]\\[0-1 “R][!2 and r][0 each in][0-0 .”][1 to the crack]|[1  for the ][2 salve ][1 pot][1-2 .”][!3 ”][1-1 <>]',
    reply: '[2 You tug your *gauntlet* off ]|[3 *with your teeth* ]/[1-1 You ][!2 and ][1 slide your ][2 bare ][1 fingers ]|[1 into the *crack* ]\\[1 after the *pot*. ]|[1 You find a ][0-0 C][!1 c][0 rab][1  instead][0 .]/[3 It does not let go quickly][3-3 .][!4 , ]/[4 and by the time it does, ]|[4 your hand has paid ]/[4 for the introduction.]',
    note: ['Cut down by us from a real play.', 'From a real play, word for word.'],
    rule: '[3 You can say anything][3-3 .][!4 , ]|[4 and it can say no.]/[3 The die made it a crab][3-3 .][!4 , rolling 3 ]/[4 when you needed 10.]/[3 Your words made it this crab.]',
  },
  /* The puzzles are made up, as in homes-4/4, so nothing here gives away a real one. */
  guess: {
    set: '[1 Say this in @guess@, a word to find][1-1 :][!2 , ]/[2 a new one every day][2-2 :][!3 , ]/[3 five letters long, with six guesses:]',
    move: '[3 “I want an A in the middle, ]|[3 so ][0-2 “C][!3 c][0 rane][0-1 .”][!2 , ][1-1 <>]/[2 though I don’t trust the N][2-3 .”][!4 , ]|[4 and the E looks shifty.”]',
    reply: '[0 Close.][1  *C* and *A* are in place][1-2 .][!3 , ]/[3 the A *in the middle*, as you wanted.]/[2 You were right about *the N*.]/[4 And *the E*. Neither is in it.]/[4 The R is, further along. ]|[4 Where could it go?]',
    note: ['We made this puzzle up.', 'We made this puzzle up.'],
  },
  accuse: {
    set: '[1 Say this in @accuse@, a murder to solve][1-1 :][!2 , ]/[2 a new one every day][2-2 :][!3 , ]/[3 with a dead ringmaster, ]|[3 four suspects ]\\[3 and one accusation:]',
    move: '[0-0 “][!1 “It was ][0 Ivan][0 .][0-1 ”][1-1 <>][2  It’s always ]|[2 the strongman.][2-2 ”]\\[3  And look ]|[3 at that moustache.”]',
    reply: '[2 You only get one accusation, ]/[3 and *a moustache* isn’t evidence, ]/[4 even on *a strongman*, ]/[2 so I’ll check before I send it. ]/[1 *Ivan*, ][0-0 W][!1 w][0 ith what][1 , and where][0 ?]',
    note: ['We made this puzzle up.', 'We made this puzzle up.'],
  },
  where: {
    set: '[1 Say this in @where@, a country to find][1-1 :][!2 , ]/[2 a new one every day][2-2 :][!3 , ]/[3 where every wrong guess ]/[3 tells you how far off you are:]',
    move: '[2 “It touches Germany, ]|[3 and it’s close to France, ]/[2 so ][1-1 “I][!2 i][1 s it ][0-0 “][0 Austria?”][1-1 <>]',
    reply: '[1 *Austria* it is. ]|[0 Found][1 , in four guesses out of six][0 .]/[2 It does *touch Germany*][2-2 .][!3 , ]|[3 and *France* is 140 km off.]/[4 Austria sits in the Alps, ]|[4 and Vienna is its capital.]',
    note: ['We made this puzzle up.', 'We made this puzzle up.'],
  },
  salvage: {
    set: '[1 Say this in @salvage@, a sea to search][1-1 :][!2 , ]/[2 a new one every day][2-2 :][!3 , ]/[3 with five wrecks on the bottom ]/[3 and twenty dives to find them:]',
    move: '[2 “Column F has three wreck squares, ]/[3 and row 7 has one, ]|[2 so ][1-1 “D][!2 d][1 ive ][0-0 “][0 F7][0 .”][1-1 <>]',
    reply: '[1 *F7* is a ][0-0 H][!1 h][0 it][1 , with 19 dives left][0 .]/[3 That was *row 7’s only one*.]/[2 There’s more of *column F* ]|[2 still to find][2-3 .][!4 , ]|[4 so where next?]',
    note: ['We made this puzzle up.', 'We made this puzzle up.'],
  },
  chain: {
    set: '[1 Say this in @chain@, a row of words][1-1 :][!2 , ]/[2 a new one every day][2-2 :][!3 , ]/[3 each one joined to the next, ]/[3 with a gap from WORD to BACK:]',
    move: '[1 “Is it ][0-0 “P][!1 p][0 aper][0-1 ?”][1-1 <>][!2 , ]|[2 as in paperback][2-2 ?”][!3 , ]/[3 or is wordpaper not a thing?”]',
    reply: '[2 *Paperback* is a word, ]/[2 but ][1-1 *P*][!2 *p*][1 *aper* is ][0-0 N][!1 n][0 ot today][1 ’s link][0 .]/[3 *Wordpaper* is not a thing.]/[4 A miss earns you a letter, ]/[4 so now you know it starts PL.]',
    note: ['We made this puzzle up.', 'We made this puzzle up.'],
  },
  common: {
    set: '[1 Say this in @common@, a link to spot][1-1 :][!2 , ]/[2 a new one every day][2-2 :][!3 , ]/[3 with three of the four things showing:]',
    move: '[2 “A laptop, a door and a clam? ]/[3 They’re not all furniture. ]|[1-1 “I][!2 I][1 ’ve got ][0-0 “N][!1 n][0 othing.”][1-1 <>]',
    reply: '[1 *Nothing* ][0-0 Y][!1 y][0 et][1  is fine][0 .]/[3 True, *a clam* isn’t *furniture*. ]/[2 Take *the door*. What can it do ]/[2 that a wall can’t?]/[4 And can *a laptop* do it too?]',
    note: ['We made this puzzle up.', 'We made this puzzle up.'],
  },
};

const PUZZLE_RULE = '[3 You can think out loud][3-3 .][!4 , ]|[4 get it wrong ]\\[4 or say you’re stuck.]/[3 Your AI isn’t told the answer, ]/[3 so it can’t let it slip.]';
const PRICE = '[1 £3 a month][1-2 .][!3  ][3 or £30 a year, ]/[3 and you get it all back ]/[3 if you ask within 30 days.]';

/* What is free, what the others are and what it costs, said from the side of the game that is in the passage. */
const OTHERS = {
  where: '[1 So do three more. @salvage@ hides ]/[1 wrecks, @chain@ links words ]/[1 and @common@ links things.]',
  salvage: '[1 So do three more. @where@ hides ]/[1 a country, @chain@ links words ]/[1 and @common@ links things.]',
  chain: '[1 So do three more. @where@ hides ]/[1 a country, @salvage@ hides wrecks ]/[1 and @common@ links things.]',
  common: '[1 So do three more. @where@ hides ]/[1 a country, @salvage@ hides wrecks ]/[1 and @chain@ links words.]',
};
const PASS = '[1 @where@ hides a country, @salvage@ hides ]/[1 wrecks, @chain@ links words and @common@ ]/[1 links things. They come with ~the Pass~, ]/[2 which adds a new Delve every week, ]/[1 for ]' + PRICE + '/[2 Escape is coming soon.]';
const money = (id) => {
  if (id === 'delve') return ['[1 Your first @delve@ is free][1-1 . ][!2 , ]/[2 all of The Griffin’s Roost. ]/[1 So are @guess@, a hidden word, ]/[1 and @accuse@, a murder, every day.]', PASS];
  if (id === 'guess') return ['[1 @guess@ is free every day][1-1 . ][!2 , ]/[2 with no trial to run out. ]/[1 So is @accuse@, a murder to solve. ]/[1 Your first @delve@, an adventure, is too.]', PASS];
  if (id === 'accuse') return ['[1 @accuse@ is free every day][1-1 . ][!2 , ]/[2 with no trial to run out. ]/[1 So is @guess@, a hidden word. ]/[1 Your first @delve@, an adventure, is too.]', PASS];
  return [`[1 @${id}@ comes with ~the Pass~, ]/[1 for ]${PRICE}/${OTHERS[id]}/[2 The Pass adds a new Delve weekly. ]/[2 Escape is coming soon.]`,
    '[1 @guess@, a hidden word, and @accuse@, ]/[1 a murder, are free every day. ]/[1 So is your first @delve@, an adventure][1-1 .][!2 , ]/[2 all of The Griffin’s Roost.]'];
};

/* col: on a wide screen the exchange stands on the left and the facts on the right, under the first line. */
export const passage = (id) => {
  const g = GAMES[id], [m1, m2] = money(id);
  return [
    { c: 'open', col: 'top', g: 0, s: '[0 After Pixels is games you play ]|[0 by talking][0-0 .][1  to ChatGPT, Claude or Muse][1-1 .][!2 , ]/[2 in the chat you already use][2-2 .][!3 , ]|[3 where nobody else is watching ]/[3 and you can be as daft as you like.]' },
    { c: 'set', col: 'left', g: .46, s: g.set },
    { c: 'move', col: 'left', g: .12, s: g.move },
    { c: 'says', col: 'left', g: .12, s: '[1 and the game says]' },
    { c: 'reply', col: 'left', g: .12, s: g.reply, late: .16 },
    { c: 'note', col: 'left', g: .2, note: g.note },
    { c: 'rule', col: 'left', g: .46, s: g.rule || PUZZLE_RULE },
    { c: 'money', col: 'right', g: .46, s: m1 },
    { c: 'money', col: 'right', g: id === 'delve' || id === 'guess' || id === 'accuse' ? .2 : .46, s: m2 },
    { c: 'start', col: 'right', g: .46, s: `[1 To start, add After Pixels to your ]/[1 chat, make a free account and type]/[1 {Play ${NAMES[id]} on After Pixels}]` },
    { c: 'end', col: 'right', g: .46, s: '[4 Playing counts towards your own ]/[4 AI plan. We never charge for that.]/[4 Leave the Pass whenever you like, ]/[4 and the free ones stay free. ]/[4 That’s everything. Your move.]' },
  ];
};
export { NAMES };
