import React from 'react';
// Height open and shut by grid rows (0fr to 1fr), the system's dropdown motion; it keeps its last content while it shuts.
// Styles: sheet-fold.css. Moved from canon's EsxFold (gs-escape-sheet.jsx) as it was.
export const SheetFold = ({ open, children }) => {
  const kept = React.useRef(null); if (open) kept.current = children;
  return <div className={'esx-fold' + (open ? ' is-open' : '')}><div>{open ? children : kept.current}</div></div>;
};
