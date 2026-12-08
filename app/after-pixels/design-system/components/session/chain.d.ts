/** One word of the chain as the board reads it: its place, the word, its state (an end, found, given away or still hidden) and how many letters show. */
export interface ChainWord{i:number;word:string;state:'end'|'found'|'given'|'hidden';shown:number}
/** One guess, in order: its number and what it was (right, wrong, a near miss or the guess that gave the word away). */
export interface ChainGuess{n:number;res:'right'|'wrong'|'near'|'given'}
/** Chain's play, from ChainSession.read(s): each word, each guess, the result statement and the most tiles any row shows. */
export interface ChainPlay{w:ChainWord[];g:ChainGuess[];r:{tone:'ok'|'bad'|'live';word:string};long:number}
/** A Chain session: the play it replays (the line of words and each guess with the index of the word it was for; a third value marks a near miss), its record's lines, and whether it is in progress. */
export interface ChainSessionData{
  play?:{w:string[];p:[string,number,boolean?][]};
  lines:[string,...string[]][];
  live?:boolean;
  [key:string]:unknown;
}

/** One word of the chain as tiles. A hidden word shows its known letters and one dashed tile; an end is filled light; a found word is outlined green and a given-away word amber. */
export declare function ChainTiles(props:{x:ChainWord}):JSX.Element;
/** The link drawn between two words. */
export declare function ChainJoint():JSX.Element;
/** One chain of loops, one per guess: closed green for right, grey and open for wrong, off-white and almost closed for a near miss, amber and broken for a word given away. `across` draws it left to right. */
export declare function ChainLink(props:{g:ChainGuess[];across?:boolean}):JSX.Element;
/** Guesses used, drawn as chain links in the order made, with a key naming each kind present and its count. */
export declare function ChainGuesses(props:{g:ChainGuess[]}):JSX.Element;
/** Chain's whole session body: the session card with the chain as the board and the guesses beside it, then Every move. */
export declare function ChainSession(props:{s:ChainSessionData}):JSX.Element|null;
export declare namespace ChainSession{
  /** Replays a session's play into its words, guesses and result. */
  function read(s:ChainSessionData):ChainPlay;
  /** One finished play (No. 21, six words, found with two wrong guesses), to mount every part from. */
  const sample:ChainSessionData;
}
