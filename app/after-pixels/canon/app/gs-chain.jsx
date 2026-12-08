// ============================================================================
// After Pixels — Chain's session page body, in canon: the design system's ChainSession (design-system/components/session/chain.jsx) is
// registered as Chain's body. It draws the shared session card with the chain as the board and the guesses as a chain of links, then
// Every move, from the play each Chain session carries (`play`, from gs-where-chain-salvage.jsx: CH_TODAY, CH_OK, CH_FAIL).
// ============================================================================
import { DS } from './gs-data.jsx';
import { GS_SESSION_BODY } from './registry.js';

export const initGsChain = () => { GS_SESSION_BODY.chain = DS.ChainSession; };
