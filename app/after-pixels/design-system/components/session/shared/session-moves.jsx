import React from 'react';
import { Disclosure } from '../../surfaces/Disclosure.jsx';
import { MoveList, MoveRow } from '../../surfaces/MoveRow.jsx';
// Every move: the game's list as a MoveList, closed, below the game's own section; the same for every game.
// Moved from canon's GsMoves as it was.
export const SessionMoves = ({ s }) => (
  <section className="gs-moves">
    <Disclosure title={'Every move (' + s.lines.length + ')'}>
      <MoveList label="Every move">
        {s.lines.map((l, i) => <MoveRow key={i} label={l[0]} parts={l.slice(1)} />)}
      </MoveList>
    </Disclosure>
  </section>
);
