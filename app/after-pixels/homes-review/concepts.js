// What there is to review, in the order the arrows go. `look` is the one thing to do on the page.
const H4 = 'homes-4/', H5 = 'homes-5/';
const CONCEPTS = [
  { group: 'Three odd ones', about: 'New, rough and for fun. As far from a normal homepage as I could get.', items: [] },
  { group: 'The board', about: 'From before the text was cut to the versions with magic.', items: [
    { id: 'board', name: 'The board', kind: 'Before the cut', at: H4 + '1/index.html', shot: '1-p', look: 'Scroll, then open a few of the pieces.' },
    { id: 'board-less', name: 'The board', kind: 'Less text', at: H4 + '1-alt/index.html', shot: '1-alt', look: 'Which words from before the cut do you miss?' },
    { id: 'board-magic-1', name: 'It kept your place', kind: 'Magic 1', at: H4 + '1-magic-1/index.html', shot: '1-magic-1', look: 'Read the crab line, scroll slowly, and watch the small Delve picture under Guess.' },
    { id: 'board-magic-2', name: 'Second thoughts', kind: 'Magic 2', at: H4 + '1-magic-2/index.html', shot: '1-magic-2', look: 'Wait about ten seconds without touching. Then tap inside the chat.' },
    { id: 'board-magic-3', name: 'The whole table', kind: 'Magic 3', at: H4 + '1-magic-3/index.html', shot: '1-magic-3', look: 'Push up slowly for half a screen and let go. Then wait ten seconds.' }] },
  { group: 'The shop', about: 'Pick a game and watch what you would say to it.', items: [
    { id: 'shop', name: 'The shop', kind: 'Before the cut', at: H4 + '2/index.html', shot: '2-p', look: 'Press three or four games, then scroll.' },
    { id: 'shop-less', name: 'The shop', kind: 'Less text', at: H4 + '2-alt/index.html', shot: '2-alt', look: 'Which words from before the cut do you miss?' },
    { id: 'shop-magic-1', name: 'Your words catch fire', kind: 'Magic 1', at: H4 + '2-magic-1/index.html', shot: '2-magic-1', look: 'Wait three seconds. Then scroll slowly to “Games that talk back”.' },
    { id: 'shop-magic-2', name: 'The cover becomes the play', kind: 'Magic 2', at: H4 + '2-magic-2/index.html', shot: '2-magic-2', look: 'Tap Common, then Accuse, Salvage and Chain.' },
    { id: 'shop-magic-3', name: 'Name any country', kind: 'Magic 3', at: H4 + '2-magic-3/index.html', shot: '2-magic-3', look: 'Type a country and press “How far?”. Keep going until you find it.' }] },
  { group: 'One play, followed', about: 'One play of The Griffin’s Roost, all the way down.', items: [
    { id: 'play', name: 'One play, followed', kind: 'Before the cut', at: H4 + '5/index.html', shot: '5-p', look: 'Scroll through the whole play.' },
    { id: 'play-less', name: 'One play, followed', kind: 'Less text', at: H4 + '5-alt/index.html', shot: '5-alt', look: 'Which words from before the cut do you miss?' },
    { id: 'play-magic-1', name: 'The sail on the line', kind: 'Magic 1', at: H4 + '5-magic-1/index.html', shot: '5-magic-1', look: 'Wait two seconds, flick, then stop at the griffin for six seconds.' },
    { id: 'play-magic-2', name: 'The sea holds its breath', kind: 'Magic 2', at: H4 + '5-magic-2/index.html', shot: '5-magic-2', look: 'Wait three seconds, scroll half a screen, then stop for ten seconds.' },
    { id: 'play-magic-3', name: 'The sentence builds the keep', kind: 'Magic 3', at: H4 + '5-magic-3/index.html', shot: '5-magic-3', look: 'Scroll past the games to “Your AI tells the story” and stop at the sea.' }] },
  { group: 'The other three', about: 'From the same six as the board, the shop and one play.', items: [
    { id: 'doors', name: 'Every game is a front door', kind: 'Before the cut', at: H4 + '3/index.html', shot: '3-p', look: 'Swap between the games at the top.' },
    { id: 'lines', name: 'Things you could say', kind: 'Before the cut', at: H4 + '4/index.html', shot: '4-p', look: 'Press a few lines. This one has the tinted words you liked.' },
    { id: 'days', name: 'Yesterday, today, next', kind: 'Before the cut', at: H4 + '6/index.html', shot: '6-p', look: 'Scroll from today to what comes next.' }] },
  { group: 'The two films', about: 'Rough, silent first cuts.', items: [
    { id: 'film-delve', name: 'Delve film', kind: 'Rough cut', at: H4 + 'films/watch-delve.html', shot: '../films/delve-still', look: 'Press Mark at the moment you mean. The film stops there.' },
    { id: 'film-common', name: 'Common film', kind: 'Rough cut', at: H4 + 'films/watch-common.html', shot: '../films/common-still', look: 'Press Mark at the moment you mean. The film stops there.' }] },
];
