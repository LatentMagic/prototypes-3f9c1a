/* @ds-bundle: {"format":4,"namespace":"MCPGameStoreDesignSystem_ef1abd","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"ButtonPair","sourcePath":"components/actions/Button.jsx"},{"name":"TextLink","sourcePath":"components/actions/TextLink.jsx"},{"name":"ChoiceButtons","sourcePath":"components/chat/ChoiceButtons.jsx"},{"name":"ClueCards","sourcePath":"components/chat/ClueCards.jsx"},{"name":"ConfirmCard","sourcePath":"components/chat/ConfirmCard.jsx"},{"name":"EntityCards","sourcePath":"components/chat/EntityCards.jsx"},{"name":"FactRows","sourcePath":"components/chat/FactRows.jsx"},{"name":"MenuRows","sourcePath":"components/chat/MenuRows.jsx"},{"name":"NavButtons","sourcePath":"components/chat/NavButtons.jsx"},{"name":"Picture","sourcePath":"components/chat/Picture.jsx"},{"name":"PlayCard","sourcePath":"components/chat/PlayCard.jsx"},{"name":"ResultCard","sourcePath":"components/chat/ResultCard.jsx"},{"name":"RollLine","sourcePath":"components/chat/RollLine.jsx"},{"name":"StatRow","sourcePath":"components/chat/StatRow.jsx"},{"name":"StatusTag","sourcePath":"components/chat/StatusTag.jsx"},{"name":"TileGrid","sourcePath":"components/chat/TileGrid.jsx"},{"name":"Track","sourcePath":"components/chat/Track.jsx"},{"name":"WordBoard","sourcePath":"components/chat/WordBoard.jsx"},{"name":"DelveDie","sourcePath":"components/delve/DelveDie.jsx"},{"name":"DelveUseDie","sourcePath":"components/delve/DelveDie.jsx"},{"name":"DelveFoeDie","sourcePath":"components/delve/DelveFoeDie.jsx"},{"name":"Loader","sourcePath":"components/feedback/Loader.jsx"},{"name":"ProgressBar","sourcePath":"components/feedback/ProgressBar.jsx"},{"name":"StatusMessage","sourcePath":"components/feedback/StatusMessage.jsx"},{"name":"TIME_CHIPS","sourcePath":"components/feedback/Tag.jsx"},{"name":"Tag","sourcePath":"components/feedback/Tag.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"TextField","sourcePath":"components/forms/TextField.jsx"},{"name":"SearchField","sourcePath":"components/forms/TextField.jsx"},{"name":"ToolCall","sourcePath":"components/media/ChatPicture.jsx"},{"name":"ChatPicture","sourcePath":"components/media/ChatPicture.jsx"},{"name":"ChatSide","sourcePath":"components/media/ChatSide.jsx"},{"name":"Cover","sourcePath":"components/media/Cover.jsx"},{"name":"GameArt","sourcePath":"components/media/GameArt.jsx"},{"name":"ICON_NAMES","sourcePath":"components/media/Icon.jsx"},{"name":"Icon","sourcePath":"components/media/Icon.jsx"},{"name":"ChatPlayback","sourcePath":"components/media/playback/ChatPlayback.jsx"},{"name":"SpeechBubble","sourcePath":"components/media/SpeechBubble.jsx"},{"name":"AccuseNotebook","sourcePath":"components/session/accuse.jsx"},{"name":"AccuseBoard","sourcePath":"components/session/accuse.jsx"},{"name":"AccuseCulprit","sourcePath":"components/session/accuse.jsx"},{"name":"AccuseHints","sourcePath":"components/session/accuse.jsx"},{"name":"AccuseSession","sourcePath":"components/session/accuse.jsx"},{"name":"ChainTiles","sourcePath":"components/session/chain.jsx"},{"name":"ChainJoint","sourcePath":"components/session/chain.jsx"},{"name":"ChainLink","sourcePath":"components/session/chain.jsx"},{"name":"ChainGuesses","sourcePath":"components/session/chain.jsx"},{"name":"ChainSession","sourcePath":"components/session/chain.jsx"},{"name":"CommonPool","sourcePath":"components/session/common.jsx"},{"name":"CommonRow","sourcePath":"components/session/common.jsx"},{"name":"CommonScore","sourcePath":"components/session/common.jsx"},{"name":"CommonSession","sourcePath":"components/session/common.jsx"},{"name":"DelveResult","sourcePath":"components/session/delve.jsx"},{"name":"DelveFoeMeter","sourcePath":"components/session/delve.jsx"},{"name":"DelveRollBreakdown","sourcePath":"components/session/delve.jsx"},{"name":"DelveUseEffect","sourcePath":"components/session/delve.jsx"},{"name":"DelveHeldRoll","sourcePath":"components/session/delve.jsx"},{"name":"DelveMap","sourcePath":"components/session/delve.jsx"},{"name":"DelveOpenRoom","sourcePath":"components/session/delve.jsx"},{"name":"DelveEmptyMap","sourcePath":"components/session/delve.jsx"},{"name":"DelveRunCard","sourcePath":"components/session/delve.jsx"},{"name":"DelveStats","sourcePath":"components/session/delve.jsx"},{"name":"DelveAdvantage","sourcePath":"components/session/delve.jsx"},{"name":"DelveSkills","sourcePath":"components/session/delve.jsx"},{"name":"DelveMeters","sourcePath":"components/session/delve.jsx"},{"name":"DelveSheetTabs","sourcePath":"components/session/delve.jsx"},{"name":"DelveSheetPanel","sourcePath":"components/session/delve.jsx"},{"name":"DelveSheetHead","sourcePath":"components/session/delve.jsx"},{"name":"DelveSheet","sourcePath":"components/session/delve.jsx"},{"name":"DelveSession","sourcePath":"components/session/delve.jsx"},{"name":"GuessRow","sourcePath":"components/session/guess.jsx"},{"name":"GuessHint","sourcePath":"components/session/guess.jsx"},{"name":"GuessBoard","sourcePath":"components/session/guess.jsx"},{"name":"GuessRing","sourcePath":"components/session/guess.jsx"},{"name":"GuessPlaces","sourcePath":"components/session/guess.jsx"},{"name":"GuessAnswer","sourcePath":"components/session/guess.jsx"},{"name":"GuessSession","sourcePath":"components/session/guess.jsx"},{"name":"SalvageClue","sourcePath":"components/session/salvage.jsx"},{"name":"SalvageSea","sourcePath":"components/session/salvage.jsx"},{"name":"SalvageHaul","sourcePath":"components/session/salvage.jsx"},{"name":"SalvageKit","sourcePath":"components/session/salvage.jsx"},{"name":"SalvageSession","sourcePath":"components/session/salvage.jsx"},{"name":"CountFigure","sourcePath":"components/session/shared/count-figure.jsx"},{"name":"SessionCard","sourcePath":"components/session/shared/session-card.jsx"},{"name":"SessionMoves","sourcePath":"components/session/shared/session-moves.jsx"},{"name":"SessionResult","sourcePath":"components/session/shared/session-result.jsx"},{"name":"SheetFold","sourcePath":"components/session/shared/sheet-fold.jsx"},{"name":"WhereLog","sourcePath":"components/session/where.jsx"},{"name":"WhereGlobe","sourcePath":"components/session/where.jsx"},{"name":"WhereChart","sourcePath":"components/session/where.jsx"},{"name":"WhereSession","sourcePath":"components/session/where.jsx"},{"name":"AchievementBadge","sourcePath":"components/surfaces/Achievement.jsx"},{"name":"Achievement","sourcePath":"components/surfaces/Achievement.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"Heading","sourcePath":"components/surfaces/Card.jsx"},{"name":"CardRow","sourcePath":"components/surfaces/CardRow.jsx"},{"name":"Disclosure","sourcePath":"components/surfaces/Disclosure.jsx"},{"name":"FormCard","sourcePath":"components/surfaces/FormCard.jsx"},{"name":"GameCard","sourcePath":"components/surfaces/GameCard.jsx"},{"name":"GamePick","sourcePath":"components/surfaces/GamePick.jsx"},{"name":"GameTile","sourcePath":"components/surfaces/GameTile.jsx"},{"name":"RowList","sourcePath":"components/surfaces/ListRow.jsx"},{"name":"ListRow","sourcePath":"components/surfaces/ListRow.jsx"},{"name":"Menu","sourcePath":"components/surfaces/Menu.jsx"},{"name":"MoveList","sourcePath":"components/surfaces/MoveRow.jsx"},{"name":"MoveRow","sourcePath":"components/surfaces/MoveRow.jsx"},{"name":"NeedsPass","sourcePath":"components/surfaces/NeedsPass.jsx"},{"name":"NotchPicker","sourcePath":"components/surfaces/NotchPicker.jsx"},{"name":"PageGrid","sourcePath":"components/surfaces/PageGrid.jsx"},{"name":"Popup","sourcePath":"components/surfaces/Popup.jsx"},{"name":"SoonCard","sourcePath":"components/surfaces/SoonCard.jsx"},{"name":"StepCard","sourcePath":"components/surfaces/StepCard.jsx"},{"name":"StepCards","sourcePath":"components/surfaces/StepCard.jsx"},{"name":"StreakCard","sourcePath":"components/surfaces/StreakCard.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"afd1c61a7153","components/actions/TextLink.jsx":"c27d39f10f18","components/chat/chat-press.js":"e92e1dc801d7","components/chat/ChoiceButtons.jsx":"7c1282f9b337","components/chat/ClueCards.jsx":"e7815cacb6fc","components/chat/ConfirmCard.jsx":"af08b4dcb866","components/chat/EntityCards.jsx":"c1dac12da45d","components/chat/FactRows.jsx":"9407326d8b7e","components/chat/MenuRows.jsx":"686a88ecda43","components/chat/NavButtons.jsx":"1c7516e28455","components/chat/Picture.jsx":"31afa04b168f","components/chat/PlayCard.jsx":"f9f6c51c8266","components/chat/ResultCard.jsx":"828cbeb96f1e","components/chat/RollLine.jsx":"064d89f38214","components/chat/StatRow.jsx":"0486006e5409","components/chat/StatusTag.jsx":"24ff23fd885b","components/chat/TileGrid.jsx":"efa644681b48","components/chat/Track.jsx":"52e742e598c4","components/chat/WordBoard.jsx":"ba79db7b917b","components/delve/DelveDie.jsx":"a250c1d0235f","components/delve/DelveFoeDie.jsx":"0d3c5d72af5f","components/feedback/Loader.jsx":"c73ab4148abc","components/feedback/ProgressBar.jsx":"4c208225b868","components/feedback/StatusMessage.jsx":"d26f3a1fef7e","components/feedback/Tag.jsx":"777e144e3413","components/forms/Checkbox.jsx":"855feb3266b9","components/forms/TextField.jsx":"b114099835d3","components/media/ChatPicture.jsx":"a53945214511","components/media/ChatSide.jsx":"3e20f216f1d2","components/media/Cover.jsx":"b407bbdd73fb","components/media/GameArt.jsx":"80ec58299013","components/media/Icon.jsx":"e68d83fa9c6e","components/media/playback/ChatPlayback.jsx":"2c06c3139196","components/media/SpeechBubble.jsx":"a60ec8a69f64","components/press.js":"4f94d27dbfac","components/session/accuse.jsx":"7bdd2ce636c1","components/session/chain.jsx":"dea225c072d4","components/session/common.jsx":"eaca61ff505a","components/session/delve-record.jsx":"2ac8ae5a37a9","components/session/delve.jsx":"5da83ccf3667","components/session/guess.jsx":"478aa2b69a23","components/session/salvage.jsx":"1a5c976bebbf","components/session/shared/count-figure.jsx":"c85271d75fb0","components/session/shared/session-card.jsx":"5fa352e73d3c","components/session/shared/session-moves.jsx":"704927e56485","components/session/shared/session-result.jsx":"2315d904817f","components/session/shared/sheet-fold.jsx":"ca3833e4a9cb","components/session/where.jsx":"1efe9689076b","components/surfaces/Achievement.jsx":"733cdc9f61cb","components/surfaces/Card.jsx":"5866138b458a","components/surfaces/CardRow.jsx":"24ef2b94c3fb","components/surfaces/Disclosure.jsx":"e56f91fb306d","components/surfaces/FormCard.jsx":"8e545dcfdcb5","components/surfaces/game-mark.jsx":"c8c47394b3b0","components/surfaces/GameCard.jsx":"e81a49b9177d","components/surfaces/GamePick.jsx":"cf90bfffa50e","components/surfaces/GameTile.jsx":"43daa3a9d3c2","components/surfaces/ListRow.jsx":"481caf68f13a","components/surfaces/Menu.jsx":"79e87747cff5","components/surfaces/MoveRow.jsx":"e4381c4a915a","components/surfaces/NeedsPass.jsx":"2f0af79b834e","components/surfaces/NotchPicker.jsx":"ce095ab251f1","components/surfaces/PageGrid.jsx":"276b99e364b1","components/surfaces/Popup.jsx":"3bbc1c076279","components/surfaces/SoonCard.jsx":"f4eebe3c025b","components/surfaces/StepCard.jsx":"5eb80b340a2d","components/surfaces/StreakCard.jsx":"45bccf0893b7"},"inlinedExternals":[],"unexposedExports":[{"name":"achievementStatus","sourcePath":"components/surfaces/Achievement.jsx"},{"name":"cbFold","sourcePath":"components/chat/chat-press.js"},{"name":"cbPress","sourcePath":"components/chat/chat-press.js"},{"name":"cbRich","sourcePath":"components/chat/chat-press.js"},{"name":"cbState","sourcePath":"components/chat/chat-press.js"},{"name":"chatParas","sourcePath":"components/media/ChatPicture.jsx"},{"name":"chatPart","sourcePath":"components/media/ChatPicture.jsx"},{"name":"chatPlain","sourcePath":"components/media/ChatPicture.jsx"},{"name":"chatReply","sourcePath":"components/media/ChatPicture.jsx"},{"name":"chatRich","sourcePath":"components/media/ChatPicture.jsx"},{"name":"chatRichWords","sourcePath":"components/media/ChatPicture.jsx"},{"name":"chatRuns","sourcePath":"components/media/ChatPicture.jsx"},{"name":"chatShell","sourcePath":"components/media/ChatPicture.jsx"},{"name":"chatTapBlock","sourcePath":"components/media/ChatPicture.jsx"},{"name":"chatTapTarget","sourcePath":"components/media/ChatPicture.jsx"},{"name":"chatTurn","sourcePath":"components/media/ChatPicture.jsx"},{"name":"dlFigures","sourcePath":"components/session/delve-record.jsx"},{"name":"dlRecord","sourcePath":"components/session/delve-record.jsx"},{"name":"dlRecorder","sourcePath":"components/session/delve-record.jsx"},{"name":"dlShareRow","sourcePath":"components/session/delve-record.jsx"},{"name":"gameMark","sourcePath":"components/surfaces/game-mark.jsx"},{"name":"needsPassCopy","sourcePath":"components/surfaces/NeedsPass.jsx"},{"name":"useChatScroll","sourcePath":"components/media/ChatPicture.jsx"},{"name":"usePress","sourcePath":"components/press.js"}]} */
(function(React2) {
  "use strict";
  function usePress() {
    const [pressed, setPressed] = React2.useState(false);
    const t = React2.useRef(0);
    const down = () => {
      t.current = Date.now();
      setPressed(true);
    };
    const up = () => {
      setTimeout(() => setPressed(false), Math.max(0, 120 - (Date.now() - t.current)));
    };
    return { pressed, handlers: { onPointerDown: down, onPointerUp: up, onPointerCancel: up, onPointerLeave: up } };
  }
  const A = 'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter"';
  const LINE = {
    search: "<g " + A + '><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></g>',
    back: "<g " + A + '><path d="M20 12H5"/><path d="M11 5L4 12L11 19"/></g>',
    close: "<g " + A + '><path d="M5 5L19 19M19 5L5 19"/></g>',
    lock: "<g " + A + '><path d="M4.5 11H19.5V21H4.5Z"/><path d="M8 11V5H16V11"/><path d="M12 15V17"/></g>',
    play: "<g " + A + '><path d="M7 4L19 12L7 20Z"/></g>',
    pause: "<g " + A + '><path d="M8 5V19M16 5V19"/></g>',
    settings: "<g " + A + '><path d="M4 6H11M17 6H20"/><path d="M4 12H6M12 12H20"/><path d="M4 18H13M19 18H20"/><path d="M11 4H17V8H11Z"/><path d="M6 10H12V14H6Z"/><path d="M13 16H19V20H13Z"/></g>',
    mail: "<g " + A + '><path d="M3 5.5H21V18.5H3Z"/><path d="M3.5 6.5L12 13L20.5 6.5"/></g>',
    logout: "<g " + A + '><path d="M10 4H4V20H10"/><path d="M15 8L19 12L15 16"/><path d="M19 12H9"/></g>',
    card: "<g " + A + '><path d="M2.5 5.5H21.5V18.5H2.5Z"/><path d="M2.5 10H21.5"/><path d="M6 15H10"/></g>',
    stats: "<g " + A + '><path d="M12 2.5L20.5 7.25V16.75L12 21.5L3.5 16.75V7.25Z"/><path d="M12 9V15M9 12H15"/></g>',
    advantage: "<g " + A + '><path d="M5 12.5L12 5.5L19 12.5"/><path d="M5 19L12 12L19 19"/></g>',
    pack: "<g " + A + '><path d="M4 10H20V20.5H4Z"/><path d="M4 10A8 6 0 0 1 20 10"/><path d="M10.5 10H13.5V14H10.5Z"/></g>',
    ability: "<g " + A + '><path d="M3 8H11V16H3Z"/></g><path fill="currentColor" stroke="none" d="M13 8H21V16H13Z"/>',
    fight: "<g " + A + '><path d="M12 3V21"/><path d="M12 5.5L4 4V12.5L12 9.5"/><path d="M12 5.5L20 4V12.5L12 9.5"/></g>'
  };
  const UI = {
    check: '<g fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="square" stroke-linejoin="miter"><path d="M4.5 12.5L9.5 17.5L19.5 6.5"/></g>',
    warn: "<g " + A + '><path d="M12 3L22 20H2Z"/><path d="M12 10V14M12 16.5V17.5"/></g>',
    error: "<g " + A + '><circle cx="12" cy="12" r="9"/><path d="M12 7V13M12 16V17"/></g>',
    down: "<g " + A + '><path d="M5 9L12 16L19 9"/></g>',
    send: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/></g>',
    next: "<g " + A + '><path d="M9 5L16 12L9 19"/></g>',
    out: "<g " + A + '><path d="M14 4H20V10"/><path d="M20 4L11 13"/><path d="M17 14V20H4V7H10"/></g>',
    share: "<g " + A + '><path d="M12 15V4"/><path d="M7.5 8.5L12 4L16.5 8.5"/><path d="M8 11H5V20H19V11H16"/></g>',
    list: "<g " + A + '><path d="M4 5H20V10H4Z"/><path d="M4 14H20V19H4Z"/></g>'
  };
  const ICON_NAMES = [...Object.keys(LINE), ...Object.keys(UI)];
  function Icon({ name, size = 20, className = "", style, label }) {
    const body = UI[name] || LINE[name];
    if (!body) return null;
    return /* @__PURE__ */ React2.createElement("svg", { className: ("mcp-ico " + className).trim(), viewBox: "0 0 24 24", width: size, height: size, style: { width: size, height: size, ...style }, role: label ? "img" : void 0, "aria-label": label, "aria-hidden": label ? void 0 : true, focusable: "false", dangerouslySetInnerHTML: { __html: body } });
  }
  function useHeld(on, min) {
    const [held, setHeld] = React2.useState(on);
    const t0 = React2.useRef(on ? Date.now() : 0);
    React2.useEffect(() => {
      if (on) {
        t0.current = Date.now();
        setHeld(true);
        return;
      }
      const left = min - (Date.now() - t0.current);
      if (left <= 0) {
        setHeld(false);
        return;
      }
      const id = setTimeout(() => setHeld(false), left);
      return () => clearTimeout(id);
    }, [on]);
    return on || held;
  }
  function Button({ variant = "main", children, loading = false, loadingLabel, done = false, doneLabel, disabled = false, block = false, icon, type = "button", onClick, className = "", ...rest }) {
    const { pressed, handlers } = usePress();
    const [auto, setAuto] = React2.useState(false);
    const alive = React2.useRef(true);
    React2.useEffect(() => () => {
      alive.current = false;
    }, []);
    const busy = useHeld(loading || auto, 400);
    const click = (e) => {
      if (busy) {
        e.preventDefault();
        return;
      }
      const r = onClick && onClick(e);
      if (r && typeof r.then === "function") {
        setAuto(true);
        const end = () => {
          alive.current && setAuto(false);
        };
        r.then(end, end);
      }
    };
    const v = variant === "secondary" ? "mcp-btn-secondary" : variant === "danger" ? "mcp-btn-danger" : "mcp-btn-main";
    const cls = ["mcp-btn", v, block && "is-block", pressed && !disabled && !busy && "is-pressed", busy && "is-busy", done && !busy && "is-done", className].filter(Boolean).join(" ");
    let content;
    if (busy) content = /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("span", { className: "mcp-spin", "aria-hidden": "true" }), loadingLabel || children);
    else if (doneLabel !== void 0) content = /* @__PURE__ */ React2.createElement("span", { className: "mcp-swap" }, /* @__PURE__ */ React2.createElement("span", { className: "a" }, icon && /* @__PURE__ */ React2.createElement(Icon, { name: icon }), children), /* @__PURE__ */ React2.createElement("span", { className: "b", "aria-hidden": !done }, /* @__PURE__ */ React2.createElement(Icon, { name: "check" }), doneLabel));
    else content = /* @__PURE__ */ React2.createElement(React2.Fragment, null, icon && /* @__PURE__ */ React2.createElement(Icon, { name: icon }), children);
    return /* @__PURE__ */ React2.createElement("button", { type, className: cls, disabled, "aria-busy": busy || void 0, "aria-disabled": busy || void 0, onClick: click, ...handlers, ...rest }, content);
  }
  function ButtonPair({ children, className = "" }) {
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-btn-pair " + className).trim() }, children);
  }
  function TextLink({ children, danger = false, href, onClick, className = "", ...rest }) {
    const { pressed, handlers } = usePress();
    const cls = ["mcp-lnk", danger && "is-danger", pressed && "is-pressed", className].filter(Boolean).join(" ");
    if (href) return /* @__PURE__ */ React2.createElement("a", { href, className: cls, onClick, ...handlers, ...rest }, children);
    return /* @__PURE__ */ React2.createElement("button", { type: "button", className: cls, onClick, ...handlers, ...rest }, children);
  }
  function cbPress(on, props, children) {
    if (on) return React2.createElement("button", { type: "button", onClick: on, ...props }, children);
    const { ["aria-pressed"]: _p, disabled: _d, ...rest } = props;
    return React2.createElement("span", rest, children);
  }
  function cbRich(t) {
    if (typeof t !== "string") return t;
    return t.split(/\*\*(.+?)\*\*/g).map((s, i) => i % 2 ? React2.createElement("b", { key: i }, s) : s);
  }
  function cbFold({ title, count: count2, closed, pad }, children) {
    return React2.createElement(
      "details",
      { className: "mcp-cb-fold", open: !closed },
      React2.createElement(
        "summary",
        { className: "mcp-cb-fold-s" },
        React2.createElement("span", { className: "mcp-cb-fold-t" }, title),
        count2 != null && React2.createElement("span", { className: "mcp-cb-fold-n" }, React2.createElement("span", { "aria-hidden": "true" }, "·"), count2),
        React2.createElement(Icon, { name: "down", size: 16 })
      ),
      React2.createElement("div", { className: "mcp-cb-fold-b" + (pad ? " is-pad" : "") }, children)
    );
  }
  function cbState(i, label, picked, pressed) {
    const is = (v) => v != null && (v === i || v === label);
    if (is(picked)) return " is-picked";
    if (picked != null) return " is-spent";
    return is(pressed) ? " is-pressed" : "";
  }
  function ChoiceButtons({ items = [], picked, pressed, onChoose, label, className = "" }) {
    const done = picked != null;
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-choices " + className).trim(), role: "group", "aria-label": label || "Moves" }, items.map((it, i) => {
      const t = typeof it === "string" ? it : it.label;
      const s = cbState(i, t, picked, pressed), p = s === " is-picked";
      return cbPress(onChoose && !done && (() => onChoose(t, i)), { key: i, className: "mcp-cb-choice" + s, "aria-pressed": p }, /* @__PURE__ */ React2.createElement(React2.Fragment, null, p && /* @__PURE__ */ React2.createElement(Icon, { name: "check", size: 14 }), t));
    }));
  }
  function ClueCards({ groups = [], newLabel = "New", title, fold, className = "" }) {
    const folded = !!fold, solo = folded && groups.length === 1;
    const sections = groups.map((g, i) => /* @__PURE__ */ React2.createElement("section", { key: i, className: "mcp-cb-clue", "aria-label": g.kind }, !solo && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-clue-h" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-kind" }, g.kind), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-clue-n" }, g.facts.length)), /* @__PURE__ */ React2.createElement("ul", null, g.facts.map((f, k) => {
      const t = typeof f === "string" ? { text: f } : f;
      return /* @__PURE__ */ React2.createElement("li", { key: k, className: t.new ? "is-new" : void 0 }, /* @__PURE__ */ React2.createElement("span", null, cbRich(t.text)), t.new && /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-new" }, newLabel));
    }))));
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-clues mcp-cb-fence " + className).trim() }, folded ? cbFold({ title: title || (solo ? groups[0].kind : "Clues"), count: groups.reduce((n, g) => n + g.facts.length, 0), closed: fold === "closed" }, sections) : sections);
  }
  function FactRows({ items = [], plain = false, label, title, fold, className = "" }) {
    const folded = !!fold;
    const rows = /* @__PURE__ */ React2.createElement("dl", { className: ("mcp-cb mcp-cb-facts" + (plain || folded ? "" : " mcp-cb-fence") + " " + className).trim(), "aria-label": label || title }, items.map((f, i) => /* @__PURE__ */ React2.createElement("div", { key: i }, /* @__PURE__ */ React2.createElement("dt", null, f.label), /* @__PURE__ */ React2.createElement("dd", null, cbRich(f.value)))));
    if (!folded) return rows;
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb" + (plain ? "" : " mcp-cb-fence") + " " + className).trim() }, cbFold({ title: title || label || "Details", count: items.length, closed: fold === "closed", pad: true }, React2.cloneElement(rows, { className: "mcp-cb-facts" })));
  }
  function ConfirmCard({ title, question, facts, note, confirm = "Confirm", cancel = "Cancel", answer, pressed, onConfirm, onCancel, className = "" }) {
    const done = answer === "confirm" || answer === "cancel";
    const btn = (k, text, on, main) => {
      const p = answer === k;
      return cbPress(!done && on, { className: "mcp-cb-choice" + (main ? " is-main" : "") + (p ? " is-picked" : done ? " is-spent" : pressed === k ? " is-pressed" : ""), "aria-pressed": p }, /* @__PURE__ */ React2.createElement(React2.Fragment, null, p && /* @__PURE__ */ React2.createElement(Icon, { name: "check", size: 14 }), text));
    };
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-card mcp-cb-confirm " + className).trim(), role: "group", "aria-label": title || "Confirm" }, title && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-title" }, title), question && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-q" }, cbRich(question)), facts && facts.length > 0 && /* @__PURE__ */ React2.createElement(FactRows, { items: facts, plain: true }), note && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-note" }, note), /* @__PURE__ */ React2.createElement("div", { className: "mcp-cb-pair" }, btn("cancel", cancel, onCancel, false), btn("confirm", confirm, onConfirm, true)));
  }
  function EntityCards({ title, items = [], onPick, fold, className = "" }) {
    const folded = !!fold;
    const list = /* @__PURE__ */ React2.createElement("ul", { className: "mcp-cb-ents-list" }, items.map((it, i) => {
      const pic = it.pic ? /* @__PURE__ */ React2.createElement("img", { src: it.pic, alt: "" }) : it.icon ? /* @__PURE__ */ React2.createElement(Icon, { name: it.icon, size: 16 }) : null;
      return /* @__PURE__ */ React2.createElement("li", { key: i }, cbPress(onPick && (() => onPick(it, i)), { className: "mcp-cb-ent" + (it.state ? " is-" + it.state : ""), "aria-pressed": it.state === "picked" }, /* @__PURE__ */ React2.createElement(React2.Fragment, null, pic && /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-ent-pic " + (it.pic ? "is-" + (it.tone || "cream") : "is-icon"), "aria-hidden": "true" }, pic), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-ent-t" }, /* @__PURE__ */ React2.createElement("b", null, it.name), it.line && /* @__PURE__ */ React2.createElement("small", null, it.line)))));
    }));
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-ents" + (folded ? " mcp-cb-fence" : "") + " " + className).trim(), role: "group", "aria-label": title || "In the game" }, folded ? cbFold({ title: title || "In the game", count: items.length, closed: fold === "closed", pad: true }, list) : /* @__PURE__ */ React2.createElement(React2.Fragment, null, title && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-kind" }, title), list));
  }
  function StatusTag({ tone = "live", label, children, className = "" }) {
    return /* @__PURE__ */ React2.createElement("span", { className: ("mcp-cb mcp-cb-status is-" + tone + " " + className).trim() }, label ?? children);
  }
  const Art = ({ art, icon }) => typeof art === "string" ? art.trim().startsWith("<svg") ? /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-mart", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: art } }) : /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-mart", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("img", { src: art, alt: "" })) : /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-mart" + (art ? "" : " is-icon"), "aria-hidden": "true" }, art || icon && /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: 18 }));
  function MenuRows({ items = [], search, picked, pressed, onGo, onSearch, label, className = "" }) {
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-menu " + className).trim(), role: "group", "aria-label": label || "Menu" }, search && /* @__PURE__ */ React2.createElement("label", { className: "mcp-cb-search" }, /* @__PURE__ */ React2.createElement(Icon, { name: "search", size: 16 }), /* @__PURE__ */ React2.createElement("input", { type: "search", placeholder: search, "aria-label": search, readOnly: !onSearch, tabIndex: onSearch ? void 0 : -1, onChange: onSearch ? ((e) => onSearch(e.target.value)) : void 0 })), /* @__PURE__ */ React2.createElement("ul", null, items.map((it, i) => {
      const act = typeof it.action === "string" ? { label: it.action } : it.action;
      const st = typeof it.status === "string" ? { label: it.status, tone: "idle" } : it.status;
      const s = cbState(i, it.name, picked, pressed);
      return /* @__PURE__ */ React2.createElement("li", { key: i, className: "mcp-cb-mrow" }, /* @__PURE__ */ React2.createElement(Art, { art: it.art, icon: it.icon }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-mtext" }, /* @__PURE__ */ React2.createElement("b", null, it.name), it.line && /* @__PURE__ */ React2.createElement("small", null, it.line), (st || it.meta) && /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-mmeta" }, st && /* @__PURE__ */ React2.createElement(StatusTag, { tone: st.tone || "idle" }, st.label), it.meta && /* @__PURE__ */ React2.createElement("span", null, it.meta))), act && cbPress(onGo && (() => onGo(it, i)), { className: "mcp-cb-go" + s }, /* @__PURE__ */ React2.createElement(React2.Fragment, null, s === " is-picked" ? /* @__PURE__ */ React2.createElement(Icon, { name: "check", size: 14 }) : act.icon && /* @__PURE__ */ React2.createElement(Icon, { name: act.icon, size: 16 }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-go-t" }, act.label))));
    })));
  }
  function NavButtons({ items = [], stack = false, picked, pressed, onGo, label, className = "" }) {
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-nav" + (stack ? " is-stack" : "") + " " + className).trim(), role: "group", "aria-label": label || "Go to" }, items.map((it, i) => {
      const s = cbState(i, it.label, picked, pressed);
      const cls = "mcp-cb-go" + (it.out ? " is-out" : "") + s;
      const body = /* @__PURE__ */ React2.createElement(React2.Fragment, null, s === " is-picked" ? /* @__PURE__ */ React2.createElement(Icon, { name: "check", size: 14 }) : (it.icon || it.out) && /* @__PURE__ */ React2.createElement(Icon, { name: it.icon || "out", size: 16 }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-go-t" }, it.label, it.out && /* @__PURE__ */ React2.createElement("small", null, it.note || "Opens in your browser")));
      if (it.href) return /* @__PURE__ */ React2.createElement("a", { key: i, className: cls, href: it.href, target: it.out ? "_blank" : void 0, rel: it.out ? "noopener" : void 0 }, body);
      return cbPress(onGo && (() => onGo(it, i)), { key: i, className: cls }, body);
    }));
  }
  function Picture({ src, alt, className = "" }) {
    return /* @__PURE__ */ React2.createElement("img", { className: ("mcp-cb mcp-chat-pic " + className).trim(), src, alt });
  }
  function StatRow({ items = [], grid = false, label, className = "" }) {
    return /* @__PURE__ */ React2.createElement("dl", { className: ("mcp-cb mcp-cb-stats" + (grid ? " is-grid" : "") + " " + className).trim(), "aria-label": label, style: grid ? { "--cols": items.length === 3 ? 3 : Math.min(items.length, 2) } : void 0 }, items.map((s, i) => /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-cb-stat" }, /* @__PURE__ */ React2.createElement("dt", null, s.label), /* @__PURE__ */ React2.createElement("dd", null, s.value))));
  }
  function PlayCard({ kind, stats = [], items = [], actions = [], picked, pressed, onChoose, label, className = "" }) {
    const live = onChoose && picked == null;
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-card mcp-cb-play " + className).trim(), role: "group", "aria-label": label || kind || "Turn" }, kind && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-kind" }, kind), stats.length > 0 && /* @__PURE__ */ React2.createElement(StatRow, { items: stats }), items.length > 0 && /* @__PURE__ */ React2.createElement(FactRows, { items, plain: true }), actions.length > 0 && /* @__PURE__ */ React2.createElement("div", { className: "mcp-cb-play-moves", role: "group", "aria-label": "Moves" }, actions.map((it, i) => {
      const t = it.label, s = cbState(i, t, picked, pressed), p = s === " is-picked";
      return cbPress(live && (() => onChoose(t, i)), { key: i, className: "mcp-cb-choice" + (it.main ? " is-main" : "") + s, "aria-pressed": p }, /* @__PURE__ */ React2.createElement(React2.Fragment, null, p && /* @__PURE__ */ React2.createElement(Icon, { name: "check", size: 14 }), t));
    })));
  }
  function ResultCard({ title, status, line, stats = [], actions = [], picked, pressed, onGo, className = "" }) {
    const st = typeof status === "string" ? { label: status, tone: "won" } : status;
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-card mcp-cb-result " + className).trim(), role: "group", "aria-label": title || "Result" }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-cb-result-head" }, title && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-title" }, title), st && /* @__PURE__ */ React2.createElement(StatusTag, { tone: st.tone || "won" }, st.label)), line && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-note" }, line), stats.length > 0 && /* @__PURE__ */ React2.createElement(StatRow, { items: stats, grid: true }), actions.length > 0 && /* @__PURE__ */ React2.createElement(NavButtons, { items: actions, picked, pressed, onGo, stack: true }));
  }
  const HEX = "18,0 36,10 36,30 18,40 0,30 0,10";
  const RIM = "18,-3.5 39,8 39,32 18,43.5 -3,32 -3,8";
  const SPARKLE = "M18 13 Q19 19 25 20 Q19 21 18 27 Q17 21 11 20 Q17 19 18 13Z";
  const HP = HEX.split(" ").map((p) => p.split(",").map(Number));
  const CEN = [18, 20];
  const REF = 44;
  const RIM_W = 1.75;
  const RING_W = 1.5;
  const rimPx = (size) => Math.max(1, RIM_W * size / REF);
  const sideNormals = (d) => HP.map((a, i) => {
    const b = HP[(i + 1) % 6];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const n = Math.hypot(dx, dy);
    let nx = dy / n;
    let ny = -dx / n;
    if (nx * (a[0] - CEN[0]) + ny * (a[1] - CEN[1]) < 0) {
      nx = -nx;
      ny = -ny;
    }
    return [nx, ny, nx * a[0] + ny * a[1] + d];
  });
  const offHex = (d) => {
    const L = sideNormals(d);
    return HP.map((_, i) => {
      const p = L[(i + 5) % 6];
      const q = L[i];
      const det = p[0] * q[1] - p[1] * q[0];
      return [(p[2] * q[1] - p[1] * q[2]) / det, (p[0] * q[2] - p[2] * q[0]) / det];
    });
  };
  const sideDist = (P) => {
    const L = sideNormals(0);
    const m = HP.map((_, i) => [P[i], P[(i + 1) % 6]].map((q) => q[0] * L[i][0] + q[1] * L[i][1]).reduce((x, y) => x + y) / 2 - L[i][2]);
    return (Math.min(...m) + Math.max(...m)) / 2;
  };
  const RIM_PTS = RIM.split(" ").map((p) => p.split(",").map(Number));
  const biggestRing = (size) => {
    const k = size / 46;
    const gap = sideDist(RIM_PTS) * k - rimPx(size) / 2;
    const band = -sideDist(HP.map(([x, y]) => [CEN[0] + (x - CEN[0]) * 0.8, CEN[1] + (y - CEN[1]) * 0.8])) * k - RING_W * size / REF / 2;
    return { points: offHex(-(band + gap / 2) / k).map((p) => p[0].toFixed(3) + "," + p[1].toFixed(3)).join(" "), width: gap };
  };
  const GROW = 1.167;
  const grownHex = () => HP.map(([x, y]) => (CEN[0] + (x - CEN[0]) * GROW).toFixed(3) + "," + (CEN[1] + (y - CEN[1]) * GROW).toFixed(3)).join(" ");
  function DelveDie({ kind = "miss", value, other, crit = false, fumble = false, biggest = false, won = false, behind = false, selected = false, surface = "card", size: asked = 36, even = false, mini = false, num, className = "" }) {
    const size = mini ? asked * 46 / 36 : asked;
    const big = size >= 64;
    const ringed = biggest && kind === "strong";
    const grown = even && !crit && !mini;
    const ring = ringed ? biggestRing(crit ? size : size * GROW) : null;
    const adv = other != null && behind && !big && !selected;
    const away = -2.5 * 46 / size;
    const cls = ["mcp-dl-die", "is-" + kind, crit && "is-crit", ringed && "is-biggest", fumble && "is-fumble", won && kind === "use" && "is-won", selected && "is-sel", mini && "is-mini", surface === "popup" && "is-popup", className].filter(Boolean).join(" ");
    return /* @__PURE__ */ React2.createElement("svg", { className: cls, viewBox: "-5 -5 46 50", width: size, height: Math.round(size * 50 / 46), "aria-hidden": "true" }, adv && /* @__PURE__ */ React2.createElement("polygon", { className: "gh", points: crit ? RIM : grown ? grownHex() : HEX, transform: "translate(" + away.toFixed(3) + " " + away.toFixed(3) + ")" }), grown ? /* @__PURE__ */ React2.createElement("g", { transform: "translate(18 20) scale(" + GROW + ") translate(-18 -20)" }, /* @__PURE__ */ React2.createElement("polygon", { className: "hx", points: HEX }), ringed && /* @__PURE__ */ React2.createElement("polygon", { className: "cut", points: ring.points, style: { strokeWidth: ring.width + "px" } })) : ringed && !crit ? /* @__PURE__ */ React2.createElement("g", { transform: "translate(18 20) scale(" + GROW + ") translate(-18 -20)" }, /* @__PURE__ */ React2.createElement("polygon", { className: "hx", points: HEX }), /* @__PURE__ */ React2.createElement("polygon", { className: "cut", points: ring.points, style: { strokeWidth: ring.width + "px" } })) : /* @__PURE__ */ React2.createElement("polygon", { className: "hx", points: HEX }), crit && /* @__PURE__ */ React2.createElement("polygon", { className: "rim", points: RIM, style: { strokeWidth: rimPx(size) + "px" } }), ringed && crit && /* @__PURE__ */ React2.createElement("polygon", { className: "cut", points: ring.points, style: { strokeWidth: ring.width + "px" } }), mini ? null : kind === "use" ? /* @__PURE__ */ React2.createElement("path", { className: "gl", d: SPARKLE }) : /* @__PURE__ */ React2.createElement("text", { className: "nm", x: "18", y: "20.5", style: num ? { fontSize: (num * 46 / size).toFixed(3) + "px" } : void 0 }, value), other != null && big && /* @__PURE__ */ React2.createElement("g", { className: "tw", transform: "translate(25 28) scale(.42)" }, /* @__PURE__ */ React2.createElement("polygon", { points: HEX }), /* @__PURE__ */ React2.createElement("text", { x: "18", y: "21" }, other)), /* @__PURE__ */ React2.createElement("polygon", { className: "sl", points: RIM }));
  }
  function DelveUseDie({ won = false, behind = false, selected = false, surface = "card", size = 36, className = "" }) {
    return /* @__PURE__ */ React2.createElement(DelveDie, { kind: "use", won, selected, surface, size, className });
  }
  function DelveFoeDie({ value, other, hit = false, surface = "card", size = 34, className = "" }) {
    const cls = ["mcp-dl-foe", other != null && "has-other", hit && "is-hit", surface === "popup" && "is-popup", className].filter(Boolean).join(" ");
    return /* @__PURE__ */ React2.createElement("svg", { className: cls, viewBox: "-2 -2 40 44", width: size, height: Math.round(size * 44 / 40), "aria-hidden": "true" }, other != null && /* @__PURE__ */ React2.createElement("polygon", { className: "gf", points: "18,0 36,20 18,40 0,20", transform: "translate(-3.5 -4.5)" }), /* @__PURE__ */ React2.createElement("polygon", { className: "fx", points: "18,0 36,20 18,40 0,20" }), /* @__PURE__ */ React2.createElement("text", { className: "nm", x: "18", y: "20.5" }, value));
  }
  const KIND = { hit: "strong", weak: "weak", miss: "miss" };
  const WORD = { hit: "Hit", weak: "Weak hit", miss: "Miss", use: "Used" };
  const FOE_WORD = { hit: "You’re hit", miss: "They miss" };
  const TONE = { hit: "won", weak: "warn", miss: "lost", use: "idle" };
  const FOE_TONE = { hit: "lost", miss: "won" };
  const DIE = 34;
  const FOE = Math.round(DIE * 40 / 46);
  function RollLine({ label, die = "d20", roll, other, mod = 0, total, target, result = "hit", by = "you", outcome, className = "" }) {
    const foe = by === "foe";
    const use = result === "use";
    const sum = total ?? roll + mod;
    const text = outcome || (foe ? FOE_WORD[result] : WORD[result]) || "";
    const say = use ? (label ? label + ": " : "") + text + "." : (label ? label + ": " : "") + (foe ? "The foe rolled " : "") + die + (foe ? " " : " rolled ") + roll + (other != null ? " and " + other + " with advantage" : "") + (mod ? (mod > 0 ? " plus " : " minus ") + Math.abs(mod) : "") + ", " + sum + (target != null ? " against " + target : "") + ". " + text + ".";
    const nat20 = die === "d20" && roll === 20;
    const nat1 = die === "d20" && roll === 1;
    const face2 = use ? /* @__PURE__ */ React2.createElement(DelveUseDie, { size: DIE }) : foe ? /* @__PURE__ */ React2.createElement(DelveFoeDie, { value: roll, other, hit: result === "hit", size: FOE, className: nat1 ? "is-nat1" : "" }) : /* @__PURE__ */ React2.createElement(DelveDie, { kind: KIND[result] || "miss", value: roll, other, behind: other != null, crit: nat20 && result === "hit", fumble: nat1, size: DIE, num: 13 });
    return /* @__PURE__ */ React2.createElement("p", { className: ("mcp-cb mcp-cb-roll " + (foe ? "is-foe " : "") + className).trim() }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-sr" }, say), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-roll-in", "aria-hidden": "true" }, label && /* @__PURE__ */ React2.createElement("b", null, label), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-roll-eq" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-roll-die" }, face2), !use && mod !== 0 && /* @__PURE__ */ React2.createElement("span", null, mod > 0 ? "+ " + mod : "− " + Math.abs(mod)), !use && /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-roll-sum" }, "= ", /* @__PURE__ */ React2.createElement("b", null, sum)), !use && target != null && /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-roll-vs" }, "vs ", target))), /* @__PURE__ */ React2.createElement(StatusTag, { tone: (foe ? FOE_TONE[result] : TONE[result]) || "idle", className: "mcp-cb-roll-out" }, text));
  }
  const MARK$1 = { h: "hit", n: "near", x: "miss" };
  const SAY = { hit: "right place", near: "in it, wrong place", miss: "not in it", filled: "" };
  function TileGrid({ rows = [], length, count: count2, label, className = "" }) {
    const n = Math.max(1, length || Math.max(0, ...rows.map((r) => (r.letters || "").length)));
    const all = [...rows];
    while (count2 && all.length < count2) all.push({ letters: "" });
    const grid = all.map((r) => Array.from({ length: n }, (_, i) => {
      const c = ((r.letters || "")[i] || " ").trim();
      const s = (r.marks || "")[i] === "_" ? "blank" : c ? MARK$1[(r.marks || "")[i]] || "filled" : "empty";
      return { c, s };
    }));
    const say = label || grid.map((row, i) => "Row " + (i + 1) + (row.every((x) => x.s === "empty" || x.s === "blank") ? " empty" : ": " + row.filter((x) => x.s !== "blank").map((x) => x.c ? x.c + (SAY[x.s] ? " " + SAY[x.s] : "") : "blank").join(", "))).join(". ");
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-tiles " + className).trim(), role: "img", "aria-label": say }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-cb-tiles-in" + (all.length > 1 ? " mcp-cb-fence" : ""), style: { "--n": n } }, grid.map((row, i) => /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-cb-tiles-row" }, row.map((x, k) => /* @__PURE__ */ React2.createElement("span", { key: k, className: "mcp-cb-tile is-" + x.s, "aria-hidden": x.s === "blank" || void 0 }, x.s === "blank" ? null : x.c))))));
  }
  function Track({ items = [], className = "" }) {
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-track " + className).trim() }, items.map((t, i) => {
      const max = t.max || 6;
      const v = Math.max(0, Math.min(max, t.value || 0));
      const steps = t.steps ?? max <= 12;
      return /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-cb-track-row is-" + (t.tone || "progress"), role: "meter", "aria-label": t.label, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": v, "aria-valuetext": v + " of " + max }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-track-l" }, t.label), steps ? /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-steps", "aria-hidden": "true" }, Array.from({ length: max }, (_, k) => /* @__PURE__ */ React2.createElement("i", { key: k, className: k < v ? "is-on" : void 0 }))) : /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-bar", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("i", { style: { width: v / max * 100 + "%" } })), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-track-n" }, v, " of ", max));
    }));
  }
  const TONES = ["amber", "teal", "orange", "lilac"];
  function WordBoard({ words = [], solved = [], picked = [], cols = 4, onPick, label, className = "" }) {
    const on = new Set(picked.map((w) => String(w).toUpperCase()));
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-board " + className).trim(), style: { "--cols": cols }, role: "group", "aria-label": label || "Word board" }, solved.map((g, i) => /* @__PURE__ */ React2.createElement("div", { key: "s" + i, className: "mcp-cb-band is-" + (g.tone || TONES[i % 4]) }, /* @__PURE__ */ React2.createElement("b", null, g.label), /* @__PURE__ */ React2.createElement("span", null, g.words.join(", ")))), words.length > 0 && /* @__PURE__ */ React2.createElement("div", { className: "mcp-cb-chips" }, words.map((w) => {
      const p = on.has(w.toUpperCase());
      return cbPress(onPick && (() => onPick(w)), { key: w, className: "mcp-cb-chip" + (p ? " is-picked" : ""), "aria-pressed": p }, w);
    })));
  }
  function Loader({ size = 64, label = "Loading" }) {
    return /* @__PURE__ */ React2.createElement("span", { className: "mcp-loader", role: "status", "aria-label": label, style: { width: size, height: size } }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-loader-m", style: { zoom: size / 120 } }, /* @__PURE__ */ React2.createElement("i", { className: "tl" }), /* @__PURE__ */ React2.createElement("i", { className: "tr" }), /* @__PURE__ */ React2.createElement("i", { className: "br" }), /* @__PURE__ */ React2.createElement("i", { className: "bl" })));
  }
  function ProgressBar({ label, value = 0, max = 100, showValue = true }) {
    const pct = Math.max(0, Math.min(100, Math.round(value / max * 100)));
    return /* @__PURE__ */ React2.createElement("div", { className: "mcp-prog" }, (label || showValue) && /* @__PURE__ */ React2.createElement("div", { className: "mcp-prog-top" }, /* @__PURE__ */ React2.createElement("span", null, label), showValue && /* @__PURE__ */ React2.createElement("span", null, pct, "%")), /* @__PURE__ */ React2.createElement("div", { className: "mcp-track", role: "progressbar", "aria-valuenow": pct, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": label || "Progress" }, /* @__PURE__ */ React2.createElement("i", { style: { width: pct + "%" } })));
  }
  const G = { success: "check", warning: "warn", error: "error" };
  function StatusMessage({ kind = "success", children }) {
    return /* @__PURE__ */ React2.createElement("p", { className: "mcp-msg mcp-msg-" + kind, role: kind === "error" ? "alert" : "status" }, /* @__PURE__ */ React2.createElement(Icon, { name: G[kind] }), /* @__PURE__ */ React2.createElement("span", null, children));
  }
  const TIME_CHIPS = { tiny: "5–15 min", small: "25–45 min" };
  function Tag({ kind = "daily", children, icon, go }) {
    const ic = icon || (kind === "locked" ? "lock" : null);
    const g = go ?? (kind === "locked" || kind === "open");
    return /* @__PURE__ */ React2.createElement("span", { className: "mcp-tag mcp-tag-" + kind + (g ? " has-go" : "") }, ic && /* @__PURE__ */ React2.createElement(Icon, { name: ic, size: 14 }), children, g && /* @__PURE__ */ React2.createElement(Icon, { name: "next", size: 14, className: "mcp-tag-go" }));
  }
  function Checkbox({ label, checked, defaultChecked, onChange, className = "", ...rest }) {
    return /* @__PURE__ */ React2.createElement("label", { className: ("mcp-check " + className).trim() }, /* @__PURE__ */ React2.createElement("input", { type: "checkbox", checked, defaultChecked, onChange, ...rest }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-box" }, /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("g", { fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeLinecap: "square", strokeLinejoin: "miter" }, /* @__PURE__ */ React2.createElement("path", { d: "M4.5 12.5L9.5 17.5L19.5 6.5" })))), /* @__PURE__ */ React2.createElement("span", null, label));
  }
  function TextField({ label, id, error, hint, type = "text", value, defaultValue, placeholder, onChange, inputRef, autoComplete, className = "", ...rest }) {
    const auto = React2.useId ? React2.useId() : "f";
    const fid = id || "mcp-" + auto;
    const eid = fid + "-err";
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-fld " + className).trim() }, label && /* @__PURE__ */ React2.createElement("label", { htmlFor: fid }, label), /* @__PURE__ */ React2.createElement("input", { ref: inputRef, className: "mcp-in" + (error ? " is-bad" : ""), id: fid, type, value, defaultValue, placeholder, onChange, autoComplete, "aria-invalid": error ? true : void 0, "aria-describedby": error ? eid : void 0, ...rest }), error && /* @__PURE__ */ React2.createElement("span", { className: "mcp-fmsg", id: eid }, /* @__PURE__ */ React2.createElement(Icon, { name: "error" }), error), hint && !error && /* @__PURE__ */ React2.createElement("span", { className: "mcp-hint" }, hint));
  }
  function SearchField({ label, id, placeholder = "Find a game", value, onChange, className = "", ...rest }) {
    const auto = React2.useId ? React2.useId() : "s";
    const fid = id || "mcp-" + auto;
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-fld " + className).trim() }, label && /* @__PURE__ */ React2.createElement("label", { htmlFor: fid }, label), /* @__PURE__ */ React2.createElement("div", { className: "mcp-srch" }, /* @__PURE__ */ React2.createElement(Icon, { name: "search" }), /* @__PURE__ */ React2.createElement("input", { className: "mcp-in", id: fid, type: "search", placeholder, value, onChange, "aria-label": label ? void 0 : placeholder, ...rest })));
  }
  const PARTS = { tilegrid: TileGrid, wordboard: WordBoard, choices: ChoiceButtons, confirm: ConfirmCard, facts: FactRows, stats: StatRow, status: StatusTag, entities: EntityCards, clues: ClueCards, result: ResultCard, track: Track, roll: RollLine, nav: NavButtons, menu: MenuRows, picture: Picture, playcard: PlayCard };
  const WHO = { x: "not in the word", y: "in the word", g: "right spot" };
  function Tiles({ rows }) {
    const label = rows.map((r) => r.word + ": " + r.marks.split("").map((m, i) => r.word[i] + " " + WHO[m]).join(", ")).join(". ");
    return /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-board", role: "img", "aria-label": label }, rows.map((r, i) => /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-chat-row" }, r.word.split("").map((c, k) => /* @__PURE__ */ React2.createElement("span", { key: k, className: "is-" + r.marks[k] }, c)))));
  }
  function chatPart({ b }) {
    if (b.type === "tiles") return /* @__PURE__ */ React2.createElement(Tiles, { rows: b.rows });
    if (b.type === "list") return /* @__PURE__ */ React2.createElement("ul", { className: "mcp-chat-list" }, b.items.map((t, i) => /* @__PURE__ */ React2.createElement("li", { key: i }, chatRich(t))));
    if (b.type === "mono") return /* @__PURE__ */ React2.createElement("pre", { className: "mcp-chat-mono" }, b.text.split(/(\/(?!\/))/).map((t, i) => t === "/" ? /* @__PURE__ */ React2.createElement(React2.Fragment, { key: i }, "/", /* @__PURE__ */ React2.createElement("wbr", null)) : t));
    const P = PARTS[b.type];
    if (P) {
      const { type, ...p } = b;
      return /* @__PURE__ */ React2.createElement(P, { ...p });
    }
    return null;
  }
  const Part$1 = chatPart;
  const paras = (t) => t == null ? [] : Array.isArray(t) ? t : [t];
  const MARK = /\*\*(\S(?:.*?\S)??)\*\*|__(\S(?:.*?\S)??)__|\*([^*\s](?:[^*]*?[^*\s])?)\*/;
  function chatRuns(text, f = {}) {
    const s = String(text), out = [];
    let rest = s;
    for (; ; ) {
      const m = MARK.exec(rest);
      if (!m) {
        if (rest) out.push({ s: rest, ...f });
        return out;
      }
      if (m.index) out.push({ s: rest.slice(0, m.index), ...f });
      const g = m[1] != null ? { b: 1 } : m[2] != null ? { u: 1 } : { i: 1 };
      out.push(...chatRuns(m[1] ?? m[2] ?? m[3], { ...f, ...g }));
      rest = rest.slice(m.index + m[0].length);
    }
  }
  const chatPlain = (t) => chatRuns(t).map((r) => r.s).join("");
  const styled = (r, node, key) => {
    let n = node;
    if (r.u) n = /* @__PURE__ */ React2.createElement("u", null, n);
    if (r.i) n = /* @__PURE__ */ React2.createElement("em", null, n);
    if (r.b) n = /* @__PURE__ */ React2.createElement("strong", null, n);
    return React2.isValidElement(n) && n !== node ? React2.cloneElement(n, { key }) : /* @__PURE__ */ React2.createElement(React2.Fragment, { key }, n);
  };
  function chatRich(text) {
    if (React2.isValidElement(text)) return text;
    const runs = chatRuns(text);
    if (runs.every((r) => !r.b && !r.i && !r.u)) return String(text);
    return runs.map((r, k) => styled(r, r.s, k));
  }
  function chatRichWords(text, wordFn) {
    let j = 0;
    return chatRuns(text).map((r, k) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: k }, styled(r, r.s.split(/(\s+)/).map((w, x) => !w || /^\s+$/.test(w) ? w : /* @__PURE__ */ React2.createElement(React2.Fragment, { key: x }, wordFn(w, j++))), "r")));
  }
  function useChatScroll(body, turns, start) {
    const top = start === "top";
    const [up, setUp] = React2.useState(false);
    React2.useEffect(() => {
      const b = body.current;
      if (!b) return void 0;
      let moved = false;
      const mark = () => {
        const u = top ? b.scrollTop + b.clientHeight < b.scrollHeight - 4 : b.scrollTop > 4;
        b.dataset.more = u ? top ? "down" : "up" : "";
        setUp(u);
      };
      const end = () => {
        if (!moved) b.scrollTop = top ? 0 : b.scrollHeight;
        mark();
      };
      const stop = () => {
        moved = true;
      };
      b.addEventListener("scroll", mark, { passive: true });
      ["wheel", "touchstart", "keydown"].forEach((t2) => b.addEventListener(t2, stop, { passive: true }));
      const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(end) : null;
      if (ro) {
        ro.observe(b);
        [...b.children].forEach((c) => ro.observe(c));
      }
      end();
      const t = setTimeout(end, 600);
      return () => {
        clearTimeout(t);
        if (ro) ro.disconnect();
        b.removeEventListener("scroll", mark);
        ["wheel", "touchstart", "keydown"].forEach((t2) => b.removeEventListener(t2, stop));
      };
    }, [turns]);
    const toStart = () => {
      const b = body.current;
      if (b) b.scrollTo({ top: top ? b.scrollHeight : 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    return [up, toStart];
  }
  function ToolCall({ tool, mark, toolBy, style }) {
    return /* @__PURE__ */ React2.createElement("span", { className: "mcp-chat-call", style }, mark && /* @__PURE__ */ React2.createElement("img", { src: mark, alt: "", width: "16", height: "16" }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-chat-calltxt" }, toolBy && /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("em", null, toolBy, " ·"), " "), "Called ", tool));
  }
  function chatTapTarget(prev, tap) {
    var _a;
    if (!prev || prev.from !== "ai" || !tap) return false;
    const b = (_a = (tap.in || "after") === "blocks" ? prev.blocks : prev.after || []) == null ? void 0 : _a[tap.block ?? 0];
    return !!b && chatTapBlock(b, tap, "taken") !== b;
  }
  const tapItems = (b) => b.type === "choices" ? (b.items || []).map((x) => typeof x === "string" ? x : x.label) : b.type === "nav" ? (b.items || []).map((x) => x.label) : b.type === "result" ? (b.actions || []).map((x) => x.label) : b.type === "menu" ? (b.items || []).map((x) => x.name) : b.type === "playcard" ? (b.actions || []).map((x) => x.label) : null;
  function chatTapBlock(b, tap, state) {
    if (!tap || !state) return b;
    const item = tap.item ?? 0;
    if (b.type === "confirm") {
      const k = typeof item === "number" ? ["cancel", "confirm"][item] : item;
      return k !== "confirm" && k !== "cancel" ? b : state === "taken" ? { ...b, answer: k } : { ...b, pressed: k };
    }
    const names = tapItems(b);
    if (!names) return b;
    const i = typeof item === "number" ? item : names.indexOf(item);
    return i < 0 ? b : state === "taken" ? { ...b, picked: i } : { ...b, pressed: i };
  }
  function chatTurn(t, i, { mark, toolBy, fx, next }) {
    if (t.from === "user") {
      if (!fx) return /* @__PURE__ */ React2.createElement("p", { key: i, className: "mcp-chat-me" }, paras(t.text).map(chatRich));
      const st = fx.piece(i, "u");
      return st && /* @__PURE__ */ React2.createElement("p", { key: i, className: "mcp-chat-me", style: st }, paras(t.text).map(chatRich));
    }
    const tap = next && next.from === "user" && next.tap || null, tapState = tap && (fx ? fx.tap(i + 1) : "taken");
    const hit = (where, k, b) => tap && (tap.in || "after") === where && (tap.block ?? 0) === k ? chatTapBlock(b, tap, tapState) : b;
    if (!fx) return /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-chat-ai" }, t.tool && /* @__PURE__ */ React2.createElement(ToolCall, { tool: t.tool, mark, toolBy }), (t.blocks || []).map((b, k) => /* @__PURE__ */ React2.createElement(Part$1, { key: k, b: hit("blocks", k, b) })), paras(t.text).map((p, k) => /* @__PURE__ */ React2.createElement("p", { key: k }, chatRich(p))), (t.after || []).map((b, k) => /* @__PURE__ */ React2.createElement(Part$1, { key: "a" + k, b: hit("after", k, b) })));
    const blk = (list, pre) => (list || []).map((b, k) => {
      const st = fx.piece(i, pre + k);
      return st && /* @__PURE__ */ React2.createElement("div", { key: pre + k, className: "mcp-chat-fx", style: st }, /* @__PURE__ */ React2.createElement(Part$1, { b: hit(pre === "b" ? "blocks" : "after", k, b) }));
    });
    const call = t.tool && fx.piece(i, "c");
    const kids = [
      call && /* @__PURE__ */ React2.createElement(ToolCall, { key: "c", tool: t.tool, mark, toolBy, style: call }),
      ...blk(t.blocks, "b"),
      ...paras(t.text).map((p, k) => {
        const st = fx.piece(i, "p" + k);
        return st && /* @__PURE__ */ React2.createElement("p", { key: "p" + k, style: st }, fx.words(i, "p" + k, p));
      }),
      ...blk(t.after, "a")
    ].filter(Boolean);
    return kids.length ? /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-chat-ai" }, kids) : null;
  }
  function chatShell({ body, bodyRef, up, toStart, start, title, height, width, fill, inverted, label, more, className, comp, control, extraClass }) {
    const name = label || "A game being played in a chat";
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-chat" + (fill ? " is-fill" : "") + (start === "top" ? " is-top" : "") + (inverted ? " is-inverted" : "") + (extraClass ? " " + extraClass : "") + " " + className).trim(), style: fill ? void 0 : { width: "min(100%," + width + "px)" }, role: "group", "aria-label": name }, title && /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-head" }, title), /* @__PURE__ */ React2.createElement("div", { ref: bodyRef, className: "mcp-chat-body" + (height === "auto" && !fill ? " is-auto" : ""), style: fill || height === "auto" ? void 0 : { height }, tabIndex: 0, role: "region", "aria-label": name + ", scrolls" }, body), /* @__PURE__ */ React2.createElement("button", { type: "button", className: "mcp-chat-up" + (start === "top" ? comp ? " is-down" : " is-down is-bare" : ""), hidden: !up, onClick: toStart, "aria-label": more }, /* @__PURE__ */ React2.createElement(Icon, { name: "down", size: 16, style: start === "top" ? void 0 : { transform: "rotate(180deg)" } })), control, comp);
  }
  const chatParas = paras;
  function chatReply({ action, placeholder = "Reply" }) {
    return /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-comp has-action", role: "group", "aria-label": "Reply" }, /* @__PURE__ */ React2.createElement("span", null, placeholder), action);
  }
  const Reply = chatReply;
  function ChatPicture({ turns, start, title, toolBy, mark, height = 290, width = 360, fill = false, inverted = false, composer = true, action, placeholder = "Reply", label, more = start === "top" ? "On to the latest" : "Back to the start", className = "" }) {
    const body = React2.useRef(null);
    const [up, toStart] = useChatScroll(body, turns, start);
    return chatShell({
      bodyRef: body,
      up,
      toStart,
      start,
      title,
      height,
      width,
      fill,
      inverted,
      label,
      more,
      className,
      body: turns.map((t, i) => chatTurn(t, i, { mark, toolBy, next: turns[i + 1] })),
      comp: composer && action ? /* @__PURE__ */ React2.createElement(Reply, { action, placeholder }) : composer && /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-comp", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("span", null, placeholder), /* @__PURE__ */ React2.createElement("i", null, /* @__PURE__ */ React2.createElement(Icon, { name: "send", size: 16 })))
    });
  }
  const Part = chatPart;
  function ChatSide({ label, blocks, name, inverted = false, className = "" }) {
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-chat mcp-chat-side " + (inverted ? "is-inverted " : "") + className).trim(), role: "group", "aria-label": name || "The game beside the chat" }, label && /* @__PURE__ */ React2.createElement("p", { className: "mcp-chat-side-ed" }, label), /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-side-body" }, blocks.map((b, k) => /* @__PURE__ */ React2.createElement(Part, { key: k, b }))));
  }
  const ART = {
    "daily-puzzles": '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><rect width="100" height="100" fill="#1D1B3A"/><rect x="14" y="14" width="22" height="22" fill="#E5A63B"/><rect x="39" y="14" width="22" height="22" fill="#328A88"/><rect x="64" y="14" width="22" height="22" fill="#E5A63B"/><rect x="14" y="39" width="22" height="22" fill="#328A88"/><rect x="39" y="39" width="22" height="22" fill="#D66847"/><rect x="64" y="39" width="22" height="22" fill="#328A88"/><rect x="14" y="64" width="22" height="22" fill="#E5A63B"/><rect x="39" y="64" width="22" height="22" fill="#328A88"/><rect x="64" y="64" width="22" height="22" fill="#E5A63B"/></svg>',
    "daily-puzzles-diagonal": '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><rect width="100" height="100" fill="#1D1B3A"/><rect x="14" y="14" width="22" height="22" fill="#E5A63B"/><rect x="39" y="39" width="22" height="22" fill="#D66847"/><rect x="64" y="64" width="22" height="22" fill="#328A88"/></svg>',
    "weekly-interrogation": '<svg viewBox="0 0 171 108" preserveAspectRatio="xMidYMid slice"><rect width="171" height="108" fill="#421A28"/><circle cx="75" cy="54" r="36" fill="none" stroke="#D66847" stroke-width="14"/><rect x="107" y="20" width="14" height="68" fill="#F2EBE0"/><rect x="107" y="20" width="14" height="22" fill="#E5A63B"/></svg>',
    "dungeon-quest": '<svg viewBox="0 0 171 108" preserveAspectRatio="xMidYMid slice"><rect width="171" height="108" fill="#163328"/><path d="M31.7,108 L64.4,51.8 L97.2,108Z" fill="#E5A63B"/><path d="M67.6,108 L103.4,40.9 L139.3,108Z" fill="#A390B2"/><path d="M67.6,108 L82.4,80.3 L97.2,108Z" fill="#328A88"/></svg>',
    "dungeon-quest-single": '<svg viewBox="0 0 171 108" preserveAspectRatio="xMidYMid slice"><rect width="171" height="108" fill="#163328"/><path d="M47,108 L93,22 L139,108Z" fill="#A390B2"/></svg>'
  };
  const META = { "daily-puzzles": ["indigo", "centre"], "daily-puzzles-diagonal": ["indigo", "centre"], "weekly-interrogation": ["wine", "centre"], "dungeon-quest": ["forest", "bottom"], "dungeon-quest-single": ["forest", "bottom"] };
  function Cover({ name, art, src, children, onClick, fill = false, ground, extend, className = "" }) {
    const m = META[art] || [];
    const g = ground || m[0] || "indigo";
    const x = extend || m[1];
    if (fill && !x && typeof console !== "undefined") console.warn('Cover: fill needs the asset to declare extend ("bottom" or "centre").');
    const cls = "mcp-cover" + (fill ? " is-fill is-" + g + " from-" + (x || "centre") : "") + (className ? " " + className : "");
    const inner = children ? children : src ? /* @__PURE__ */ React2.createElement("img", { src, alt: "" }) : ART[art] ? /* @__PURE__ */ React2.createElement("span", { style: { display: "contents" }, dangerouslySetInnerHTML: { __html: ART[art] } }) : null;
    const Tag2 = onClick ? "button" : "figure";
    return /* @__PURE__ */ React2.createElement(Tag2, { className: cls, onClick, type: onClick ? "button" : void 0, style: onClick ? { background: "none", border: 0, padding: 0, cursor: "pointer", textAlign: "left", color: "inherit", font: "inherit" } : void 0 }, !children && !src && ART[art] ? /* @__PURE__ */ React2.createElement("div", { className: "mcp-cover-art", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: ART[art] } }) : /* @__PURE__ */ React2.createElement("div", { className: "mcp-cover-art", "aria-hidden": "true" }, inner), name && (onClick ? /* @__PURE__ */ React2.createElement("span", { className: "mcp-cover-name" }, name) : /* @__PURE__ */ React2.createElement("figcaption", { className: "mcp-cover-name" }, name)));
  }
  const dg = () => /* @__PURE__ */ React2.createElement("div", { className: "mcp-art-dg" }, [0, 1, 2, 3].map((r) => /* @__PURE__ */ React2.createElement("div", { key: r }, [0, 1, 2, 3].map((c) => /* @__PURE__ */ React2.createElement("b", { key: c, style: { "--s": (r + 3 - c) * 20 } })))));
  const cb = () => /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-cb-bar mcp-art-cb-1" }), /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-cb-bar mcp-art-cb-2" }), /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-cb-bar mcp-art-cb-3" }), /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-cb-sun" }));
  const hu = () => /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-hu-sun" }), /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-hu-peak" }), /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-hu-teal" }), /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-hu-cream" }));
  const dm = () => /* @__PURE__ */ React2.createElement("div", { className: "mcp-art-st" }, /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-dm-ring" }), /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-dm-bar" }), /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-dm-cap" }));
  const dw = () => /* @__PURE__ */ React2.createElement("div", { className: "mcp-art-st" }, /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-dw mcp-art-dw-1" }), /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-dw mcp-art-dw-2" }), /* @__PURE__ */ React2.createElement("i", { className: "mcp-art-dw mcp-art-dw-3" }));
  const PIECES = { groups: { body: dg }, casebook: { body: cb }, hunter: { body: hu, bg: "forest" }, mystery: { body: dm, bg: "wine" }, word: { body: dw, bg: "forest" } };
  const RATIO = { square: "mcp-art-1", landscape: "mcp-art-43", wide: "mcp-art-3" };
  function GameArt({ art, shape = "landscape", className = "" }) {
    const p = PIECES[art];
    if (!p) return null;
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-art " + RATIO[shape] + (p.bg ? " is-" + p.bg + " " : " ") + className).trim(), "aria-hidden": "true" }, p.body());
  }
  const PACE = { lead: 500, type: 32, typeMin: 450, typeMax: 1600, send: 300, enter: 260, think: 700, call: 450, word: 55, wordIn: 140, gap: 300, tap: 140, tapSend: 240, user: 450, read: 1400, end: 4e3 };
  function ease(x) {
    const cx = 0.48, bx = 3 * (0.3 - 0.16) - cx, ax = 1 - cx - bx, cy = 3, by = -3, ay = 1;
    let t = x;
    for (let n = 0; n < 8; n++) {
      const e = ((ax * t + bx) * t + cx) * t - x, d = (3 * ax * t + 2 * bx) * t + cx;
      if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
      t = Math.min(1, Math.max(0, t - e / d));
    }
    return ((ay * t + by) * t + cy) * t;
  }
  const c01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
  const nWords = (s) => chatPlain(s).split(/\s+/).filter(Boolean).length;
  function timeline(turns, pace, composer) {
    const p = { ...PACE, ...pace };
    const sp = p.speed > 0 ? p.speed : 1;
    const d = (x) => x / sp;
    let t = d(p.lead), last = 0;
    const out = [];
    const put = (pieces, k, dur) => {
      pieces[k] = { at: t };
      last = Math.max(last, t + d(p.enter));
      t += d(p.enter) + dur;
    };
    turns.forEach((tu, n) => {
      const pieces = {};
      let type = null, tap = null;
      if (tu.from === "user") {
        if (tu.tap && chatTapTarget(turns[n - 1], tu.tap)) {
          tap = { down: t, up: t + d(p.tap) };
          t += d(p.tap) + d(p.tapSend);
        } else if (composer && !tu.tap) {
          const text = chatParas(tu.text).map(chatPlain).join(" ");
          const dur = d(Math.min(p.typeMax, Math.max(p.typeMin, text.length / p.type * 1e3)));
          type = { start: t, end: t + dur, text };
          t += dur + d(p.send);
        }
        put(pieces, "u", d(tu.hold ?? p.user));
      } else {
        t += d(p.think);
        if (tu.tool) put(pieces, "c", d(p.call));
        (tu.blocks || []).forEach((b, k) => put(pieces, "b" + k, d(p.gap)));
        chatParas(tu.text).forEach((s, k) => {
          const n2 = nWords(s);
          pieces["p" + k] = { at: t, n: n2, word: d(p.word) };
          const end = t + Math.max(0, n2 - 1) * d(p.word) + d(p.wordIn);
          last = Math.max(last, end);
          t = end + d(p.gap);
        });
        (tu.after || []).forEach((b, k) => put(pieces, "a" + k, d(p.gap)));
        t += d(tu.hold ?? p.read) - d(p.gap);
      }
      out.push({ pieces, type, tap });
    });
    return { turns: out, total: last, end: d(p.end), enter: d(p.enter), wordIn: d(p.wordIn) };
  }
  function enter(T, at, dur) {
    if (T < at) return null;
    const q = c01((T - at) / dur);
    const e = q >= 1 ? 1 : ease(q);
    return { opacity: +e.toFixed(4), transform: "translateY(" + ((1 - e) * 4).toFixed(2) + "px)" };
  }
  function frame(tl, T) {
    const fx = {
      piece: (i, k) => {
        const p = tl.turns[i] && tl.turns[i].pieces[k];
        return p ? enter(T, p.at, tl.enter) : {};
      },
      words: (i, k, text) => {
        const p = tl.turns[i] && tl.turns[i].pieces[k];
        if (!p || T >= p.at + Math.max(0, p.n - 1) * p.word + tl.wordIn) return chatRich(text);
        return chatRichWords(text, (w, j) => {
          const o = c01((T - (p.at + j * p.word)) / tl.wordIn);
          return /* @__PURE__ */ React2.createElement("span", { style: { opacity: +o.toFixed(4) } }, w);
        });
      },
      // A tap turn's button: null before the touch, 'pressed' while the finger is down, 'taken' from the release on.
      tap: (j) => {
        const k = tl.turns[j] && tl.turns[j].tap;
        return !k || T < k.down ? null : T < k.up ? "pressed" : "taken";
      }
    };
    let typed = null, sent = false;
    tl.turns.forEach(({ type, pieces }) => {
      if (!type) return;
      const at = pieces.u.at;
      if (T >= type.start && T < at) {
        const n = Math.min(type.text.length, Math.floor(c01((T - type.start) / (type.end - type.start)) * type.text.length));
        typed = { text: type.text.slice(0, n), caret: T < type.end || Math.floor((T - type.end) / 150) % 2 === 1 };
      }
      if (T >= at && T < at + 120) sent = true;
    });
    return { fx, typed, sent };
  }
  function useReducedMotion() {
    const q = "(prefers-reduced-motion: reduce)";
    const [r, setR] = React2.useState(() => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(q).matches);
    React2.useEffect(() => {
      if (!window.matchMedia) return void 0;
      const m = window.matchMedia(q), f = () => setR(m.matches);
      if (m.addEventListener) m.addEventListener("change", f);
      else m.addListener(f);
      return () => {
        if (m.removeEventListener) m.removeEventListener("change", f);
        else m.removeListener(f);
      };
    }, []);
    return r;
  }
  function usePlaybackScroll(body, pinned) {
    const follow = React2.useRef(true), touched = React2.useRef(false);
    const [up, setUp] = React2.useState(false);
    React2.useLayoutEffect(() => {
      const b = body.current;
      if (!b) return;
      if (pinned || follow.current) b.scrollTop = b.scrollHeight;
      const u = b.scrollTop > 4;
      b.dataset.more = u ? "up" : "";
      setUp(u);
    });
    React2.useEffect(() => {
      const b = body.current;
      if (!b) return void 0;
      const take = () => {
        touched.current = true;
      };
      const mark = () => {
        if (touched.current) follow.current = b.scrollHeight - b.scrollTop - b.clientHeight < 8;
        const u = b.scrollTop > 4;
        b.dataset.more = u ? "up" : "";
        setUp(u);
      };
      b.addEventListener("scroll", mark, { passive: true });
      ["wheel", "touchstart", "keydown"].forEach((t) => b.addEventListener(t, take, { passive: true }));
      return () => {
        b.removeEventListener("scroll", mark);
        ["wheel", "touchstart", "keydown"].forEach((t) => b.removeEventListener(t, take));
      };
    }, []);
    const toStart = () => {
      const b = body.current;
      if (!b) return;
      touched.current = true;
      follow.current = false;
      b.scrollTo({ top: 0, behavior: "smooth" });
    };
    const rejoin = () => {
      follow.current = true;
      touched.current = false;
    };
    return [up, toStart, rejoin];
  }
  function ChatPlayback({ turns, time, autoplay = true, loop = false, speed = 1, pace, title, toolBy, mark, height = 290, width = 360, fill = false, inverted = false, composer = true, placeholder = "Reply", label, more = "Back to the start", pauseLabel = "Pause", playLabel = "Play", replayLabel = "Play again", className = "" }) {
    const reduced = useReducedMotion();
    const tl = React2.useMemo(() => timeline(turns, { ...pace, speed }, composer), [turns, JSON.stringify(pace || {}), speed, composer]);
    const given = typeof time === "number" && isFinite(time);
    const cycle = tl.total + tl.end;
    const [own, setOwn] = React2.useState(0);
    const [playing, setPlaying] = React2.useState(autoplay);
    const body = React2.useRef(null);
    const [up, toStart, rejoin] = usePlaybackScroll(body, given);
    React2.useEffect(() => {
      if (given || reduced || !playing) return void 0;
      let raf, last = null;
      const step = (now) => {
        const dt = last == null ? 0 : Math.min(250, now - last);
        last = now;
        setOwn((t) => {
          const n = t + dt;
          if (loop) {
            if (n >= cycle) {
              rejoin();
              return n - cycle;
            }
            return n;
          }
          return Math.min(n, tl.total);
        });
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    }, [given, reduced, playing, loop, tl]);
    const T = given ? loop ? (time % cycle + cycle) % cycle : Math.max(0, Math.min(time, tl.total)) : own;
    const done = !loop && T >= tl.total;
    React2.useEffect(() => {
      if (!given && done && playing) setPlaying(false);
    }, [done]);
    if (reduced) return /* @__PURE__ */ React2.createElement(ChatPicture, { turns, title, toolBy, mark, height, width, fill, inverted, composer, placeholder, label, more, className });
    const { fx, typed, sent } = frame(tl, T);
    const press = () => {
      if (playing) setPlaying(false);
      else {
        if (done) {
          setOwn(0);
          rejoin();
        }
        setPlaying(true);
      }
    };
    const ctl = given ? null : /* @__PURE__ */ React2.createElement("button", { type: "button", className: "mcp-chat-pause", onClick: press, "aria-label": playing ? pauseLabel : done ? replayLabel : playLabel }, /* @__PURE__ */ React2.createElement(Icon, { name: playing ? "pause" : "play", size: 16 }));
    return chatShell({
      bodyRef: body,
      up,
      toStart,
      title,
      height,
      width,
      fill,
      inverted,
      label,
      more,
      className,
      extraClass: "is-playback",
      control: ctl,
      body: turns.map((t, i) => chatTurn(t, i, { mark, toolBy, fx, next: turns[i + 1] })),
      comp: composer && /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-comp", "aria-hidden": "true" }, typed ? /* @__PURE__ */ React2.createElement("span", { className: "mcp-chat-typed" }, typed.text, /* @__PURE__ */ React2.createElement("span", { className: "mcp-chat-caret", style: { opacity: typed.caret ? 1 : 0 } })) : /* @__PURE__ */ React2.createElement("span", null, placeholder), /* @__PURE__ */ React2.createElement("i", { className: sent ? "is-sent" : void 0 }, /* @__PURE__ */ React2.createElement(Icon, { name: "send", size: 16 })))
    });
  }
  ChatPlayback.duration = (turns, { pace, speed = 1, composer = true } = {}) => timeline(turns, { ...pace, speed }, composer).total;
  function SpeechBubble({ children, wrap = false, copy = false, edge = false, onCopy, className = "" }) {
    const [done, setDone] = React2.useState(false);
    React2.useEffect(() => {
      if (!done) return void 0;
      const t = setTimeout(() => setDone(false), 2400);
      return () => clearTimeout(t);
    }, [done]);
    const cls = ("mcp-say" + (wrap ? " is-wrap" : "") + (edge ? " is-edge" : "") + (copy ? " is-copy" : "") + (copy && done ? " is-done" : "") + " " + className).trim();
    if (!copy) return /* @__PURE__ */ React2.createElement("span", { className: cls }, children);
    const text = React2.Children.toArray(children).filter((c) => typeof c === "string" || typeof c === "number").join("");
    const click = () => {
      if (!onCopy) {
        if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {
        });
        setDone(true);
        return;
      }
      Promise.resolve(onCopy(text)).then((ok) => {
        if (ok !== false) setDone(true);
      });
    };
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("button", { type: "button", className: cls, "aria-label": "Copy: " + text, onClick: click }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-say-in" }, /* @__PURE__ */ React2.createElement("span", { className: "a" }, children), done && /* @__PURE__ */ React2.createElement("span", { className: "b", "aria-hidden": "true" }, "Copied"))), /* @__PURE__ */ React2.createElement("span", { className: "mcp-say-live", role: "status" }, done ? "Copied" : ""));
  }
  const SessionCard = ({ r, board, rows, last, className = "", style }) => /* @__PURE__ */ React2.createElement("section", { className: "dv2 gs-sc " + className, style, "aria-label": "How it went" }, r && /* @__PURE__ */ React2.createElement("div", { className: "dv7r-band" }, /* @__PURE__ */ React2.createElement("h2", { className: "dv7r-word is-" + r.tone }, r.word)), /* @__PURE__ */ React2.createElement("div", { className: "gs-sc-duo" }, /* @__PURE__ */ React2.createElement("div", { className: "gs-sc-board" }, board), /* @__PURE__ */ React2.createElement("div", { className: "gs-sc-panel" }, rows.map(([cap, fig]) => /* @__PURE__ */ React2.createElement("div", { key: cap, className: "gs-sc-row" }, /* @__PURE__ */ React2.createElement("span", { className: "gs-sc-cap" }, cap), fig)), last)));
  function Disclosure({ title, children, defaultOpen = false }) {
    const [open, setOpen] = React2.useState(defaultOpen);
    const { pressed, handlers } = usePress();
    const id = (React2.useId ? React2.useId() : "d") + "-body";
    return /* @__PURE__ */ React2.createElement("div", { className: "mcp-disc" }, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "mcp-disc-btn" + (pressed ? " is-pressed" : ""), "aria-expanded": open, "aria-controls": id, onClick: () => setOpen((o) => !o), ...handlers }, /* @__PURE__ */ React2.createElement("span", null, title), /* @__PURE__ */ React2.createElement(Icon, { name: "down" })), /* @__PURE__ */ React2.createElement("div", { className: "mcp-disc-body" + (open ? " is-open" : ""), id }, /* @__PURE__ */ React2.createElement("div", null, typeof children === "string" ? /* @__PURE__ */ React2.createElement("p", null, children) : children)));
  }
  const said$1 = /* @__PURE__ */ new Set();
  const warn$1 = (m) => {
    if (!said$1.has(m)) {
      said$1.add(m);
      console.warn("MoveRow: " + m);
    }
  };
  const isText$1 = (v) => typeof v === "string" || typeof v === "number";
  function MoveList({ children, label, className = "" }) {
    return /* @__PURE__ */ React2.createElement("ol", { className: ("mcp-rows mcp-moves " + className).trim(), "aria-label": label }, React2.Children.map(children, (c, i) => c && /* @__PURE__ */ React2.createElement("li", { key: i }, c)));
  }
  function MoveRow({ label, parts, className = "" }) {
    if (!isText$1(label)) warn$1('label is plain text: the line’s name ("Dexterity", "Guess 1").');
    const list = (Array.isArray(parts) ? parts : parts == null ? [] : [parts]).filter((p) => {
      if (isText$1(p)) return true;
      warn$1("parts are plain strings; a part that isn’t is dropped.");
      return false;
    }).map(String);
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-move " + className).trim() }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-move-label" }, label), list.length > 0 && /* @__PURE__ */ React2.createElement("span", { className: "mcp-move-parts" }, list.map((p, i) => /* @__PURE__ */ React2.createElement("span", { key: i, className: i === 0 ? "mcp-move-lead" : "mcp-move-rest" }, i > 0 && /* @__PURE__ */ React2.createElement("span", { className: "mcp-move-sep" }, ", "), p))));
  }
  const SessionMoves = ({ s }) => /* @__PURE__ */ React2.createElement("section", { className: "gs-moves" }, /* @__PURE__ */ React2.createElement(Disclosure, { title: "Every move (" + s.lines.length + ")" }, /* @__PURE__ */ React2.createElement(MoveList, { label: "Every move" }, s.lines.map((l, i) => /* @__PURE__ */ React2.createElement(MoveRow, { key: i, label: l[0], parts: l.slice(1) })))));
  const SheetFold = ({ open, children }) => {
    const kept = React2.useRef(null);
    if (open) kept.current = children;
    return /* @__PURE__ */ React2.createElement("div", { className: "esx-fold" + (open ? " is-open" : "") }, /* @__PURE__ */ React2.createElement("div", null, open ? children : kept.current));
  };
  const CountFigure = ({ n, of, cap }) => /* @__PURE__ */ React2.createElement("div", { className: "slv-big", role: "img", "aria-label": n + " of " + of + (cap ? " " + cap : "") }, /* @__PURE__ */ React2.createElement("b", { "aria-hidden": "true" }, n), /* @__PURE__ */ React2.createElement("small", { "aria-hidden": "true" }, "/", of, cap ? " " + cap : ""));
  const accLow = (x) => x.charAt(0).toLowerCase() + x.slice(1);
  const accWithWhere = (cs) => "with the " + accLow(cs.truth[1]) + ", in the " + accLow(cs.truth[2]) + ".";
  const accResult = (p) => p.live ? { tone: "live", word: "In progress" } : p.right ? { tone: "ok", word: "Solved" } : { tone: "bad", word: "Failed" };
  const ACC_IC = {
    scene: "M3 21h18M5 21V10l7-6 7 6v11M10 21v-5h4v5",
    suspects: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21c0-4 3.4-6 7.5-6s7.5 2 7.5 6",
    weapons: "M5 19L17 7M14 4l6 6M4 20l2-2",
    places: "M6 21V3.5h12V21M3.5 21h17M14.5 12.5h.01",
    hints: "M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3zM9.5 19h5M10.5 21.5h3"
  };
  const accGroups = (p) => {
    const C = p.cs;
    const named = (k, list) => list.map(([name, text]) => ({ id: k + ":" + name, name, text }));
    return [
      { key: "scene", head: "Setting", items: C.scene, count: null },
      { key: "suspects", head: "Suspects", items: named("s", C.suspects), count: null },
      { key: "weapons", head: "Weapons", items: named("w", C.weapons), count: null },
      { key: "places", head: "Places", items: named("p", C.places), count: null },
      { key: "clues", head: "Clues", items: C.clues.map((text, i) => ({ id: "c" + i, name: "Clue " + (i + 1), text })) },
      { key: "hints", head: "Hints", items: C.hints.slice(0, p.hints).map((text, i) => ({ id: "h" + i, name: "Hint " + (i + 1), text })) }
    ];
  };
  const AccIcon = ({ k }) => k === "clues" ? /* @__PURE__ */ React2.createElement("span", { className: "esx-mk", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("i", { className: "esx-slip" })) : /* @__PURE__ */ React2.createElement("span", { className: "esx-mk acc-ic", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 24 24", width: "16", height: "16", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "square", strokeLinejoin: "miter" }, /* @__PURE__ */ React2.createElement("path", { d: ACC_IC[k] })));
  const AccuseNotebook = ({ p }) => {
    const g = React2.useMemo(() => accGroups(p), [p]);
    const [open, setOpen] = React2.useState(null);
    const [sel, setSel] = React2.useState(null);
    const grp = g.find((x) => x.key === open);
    const it = sel && grp && grp.items.find((x) => x.id === sel);
    return /* @__PURE__ */ React2.createElement("section", { className: "dv4 esx-sheet acc-nb", "aria-label": "Notebook" }, /* @__PURE__ */ React2.createElement("span", { className: "gs-sc-cap" }, "Notebook"), /* @__PURE__ */ React2.createElement("div", { className: "acc-tabs", role: "tablist", "data-open": grp ? "y" : "n" }, g.map((x) => /* @__PURE__ */ React2.createElement(
      "button",
      {
        key: x.key,
        type: "button",
        role: "tab",
        "aria-selected": open === x.key,
        "aria-expanded": open === x.key,
        disabled: !x.items.length,
        "aria-label": x.head + (x.count === null ? "" : " " + x.items.length),
        className: "acc-tab" + (open === x.key ? " is-open" : ""),
        onClick: () => {
          setOpen(open === x.key ? null : x.key);
          setSel(null);
        }
      },
      /* @__PURE__ */ React2.createElement("span", { className: "acc-tl" }, /* @__PURE__ */ React2.createElement(AccIcon, { k: x.key }), /* @__PURE__ */ React2.createElement("span", { className: "acc-tn" }, x.head)),
      /* @__PURE__ */ React2.createElement("b", { className: "esx-num" }, x.count === null ? " " : x.items.length)
    ))), /* @__PURE__ */ React2.createElement(SheetFold, { open: !!grp }, grp && /* @__PURE__ */ React2.createElement("div", { className: "acc-folder", role: "tabpanel", "aria-label": grp.head }, /* @__PURE__ */ React2.createElement("span", { className: "acc-fh" }, grp.head), /* @__PURE__ */ React2.createElement("div", { key: grp.key, className: "esx-chips esx-in" }, grp.items.map((x) => /* @__PURE__ */ React2.createElement("button", { key: x.id, type: "button", className: "esx-chip", "aria-expanded": sel === x.id, onClick: () => setSel(sel === x.id ? null : x.id) }, /* @__PURE__ */ React2.createElement("b", null, x.name)))), /* @__PURE__ */ React2.createElement(SheetFold, { open: !!it }, it && /* @__PURE__ */ React2.createElement("div", { key: it.id, className: "esx-read esx-in" }, /* @__PURE__ */ React2.createElement("span", { className: "esx-nm" }, /* @__PURE__ */ React2.createElement("b", null, it.name)), /* @__PURE__ */ React2.createElement("p", { className: "esx-tx" }, it.text))))));
  };
  const accSeed = (s) => {
    let h = 2166136261;
    for (const c of s) {
      h ^= c.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return () => {
      h += 1831565813;
      let t = h;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  };
  const accSmooth = (p) => {
    let d = "M" + p[0][0].toFixed(1) + " " + p[0][1].toFixed(1);
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i];
      const b = p[i];
      const c = p[i + 1];
      const e = p[i + 2] || c;
      d += " C" + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map((v) => v.toFixed(1)).join(" ");
    }
    return d;
  };
  const accRing = (L, T, R, B, r) => {
    const cx = (L + R) / 2;
    const cy = (T + B) / 2;
    const rx = (R - L) / 2;
    const ry = (B - T) / 2;
    const tilt = (r() - 0.5) * 0.06;
    const a0 = -2 + (r() - 0.5) * 0.4;
    const p = [];
    for (let i = 0; i <= 22; i++) {
      const t = i / 22;
      const a = a0 + Math.PI * 2.2 * t;
      const f = 1 + (r() - 0.5) * 0.05 + 0.08 * (t - 0.5);
      const x = Math.cos(a) * rx * f;
      const y = Math.sin(a) * ry * f;
      p.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]);
    }
    return accSmooth(p);
  };
  const accLine = (x1, x2, y, r) => {
    const p = [];
    const n = Math.max(2, Math.round((x2 - x1) / 30));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      p.push([x1 + (x2 - x1) * t, y + 0.8 * (t - 0.5) + (r() - 0.5) * 1.2]);
    }
    return accSmooth(p);
  };
  const accRects = (el) => {
    const g = document.createRange();
    g.selectNodeContents(el.firstChild);
    return [...g.getClientRects()].filter((q) => q.width > 1);
  };
  const accDraw = (host, ov) => {
    const H = host.getBoundingClientRect();
    let out = "";
    host.querySelectorAll("[data-pen]").forEach((el) => {
      const k = el.dataset.pen;
      const r = accSeed(el.textContent + k);
      const rs = accRects(el);
      if (!rs.length) return;
      const L = Math.min(...rs.map((q) => q.left)) - H.left;
      const R = Math.max(...rs.map((q) => q.right)) - H.left;
      const T = Math.min(...rs.map((q) => q.top)) - H.top;
      const B = Math.max(...rs.map((q) => q.bottom)) - H.top;
      const C = el.closest(".acc-col").getBoundingClientRect();
      if (k !== "miss") out += '<path class="' + (k === "right" ? "g" : "a") + '" d="' + accRing(Math.max(L - 7, C.left - H.left - 5), T - 4, Math.min(R + 7, C.right - H.left + 5), B + 3, r) + '"/>';
      else rs.forEach((q) => {
        out += '<path class="g" d="' + accLine(q.left - H.left - 1, q.right - H.left + 1, q.bottom - H.top + 1, r) + '"/>';
      });
    });
    ov.innerHTML = out;
  };
  const ACC_HEADS = ["Suspects", "Weapons", "Places"];
  const AccuseBoard = ({ p }) => {
    const host = React2.useRef(null);
    const ov = React2.useRef(null);
    React2.useLayoutEffect(() => {
      const draw = () => host.current && accDraw(host.current, ov.current);
      draw();
      if (document.fonts) document.fonts.ready.then(draw);
      const ro = new ResizeObserver(draw);
      ro.observe(host.current);
      return () => ro.disconnect();
    }, [p]);
    const mark = (k, name) => {
      if (!p.pick) return null;
      const mine = p.pick[k] === name;
      const t = p.cs.truth[k] === name;
      return mine ? t ? "right" : "wrong" : t ? "miss" : null;
    };
    const say = { right: ", your pick, right", wrong: ", your pick, wrong", miss: ", the answer" };
    return /* @__PURE__ */ React2.createElement("div", { className: "acc-bd", ref: host }, [p.cs.suspects, p.cs.weapons, p.cs.places].map((list, k) => /* @__PURE__ */ React2.createElement("div", { key: k, className: "acc-col" }, /* @__PURE__ */ React2.createElement("span", { className: "gs-sc-cap" }, ACC_HEADS[k]), /* @__PURE__ */ React2.createElement("ul", null, list.map(([name]) => {
      const m = mark(k, name);
      return /* @__PURE__ */ React2.createElement("li", { key: name }, m ? /* @__PURE__ */ React2.createElement("span", { className: "acc-m", "data-pen": m }, name, /* @__PURE__ */ React2.createElement("span", { className: "acc-sr" }, say[m])) : name);
    })))), /* @__PURE__ */ React2.createElement("svg", { className: "acc-ov", ref: ov, "aria-hidden": "true" }));
  };
  const AccuseCulprit = ({ p }) => p.live ? /* @__PURE__ */ React2.createElement("div", { className: "acc-case is-open" }, /* @__PURE__ */ React2.createElement("span", { className: "acc-tag" }, "Case open"), /* @__PURE__ */ React2.createElement("span", { className: "acc-blank" }), /* @__PURE__ */ React2.createElement("span", { className: "acc-blank is-s" })) : /* @__PURE__ */ React2.createElement("div", { className: "acc-case" }, /* @__PURE__ */ React2.createElement("span", { className: "acc-tag " + (p.right ? "is-ok" : "is-bad") }, p.right ? "Case closed" : "Case cold"), /* @__PURE__ */ React2.createElement("span", { className: "acc-name" }, p.cs.truth[0]), /* @__PURE__ */ React2.createElement("span", { className: "acc-sent" }, accWithWhere(p.cs)));
  const AccuseHints = ({ p }) => /* @__PURE__ */ React2.createElement("div", { className: "acc-hc" + (p.live ? " is-open" : "") }, /* @__PURE__ */ React2.createElement(CountFigure, { n: p.hints, of: 2 }));
  const accPlay = (s) => ({ ...s.acc, r: accResult(s.acc), where: s.acc.cs ? accWithWhere(s.acc.cs) : null });
  const AccuseSession = ({ s }) => {
    const p = accPlay(s);
    return /* @__PURE__ */ React2.createElement("div", { className: "dv4-lay" }, /* @__PURE__ */ React2.createElement(AccuseNotebook, { p }), /* @__PURE__ */ React2.createElement(
      SessionCard,
      {
        r: p.r,
        className: "acc-card",
        board: /* @__PURE__ */ React2.createElement(AccuseBoard, { p }),
        rows: [["Hints", /* @__PURE__ */ React2.createElement(AccuseHints, { p })], ["The culprit", /* @__PURE__ */ React2.createElement(AccuseCulprit, { p })]]
      }
    ), s.lines.length > 0 && /* @__PURE__ */ React2.createElement(SessionMoves, { s }));
  };
  AccuseSession.read = accPlay;
  AccuseSession.sample = {
    kind: "puzzle",
    gid: "mystery",
    game: "Accuse",
    art: "murder",
    number: 64,
    date: "Tuesday 6 October",
    hints: 2,
    live: false,
    loss: true,
    result: "Failed",
    share: "Failed",
    shareLines: ["Accuse No. 64 · failed · 2 hints 💡💡", "suspect ✗ · weapon ✓ · place ✓"],
    lines: [
      ["Hint", "Anneliese Berger was not in the games room."],
      ["Hint", "Whoever carried the snow shovel was not in the great hall."],
      ["Accusation", "Rick Dawson: Wrong", "the snow shovel: Right", "the cable car hut: Right"]
    ],
    acc: {
      hints: 2,
      pick: ["Rick Dawson", "Snow shovel", "Cable car hut"],
      live: false,
      right: false,
      cs: {
        no: 64,
        // The deployed case's scene, word for word: the setting's description, then who the victim was (case-generator.ts).
        scene: [{ id: "scene", name: "The scene", text: "An avalanche has blocked the only road down the mountain, and the guests are stuck at the Edelweiss Lodge until the snowploughs come. Klaus Berger had raised the prices, called in old debts and insulted every one of his guests at dinner." }],
        suspects: [
          ["Mr Piers Fairfax", "A land agent who wants to build a hotel where the lodge stands."],
          ["Toby Lang", "A young instructor whose job depends on Berger’s mood."],
          ["Anneliese Berger", "His wife, who wants a divorce he refuses to give."],
          ["Rick Dawson", "A champion skier whose medal Berger said was won by cheating."]
        ],
        weapons: [
          ["Hunting knife", "With a short, sharp blade."],
          ["Bottle of schnapps", "Strong, and nearly full."],
          ["Snow shovel", "Steel-edged."],
          ["Climbing rope", "Red, and very strong."]
        ],
        places: [
          ["Great hall", "Antlers over a stone fireplace."],
          ["Games room", "A dartboard and a chess table."],
          ["Cable car hut", "A cold hut at the top of the lift."],
          ["Cellar bar", "Low, warm and full of pipe smoke."]
        ],
        clues: [
          "Whoever carried the snow shovel was not in the games room.",
          "The killer was in the cable car hut.",
          "Anneliese Berger was not in the great hall.",
          "Anneliese Berger carried the snow shovel.",
          "Rick Dawson was in the cellar bar."
        ],
        hints: ["Anneliese Berger was not in the games room.", "Whoever carried the snow shovel was not in the great hall."],
        truth: ["Anneliese Berger", "Snow shovel", "Cable car hut"]
      }
    }
  };
  const chnRead = (s) => {
    const P = s.play;
    const last = P.w.length - 1;
    const w = P.w.map((word, i) => {
      const end = i === 0 || i === last;
      return { i, word, state: end ? "end" : "hidden", shown: end ? word.length : 1 };
    });
    const g = P.p.map(([guess, k, near], j) => {
      const x = w[k];
      let res;
      if (guess === x.word) {
        res = "right";
        x.state = "found";
      } else {
        x.shown += 1;
        res = x.shown >= x.word.length ? "given" : near ? "near" : "wrong";
        if (res === "given") {
          x.state = "given";
          x.shown = x.word.length;
        }
      }
      return { n: j + 1, res };
    });
    const r = s.live ? { tone: "live", word: "In progress" } : w.some((x) => x.state === "given") ? { tone: "bad", word: "Failed" } : { tone: "ok", word: "Solved" };
    return { w, g, r, long: Math.max(...w.map((x) => x.state === "hidden" ? x.shown + 1 : x.word.length)) };
  };
  const ChainTiles = ({ x }) => x.state === "hidden" ? /* @__PURE__ */ React2.createElement("div", { className: "chn-row", role: "img", "aria-label": "Starts " + x.word.slice(0, x.shown) }, x.word.slice(0, x.shown).split("").map((ch, j) => /* @__PURE__ */ React2.createElement("span", { key: j, className: "wd-t chn-t is-shown", "aria-hidden": "true" }, ch)), /* @__PURE__ */ React2.createElement("span", { className: "wd-t chn-t is-more", "aria-hidden": "true" })) : /* @__PURE__ */ React2.createElement("div", { className: "chn-row", role: "img", "aria-label": x.word + (x.state === "given" ? ", given away" : "") }, x.word.split("").map((ch, j) => /* @__PURE__ */ React2.createElement(
    "span",
    {
      key: j,
      "aria-hidden": "true",
      className: "wd-t chn-t is-" + (x.state === "end" ? "end" : x.state === "given" ? "given" : j < x.shown ? "shown" : "found")
    },
    ch
  )));
  const ChainJoint = () => /* @__PURE__ */ React2.createElement("div", { className: "chn-joint", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("svg", { width: "16", height: "22", viewBox: "0 0 16 22" }, /* @__PURE__ */ React2.createElement("rect", { x: "1.5", y: "1.5", width: "8", height: "12", rx: "4" }), /* @__PURE__ */ React2.createElement("rect", { x: "6.5", y: "8.5", width: "8", height: "12", rx: "4" })));
  const CHN_W = 16;
  const CHN_H = 30;
  const CHN_STEP = CHN_H + 8;
  const CHN_P = 2 * (CHN_H - CHN_W) + Math.PI * CHN_W;
  const CHN_GAP = { wrong: 14, near: 6, given: 8 };
  const chnDash = (res) => res === "right" ? void 0 : res === "given" ? CHN_P / 2 - CHN_GAP.given + " " + CHN_GAP.given : CHN_P - CHN_GAP[res] + " " + CHN_GAP[res];
  const chnOffset = (res, across) => res === "right" ? void 0 : CHN_P - CHN_GAP[res] / 2 - (across ? (CHN_H - CHN_W) / 2 : Math.PI * CHN_W / 4 + (CHN_H - CHN_W) / 2);
  const ChnLoop = ({ res, x, y, across }) => /* @__PURE__ */ React2.createElement(
    "rect",
    {
      x,
      y,
      width: across ? CHN_H : CHN_W,
      height: across ? CHN_W : CHN_H,
      rx: CHN_W / 2,
      className: "chn-loop is-" + res,
      strokeDasharray: chnDash(res),
      strokeDashoffset: chnOffset(res, across)
    }
  );
  const ChainLink = ({ g, across }) => {
    const len = 8 + (g.length - 1) * CHN_STEP + CHN_H;
    return across ? /* @__PURE__ */ React2.createElement("svg", { className: "chn-chain is-across", width: len, height: "46", viewBox: "0 0 " + len + " 46", style: { "--cw": len, "--ch": 46 }, "aria-hidden": "true" }, g.slice(1).map((t, i) => /* @__PURE__ */ React2.createElement("line", { key: "b" + i, className: "chn-bar", x1: 4 + i * CHN_STEP + CHN_H, y1: 4 + CHN_W / 2, x2: 4 + (i + 1) * CHN_STEP, y2: 4 + CHN_W / 2 })), g.map((t, i) => /* @__PURE__ */ React2.createElement(ChnLoop, { key: i, res: t.res, across: true, x: 4 + i * CHN_STEP, y: 4 })), g.map((t, i) => /* @__PURE__ */ React2.createElement("text", { key: "n" + i, x: 4 + i * CHN_STEP + CHN_H / 2, y: "42", textAnchor: "middle" }, t.n))) : /* @__PURE__ */ React2.createElement("svg", { className: "chn-chain is-down", width: "56", height: len, viewBox: "0 0 56 " + len, style: { "--cw": 56, "--ch": len }, "aria-hidden": "true" }, g.slice(1).map((t, i) => /* @__PURE__ */ React2.createElement("line", { key: "b" + i, className: "chn-bar", x1: 32 + CHN_W / 2, y1: 4 + i * CHN_STEP + CHN_H, x2: 32 + CHN_W / 2, y2: 4 + (i + 1) * CHN_STEP })), g.map((t, i) => /* @__PURE__ */ React2.createElement(ChnLoop, { key: i, res: t.res, x: 32, y: 4 + i * CHN_STEP })), g.map((t, i) => /* @__PURE__ */ React2.createElement("text", { key: "n" + i, x: "20", y: 4 + i * CHN_STEP + CHN_H / 2 + 4, textAnchor: "end" }, t.n)));
  };
  const CHN_KINDS = [["right", "Right"], ["wrong", "Wrong"], ["near", "Near miss"], ["given", "Given away"]];
  const ChainGuesses = ({ g }) => {
    const kinds = CHN_KINDS.map(([k, label]) => [k, label, g.filter((t) => t.res === k).length]).filter((x) => x[2] > 0);
    return /* @__PURE__ */ React2.createElement("div", { className: "chn-guesses", role: "img", "aria-label": g.length + (g.length === 1 ? " guess: " : " guesses: ") + kinds.map((x) => x[2] + " " + x[1].toLowerCase()).join(", ") }, /* @__PURE__ */ React2.createElement(ChainLink, { g, across: true }), /* @__PURE__ */ React2.createElement(ChainLink, { g }), /* @__PURE__ */ React2.createElement("ul", { className: "chn-key", "aria-hidden": "true" }, kinds.map(([k, label, n]) => /* @__PURE__ */ React2.createElement("li", { key: k }, /* @__PURE__ */ React2.createElement("svg", { width: "12", height: "20", viewBox: "0 0 20 34" }, /* @__PURE__ */ React2.createElement(ChnLoop, { res: k, x: 2, y: 2 })), label, " ", /* @__PURE__ */ React2.createElement("b", null, n)))));
  };
  const ChainSession = ({ s }) => {
    if (!s.play) return s.lines.length ? /* @__PURE__ */ React2.createElement(SessionMoves, { s }) : null;
    const p = chnRead(s);
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(
      SessionCard,
      {
        r: p.r,
        className: "chn-card",
        style: { "--chn-n": p.long, "--chn-rows": p.w.length },
        board: /* @__PURE__ */ React2.createElement("div", { className: "chn-board" }, p.w.map((x, i) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: i }, /* @__PURE__ */ React2.createElement(ChainTiles, { x }), i < p.w.length - 1 && /* @__PURE__ */ React2.createElement(ChainJoint, null)))),
        rows: [["Guesses", /* @__PURE__ */ React2.createElement(ChainGuesses, { g: p.g })]]
      }
    ), /* @__PURE__ */ React2.createElement(SessionMoves, { s }));
  };
  ChainSession.read = chnRead;
  ChainSession.sample = {
    kind: "puzzle",
    gid: "chain",
    game: "Chain",
    art: "chain",
    number: 21,
    date: "Tuesday 6 October",
    play: { w: ["SNOW", "BALL", "ROOM", "SERVICE", "STATION", "WAGON"], p: [["BALL", 1], ["RACE", 2], ["ROOM", 2], ["STATION", 4], ["SUITE", 3], ["SERVICE", 3]] },
    result: "Solved, 2 wrong guesses",
    figures: ["6 words", "2 wrong guesses"],
    share: "Solved, 2 wrong guesses",
    shareLines: ["Chain No. 21 · solved · 2 wrong guesses", "●—●—◐—◐—●—●"],
    lines: [
      ["Ends", "SNOW to WAGON", "Six words in all"],
      ["Guess 1", "BALL", "Word 2", "Right"],
      ["Guess 2", "RACE", "Word 3", "Wrong", "Now shows RO"],
      ["Guess 3", "ROOM", "Word 3", "Right"],
      ["Guess 4", "STATION", "Word 5", "Right"],
      ["Guess 5", "SUITE", "Word 4", "Wrong", "Now shows SE"],
      ["Guess 6", "SERVICE", "Word 4", "Right"]
    ]
  };
  const CM_PTS = [5, 3, 2, 1];
  const cmCount = (n) => n + (n === 1 ? " point" : " points");
  const CM_HOW = { found: "Found", passed: "Passed", lost: "Out of guesses" };
  const cmPlay = ({ c, m }, live) => {
    const t = c.map((x, k) => ({ k, items: x.items, link: x.link, shown: 0, state: "waiting", pts: 0, at: 0 }));
    const pool = [];
    const lines = [];
    const open = (k) => {
      if (!t[k]) return;
      t[k].state = "open";
      t[k].shown = 1;
      lines.push(["Thread " + (k + 1)], ["Item 1", c[k].items[0]]);
    };
    const close = (x, how, pts) => {
      if (x.state === "waiting") lines.push(["Thread " + (x.k + 1)]);
      x.state = how;
      x.pts = pts;
      lines.push(["Connection", c[x.k].link], ["How it fits", c[x.k].fits], [CM_HOW[how], cmCount(pts)]);
    };
    const runOut = () => t.forEach((x) => {
      if (x.state === "open" || x.state === "waiting") close(x, "lost", 0);
    });
    open(0);
    m.forEach(([k, a, right]) => {
      const x = t[k];
      if (a === "more") {
        x.shown += 1;
        lines.push(["Item " + x.shown, c[k].items[x.shown - 1]]);
        return;
      }
      if (a === "pass") {
        close(x, "passed", 0);
        open(k + 1);
        return;
      }
      pool.push({ k, right });
      const last = pool.length === 5;
      lines.push(["Guess", a, right ? "Right" : "Wrong"]);
      if (right) {
        x.at = x.shown;
        close(x, "found", CM_PTS[x.shown - 1]);
        if (last) runOut();
        else open(k + 1);
        return;
      }
      if (last) {
        runOut();
        return;
      }
      if (x.shown < 4) {
        x.shown += 1;
        lines.push(["Item " + x.shown, c[k].items[x.shown - 1]]);
      }
    });
    const day = t.map((x) => [x.shown, x.pts, ...x.state === "found" ? [] : [x.state]]);
    return { t, pool, lines, day, live: !!live };
  };
  const cmClosed = (x) => x.state === "found" || x.state === "passed" || x.state === "lost";
  const cmItem = (x, i) => i < x.shown ? "seen" : cmClosed(x) ? "unseen" : "hidden";
  const cmTotal = (p) => p.t.reduce((a, x) => a + x.pts, 0);
  const cmPoolLabel = (p) => p.pool.length + " of 5 guesses used" + (p.pool.length ? ": " + p.pool.map((g) => "thread " + (g.k + 1) + (g.right ? " right" : " wrong")).join(", ") : "");
  const CommonPool = ({ p }) => /* @__PURE__ */ React2.createElement("div", { className: "cm-pool", role: "img", "aria-label": cmPoolLabel(p) }, [0, 1, 2, 3, 4].map((j) => {
    const g = p.pool[j];
    return /* @__PURE__ */ React2.createElement("span", { key: j, "aria-hidden": "true", className: "cm-q " + (g ? g.right ? "is-right th-" + g.k : "is-wrong" : "is-spare") }, g ? g.right ? "✓" : "×" : "");
  }));
  const CommonRow = ({ x }) => /* @__PURE__ */ React2.createElement("div", { className: "cm-row is-" + x.state + " th-" + x.k }, /* @__PURE__ */ React2.createElement("div", { className: "cm-tiles" }, [0, 1, 2, 3].map((i) => {
    const st = cmItem(x, i);
    return /* @__PURE__ */ React2.createElement("span", { key: i, className: "cm-t is-" + st }, st === "hidden" ? "" : x.items[i]);
  })), /* @__PURE__ */ React2.createElement("span", { className: "cm-pts" }, cmClosed(x) ? x.pts : ""), cmClosed(x) && /* @__PURE__ */ React2.createElement("p", { className: "cm-conn" }, /* @__PURE__ */ React2.createElement("b", null, x.link)));
  const CommonScore = ({ p }) => /* @__PURE__ */ React2.createElement("div", { className: "cm-score", role: "img", "aria-label": cmTotal(p) + " of 15 points" }, /* @__PURE__ */ React2.createElement("b", { "aria-hidden": "true" }, cmTotal(p)), /* @__PURE__ */ React2.createElement("span", { "aria-hidden": "true" }, "/ 15"));
  const CommonSession = ({ s }) => {
    if (!s.play) return s.lines.length ? /* @__PURE__ */ React2.createElement(SessionMoves, { s }) : null;
    const p = cmPlay(s.play, s.live);
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(
      SessionCard,
      {
        r: s.live ? { tone: "live", word: "In progress" } : { tone: "ok", word: "Completed" },
        className: "cm-card",
        board: /* @__PURE__ */ React2.createElement("div", { className: "cm-board" }, p.t.map((x) => /* @__PURE__ */ React2.createElement(CommonRow, { key: x.k, x }))),
        rows: [["Score", /* @__PURE__ */ React2.createElement(CommonScore, { p })], ["Guesses", /* @__PURE__ */ React2.createElement(CommonPool, { p })]]
      }
    ), /* @__PURE__ */ React2.createElement(SessionMoves, { s }));
  };
  CommonSession.read = (s) => cmPlay(s.play, s.live);
  CommonSession.closed = cmClosed;
  CommonSession.item = cmItem;
  CommonSession.total = cmTotal;
  const CM_SAMPLE_C = [
    { items: ["EGG", "TORTOISE", "PEANUT", "HERMIT CRAB"], link: "Shell", fits: "An egg, a tortoise, a peanut and a hermit crab all have one." },
    { items: ["A PRINTER", "A ZIP", "A DOOR", "A RADIO SIGNAL"], link: "Jam", fits: "A printer, a zip, a door and a radio signal can all jam." },
    { items: ["A DRUM", "THE TRAFFIC", "A DUSTY RUG", "THE OTHER TEAM"], link: "Beat", fits: "You can beat a drum, the traffic, a dusty rug and the other team." }
  ];
  const CM_SAMPLE_PLAY = { c: CM_SAMPLE_C, m: [
    [0, "more"],
    [0, "Things that are slow.", false],
    [0, "They all have a shell.", true],
    [1, "A jam.", true],
    [2, "more"],
    [2, "more"],
    [2, "more"],
    [2, "Beat.", true]
  ] };
  CommonSession.sample = {
    kind: "puzzle",
    gid: "common",
    game: "Common",
    art: "common",
    number: 7,
    date: "Tuesday 6 October",
    play: CM_SAMPLE_PLAY,
    result: "Completed · 8 of 15",
    figures: ["8 of 15", "3 of 3 connections found"],
    share: "Completed · 8 of 15",
    shareLines: ["Common No. 7 · 8/15", "🟧🟧🟧⬛  2", "🟦⬛⬛⬛  5", "🟪🟪🟪🟪  1"],
    lines: cmPlay(CM_SAMPLE_PLAY, false).lines
  };
  const FIGHTER = { defence: 16, stats: { Strength: 3, Dexterity: 1, Constitution: 2, Intelligence: 0, Wisdom: 0, Charisma: 0 }, trained: ["Athletics", "Intimidation", "Perception", "Survival"], stat: "Strength", abbr: "STR", prof: "Martial", heavyBonus: 2, type: "Slashing" };
  const DL_HERO_RULES = {
    "Bryn the Fighter": { ...FIGHTER, heavy: "Cleave" },
    "Hal the Woodcutter": { ...FIGHTER, heavy: "Timberfall" },
    "Wren the Rogue": { defence: 14, stats: { Strength: 0, Dexterity: 3, Constitution: 1, Intelligence: 1, Wisdom: 0, Charisma: 2 }, trained: ["Stealth", "Acrobatics", "Sleight of Hand", "Deception", "Perception", "Investigation", "Persuasion"], stat: "Dexterity", abbr: "DEX", prof: "Simple", heavy: "Flurry", heavyBonus: 4, type: "Piercing" }
  };
  const DL_FOE_RULES = {
    "the warren": { name: "The goblin sentries", short: "Sentries", max: 10, members: 2, ac: 12, atk: 2, die: 3, mod: 0 },
    "snaggle's den": { name: "Snaggle", short: "Snaggle", max: 27, ac: 14, atk: 4, die: 3, mod: 1 },
    "the great hall": { name: "The briar knight", short: "The briar knight", max: 16, ac: 14, atk: 3, die: 3, mod: 1 },
    // The boss's phase: the first blow that takes it to half its health or below moves its damage modifier up 1 (scene phase, delve.md).
    "the shrine cavern": { name: "Grizzletooth", short: "Grizzletooth", max: 44, ac: 12, atk: 8, die: 3, mod: 1, phaseAt: 22 }
  };
  const DL_HAZARD_RULES = { "the thorn stair": { harm: 2, partial: 2 } };
  const dlSum = (mods) => mods.reduce((n, p) => n + (p[0] === "−" ? -p[1] : p[1]), 0);
  const nat = (die) => die === 20 ? "Natural 20" : die === 1 ? "Natural 1" : null;
  const sumText = (die, other, mods, vs) => {
    const net = dlSum(mods);
    return (other != null ? "d20s " + other + " and " + die + ", kept " + die : "d20 " + die) + (net < 0 ? " - " : " + ") + Math.abs(net) + " = " + (die + net) + " vs " + vs;
  };
  const dropped = (die, seed) => 1 + (seed * 5 + die * 3) % die;
  const face = (v, sides, what) => {
    if (!Number.isInteger(v) || v < 1 || v > sides) throw new Error("dlRecord: " + what + " face " + v + " is not on a d" + sides);
    return v;
  };
  function dlRecorder(hero, hpMax, { threatMax = 12, magic = 0, name = hero } = {}) {
    const H = DL_HERO_RULES[hero];
    if (!H) throw new Error("dlRecord: no hero " + hero);
    let room = null;
    let hp = hpMax;
    let n = 0;
    let stepNo = 0;
    let threat = 0;
    let esc = 0;
    let nat20 = 0;
    let streak = 0;
    let hitRun = 0;
    let won = false;
    const passed = /* @__PURE__ */ new Set();
    const marks = [];
    const foeHp = {};
    const lines = [];
    const detail = {};
    const hpOf = () => "HP " + hp + "/" + hpMax;
    const rule = () => DL_FOE_RULES[room];
    const modOf = () => rule().mod + (rule().phaseAt != null && left() <= rule().phaseAt ? 1 : 0);
    const left = () => foeHp[room] != null ? foeHp[room] : rule().max;
    const answer = (f, heavyMissed, tier) => {
      const r = rule();
      if (!f) throw new Error("dlRecord: " + r.name + " stands and must strike back (" + room + ", roll " + n + ")");
      const other = heavyMissed ? dropped(f.roll, n + 2) : null;
      const hit = f.roll === 20 || f.roll !== 1 && f.roll + r.atk >= H.defence;
      const crit = f.roll === 20 && hit;
      let dmg = 0;
      let dd = null;
      const out = {};
      if (hit) {
        const stand = r.members ? Math.ceil(left() * r.members / r.max) : 1;
        const need = stand * (crit ? 2 : 1);
        const fc = (f.faces || []).slice(0, need);
        if (fc.length < need) throw new Error("dlRecord: " + r.name + " rolls " + need + " d" + r.die + " (roll " + n + ")");
        fc.forEach((v) => face(v, r.die, "foe"));
        dmg = fc.reduce((a, b) => a + b, 0) + (r.members ? 0 : modOf()) + (f.dark ? 1 : 0);
        if (!r.members && !crit && !f.dark) dd = [r.die, fc[0], modOf()];
        else if (!r.members) out.foe = { critical: crit || void 0, dark: f.dark || void 0, dd: { die: "d" + r.die, v: fc[0], b: modOf(), extra: crit ? fc[1] : void 0 } };
        hp = Math.max(0, hp - dmg);
      }
      esc = Math.min(2, esc + 1);
      if (tier) hitRun = hitRun >= 2 || tier === "miss" ? 0 : hitRun + 1;
      return { text: "Struck back: " + (other != null ? "d20s " + other + " and " + f.roll + ", kept " + f.roll : "d20 " + f.roll) + " + " + r.atk + " vs " + H.defence + ", " + (hit ? "hit, " + (dd ? "d" + dd[0] + " " + dd[1] + " + " + dd[2] + " = " : "") + dmg + " damage, " + hpOf() : "missed"), out };
    };
    const step = (k, ...a) => {
      stepNo += 1;
      const refuse = (why) => {
        throw new Error("dlRecord: " + name + ", step " + stepNo + " (" + k + " " + a[0] + "): " + why);
      };
      if (won || hp <= 0 || threat >= threatMax) refuse("a step after the run has ended");
      if (k === "room" || k === "back") {
        if (room && rule() && left() > 0) refuse(rule().name + " still stands");
        room = a[0].toLowerCase();
        esc = 0;
        hitRun = 0;
        if (rule() && left() > 0) streak = 0;
      }
      if (k === "room") {
        lines.push(["Room", "Entered " + a[0]]);
        return;
      }
      if (k === "back") {
        threat += 1;
        lines.push(["Room", "Doubled back to " + a[0], "The chant +1"]);
        return;
      }
      if (k === "raw") {
        lines.push(a[0]);
        return;
      }
      if (k === "chk") {
        n += 1;
        const [stat, action, askill, die, dc, o = {}] = a;
        const skill = askill && H.trained.includes(askill) ? askill : null;
        const mods = [...H.stats[stat] ? [["+", H.stats[stat], stat.slice(0, 3).toUpperCase()]] : [], ...skill ? [["+", 2, skill]] : []];
        const total = die + dlSum(mods);
        if (die === 20) nat20 += 1;
        const other = streak >= 2 ? dropped(die, n) : null;
        const grade = die === 1 ? "Failure" : die === 20 || total >= dc ? "Success" : total >= dc - 5 ? "Partial success" : "Failure";
        const hz = DL_HAZARD_RULES[room];
        const obstacle = room === "the chime run" && !passed.has(room);
        const cost = hz ? grade === "Partial success" ? hz.partial : hz.harm : o.harm || 0;
        const harm = grade === "Success" ? 0 : Math.min(cost, hp);
        hp -= harm;
        const paid = hz || obstacle ? grade === "Failure" ? die === 1 ? 2 : 1 : 0 : o.threat || 0;
        threat += paid;
        if (obstacle && grade !== "Failure") passed.add(room);
        lines.push([stat, ...action ? [action] : [], grade, ...nat(die) ? [nat(die)] : [], sumText(die, other, mods, dc), ...harm ? [hpOf()] : [], ...paid ? ["Threat +" + paid] : []]);
        marks.push({ n, die, total, dc, grade: grade === "Success" ? "strong" : grade === "Partial success" ? "weak" : "miss" });
        streak = grade === "Success" ? streak + 1 : 0;
        detail[n] = { parts: mods, skill };
        return;
      }
      const r = rule();
      if (k === "atk") {
        n += 1;
        const [die, o = {}] = a;
        if (die === 20) nat20 += 1;
        if (!r) throw new Error("dlRecord: no foe in " + room);
        if (left() <= 0) throw new Error("dlRecord: an attack on a beaten foe (" + room + ", roll " + n + ")");
        const mods = [["+", 3, H.abbr], ["+", 2, H.prof], ...magic ? [["+", magic, "Magic"]] : [], ...esc ? [["+", esc, "Escalation"]] : [], ...o.heavy ? [["−", 2, "Heavy"]] : []];
        const total = die + dlSum(mods);
        const hit = die !== 1 && (die === 20 || total >= r.ac);
        const crit = die === 20;
        const d = { parts: mods };
        const adv = hitRun >= 2;
        const other = adv ? dropped(die, n) : null;
        let dealt = null;
        if (hit) {
          const fc = o.faces || [];
          if (fc.length < (crit ? 2 : 1)) throw new Error("dlRecord: a " + (crit ? "critical hit rolls the d4 twice" : "hit rolls one d4") + " (roll " + n + ")");
          fc.forEach((v) => face(v, 4, "d4"));
          const parts = [...crit ? [["+", fc[1], "d4"]] : [], ["+", 3, H.abbr], ...magic ? [["+", magic, "Magic"]] : [], ...o.heavy ? [["+", H.heavyBonus, "Heavy"]] : []];
          d.dmg = { die: "d4", v: fc[0], parts, type: H.type };
          dealt = fc[0] + dlSum(parts);
          foeHp[room] = Math.max(0, left() - dealt);
        }
        const stands = left() > 0;
        const line = [H.stat, ...o.heavy ? ["Heavy attack: " + H.heavy] : [], hit ? "Hit" : "Miss", ...nat(die) ? [nat(die)] : [], sumText(die, other, mods, r.ac)];
        streak = hit ? streak + 1 : 0;
        if (adv) hitRun = 0;
        if (stands) {
          const ans = answer(o.foe, o.heavy && !hit, hit ? "hit" : "miss");
          if (adv) hitRun = 0;
          line.push(ans.text);
          Object.assign(d, ans.out);
        }
        if (!stands) {
          streak = 0;
          if (room === "the shrine cavern") won = true;
        }
        marks.push({ n, die, total, dc: r.ac, grade: hit ? "strong" : "miss" });
        lines.push(line);
        detail[n] = d;
        return;
      }
      if (k === "use") {
        const [kind, name2, o = {}] = a;
        const line = [kind, "Used " + name2];
        let healed = 0;
        if (o.heal) {
          if (hp >= hpMax) refuse("healing at full health");
          healed = Math.min(o.heal, hpMax - hp);
          hp += healed;
          line.push("Healed " + healed);
        }
        if (o.dmg) {
          if (!r || left() <= 0) throw new Error("dlRecord: a blow on no foe (" + name2 + ")");
          const was = left();
          foeHp[room] = Math.max(0, was - o.dmg);
          line.push(r.short + ": health " + was + " → " + foeHp[room]);
        }
        if (r && left() > 0 && (o.dmg || o.heal || o.light)) {
          const ans = answer(o.foe, false, null);
          line.push(ans.text);
        }
        if (o.heal) line.push(hpOf());
        if (o.dmg && left() === 0) {
          streak = 0;
          if (room === "the shrine cavern") won = true;
        }
        lines.push(line);
        return;
      }
      if (k === "weak") {
        const [item, blow] = a;
        if (!r || left() <= 0) throw new Error("dlRecord: a weakness blow on no foe");
        const was = left();
        foeHp[room] = Math.max(0, was - blow);
        if (!left()) {
          streak = 0;
          if (room === "the shrine cavern") won = true;
        }
        lines.push(["Weakness", item, r.short + ": health " + was + " → " + foeHp[room]]);
        return;
      }
      throw new Error("dlRecord: unknown step " + k);
    };
    return { step, foeLeft: () => room && rule() ? left() : 0, done: () => ({ lines, detail, hp, threat, rolls: n, nat20, foeHp, marks }) };
  }
  function dlRecord(hero, hpMax, steps, opts) {
    const rec = dlRecorder(hero, hpMax, opts);
    steps.forEach(([k, ...a]) => rec.step(k, ...a));
    return rec.done();
  }
  const dlFigures = (rec, hpMax, threatMax = 12) => ["Threat " + rec.threat + "/" + threatMax, rec.rolls + (rec.rolls === 1 ? " roll" : " rolls"), ...rec.nat20 ? [rec.nat20 + " natural 20"] : [], "HP " + rec.hp + "/" + hpMax];
  const dlShareRow = ({ marks }) => {
    if (!marks.length) return null;
    const last = marks[marks.length - 1];
    const gap = (m) => m.total - m.dc;
    const pick2 = /* @__PURE__ */ new Map();
    const put = (m, name) => {
      if (m && !pick2.has(m.n)) pick2.set(m.n, { m, name });
    };
    put(marks.find((m) => m.die === 20) || marks.filter((m) => m.grade === "strong").sort((a, b) => gap(b) - gap(a))[0], "Best roll");
    put(marks.find((m) => gap(m) === 0), "Closest call");
    put(marks.find((m) => m.die === 1) || marks.filter((m) => m.grade === "miss").sort((a, b) => gap(a) - gap(b))[0], "Worst roll");
    pick2.set(last.n, { m: last, name: "Last roll" });
    return [...pick2.values()].sort((a, b) => a.m.n - b.m.n).map(({ m, name }) => name + " " + (m.die === 20 ? "✨" : m.die === 1 ? "💀" : { strong: "🟩", weak: "🟨", miss: "🟥" }[m.grade]) + m.die).join(" · ");
  };
  const DL_OBSTACLES = { "the chime run": "The bone chimes" };
  const DL_HAZARDS = /* @__PURE__ */ new Set(["the thorn stair"]);
  const DL_FOES = { "the thorn stair": ["The tangle", 4], "the great hall": ["The briar knight", 16], "the warren": ["The goblin sentries", 10, 2], "snaggle's den": ["Snaggle", 27], "the shrine cavern": ["Grizzletooth", 44] };
  const DL_HIT = { "Bryn the Fighter": 5, "Wren the Rogue": 4 };
  const dlStanding = (members, health, max) => health <= 0 ? 0 : Math.ceil(health * members / max);
  const DL_CARRY = 3;
  const DL_HEROES = {
    // Bryn is deployed content (monorepo delve/1.v2.json, archetype.ts): the heavy attack Cleave, the ultimate Shield bash (one use a run), the protection an ox shield (a name; no armour gear),
    // the starting gear a healing draught and a crowbar (a key), 24 health, stats as the archetype sets them.
    "Bryn the Fighter": {
      name: "Bryn",
      cls: "Fighter",
      stats: { Strength: 3, Dexterity: 1, Constitution: 2, Intelligence: 0, Wisdom: 0, Charisma: 0 },
      skills: [["Athletics", "Strength"], ["Intimidation", "Charisma"], ["Perception", "Wisdom"], ["Survival", "Wisdom"]],
      abilities: [{ name: "Shield bash", of: 1, ult: true, does: "" }],
      weapon: "Longsword",
      fight: { defence: 16, acGear: 0, protection: "Ox shield", heavy: { name: "Cleave", die: "d4", modifier: 3, bonus: 2 } },
      gear: [{ name: "Healing draught", kind: "once", does: "Heals 10" }, { name: "Crowbar", kind: "key", does: "" }]
    },
    // Hal, the Briar Keep's woodcutter (content/delve/3.v1.json): a fighter, so Bryn's stats, defence and 24 health; his own heavy attack Timberfall, ultimate Thunderstroke, protection the elder-bark cloak (a name, no armour value), a honey cake (heals 6) and an axe (a key).
    "Hal the Woodcutter": {
      name: "Hal",
      cls: "Woodcutter",
      fightClass: "Fighter",
      stats: { Strength: 3, Dexterity: 1, Constitution: 2, Intelligence: 0, Wisdom: 0, Charisma: 0 },
      skills: [["Athletics", "Strength"], ["Intimidation", "Charisma"], ["Perception", "Wisdom"], ["Survival", "Wisdom"]],
      abilities: [{ name: "Thunderstroke", of: 1, ult: true, does: "" }],
      weapon: "Hatchet",
      fight: { defence: 16, acGear: 0, protection: "Elder-bark cloak", heavy: { name: "Timberfall", die: "d4", modifier: 3, bonus: 2 } },
      gear: [{ name: "Honey cake", kind: "once", does: "Heals 6" }, { name: "Axe", kind: "key", does: "" }]
    },
    // Wren, from the same source (rogue): defence 14, protection a leather jerkin (a name), heavy attack Flurry, ultimate Sneak attack, 22 health, gear a healing draught and a rope (a key).
    "Wren the Rogue": {
      name: "Wren",
      cls: "Rogue",
      stats: { Strength: 0, Dexterity: 3, Constitution: 1, Intelligence: 1, Wisdom: 0, Charisma: 2 },
      skills: [["Stealth", "Dexterity"], ["Acrobatics", "Dexterity"], ["Sleight of Hand", "Dexterity"], ["Deception", "Charisma"], ["Perception", "Wisdom"], ["Investigation", "Intelligence"], ["Persuasion", "Charisma"]],
      abilities: [{ name: "Sneak attack", of: 1, ult: true, does: "" }],
      weapon: "Twin daggers",
      fight: { defence: 14, acGear: 0, protection: "Leather jerkin", heavy: { name: "Flurry", die: "d4", modifier: 3, bonus: 4 } },
      gear: [{ name: "Healing draught", kind: "once", does: "Heals 10" }, { name: "Coil of rope", kind: "key", does: "" }]
    }
  };
  const DL_GEAR_DOES = { "Pepper pouch": "Deals 4 damage", "Flask of lamp oil": "Restores 3 light" };
  const dlGrade = (r) => (r.fight ? { strong: "Hit", miss: "Miss" } : { strong: "Success", weak: "Partial success", miss: "Failure" })[r.tier];
  const DL_GRADE = /^(Hit|Miss)$/;
  const DL_GRADED = /^(Success|Partial success|Failure)$/;
  const dlStruck = (parts) => {
    const sb = /^Struck back: (?:d20s (\d+) and (\d+), kept (\d+)|d20 (\d+))(?: \+ (\d+))? vs (\d+), (hit|missed)(?:, (?:d(\d+) (\d+) \+ (\d+) = )?(\d+) damage)?/.exec(parts.find((p) => /^Struck back: /.test(p)) || "");
    if (!sb) return null;
    const two = sb[1] != null;
    const roll = +(sb[3] || sb[4]);
    return { roll, other: two ? +sb[1] === roll ? +sb[2] : +sb[1] : null, bonus: sb[5] ? +sb[5] : 0, dc: +sb[6], hit: sb[7] === "hit", critical: roll === 20 && sb[7] === "hit", dmg: sb[11] ? +sb[11] : 0, dd: sb[8] ? { die: "d" + sb[8], v: +sb[9], b: +sb[10] } : null };
  };
  const dlSigned = (n) => n < 0 ? "−" : "+";
  const dlParts = (mod, stat, d) => d && d.parts ? d.parts : mod ? [[dlSigned(mod), Math.abs(mod), stat.slice(0, 3).toUpperCase()]] : [];
  const dlSumOf = (die, parts) => die + parts.reduce((n, p) => n + (p[0] === "−" ? -p[1] : p[1]), 0);
  const dlRoll = (l, d) => {
    const parts = l.slice(1).map(String);
    const t = parts.join(" · ");
    const m = /(?:d20s (\d+) and (\d+), kept (\d+)|d20 (\d+)) ([+-]) (\d+) = (-?\d+) vs (\d+)/.exec(t);
    if (!m) return null;
    const kept = +(m[3] || m[4]);
    const two = m[1] != null;
    const other = two ? +m[1] === kept ? +m[2] : +m[1] : null;
    const mod = (m[5] === "-" ? -1 : 1) * +m[6];
    const crit = /Natural 20/.test(t);
    const fumble = /Natural 1\b/.test(t);
    const fight = DL_GRADE.test(parts[0]) || /^Heavy attack/.test(parts[0]);
    const tier = fumble ? "miss" : /Partial success/.test(t) ? "weak" : /\bMiss\b|Failure/.test(t) ? "miss" : /\bHit\b|\bSuccess\b/.test(t) || crit ? "strong" : "miss";
    const hp = /HP\s+(\d+)\/(\d+)/.exec(t);
    const bonus = dlParts(mod, l[0], d);
    const dmg = d && d.dmg ? { ...d.dmg, total: dlSumOf(d.dmg.v, d.dmg.parts) } : null;
    return { stat: l[0], fight, kept, other, mod, parts: bonus, dmg, skill: d && d.skill, total: +m[7], dc: +m[8], gap: +m[7] - +m[8], tier, crit, fumble, two, hp: hp ? +hp[1] : null, foe: (() => {
      const f = dlStruck(parts);
      return f && { ...f, ...d && d.foe };
    })(), light: d && d.light, action: DL_GRADE.test(parts[0]) || DL_GRADED.test(parts[0]) ? "" : /^Heavy attack/.test(parts[0]) ? "Heavy attack" : parts[0], move: (/^Heavy attack: (.+)$/.exec(parts[0]) || [])[1] || "" };
  };
  const DL_USE_KINDS = /^(Ability|Ultimate|Gear|Weakness)$/;
  const dlUse = (l, hero) => {
    if (l[0] === "Weakness") {
      const w = /^(?:the |an? )?(.+)$/i.exec(String(l[1]));
      return w ? { use: true, what: "Weakness", name: dlCap(w[1]), tier: "use", foe: null, hp: null } : null;
    }
    const m = DL_USE_KINDS.test(l[0]) && /^Used (?:the |an? )?(.+)$/i.exec(String(l[1]));
    if (!m) return null;
    const parts = l.slice(1).map(String);
    const sheet = DL_HEROES[hero] || DL_HEROES["Wren the Rogue"];
    const name = dlCap(m[1]);
    const has = [...sheet.abilities, ...sheet.gear].find((x) => x.name === name);
    const hp = /HP\s+(\d+)\/(\d+)/.exec(parts.join(" · "));
    const lit = /(\d+) light/i.exec(has && has.does || DL_GEAR_DOES[name] || "");
    return { use: true, what: l[0], ult: l[0] === "Ultimate" || !!(has && has.ult), name, restored: lit ? +lit[1] : 0, tier: "use", foe: dlStruck(parts), hp: hp ? +hp[1] : null };
  };
  const DL_END = { won: "Winning blow", fallen: "Last blow", overrun: "Last roll", live: "Latest roll" };
  const DL_MOMENT_ORDER = ["Best roll", "Closest call", "Worst roll", "Biggest hit"];
  const dlMoments = (T, end) => {
    if (!T.length) return [];
    const last = T[T.length - 1];
    const pool = T.filter((r) => !r.use && !r.lost);
    const by = /* @__PURE__ */ new Map();
    const out = [];
    const take = (r, kicker) => {
      if (!r) return;
      if (!by.has(r.t)) {
        by.set(r.t, { r, kickers: [] });
        out.push(by.get(r.t));
      }
      by.get(r.t).kickers.push(kicker);
    };
    take(pool.find((r) => r.crit) || pool.filter((r) => !r.fight && r.tier === "strong").sort((a, b) => b.gap - a.gap)[0], "Best roll");
    take(pool.find((r) => r.gap === 0), "Closest call");
    take(pool.find((r) => r.fumble) || pool.filter((r) => r.tier === "miss").sort((a, b) => a.gap - b.gap)[0], "Worst roll");
    take(pool.filter((r) => r.dmg).sort((a, b) => b.dmg.total - a.dmg.total || a.t - b.t)[0], "Biggest hit");
    take(last, DL_END[end]);
    out.forEach((x) => {
      x.kickers.sort((a, b) => (DL_MOMENT_ORDER.indexOf(a) + 1 || 9) - (DL_MOMENT_ORDER.indexOf(b) + 1 || 9));
      x.kicker = x.kickers[0];
      x.r.big = x.kickers.includes("Biggest hit");
    });
    return out.sort((a, b) => a.r.t - b.r.t);
  };
  const dlBand = (f, health, max) => f[2] ? { members: f[2], standing: dlStanding(f[2], health, max) } : {};
  const dlCap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const dlBuild = (s) => {
    const stops = [];
    const rolls = [];
    const turns = [];
    const order = [];
    let cur = null;
    let hp = s.hpMax;
    const foeHp = {};
    let run = 0;
    let best = 0;
    const passedRooms = /* @__PURE__ */ new Set();
    const foeOf = () => {
      const f = cur && DL_FOES[cur.name.toLowerCase()];
      const nm = f && (s.foeName || {})[cur.key.toLowerCase()];
      return f ? { f: nm ? [nm, ...f.slice(1)] : f, k: cur.key } : null;
    };
    const standing = () => {
      const f = foeOf();
      return !!f && !DL_HAZARDS.has(cur.name.toLowerCase()) && foeHp[f.k] !== 0;
    };
    const open = (name, back) => {
      name = name && dlCap(name);
      const key = name || "_first";
      if (!order.includes(key)) order.push(key);
      cur = { i: stops.length, key, name: name || "First room", back, num: order.indexOf(key) + 1, rolls: [], turns: [] };
      stops.push(cur);
      if (standing()) {
        run = 0;
      }
    };
    (s.lines || []).forEach((l) => {
      if (l[0] === "Room") {
        const p = String(l[1]);
        open(p.replace(/^(Entered|Doubled back to) /, ""), /^Doubled back to /.test(p));
        return;
      }
      if (!cur) open(null, false);
      const wear = DL_USE_KINDS.test(l[0]) && (/→ (\d+)$/.exec(String(l[2] || "")) || l[0] === "Weakness" && /: defeated$/.test(String(l[2] || "")) && [null, 0]);
      const fo = foeOf();
      const foeMx = fo ? (s.foeMax || {})[fo.k.toLowerCase()] || fo.f[1] : 0;
      const was = fo ? foeHp[fo.k] != null ? foeHp[fo.k] : foeMx : 0;
      if (wear && fo) foeHp[fo.k] = +wear[1];
      const downed = fo && was > 0 && foeHp[fo.k] === 0 ? { name: fo.f[0], max: foeMx, members: fo.f[2] } : null;
      const u = dlUse(l, s.hero);
      if (u && wear && fo) {
        const dealt = Math.max(0, was - +wear[1]);
        if (dealt) u.dealt = dealt;
      }
      if (u) {
        const healed = /Healed (\d+)/i.exec(l.join(" · "));
        if (healed) u.healed = +healed[1];
      }
      if (u) {
        u.t = turns.length + 1;
        u.stop = cur.i;
        u.room = cur.name;
        u.back = cur.back;
        u.harm = u.hp != null ? Math.max(0, hp - u.hp) : 0;
        if (u.hp != null) hp = u.hp;
        if (fo && u.foe) {
          const max = (s.foeMax || {})[fo.k.toLowerCase()] || fo.f[1];
          u.foe = { ...u.foe, name: fo.f[0], health: foeHp[fo.k] != null ? foeHp[fo.k] : max, max, ...dlBand(fo.f, foeHp[fo.k] != null ? foeHp[fo.k] : max, max) };
        }
        if (fo && wear && !u.foe) u.meter = { name: fo.f[0], health: foeHp[fo.k] != null ? foeHp[fo.k] : foeMx, max: foeMx, ...dlBand(fo.f, foeHp[fo.k] != null ? foeHp[fo.k] : foeMx, foeMx) };
        if (downed) {
          u.downed = downed;
          run = 0;
        }
        turns.push(u);
        cur.turns.push(u);
        return;
      }
      const r = dlRoll(l, (s.detail || {})[rolls.length + 1]);
      if (!r) return;
      const sheet = DL_HEROES[s.hero] || DL_HEROES["Wren the Rogue"];
      r.weapon = sheet.weapon;
      if (r.action === "Heavy attack" && !r.move) r.move = sheet.fight.heavy.name;
      r.n = rolls.length + 1;
      r.t = turns.length + 1;
      r.stop = cur.i;
      r.room = cur.name;
      r.back = cur.back;
      r.harm = r.hp != null ? Math.max(0, hp - r.hp) : 0;
      if (r.hp != null) hp = r.hp;
      const hazard = !!fo && DL_HAZARDS.has(cur.name.toLowerCase());
      const graded = !r.action && !r.fight;
      const obstacle = DL_OBSTACLES[cur.name.toLowerCase()];
      if (obstacle && graded && !passedRooms.has(cur.key) && r.tier !== "miss") {
        passedRooms.add(cur.key);
        r.passed = obstacle;
      }
      if (hazard && graded) {
        const max = (s.foeMax || {})[fo.k.toLowerCase()] || fo.f[1];
        const left = foeHp[fo.k] != null ? foeHp[fo.k] : max;
        foeHp[fo.k] = Math.max(0, left - (r.tier === "strong" ? r.crit ? 4 : 2 : r.tier === "weak" ? 1 : 0));
        r.meter = { name: fo.f[0], health: foeHp[fo.k], max };
        if (left > 0 && foeHp[fo.k] === 0) r.downed = { name: fo.f[0], max };
      }
      const cost = l.find((v) => /^Threat \+\d+$/.test(String(v)));
      if (cost) r.threat = +String(cost).split("+")[1];
      if (fo && !hazard && (!r.action || r.action === "Heavy attack")) {
        const left = foeHp[fo.k] != null ? foeHp[fo.k] : (s.foeMax || {})[fo.k.toLowerCase()] || fo.f[1];
        const dmg = r.dmg ? r.dmg.total : (fo.f[2] ? DL_HIT[s.hero] || 4 : 1) * (r.crit ? 2 : 1);
        foeHp[fo.k] = r.tier === "miss" ? left : Math.max(0, left - dmg);
        if (left > 0 && foeHp[fo.k] === 0) r.downed = { name: fo.f[0], max: foeMx, members: fo.f[2] };
        if (r.foe) {
          const max = (s.foeMax || {})[fo.k.toLowerCase()] || fo.f[1];
          r.foe = { ...r.foe, name: fo.f[0], health: foeHp[fo.k], max, ...dlBand(fo.f, foeHp[fo.k], max) };
        }
      }
      const won = r.tier === "strong";
      run = won ? run + 1 : 0;
      best = Math.max(best, run);
      if (fo && !hazard && foeHp[fo.k] === 0) {
        run = 0;
      }
      rolls.push(r);
      turns.push(r);
      cur.rolls.push(r);
      cur.turns.push(r);
    });
    const end = s.live ? "live" : s.end;
    const lost = cur && !s.live && s.lostOff ? { lost: true, over: !!s.lostOff.over, harm: s.lostOff.harm || 0, name: s.lostOff.name, t: turns.length + 1, stop: cur.i, room: cur.name, back: cur.back } : null;
    if (lost) {
      cur.turns.push(lost);
      hp = Math.max(0, hp - lost.harm);
    }
    const moments = dlMoments(lost ? [...turns, lost] : turns, end);
    const closer = turns[turns.length - 1];
    if (closer && closer.use && end === "won") closer.won = true;
    return { stops, rolls, turns, lostMark: lost, hp, run, longest: best, end, lost: !!lost, mom: Object.fromEntries(moments.map((x) => [x.r.t, x])) };
  };
  const dlMid = (name) => name.replace(/^The /, "the ");
  const dlSay = (r, foe = true) => r.lost && r.over ? "The threat filled in " + dlMid(r.room) + ": " + r.name : r.lost ? "Fell in " + dlMid(r.room) + ": " + r.name + ", " + r.harm + " damage, 0 hit points left" : r.use ? dlKindSay(r.what) + " used, " + r.room + ": " + r.name + (foe && r.foe ? r.foe.hit ? ", the foe hit back" : ", the foe missed back" : "") + (r.downed ? ", " + r.downed.name + " beaten" : "") : "Roll " + r.n + ", " + r.room + ": " + (r.action ? r.action + ", " : "") + r.stat + " " + r.total + " against " + r.dc + ", " + dlGrade(r).toLowerCase() + (r.crit ? ", natural 20" : r.fumble ? ", natural 1" : "") + (r.two ? ", two dice, the higher kept" : "") + (foe && r.foe ? r.foe.hit ? ", the foe hit back" : ", the foe missed back" : "") + (r.downed ? ", " + r.downed.name + " beaten" : "") + (r.passed ? ", " + r.passed + " passed" : "");
  const DL_HEX = "18,0 36,10 36,30 18,40 0,30 0,10";
  const DL_RIM = "18,-3.5 39,8 39,32 18,43.5 -3,32 -3,8";
  const DlDie = ({ r, size = 36, sel, behind = false, surface, even = false, num }) => r.lost ? /* @__PURE__ */ React2.createElement("svg", { className: "dl-cross", viewBox: "0 0 12 12", width: Math.round(size * 0.45), height: Math.round(size * 0.45), "aria-hidden": "true", focusable: "false" }, /* @__PURE__ */ React2.createElement("path", { d: "M2 2l8 8M10 2l-8 8" })) : r.use ? /* @__PURE__ */ React2.createElement(DelveUseDie, { selected: sel, surface, size, won: !!r.won }) : /* @__PURE__ */ React2.createElement(DelveDie, { even, num, kind: r.tier, value: r.kept, other: r.two ? r.other : void 0, behind, crit: r.crit, biggest: !!r.big && r.tier === "strong", fumble: r.fumble, selected: sel, surface, size });
  const DlDieBtn = ({ r, size, act, on, lit, even, num }) => r.lost ? /* @__PURE__ */ React2.createElement("span", { className: "dv2-lost", role: "img", "aria-label": dlSay(r), style: { width: size, height: Math.round(size * 40 / 36) } }, /* @__PURE__ */ React2.createElement(DlDie, { r, size })) : /* @__PURE__ */ React2.createElement("button", { type: "button", className: "dv2-dbtn", "aria-pressed": act === r.t, "aria-label": dlSay(r), "data-t": r.t, onClick: () => on.sel(r.t), onMouseEnter: () => on.hov(r.t), onMouseLeave: () => on.hov(null) }, /* @__PURE__ */ React2.createElement(DlDie, { r, size, even, num, sel: act === r.t || lit === r.t }));
  const dlWord = (m) => ({ live: "In progress", fallen: "Fallen", won: "Triumphed", overrun: "Overwhelmed" })[m.end];
  const dlTone = (m) => m.end === "won" ? "ok" : m.end === "live" ? "live" : "bad";
  const DelveResult = ({ s, m }) => {
    const line = m.end === "live" ? null : s.result;
    return /* @__PURE__ */ React2.createElement("div", { className: "dv7r-band" }, /* @__PURE__ */ React2.createElement("h2", { className: "dv7r-word is-" + dlTone(m) }, dlWord(m)), line && /* @__PURE__ */ React2.createElement("p", { className: "dv7r-line" }, line));
  };
  const DlFoeDie = ({ f, size = 34 }) => /* @__PURE__ */ React2.createElement(DelveFoeDie, { value: f.roll, other: f.other != null ? f.other : void 0, hit: f.hit, surface: "popup", size });
  const dlMeterOf = (r) => {
    const x = r.foe ? r.foe : r.meter ? r.meter : r.downed ? { name: r.downed.name, health: 0, max: r.downed.max, members: r.downed.members, standing: 0 } : null;
    return x && { name: x.name, n: x.health, of: x.max, members: x.members, standing: x.standing };
  };
  const DelveFoeMeter = ({ mt }) => mt.members ? /* @__PURE__ */ React2.createElement("div", { className: "dv6-band" }, /* @__PURE__ */ React2.createElement("b", null, mt.name), " ", /* @__PURE__ */ React2.createElement("span", null, mt.standing === mt.members ? "all " + mt.members : mt.standing + " of " + mt.members, " standing")) : /* @__PURE__ */ React2.createElement(DlMeter, { label: mt.name, n: mt.n, of: mt.of });
  const dlBeat = (r) => r.downed ? r.downed.name + " beaten" : r.passed ? r.passed + " passed" : "";
  const dlCost = (r) => [r.harm > 0 && !r.foe && "Hit points −" + r.harm, r.threat > 0 && "Threat +" + r.threat, r.light > 0 && "Light −" + r.light].filter(Boolean).join(" · ");
  const dlKindSay = (k) => k === "Weakness" ? "Weak spot" : k;
  const dlOutTone = (r) => r.fumble ? "err" : { strong: "ok", weak: "part" }[r.tier] || "";
  const dlAtkSum = (r) => ({ d: [r.kept, "d20"], adv: r.two, drop: r.other, m: r.parts, t: r.total, vs: "vs " + (r.fight ? "AC " : "DC ") + r.dc, out: [dlGrade(r), dlOutTone(r)] });
  const dlDmgSum = (r) => ({ d: [r.dmg.v, r.dmg.die], m: r.dmg.parts, t: r.dmg.total, typ: r.dmg.type });
  const dlFoeAtkSum = (f) => ({ d: [f.roll, "d20"], adv: f.other != null, drop: f.other, m: f.bonus ? [["+", f.bonus, "Bonus"]] : [], t: f.roll + f.bonus, vs: "vs AC " + f.dc, out: f.hit ? [f.critical ? "Critical hit" : "Hit", "err"] : ["Miss", ""] });
  const dlFoeDmgSum = (f) => ({ d: f.dd ? [f.dd.v, f.dd.die] : null, m: [...f.dd && f.dd.extra ? [["+", f.dd.extra, f.dd.die]] : [], ...f.dd && f.dd.b ? [["+", f.dd.b, "Bonus"]] : [], ...f.dark ? [["+", 1, "Dark"]] : []], t: f.dmg });
  const DlNamed = ({ s, total }) => /* @__PURE__ */ React2.createElement("span", { className: "dvH-pn" }, /* @__PURE__ */ React2.createElement("span", { className: "dvH-c" }, /* @__PURE__ */ React2.createElement("b", null, s.d[0]), s.drop != null && /* @__PURE__ */ React2.createElement(React2.Fragment, null, " ", /* @__PURE__ */ React2.createElement("span", { className: "dvH-x", "aria-label": s.drop + ", dropped" }, s.drop)), " ", s.d[1]), s.m.map((p, i) => /* @__PURE__ */ React2.createElement("span", { key: i, className: "dvH-c" }, p[0], " ", /* @__PURE__ */ React2.createElement("b", null, p[1]), " ", p[2])), total != null && /* @__PURE__ */ React2.createElement("span", { className: "dvH-c" }, "= ", /* @__PURE__ */ React2.createElement("b", null, total)));
  const dlTitle = (names) => [...names.filter((n) => n === DL_END.live), ...names.filter((n) => n !== DL_END.live)].join(" · ");
  const dlInk = (r, key) => r.crit ? [2, 1.5] : r.big || key ? [2, 1.7] : [5, 5];
  const DL_HELD_DIE = 32;
  const DL_MAP_NUM = 9;
  const DL_ROOM_NUM = 44 * 15 / 46;
  const DlInkFrame = ({ w, h, children }) => /* @__PURE__ */ React2.createElement("span", { className: "dvH-ink", style: { width: w, height: h } }, children);
  const DlHeldHead = ({ r, x }) => {
    const size = DL_HELD_DIE * (46 - 2 * 5) / (46 - 2 * dlInk(r, !!x && !r.use)[0]);
    const foeSize = Math.round(DL_HELD_DIE * 40 / 46);
    const names = x ? x.kickers : [r.use ? r.room : "Roll " + r.n];
    const roll = x && !r.use ? "Roll " + r.n : "";
    return /* @__PURE__ */ React2.createElement("div", { className: "dvH-hd" }, /* @__PURE__ */ React2.createElement("div", { className: "dvH-tt" }, /* @__PURE__ */ React2.createElement("p", { className: "dvH-k" }, dlTitle(names).split(" · ").map((name, i) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: name }, i > 0 && " · ", /* @__PURE__ */ React2.createElement("span", null, name)))), (roll || dlBeat(r)) && /* @__PURE__ */ React2.createElement("p", { className: "dvH-rm" }, roll, roll && dlBeat(r) && /* @__PURE__ */ React2.createElement(React2.Fragment, null, " ", /* @__PURE__ */ React2.createElement("span", { className: "dvH-sep" }, "· ")), dlBeat(r) && /* @__PURE__ */ React2.createElement("span", { className: "dvH-beat" }, dlBeat(r)))), /* @__PURE__ */ React2.createElement("div", { className: "dvH-dd" }, /* @__PURE__ */ React2.createElement(DlInkFrame, { w: size * (46 - 2 * dlInk(r, !!x && !r.use)[0]) / 46, h: size * (50 - 2 * dlInk(r, !!x && !r.use)[1]) / 46 }, /* @__PURE__ */ React2.createElement(DlDie, { r, size, even: !!x && !r.use, num: DL_HELD_DIE * 15 / 46, surface: "popup", behind: true })), r.foe && /* @__PURE__ */ React2.createElement(DlInkFrame, { w: foeSize * 36 / 40, h: Math.round(foeSize * 44 / 40) * 40 / 44 }, /* @__PURE__ */ React2.createElement(DlFoeDie, { f: r.foe, size: foeSize }))));
  };
  const DlChipBreak = ({ atk, dmg }) => /* @__PURE__ */ React2.createElement("div", { className: "dvH-pnl" }, /* @__PURE__ */ React2.createElement("div", { className: "dvC-pr" }, dmg && /* @__PURE__ */ React2.createElement("span", { className: "dvC-pk" }, "Attack"), /* @__PURE__ */ React2.createElement(DlNamed, { s: atk, total: atk.t })), dmg && /* @__PURE__ */ React2.createElement("div", { className: "dvC-pr" }, /* @__PURE__ */ React2.createElement("span", { className: "dvC-pk" }, "Damage", dmg.typ && dmg.typ.toLowerCase() !== "damage" ? " · " + dmg.typ : ""), dmg.d ? /* @__PURE__ */ React2.createElement(DlNamed, { s: dmg, total: dmg.t }) : /* @__PURE__ */ React2.createElement("span", { className: "dvH-pn" }, /* @__PURE__ */ React2.createElement("span", { className: "dvH-c" }, /* @__PURE__ */ React2.createElement("b", null, dmg.t)))));
  const DelveRollBreakdown = ({ id, label, atk, dmg, foe, lone, still, body }) => {
    const [open, setOpen] = React2.useState(false);
    const inner = body || /* @__PURE__ */ React2.createElement("span", { className: "dvC-in" }, /* @__PURE__ */ React2.createElement("span", { className: "dvC-hit" }, /* @__PURE__ */ React2.createElement("span", { className: "dvT-tot" }, atk.t), /* @__PURE__ */ React2.createElement("span", { className: "dvC-vs" }, /* @__PURE__ */ React2.createElement("span", null, atk.vs), /* @__PURE__ */ React2.createElement("span", { className: "dvH-out " + atk.out[1] }, atk.out[0]))), dmg && /* @__PURE__ */ React2.createElement("span", { className: "dvC-dm" }, /* @__PURE__ */ React2.createElement("b", null, dmg.t), " damage"));
    return /* @__PURE__ */ React2.createElement("div", { className: "dvC-side" + (foe ? " is-foe" : "") + (lone ? " is-lone" : "") }, label && /* @__PURE__ */ React2.createElement("p", { className: "dvC-lab" }, label), still ? /* @__PURE__ */ React2.createElement("div", { className: "esx-card dvC-chip is-still" }, inner) : /* @__PURE__ */ React2.createElement("button", { type: "button", className: "esx-card dvC-chip" + (open ? " is-open" : ""), "aria-expanded": open, "aria-controls": id, onClick: () => setOpen(!open) }, inner), !still && /* @__PURE__ */ React2.createElement("div", { id, className: "dvC-fold" }, /* @__PURE__ */ React2.createElement(SheetFold, { open }, open && /* @__PURE__ */ React2.createElement(DlChipBreak, { atk, dmg }))));
  };
  const dlEffect = (r) => r.dealt ? { sign: "", n: r.dealt, word: "damage" } : r.healed ? { sign: "+", n: r.healed, word: "hit points" } : r.restored ? { sign: "+", n: r.restored, word: "light" } : null;
  const dlMoveSaid = (r) => (r.use ? r.what === "Weakness" ? ["Gear", "Weak spot"] : r.what === "Gear" ? ["Gear"] : [r.ult ? "Ultimate" : "Ability", r.name] : r.fight ? r.action === "Heavy attack" ? ["Heavy attack", r.move] : ["Base attack", r.weapon] : r.action ? [r.action] : []).filter(Boolean);
  const DelveUseEffect = ({ r }) => {
    const e = dlEffect(r);
    const item = r.what === "Gear" || r.what === "Weakness";
    const eff = e && /* @__PURE__ */ React2.createElement("span", { className: "dvC-dm" + (item ? "" : " is-solo") }, /* @__PURE__ */ React2.createElement("b", null, e.sign + e.n), " ", e.word);
    return /* @__PURE__ */ React2.createElement("span", { className: "dvC-in" }, item || !eff ? /* @__PURE__ */ React2.createElement("span", { className: "dvC-item" }, r.name) : null, eff);
  };
  const DlHeldRoll = ({ r, x }) => {
    const mt = dlMeterOf(r);
    const cost = dlCost(r);
    const f = r.foe;
    const parts = cost.split(" · ").filter(Boolean);
    const costSaid = parts.length ? /* @__PURE__ */ React2.createElement("span", { className: "dvH-cost" }, /* @__PURE__ */ React2.createElement("span", { className: "dvH-nb" }, /* @__PURE__ */ React2.createElement("b", null, "Cost"), " · " + parts[0]), parts.slice(1).map((c, i) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: i }, " · ", /* @__PURE__ */ React2.createElement("span", { className: "dvH-nb" }, c)))) : null;
    const said2 = dlMoveSaid(r);
    const act = /* @__PURE__ */ React2.createElement("span", { className: "dvH-lab" }, /* @__PURE__ */ React2.createElement("span", { className: "dvH-who" }, /* @__PURE__ */ React2.createElement("b", null, "You"), said2.map((t, i) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: i }, " · ", /* @__PURE__ */ React2.createElement("span", { className: r.use || r.fight ? "dvH-nb" : void 0 }, t)))), costSaid);
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(DlHeldHead, { r, x }), /* @__PURE__ */ React2.createElement("div", { className: "dvC-row" + (f ? "" : " is-lone") }, /* @__PURE__ */ React2.createElement(DelveRollBreakdown, { id: "dvH-" + r.t, label: act, atk: r.use ? null : dlAtkSum(r), dmg: r.use || !r.dmg ? null : dlDmgSum(r), lone: !f, still: r.use, body: r.use ? /* @__PURE__ */ React2.createElement(DelveUseEffect, { r }) : null }), f && /* @__PURE__ */ React2.createElement(DelveRollBreakdown, { foe: true, id: "dvH-" + r.t + "f", label: /* @__PURE__ */ React2.createElement("b", null, "Foe"), atk: dlFoeAtkSum(f), dmg: f.hit && f.dmg > 0 ? dlFoeDmgSum(f) : null })), mt && /* @__PURE__ */ React2.createElement("div", { className: "dvH-fm" }, /* @__PURE__ */ React2.createElement(DelveFoeMeter, { mt })));
  };
  const DelveHeldRoll = ({ m, act }) => {
    const r = act ? m.turns[act - 1] : null;
    if (!r) return null;
    return /* @__PURE__ */ React2.createElement("div", { className: "dv3-live", "aria-live": "polite" }, /* @__PURE__ */ React2.createElement("div", { className: "dvH-box" }, /* @__PURE__ */ React2.createElement(DlHeldRoll, { key: r.t, r, x: m.mom[r.t] })));
  };
  const DlBackArrow = () => /* @__PURE__ */ React2.createElement("svg", { className: "dv2-back", viewBox: "0 0 12 12", "aria-hidden": "true", focusable: "false" }, /* @__PURE__ */ React2.createElement("path", { d: "M4.5 10.5 1.5 7.5l3-3M1.5 7.5h6a3 3 0 0 0 0-6H5", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }));
  const dlNone = (st) => !(st.turns && st.turns.some((r) => !r.lost));
  const dlNum = (st, extra = "") => "dv2-num" + (st.back ? " is-back" : "") + (dlNone(st) ? " is-none" : "") + extra;
  const DL_MAP_COL = 44;
  const DL_MAP_GAP = 6;
  const DL_MAP_GAP_MAX = 76;
  const DL_MAP_INSET = 8;
  const DL_MAP_FEW = 4;
  const DL_MAP_GAP_FEW = 32;
  const dlMapOf = (n) => (el) => {
    const w = el.clientWidth;
    const per = Math.max(1, Math.floor((w + DL_MAP_GAP) / (DL_MAP_COL + DL_MAP_GAP)));
    const rows = Math.ceil(n / per);
    const cols = Math.ceil(n / rows);
    const room = (w - cols * DL_MAP_COL) / Math.max(1, cols - 1);
    const gap = cols < 2 ? DL_MAP_GAP : n <= DL_MAP_FEW ? Math.max(DL_MAP_GAP, Math.min(DL_MAP_GAP_FEW, room)) : rows === 1 ? Math.max(DL_MAP_GAP, room) : Math.min(DL_MAP_GAP_MAX, Math.max(DL_MAP_GAP, room));
    return cols + ":" + gap.toFixed(1);
  };
  const useDlMap = (n) => {
    const ref = React2.useRef(null);
    const measure = React2.useMemo(() => dlMapOf(n), [n]);
    const v = useDlWidth(ref, measure, n + ":6");
    const [cols, gap] = v.split(":").map(Number);
    return [ref, cols, gap];
  };
  const DL_SPARK = "M5 0 L6.2 3.8 L10 5 L6.2 6.2 L5 10 L3.8 6.2 L0 5 L3.8 3.8Z";
  const dlRows = (items, most) => {
    const rows = Math.ceil(items.length / Math.max(1, most));
    const base = Math.floor(items.length / rows);
    const longer = items.length % rows;
    let at = 0;
    return Array.from({ length: rows }, (_, i) => {
      const n = i < longer ? base + 1 : base;
      const row = items.slice(at, at + n);
      at += n;
      return row;
    });
  };
  const DL_PIP_ROW = 4;
  const DL_PIP_ROW_PHONE = 3;
  const DL_PIP_PHONE_W = 480;
  const DL_KEY_ROW = 2;
  const DlMapMark = ({ m, r }) => r.lost ? /* @__PURE__ */ React2.createElement(DlDie, { r, size: 20 }) : m.mom[r.t] ? /* @__PURE__ */ React2.createElement(DlDie, { r, size: 20, even: true, num: DL_MAP_NUM }) : r.use ? /* @__PURE__ */ React2.createElement("svg", { className: "dvG-spark", viewBox: "0 0 10 10", "aria-hidden": "true", focusable: "false" }, /* @__PURE__ */ React2.createElement("path", { d: DL_SPARK })) : /* @__PURE__ */ React2.createElement(DelveDie, { mini: true, kind: r.tier || "miss", size: 8 });
  const DlMapMarks = ({ m, st, phone }) => {
    if (!st.turns.length) return null;
    const keys = st.turns.filter((r) => r.lost || m.mom[r.t]);
    const pips = st.turns.filter((r) => !r.lost && !m.mom[r.t]);
    const rows = [...dlRows(pips, phone ? DL_PIP_ROW_PHONE : DL_PIP_ROW), ...dlRows(keys, DL_KEY_ROW)];
    return /* @__PURE__ */ React2.createElement("span", { className: "dvG-marks" }, rows.map((row, i) => /* @__PURE__ */ React2.createElement("span", { key: i, className: "dvG-mrow" }, row.map((r) => /* @__PURE__ */ React2.createElement(DlMapMark, { key: r.t, m, r })))));
  };
  const DelveMap = ({ m, stops, open, onOpen, far, phone }) => {
    const [ref, cols, gap] = useDlMap(stops.length);
    return /* @__PURE__ */ React2.createElement("div", { className: "dvG-mapw" }, /* @__PURE__ */ React2.createElement("div", { ref, className: "dvG-map" + (stops.length <= DL_MAP_FEW ? " is-few" : ""), style: { "--cols": cols, "--gap": gap + "px" }, "aria-label": "The way you went" }, stops.map((st, i) => {
      const has = st.turns && st.turns.some((r) => !r.lost);
      const label = st.back ? "Back to " + dlMid(st.name) : "Room " + st.num + ", " + st.name;
      const box = /* @__PURE__ */ React2.createElement("span", { className: dlNum(st) }, st.back && /* @__PURE__ */ React2.createElement(DlBackArrow, null), st.num);
      const cls = "dvG-stop" + (i % cols === 0 ? " is-rs" : "") + (i % cols === cols - 1 || i === stops.length - 1 ? " is-re" : "") + (open === st.i ? " is-on" : "") + (far && far(st) ? " is-far" : "");
      return has ? /* @__PURE__ */ React2.createElement("button", { key: st.i, type: "button", className: cls, title: st.name, "aria-label": label, "aria-pressed": open === st.i, onClick: () => onOpen(st) }, box, /* @__PURE__ */ React2.createElement(DlMapMarks, { m, st, phone })) : /* @__PURE__ */ React2.createElement("span", { key: st.i, className: cls, title: st.name, role: "img", "aria-label": label + (st.turns && st.turns.length ? "" : ", no rolls") }, box, m && /* @__PURE__ */ React2.createElement(DlMapMarks, { m, st, phone }));
    })));
  };
  const DelveOpenRoom = ({ m, st, act, lit, on }) => /* @__PURE__ */ React2.createElement("div", { className: "dvG-open" }, /* @__PURE__ */ React2.createElement("div", { className: "dvG-room" }, /* @__PURE__ */ React2.createElement("p", { className: "dvG-th" }, /* @__PURE__ */ React2.createElement("span", { className: dlNum(st, " is-on"), "aria-hidden": "true" }, st.back && /* @__PURE__ */ React2.createElement(DlBackArrow, null), st.num), /* @__PURE__ */ React2.createElement("span", { className: "dvG-name" }, st.name)), /* @__PURE__ */ React2.createElement("div", { className: "dvG-dice" }, st.turns.filter((r) => !r.lost).map((r) => /* @__PURE__ */ React2.createElement(DlDieBtn, { key: r.t, r, act, lit, on, size: m.mom[r.t] ? 44 : 30, even: !!m.mom[r.t], num: DL_ROOM_NUM })))), act && m.turns[act - 1].stop === st.i ? /* @__PURE__ */ React2.createElement("div", { className: "dvG-held" }, /* @__PURE__ */ React2.createElement(DelveHeldRoll, { m, act })) : null);
  const DlGlance = ({ m, act, setSel, phone }) => {
    const [open, setOpen] = React2.useState(() => act ? m.turns[act - 1].stop : m.stops.length - 1);
    const [lit, setLit] = React2.useState(null);
    const on = React2.useMemo(() => ({ sel: setSel, hov: (t) => {
      if (t == null || window.matchMedia("(hover: hover)").matches) setLit(t);
    } }), [setSel]);
    const onOpen = (st2) => {
      setOpen(st2.i);
      const ok = st2.turns.filter((r) => !r.lost);
      const k = ok.find((r) => m.mom[r.t]) || ok[ok.length - 1];
      if (k) setSel(k.t);
    };
    const st = m.stops.find((x) => x.i === open) || m.stops[m.stops.length - 1];
    return /* @__PURE__ */ React2.createElement("div", { className: "dvG" }, /* @__PURE__ */ React2.createElement(DelveMap, { m, stops: m.stops, open: st.i, onOpen, phone }), /* @__PURE__ */ React2.createElement(DelveOpenRoom, { m, st, act, lit, on }));
  };
  const useDlWidth = (ref, measure, initial) => {
    const [value, setValue] = React2.useState(initial);
    React2.useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return void 0;
      const read = () => setValue(measure(el));
      read();
      const ro = new ResizeObserver(read);
      ro.observe(el);
      return () => ro.disconnect();
    }, [ref, measure]);
    return value;
  };
  const dlEmptyStops = (n) => Array.from({ length: n }, (_, i) => ({ i, num: i + 1, back: false, name: "Room " + (i + 1) }));
  const DelveEmptyMap = () => /* @__PURE__ */ React2.createElement("div", { className: "dvG" }, /* @__PURE__ */ React2.createElement(DelveMap, { stops: dlEmptyStops(1).map((st) => ({ ...st, name: "First room", turns: [] })), open: -1 }));
  const DelveRunCard = ({ s, m, roll, turn, phone }) => {
    const [sel, setSel] = React2.useState(() => turn && m.turns[turn - 1] ? turn : roll && m.rolls[roll - 1] ? m.rolls[roll - 1].t : m.turns.length && !m.lost ? m.turns.length : null);
    const act = sel;
    if (!m.turns.length && m.stops.length <= 1 && !m.lost) {
      return /* @__PURE__ */ React2.createElement("section", { className: "dv2 dv7r is-3", "aria-label": "How the run went" }, /* @__PURE__ */ React2.createElement(DelveResult, { s, m }), /* @__PURE__ */ React2.createElement(DelveEmptyMap, null));
    }
    return /* @__PURE__ */ React2.createElement("section", { className: "dv2 dv7r is-3", "aria-label": "How the run went" }, /* @__PURE__ */ React2.createElement(DelveResult, { s, m }), /* @__PURE__ */ React2.createElement(DlGlance, { m, act, setSel, phone }));
  };
  const DL_STATE = { worn: "Worn", held: "Held", used: "Used" };
  const STAT_ORDER = ["Strength", "Dexterity", "Constitution", "Intelligence", "Wisdom", "Charisma"];
  const dlSheet = (s, m) => {
    const h = DL_HEROES[s.hero] || DL_HEROES["Wren the Rogue"];
    const sh = s.sheet || {};
    const used = sh.used || {};
    const gear = h.gear.map((g) => ({ ...g, state: g.kind === "armour" ? "worn" : "held" }));
    const find = (name) => {
      const n = dlCap(name.replace(/^(a|an|the)\s+/i, ""));
      let g = gear.find((x) => x.name === n);
      if (!g) {
        g = { name: n, kind: /key/i.test(n) ? "key" : "once", does: DL_GEAR_DOES[n] || "", state: "held" };
        gear.push(g);
      }
      return g;
    };
    (s.lines || []).forEach((l) => {
      if (l[0] === "Gear") {
        const t = String(l[1]);
        if (/^Took /.test(t)) find(t.replace(/^Took /, ""));
        else if (/^Used /.test(t)) find(t.replace(/^Used /, "")).state = "used";
      }
      if (l[0] === "Weakness") {
        const g = find(String(l[1]));
        if (g.kind !== "key") g.state = "used";
      }
      if (l[0] === "Lock") {
        const w = /^Opened (.+) with (.+)$/.exec(String(l[1]));
        if (w) find(w[2]).note = "Opened " + w[1];
      }
    });
    gear.forEach((g) => {
      g.label = g.note || DL_STATE[g.state];
    });
    return {
      name: h.name,
      cls: h.cls,
      fightClass: h.fightClass,
      hp: m.hp,
      hpMax: s.hpMax,
      threat: s.threat,
      threatMax: s.threatMax,
      lightName: s.lightName,
      light: s.light,
      lightMax: s.lightMax,
      carry: DL_CARRY,
      gear,
      abilities: h.abilities.map((a) => ({ ...a, left: Math.max(0, a.of - (used[a.name] || 0)) })),
      insp: !!sh.insp,
      fight: h.fight || null,
      adv: { streak: m.run, longest: m.longest },
      // a trained skill's total is its stat's bonus plus the +2 training adds; only trained skills are listed (4 to 7), in the stats' order.
      skills: STAT_ORDER.flatMap((st) => (h.skills || []).filter((k) => k[1] === st).map((k) => ({ name: k[0], say: dlSigned(h.stats[st] + 2) + Math.abs(h.stats[st] + 2) }))),
      stats: Object.entries(h.stats).map(([k, n]) => ({ k, ab: k.slice(0, 3).toUpperCase(), say: (n < 0 ? "−" : "+") + Math.abs(n) }))
    };
  };
  const DL_G = { armour: "M5 4h14v8l-7 8-7-8z", once: "M9 3h6M10 3v6l-5 11h14l-5-11V3", key: "M3 9h7v6H3zM10 12h11M17 12v4M20 12v3" };
  const DlBox = ({ k, state }) => /* @__PURE__ */ React2.createElement("span", { className: "dv4-g" + (state === "used" ? " is-used" : "") + (!k ? " is-empty" : "") }, k && /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 24 24", width: "20", height: "20", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "square", strokeLinejoin: "miter", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("path", { d: DL_G[k] })));
  const DlUses = ({ left, of }) => /* @__PURE__ */ React2.createElement("span", { className: "dv4-uses", role: "img", "aria-label": left + " of " + of + " left" }, Array.from({ length: of }, (_, i) => /* @__PURE__ */ React2.createElement("i", { key: i, className: i < left ? "is-on" : "" })));
  const DlInsp = ({ on }) => /* @__PURE__ */ React2.createElement("span", { className: "dv5-insw", role: "img", "aria-label": "Inspiration, " + (on ? "ready" : "spent") }, /* @__PURE__ */ React2.createElement("svg", { className: "dv4-insp" + (on ? " is-on" : ""), viewBox: "-5 -5 46 50", width: "28", height: "30", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("polygon", { className: "hx", points: DL_HEX }), on && /* @__PURE__ */ React2.createElement("polygon", { className: "rim", points: DL_RIM })));
  const DlHex = ({ x }) => /* @__PURE__ */ React2.createElement("svg", { className: "dv4-sx", viewBox: "-5 -5 46 50", width: "32", height: "35", role: "img", "aria-label": x.say }, /* @__PURE__ */ React2.createElement("polygon", { className: "hx", points: DL_HEX }), /* @__PURE__ */ React2.createElement("text", { x: "18", y: "20.5" }, x.say));
  const DlCell = ({ label, used, title, children }) => /* @__PURE__ */ React2.createElement("div", { className: "dv7-cell" + (used ? " is-used" : ""), title }, /* @__PURE__ */ React2.createElement("span", { className: "dv7-fig" }, children), /* @__PURE__ */ React2.createElement("span", { className: "dv7-lb" }, label));
  const DlMeter = ({ label, n, of }) => /* @__PURE__ */ React2.createElement("div", { className: "dv6-bar" }, /* @__PURE__ */ React2.createElement("span", null, label), /* @__PURE__ */ React2.createElement(ProgressBar, { label, value: n, max: of, showValue: false }), /* @__PURE__ */ React2.createElement("small", null, n + "/" + of));
  const DL_GUTTER = 16;
  const DL_ONE_ROW = 796;
  const dlOneRowOf = (el) => {
    const cs = getComputedStyle(el);
    const edge = ["borderLeftWidth", "borderRightWidth"].reduce((n, k) => n + parseFloat(cs[k]), 0);
    return el.getBoundingClientRect().width - edge - 2 * DL_GUTTER >= DL_ONE_ROW;
  };
  const useDlOneRow = (ref) => useDlWidth(ref, dlOneRowOf, false);
  const DelveStats = ({ c }) => c.stats.map((x) => /* @__PURE__ */ React2.createElement(DlCell, { key: x.k, label: x.ab, title: x.k }, /* @__PURE__ */ React2.createElement(DlHex, { x })));
  const DelveAdvantage = ({ c }) => /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(DlCell, { label: "Inspiration", used: !c.insp, title: c.insp ? "Ready" : "Spent" }, /* @__PURE__ */ React2.createElement(DlInsp, { on: c.insp })), /* @__PURE__ */ React2.createElement(DlCell, { label: "Streak" }, /* @__PURE__ */ React2.createElement("span", { className: "dv8-num" }, c.adv.streak)), /* @__PURE__ */ React2.createElement(DlCell, { label: "Longest streak" }, /* @__PURE__ */ React2.createElement("span", { className: "dv8-num" }, c.adv.longest)));
  const DL_CHIP_MIN = 100;
  const DL_CHIP_GAP = 8;
  const dlSkillsPerRow = (n) => (el) => {
    const most = Math.max(1, Math.min(n, Math.floor((el.clientWidth + DL_CHIP_GAP) / (DL_CHIP_MIN + DL_CHIP_GAP))));
    return Math.ceil(n / Math.ceil(n / most));
  };
  const DelveSkills = ({ c }) => {
    const n = c.skills.length;
    const ref = React2.useRef(null);
    const per = useDlWidth(ref, React2.useMemo(() => dlSkillsPerRow(n), [n]), n);
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("div", { className: "dv9-rule" }), /* @__PURE__ */ React2.createElement("div", { ref, className: "dv9-skills", style: { "--per": per, "--gap": DL_CHIP_GAP + "px" } }, c.skills.map((k) => /* @__PURE__ */ React2.createElement("div", { key: k.name, className: "dv9-sk" }, /* @__PURE__ */ React2.createElement("span", { className: "dv9-nm" }, k.name), /* @__PURE__ */ React2.createElement("span", { className: "dv9-tot" }, k.say)))));
  };
  const dlLightLabel = (name) => name.charAt(0).toUpperCase() + name.slice(1);
  const DelveMeters = ({ c }) => /* @__PURE__ */ React2.createElement("div", { className: "dv7-grp dv8-meters" }, /* @__PURE__ */ React2.createElement("div", { className: "dv8-mgrid" }, /* @__PURE__ */ React2.createElement(DlMeter, { label: "Hit points", n: c.hp, of: c.hpMax }), /* @__PURE__ */ React2.createElement(DlMeter, { label: "Threat", n: c.threat, of: c.threatMax }), c.lightName && /* @__PURE__ */ React2.createElement(DlMeter, { label: dlLightLabel(c.lightName), n: c.light, of: c.lightMax })));
  const dlFight = (c) => {
    const f = c.fight;
    if (!f) return [];
    const gear = f.acGear || 0;
    const h = f.heavy;
    const modifier = h.modifier + h.bonus;
    return [
      { key: "ac", label: "Armour class", kind: f.protection, num: f.defence, text: [(c.fightClass || c.cls) + " " + (f.defence - gear), ...gear ? ["Armour +" + gear] : []].join(", ") },
      { key: "heavy", label: h.name, kind: "Heavy attack", num: h.die + (modifier > 0 ? "+" + modifier : modifier < 0 ? modifier : ""), text: "+" + h.bonus + " heavy damage" }
    ];
  };
  const dlSlots = (c) => Array.from({ length: Math.max(c.carry, c.gear.filter((g) => g.state !== "used").length) }, (_, i) => c.gear[i] || null);
  const dlTabGroups = (c, slots) => {
    const carried = c.gear.filter((g) => g.state !== "used").length;
    const free = slots.length - carried;
    const left = c.abilities.reduce((n, a) => n + a.left, 0);
    const of = c.abilities.reduce((n, a) => n + a.of, 0);
    return [
      { key: "stats", head: "Stats", icon: "stats", cells: /* @__PURE__ */ React2.createElement(DelveStats, { c }), after: /* @__PURE__ */ React2.createElement(DelveSkills, { c }), cls: "dv8-stats" },
      { key: "advantage", head: "Advantage", icon: "advantage", cells: /* @__PURE__ */ React2.createElement(DelveAdvantage, { c }), cls: "dv8-adv" },
      {
        key: "pack",
        head: "Pack",
        icon: "pack",
        say: carried + " of " + slots.length + " carried",
        rows: [
          ...c.gear.map((g) => ({ key: g.name, fig: /* @__PURE__ */ React2.createElement(DlBox, { k: g.kind, state: g.state }), name: g.name, tag: g.label, text: g.does })),
          ...free > 0 ? [{ key: "free", fig: /* @__PURE__ */ React2.createElement(DlBox, { k: null }), name: free + " Free" }] : []
        ]
      },
      {
        key: "abilities",
        head: "Ability",
        icon: "ability",
        say: left + " of " + of + " uses left",
        rows: c.abilities.map((a) => ({ key: a.name, fig: /* @__PURE__ */ React2.createElement(DlUses, { left: a.left, of: a.of }), name: a.name, tag: a.ult ? "Ultimate" : null, text: a.does }))
      },
      ...c.fight ? [{
        key: "fight",
        head: "Fight",
        icon: "fight",
        say: "armour class " + c.fight.defence,
        rows: dlFight(c).map((f) => ({ key: f.key, fig: /* @__PURE__ */ React2.createElement("span", { className: "dv8-num" }, f.num), name: f.label, tag: f.kind || f.tip, text: f.text }))
      }] : []
    ];
  };
  const DlTapRow = ({ fig, name, tag, text }) => /* @__PURE__ */ React2.createElement("div", { className: "dvp-row" }, /* @__PURE__ */ React2.createElement("span", { className: "dvp-fig" }, fig), /* @__PURE__ */ React2.createElement("div", { className: "dvp-tx" }, /* @__PURE__ */ React2.createElement("p", { className: "dvp-nm" }, /* @__PURE__ */ React2.createElement("b", null, name), tag && /* @__PURE__ */ React2.createElement("span", null, tag)), text && /* @__PURE__ */ React2.createElement("p", { className: "dvp-does" }, text)));
  const DelveSheetTabs = ({ groups, card, setCard }) => /* @__PURE__ */ React2.createElement("div", { className: "esx-cards dl-tabs", style: { "--dl-tabs": groups.length } }, groups.map((g) => /* @__PURE__ */ React2.createElement("button", { key: g.key, type: "button", className: "esx-card dl-tab" + (card === g.key ? " is-open" : ""), "aria-expanded": card === g.key, "aria-label": g.say ? g.head + ", " + g.say : g.head, onClick: () => setCard(card === g.key ? null : g.key) }, /* @__PURE__ */ React2.createElement(Icon, { name: g.icon, size: 24 }), /* @__PURE__ */ React2.createElement("span", { className: "dl-tab-w" }, g.head))));
  const DelveSheetPanel = ({ groups, card }) => {
    const grp = groups.find((g) => g.key === card);
    return /* @__PURE__ */ React2.createElement(SheetFold, { open: !!grp }, grp && (grp.rows ? /* @__PURE__ */ React2.createElement("div", { key: grp.key, className: "dvp-rows dl-panel esx-in", role: "group", "aria-label": grp.head }, grp.rows.map((r) => /* @__PURE__ */ React2.createElement(DlTapRow, { key: r.key, ...r }))) : /* @__PURE__ */ React2.createElement("div", { key: grp.key, className: "dl-panel dl-cellpanel esx-in " + grp.cls, role: "group", "aria-label": grp.head }, /* @__PURE__ */ React2.createElement("div", { className: "dv7-cells" }, grp.cells), grp.after)));
  };
  const DelveSheetHead = ({ c, folded, fold }) => /* @__PURE__ */ React2.createElement("div", { className: "dl-head is-fold" }, /* @__PURE__ */ React2.createElement("div", { className: "dv7-grp is-hero" }, /* @__PURE__ */ React2.createElement("p", { className: "dv7-hero" }, /* @__PURE__ */ React2.createElement("b", null, c.name), /* @__PURE__ */ React2.createElement("span", null, c.cls))), /* @__PURE__ */ React2.createElement(DelveMeters, { c }), /* @__PURE__ */ React2.createElement("button", { type: "button", className: "dl-fold", "aria-expanded": !folded, "aria-controls": "dl-sheet-tabs", "aria-label": "Character sheet details", onClick: fold }, /* @__PURE__ */ React2.createElement(Icon, { name: "next", size: 20 })));
  const DelveSheet = ({ c }) => {
    const ref = React2.useRef(null);
    const one = useDlOneRow(ref);
    const [card, setCard] = React2.useState(null);
    const [folded, setFolded] = React2.useState(true);
    const [seen, setSeen] = React2.useState(one);
    const [tap, setTap] = React2.useState(null);
    const groups = dlTabGroups(c, dlSlots(c));
    if (seen !== one) {
      setSeen(one);
      if (card !== null) setFolded(false);
      setTap(null);
    }
    React2.useEffect(() => {
      if (!tap) return void 0;
      const t = setTimeout(() => setTap(null), 600);
      return () => clearTimeout(t);
    }, [tap]);
    const fold = () => {
      setTap({});
      setFolded(!folded);
      setCard(null);
    };
    const pick2 = (k) => {
      setTap({});
      setCard(k);
    };
    return /* @__PURE__ */ React2.createElement("section", { ref, className: "dv4 dv5 is-tight dv7 is-band dv8 is-3b" + (tap ? " is-tap" : "") + (folded ? "" : " is-unfolded"), "aria-label": "Character sheet" }, /* @__PURE__ */ React2.createElement("div", { className: "dv8-rows" }, /* @__PURE__ */ React2.createElement("div", { className: "dv7-band" }, /* @__PURE__ */ React2.createElement("div", { className: "dv8-r1" }, /* @__PURE__ */ React2.createElement(DelveSheetHead, { c, folded, fold }), /* @__PURE__ */ React2.createElement("div", { id: "dl-sheet-tabs", className: "dl-tabwrap" }, /* @__PURE__ */ React2.createElement("div", { className: "esx-fold" + (folded ? "" : " is-open") }, /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("div", { className: "dv7-grp dl-tabgrp" }, /* @__PURE__ */ React2.createElement(DelveSheetTabs, { groups, card, setCard: pick2 })))))), /* @__PURE__ */ React2.createElement(DelveSheetPanel, { groups, card }))));
  };
  const DelveSession = ({ s, roll, turn, phone }) => {
    const m = React2.useMemo(() => dlBuild(s), [s]);
    const c = React2.useMemo(() => dlSheet(s, m), [s, m]);
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("div", { className: "dv4-lay" }, /* @__PURE__ */ React2.createElement(DelveSheet, { c }), /* @__PURE__ */ React2.createElement(DelveRunCard, { s, m, roll, turn, phone })), /* @__PURE__ */ React2.createElement(SessionMoves, { s }));
  };
  DelveSession.read = dlBuild;
  DelveSession.sheet = dlSheet;
  DelveSession.phoneWidth = DL_PIP_PHONE_W;
  DelveSession.record = dlRecord;
  DelveSession.recorder = dlRecorder;
  DelveSession.figures = dlFigures;
  DelveSession.shareRow = dlShareRow;
  DelveSession.word = dlWord;
  DelveSession.say = dlSay;
  DelveSession.title = dlTitle;
  DelveSession.ends = DL_END;
  DelveSession.emptyStops = dlEmptyStops;
  DelveSession.num = dlNum;
  DelveSession.useWidth = useDlWidth;
  DelveSession.map = { col: DL_MAP_COL, gap: DL_MAP_GAP, inset: DL_MAP_INSET, few: DL_MAP_FEW };
  DelveSession.Die = DlDie;
  DelveSession.BackArrow = DlBackArrow;
  DelveSession.groups = (c) => dlTabGroups(c, dlSlots(c));
  DelveSession.sums = { atk: dlAtkSum, dmg: dlDmgSum, foeAtk: dlFoeAtkSum, foeDmg: dlFoeDmgSum };
  DelveSession.meter = dlMeterOf;
  const DL_SAMPLE_TURNCOAT = "As the sentries come at you, a scrawny goblin chained to the wall behind them wrenches at his rusted staple, his back striped from the whip. It gives, and he scrambles free and turns on his masters with murder in his eyes.";
  const DL_SAMPLE_STEPS = [
    ["chk", "Wisdom", "Search the lock-keeper's niche", "Perception", 17, 15],
    ["room", "the chime run"],
    ["chk", "Strength", null, null, 1, 10, { harm: 2 }],
    ["chk", "Strength", null, null, 16, 18],
    ["chk", "Dexterity", "Gather up the fallen bones", null, 11, 15, { harm: 1 }],
    ["room", "the warren"],
    ["raw", ["Turn", "The turncoat joins", DL_SAMPLE_TURNCOAT]],
    ["atk", 7, { faces: [3], foe: { roll: 15, faces: [2] } }],
    ["atk", 13, { faces: [3] }],
    ["chk", "Strength", "Search the sentries", null, 17, 18, { threat: 1 }],
    ["chk", "Dexterity", "Rifle the stolen sacks", null, 20, 18],
    ["room", "Snaggle's den"],
    ["use", "Gear", "a healing draught", { heal: 10, foe: { roll: 15, faces: [2] } }],
    ["atk", 15, { faces: [2], foe: { roll: 4, faces: [1] } }],
    ["atk", 15, { faces: [3], foe: { roll: 3, faces: [1] } }],
    ["atk", 18, { faces: [4], foe: { roll: 5, faces: [1] } }],
    ["atk", 15, { faces: [3], foe: { roll: 6, faces: [1] } }],
    ["atk", 14, { faces: [1] }],
    ["raw", ["Gear", "Took the iron key"]],
    ["room", "the flooded cellar"],
    ["chk", "Dexterity", "Cross the flooded cellar", null, 15, 14],
    ["room", "the armoury"],
    ["chk", "Strength", "Pry the weapon locker", "Athletics", 6, 15],
    ["room", "the well shaft"],
    ["chk", "Strength", "Climb the well shaft", "Athletics", 12, 12],
    ["room", "the barracks"],
    ["chk", "Wisdom", "Listen at the barracks door", "Perception", 8, 12],
    ["room", "the chapel"],
    ["chk", "Intelligence", "Read the psalm board", null, 13, 12],
    ["room", "the crypt"],
    ["chk", "Strength", "Shift the crypt lid", "Athletics", 7, 15],
    ["back", "the warren"],
    ["raw", ["Lock", "Opened the bone gate with the iron key"]],
    ["room", "the shrine cavern"],
    ["atk", 19, { faces: [3], foe: { roll: 5, faces: [1] } }],
    ["use", "Ability", "shield bash", { dmg: 8, foe: { roll: 7, faces: [1] } }],
    ["weak", "A flask of lamp oil", 8],
    ["atk", 17, { faces: [3], foe: { roll: 7, faces: [1] } }],
    ["atk", 14, { faces: [4], foe: { roll: 7, faces: [1] } }],
    ["atk", 15, { faces: [2], foe: { roll: 7, faces: [1] } }],
    ["atk", 15, { faces: [1] }]
  ];
  const DL_SAMPLE_REC = dlRecord("Bryn the Fighter", 24, DL_SAMPLE_STEPS, { name: "delve" });
  DelveSession.sample = {
    kind: "delve",
    gid: "delve",
    game: "Delve",
    art: "delve",
    result: "Elsie rescued",
    date: "Monday 5 October",
    figures: dlFigures(DL_SAMPLE_REC, 24),
    tracks: { progress: 12, threat: DL_SAMPLE_REC.threat, threatMax: 12 },
    lines: DL_SAMPLE_REC.lines,
    detail: DL_SAMPLE_REC.detail,
    endings: ["Elsie rescued", "Too late: the chant was completed", "Fell in the warren"],
    reached: "Elsie rescued",
    setting: "The Goblin Warren",
    end: "won",
    hero: "Bryn the Fighter",
    hpMax: 24,
    threat: DL_SAMPLE_REC.threat,
    threatMax: 12,
    lightName: "the torch",
    light: 1,
    lightMax: 6,
    sheet: { used: { "Shield bash": 1 }, insp: true },
    share: "Elsie rescued",
    foeMax: { "snaggle's den": 27, "the shrine cavern": 44 },
    shareLines: ["The Goblin Warren", "Bryn the Fighter · ✅ Elsie rescued · " + DL_SAMPLE_REC.rolls + " rolls", dlShareRow(DL_SAMPLE_REC)]
  };
  const wdScore = (word, answer) => {
    const w = word.split("");
    const a = answer.split("");
    const marks = w.map(() => "miss");
    const left = {};
    a.forEach((ch, i) => {
      if (w[i] === ch) marks[i] = "hit";
      else left[ch] = (left[ch] || 0) + 1;
    });
    w.forEach((ch, i) => {
      if (marks[i] !== "hit" && left[ch]) {
        marks[i] = "near";
        left[ch] -= 1;
      }
    });
    return marks;
  };
  const wdRead = (s) => {
    const events = [];
    let n = 0;
    (s.lines || []).forEach((l) => {
      if (/^Guess/.test(l[0])) {
        n += 1;
        events.push({ kind: "guess", n, word: l[1], marks: wdScore(l[1], s.answer || l[1]) });
      } else if (l[0] === "Hint") {
        const m = /Letter (\d) is ([A-Z])/.exec(l[1]);
        if (m) events.push({ kind: "hint", pos: Number(m[1]) - 1, letter: m[2], text: l[1], after: n });
      }
    });
    return { events };
  };
  const WD_SAY = { hit: "in place", near: "in the word", miss: "not in the word" };
  const wdSay = (g) => "Guess " + g.n + ", " + g.word + ": " + g.word.split("").map((ch, i) => ch + " " + WD_SAY[g.marks[i]]).join(", ");
  const GuessRow = ({ g }) => /* @__PURE__ */ React2.createElement("div", { className: "wd-row", role: "img", "aria-label": wdSay(g) }, g.word.split("").map((ch, i) => /* @__PURE__ */ React2.createElement("span", { key: i, className: "wd-t is-" + g.marks[i], "aria-hidden": "true" }, ch)));
  const GuessHint = ({ h }) => /* @__PURE__ */ React2.createElement("div", { className: "wd-hrow", role: "img", "aria-label": "Hint, after guess " + h.after + ": " + h.text, style: { "--p": h.pos } }, h.pos > 0 && /* @__PURE__ */ React2.createElement("span", { className: "wd-dots is-l", "aria-hidden": "true" }), /* @__PURE__ */ React2.createElement("span", { className: "wd-t is-hint", "aria-hidden": "true" }, h.letter), /* @__PURE__ */ React2.createElement("span", { className: "wd-dots", "aria-hidden": "true" }));
  const GuessBoard = ({ s, guessesOnly }) => {
    const p = React2.useMemo(() => wdRead(s), [s]);
    const rows = p.events.filter((e) => !guessesOnly || e.kind === "guess").map((e, i) => [e.kind === "guess" ? e.n : null, e.kind === "guess" ? /* @__PURE__ */ React2.createElement(GuessRow, { g: e }) : /* @__PURE__ */ React2.createElement(GuessHint, { h: e }), i]);
    return /* @__PURE__ */ React2.createElement("div", { className: "wd-board" }, rows.map(([num, el, key]) => /* @__PURE__ */ React2.createElement("div", { key, className: "wd-nrow" }, /* @__PURE__ */ React2.createElement("span", { className: "wd-n", "aria-hidden": "true" }, num), el, /* @__PURE__ */ React2.createElement("span", { "aria-hidden": "true" }))));
  };
  const wdResult = (s) => s.live ? { tone: "live", word: "In progress" } : s.loss ? { tone: "bad", word: "Failed" } : { tone: "ok", word: "Solved" };
  const wdPlay = (s) => {
    const ev = wdRead(s).events;
    const guesses = ev.filter((e) => e.kind === "guess");
    return { n: guesses.length, hint: ev.find((e) => e.kind === "hint") || null, won: !s.live && !s.loss, events: ev, r: wdResult(s) };
  };
  const WD_RING_R = 52;
  const WD_RING_C = 2 * Math.PI * WD_RING_R;
  const WD_RING_SEG = WD_RING_C / 6;
  const WD_RING_GAP = 7;
  const GuessRing = ({ s, p }) => {
    const seg = (i) => i <= p.n ? p.won && i === p.n ? "win" : s.loss ? "lost" : "used" : "spare";
    return /* @__PURE__ */ React2.createElement("div", { className: "wd-ring", role: "img", "aria-label": p.n + (p.n === 1 ? " guess" : " guesses") + " of six" }, /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 128 128", "aria-hidden": "true" }, [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ React2.createElement(
      "circle",
      {
        key: i,
        className: "is-" + seg(i),
        cx: "64",
        cy: "64",
        r: WD_RING_R,
        strokeDasharray: WD_RING_SEG - WD_RING_GAP + " " + (WD_RING_C - WD_RING_SEG + WD_RING_GAP),
        transform: "rotate(" + (-90 + (i - 1) * 60 + WD_RING_GAP / WD_RING_C * 180) + " 64 64)"
      }
    ))), /* @__PURE__ */ React2.createElement("span", { className: "wd-ring-n", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("b", null, p.n)));
  };
  const GuessPlaces = ({ s, p }) => /* @__PURE__ */ React2.createElement("div", { className: "wd-places" + (p.hint ? "" : " is-none"), role: "img", "aria-label": p.hint ? "Hint: " + p.hint.text : s.live ? "Hint not used yet" : "No hint" }, /* @__PURE__ */ React2.createElement("div", { className: "wd-places-row", "aria-hidden": "true" }, [0, 1, 2, 3, 4].map((j) => p.hint && p.hint.pos === j ? /* @__PURE__ */ React2.createElement("span", { key: j, className: "wd-place is-hint" }, p.hint.letter) : /* @__PURE__ */ React2.createElement("span", { key: j, className: "wd-place" }))), p.hint && /* @__PURE__ */ React2.createElement("span", { className: "wd-place wd-place-one is-hint", "aria-hidden": "true" }, p.hint.letter), !p.hint && /* @__PURE__ */ React2.createElement("span", { className: "wd-places-note", "aria-hidden": "true" }, s.live ? "Not used yet" : "None taken"));
  const GuessAnswer = ({ s }) => s.loss && s.answer ? /* @__PURE__ */ React2.createElement("div", { className: "wd-ans", role: "img", "aria-label": "The word was " + s.answer }, /* @__PURE__ */ React2.createElement("span", { className: "gs-sc-cap", "aria-hidden": "true" }, "The word"), /* @__PURE__ */ React2.createElement("div", { className: "wd-ans-row", "aria-hidden": "true" }, s.answer.split("").map((ch, i) => /* @__PURE__ */ React2.createElement("span", { key: i, className: "wd-t wd-ans-t" }, ch)))) : null;
  const GuessSession = ({ s }) => {
    const p = wdPlay(s);
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(
      SessionCard,
      {
        className: "wd-card",
        r: p.r,
        board: /* @__PURE__ */ React2.createElement(GuessBoard, { s, guessesOnly: true }),
        rows: [["Guesses", /* @__PURE__ */ React2.createElement(GuessRing, { s, p })], ["Hint", /* @__PURE__ */ React2.createElement(GuessPlaces, { s, p })]],
        last: /* @__PURE__ */ React2.createElement(GuessAnswer, { s })
      }
    ), /* @__PURE__ */ React2.createElement(SessionMoves, { s }));
  };
  GuessSession.read = wdPlay;
  GuessSession.say = wdSay;
  GuessSession.sample = {
    kind: "puzzle",
    gid: "word",
    game: "Guess",
    art: "word",
    number: 34,
    answer: "STILL",
    hints: 1,
    result: "Solved in 3 of 6",
    date: "Tuesday 6 October",
    share: "Solved in 3 of 6",
    lines: [
      ["Guess 1", "CRANE", "C, R, A, N and E are not in the word"],
      ["Guess 2", "SLATE", "S is in place", "L and T are in the word", "A and E are not in the word"],
      ["Hint", "Letter 2 is T."],
      ["Guess 3", "STILL", "Every letter is in place"]
    ]
  };
  const srOr = (v) => v == null ? /* @__PURE__ */ React2.createElement("span", { className: "sr-gap", title: "Not decided yet" }, "—") : v;
  const SessionResult = ({ s, title }) => /* @__PURE__ */ React2.createElement("section", { className: "sr-stack" }, /* @__PURE__ */ React2.createElement("h2", { className: "mcp-t-sec" }, srOr(s.result)), (s.figures || []).filter((f) => f !== title).length > 0 && /* @__PURE__ */ React2.createElement("div", { className: "sr-figs" }, s.figures.filter((f) => f !== title).map((f, i) => /* @__PURE__ */ React2.createElement("span", { key: i, className: "sr-fig" }, srOr(f)))));
  const SLV_COLS = "ABCDEFGH";
  const SLV_N8 = [1, 2, 3, 4, 5, 6, 7, 8];
  const SLV_WRECKS = [["A5", "B5", "C5", "D5"], ["E3", "F3", "G3"], ["F6", "G6", "H6"], ["G8", "H8"], ["C1", "C2"]];
  const SLV_SHOWN = { row: [3, 5, 6, 7], col: ["C", "E", "F", "H"] };
  const SLV_DIVES = 20;
  const SLV_TOOLS = { sonar: "Sonar", detector: "Metal detector", net: "Dragnet" };
  const SLV_ALL = Object.keys(SLV_TOOLS);
  const slvColOf = (sq) => SLV_COLS.indexOf(sq[0]);
  const slvRowOf = (sq) => +sq.slice(1) - 1;
  const slvAt = (c, r) => SLV_COLS[c] + (r + 1);
  const slvWreckOf = (sq) => SLV_WRECKS.findIndex((w) => w.includes(sq));
  const slvLineSquares = ({ axis, name }, from) => {
    const sq = SLV_N8.map((_, i) => axis === "row" ? slvAt(i, +name - 1) : slvAt(SLV_COLS.indexOf(name), i));
    return from === "right" || from === "bottom" ? sq.reverse() : sq;
  };
  const slvLineCount = (line) => slvLineSquares(line).filter((s) => slvWreckOf(s) > -1).length;
  const slvLineWords = ({ axis, name }) => (axis === "row" ? "Row " : "Column ") + name;
  const slvIsShown = ({ axis, name }) => SLV_SHOWN[axis].includes(name);
  const slvCountWords = (n) => n === 0 ? "no wreck squares." : n + (n === 1 ? " wreck square" : " wreck squares") + ", found or not.";
  const slvPatch = (sq) => {
    const c = slvColOf(sq), r = slvRowOf(sq);
    const out = [];
    for (let y = Math.max(0, r - 1); y <= Math.min(7, r + 1); y++) for (let x = Math.max(0, c - 1); x <= Math.min(7, c + 1); x++) out.push(slvAt(x, y));
    return out;
  };
  const slvRunPlay = (moves) => {
    const hit = /* @__PURE__ */ new Set();
    const raised = /* @__PURE__ */ new Set();
    const lines = [];
    const tools = {};
    const miss = [];
    const marks = [];
    let dives = 0;
    const strike = (sq) => {
      hit.add(sq);
      const w = slvWreckOf(sq);
      if (SLV_WRECKS[w].every((s) => hit.has(s)) && !raised.has(w)) {
        raised.add(w);
        return SLV_WRECKS[w].length;
      }
      return 0;
    };
    moves.forEach((m) => {
      if (m.dive) {
        if (hit.has(m.dive)) return;
        dives += 1;
        const w = slvWreckOf(m.dive);
        let res = "miss";
        if (w < 0) miss.push(m.dive);
        else {
          const sunk = strike(m.dive);
          res = sunk ? "raised: the wreck of " + sunk : "hit";
        }
        marks.push(res === "miss" ? "○" : res === "hit" ? "✕" : "■");
        lines.push(["Dive " + dives, m.dive, res]);
      } else if (m.sonar) {
        const count2 = slvLineCount(m.sonar);
        tools.sonar = { line: m.sonar, squares: slvLineSquares(m.sonar) };
        marks.push("📡");
        lines.push(["Hint", slvLineWords(m.sonar) + ": " + slvCountWords(count2)]);
      } else if (m.detector) {
        const sq = slvPatch(m.detector);
        const count2 = sq.filter((s) => slvWreckOf(s) > -1).length;
        tools.detector = { squares: sq };
        marks.push("🧲");
        lines.push(["Metal detector", m.detector + " and around it: " + slvCountWords(count2)]);
      } else if (m.net) {
        const run = slvLineSquares(m.net, m.net.from);
        const i = run.findIndex((s) => slvWreckOf(s) > -1);
        const snag = i < 0 ? null : run[i];
        const head = slvLineWords(m.net) + " from the " + m.net.from;
        let say = head + ": no wreck squares.";
        if (snag && hit.has(snag)) say = head + ": the dragnet snags at " + snag + ", already found.";
        else if (snag) {
          const sunk = strike(snag);
          say = head + ": the dragnet snags at " + snag + (sunk ? " and raises the wreck of " + sunk + "." : ", a hit.");
        }
        tools.net = { squares: snag ? run.slice(0, i + 1) : run };
        marks.push("🕸️");
        lines.push(["Dragnet", say]);
      }
    });
    const state = raised.size === 5 ? "won" : dives >= SLV_DIVES ? "lost" : "live";
    if (state === "lost") SLV_WRECKS.forEach((w) => lines.push(["Wreck", "The wreck of " + w.length + ": " + w[0] + " to " + w[w.length - 1]]));
    return { state, dives, hit, raised, miss, tools, lines, marks, sweep: tools.sonar ? tools.sonar.line : null };
  };
  const slvShareLinesOf = (p) => {
    const wrecks = p.raised.size === 5 ? "all 5 wrecks" : p.raised.size + " of 5 wrecks";
    const rows = [];
    for (let i = 0; i < p.marks.length; i += 10) rows.push(p.marks.slice(i, i + 10).join(" "));
    return ["Salvage No. 21 · " + wrecks + " · " + p.dives + " of " + SLV_DIVES + " dives", "", ...rows];
  };
  const SLV_RESULT = { won: { tone: "ok", word: "Completed" }, lost: { tone: "bad", word: "Failed" }, live: { tone: "live", word: "In progress" } };
  const slvGc = (i) => i + 2;
  const slvGr = (i) => i + 3;
  const cell = (s) => ({ gridColumn: slvGc(slvColOf(s)), gridRow: slvGr(slvRowOf(s)) });
  const SalvageClue = ({ v, swept, style }) => v === void 0 ? null : /* @__PURE__ */ React2.createElement("span", { className: "slv-chip" + (swept ? " is-swept" : ""), style, "aria-hidden": "true" }, v);
  const SalvageSea = ({ p }) => {
    const sw = p.sweep;
    const isSw = (axis, name) => !!sw && sw.axis === axis && sw.name === name;
    const clue = (axis, name) => slvIsShown({ axis, name }) || isSw(axis, name) ? slvLineCount({ axis, name }) : void 0;
    const dots = [...p.hit];
    return /* @__PURE__ */ React2.createElement("div", { className: "slv-sea", role: "img", "aria-label": "The sea: " + p.raised.size + " of 5 wrecks raised, " + p.dives + " of " + SLV_DIVES + " dives" }, SLV_COLS.split("").map((c, i) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: c }, /* @__PURE__ */ React2.createElement(SalvageClue, { v: clue("col", c), swept: isSw("col", c), style: { gridColumn: slvGc(i), gridRow: 1 } }), /* @__PURE__ */ React2.createElement("span", { className: "slv-ml", style: { gridColumn: slvGc(i), gridRow: 2 }, "aria-hidden": "true" }, c))), SLV_N8.map((r) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: r }, /* @__PURE__ */ React2.createElement("span", { className: "slv-ml", style: { gridColumn: 1, gridRow: slvGr(r - 1) }, "aria-hidden": "true" }, r), /* @__PURE__ */ React2.createElement(SalvageClue, { v: clue("row", r), swept: isSw("row", r), style: { gridColumn: 10, gridRow: slvGr(r - 1) } }))), SLV_COLS.split("").flatMap((c, i) => SLV_N8.map((r) => /* @__PURE__ */ React2.createElement("span", { key: c + r, className: "slv-sq", style: { gridColumn: slvGc(i), gridRow: slvGr(r - 1) } }))), SLV_ALL.filter((k) => p.tools[k]).flatMap((k) => p.tools[k].squares.map((s) => /* @__PURE__ */ React2.createElement("i", { key: k + s, className: "slv-cv t-" + k, style: cell(s) }))), p.miss.map((s) => /* @__PURE__ */ React2.createElement("span", { key: s, className: "slv-mk", style: cell(s) }, /* @__PURE__ */ React2.createElement("i", { className: "slv-dot is-miss" }))), dots.map((s) => /* @__PURE__ */ React2.createElement("span", { key: s, className: "slv-mk is-hit", style: cell(s) }, /* @__PURE__ */ React2.createElement("i", { className: "slv-dot is-hit" + (p.state === "lost" && !p.raised.has(slvWreckOf(s)) ? " is-lost" : "") }))), SLV_WRECKS.map((w, i) => {
      const up = p.raised.has(i);
      if (!up && p.state !== "lost") return null;
      const across = slvRowOf(w[0]) === slvRowOf(w[w.length - 1]);
      const L = 9 * w.length - 2, vw = across ? L : 7, vh = across ? 7 : L;
      return /* @__PURE__ */ React2.createElement(
        "span",
        {
          key: w[0],
          className: "slv-hull " + (up ? "is-raised" : "is-unfound"),
          style: { gridColumn: slvGc(slvColOf(w[0])) + " / span " + (across ? w.length : 1), gridRow: slvGr(slvRowOf(w[0])) + " / span " + (across ? 1 : w.length) }
        },
        up ? null : /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 " + vw + " " + vh, width: "100%", height: "100%", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("rect", { x: ".3", y: ".3", width: vw - 0.6, height: vh - 0.6, rx: 3.2, fill: "none", stroke: "currentColor", strokeWidth: ".5", strokeDasharray: "1.1 .9" }))
      );
    }));
  };
  const SalvageHaul = ({ p }) => /* @__PURE__ */ React2.createElement("div", { className: "slv-haul" }, /* @__PURE__ */ React2.createElement(CountFigure, { n: p.dives, of: SLV_DIVES, cap: "dives" }), /* @__PURE__ */ React2.createElement(CountFigure, { n: p.raised.size, of: 5, cap: "wrecks" }));
  const SLV_ST = { fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "square", strokeLinejoin: "miter" };
  const ICON = {
    sonar: /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("circle", { cx: "5", cy: "12", r: "1.6", fill: "currentColor" }), /* @__PURE__ */ React2.createElement("path", { d: "M9 8.5a5 5 0 0 1 0 7M12.5 5.5a9.5 9.5 0 0 1 0 13M16 3a13 13 0 0 1 0 18" })),
    detector: /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("path", { d: "M5 3l7 12" }), /* @__PURE__ */ React2.createElement("ellipse", { cx: "15", cy: "18", rx: "6", ry: "3" })),
    net: /* @__PURE__ */ React2.createElement("path", { d: "M3 4h18l-3 16H6z M8 4l1.5 16 M16 4l-1.5 16 M4 10h16 M5 15h14" })
  };
  const slvToolIcon = (k, size) => /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 24 24", width: size, height: size, "aria-hidden": "true", ...SLV_ST }, ICON[k]);
  const SalvageKit = ({ p }) => /* @__PURE__ */ React2.createElement("ul", { className: "slv-kit" }, SLV_ALL.map((k) => {
    const u = !!p.tools[k];
    return /* @__PURE__ */ React2.createElement("li", { key: k, className: "slv-tool t-" + k + (u ? " is-used" : "") }, /* @__PURE__ */ React2.createElement("span", { className: "slv-bx" }, slvToolIcon(k, 22)), /* @__PURE__ */ React2.createElement("span", { className: "slv-nm" }, SLV_TOOLS[k], /* @__PURE__ */ React2.createElement("span", { className: "slv-sr" }, u ? ", used" : ", not used")));
  }));
  const SalvageSession = ({ s, play }) => {
    if (!play) return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(SessionResult, { s }), s.lines.length > 0 && /* @__PURE__ */ React2.createElement(SessionMoves, { s }));
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(SessionCard, { r: SLV_RESULT[play.state], className: "slv-card", board: /* @__PURE__ */ React2.createElement(SalvageSea, { p: play }), rows: [["Haul", /* @__PURE__ */ React2.createElement(SalvageHaul, { p: play })], ["Kit", /* @__PURE__ */ React2.createElement(SalvageKit, { p: play })]] }), /* @__PURE__ */ React2.createElement(SessionMoves, { s }));
  };
  SalvageSession.read = (src) => slvRunPlay(Array.isArray(src) ? src : src.moves);
  SalvageSession.rules = { wrecks: SLV_WRECKS, dives: SLV_DIVES, tools: SLV_ALL };
  SalvageSession.result = SLV_RESULT;
  SalvageSession.shareLines = slvShareLinesOf;
  SalvageSession.toolIcon = (k) => slvToolIcon(k);
  const slvDive = (s) => s.split(" ").map((d) => ({ dive: d }));
  const SLV_SAMPLE_MOVES = [
    { sonar: { axis: "col", name: "G" } },
    ...slvDive("A5 B5 C5 D5"),
    { detector: "F4" },
    ...slvDive("D3 E3 F3 G3"),
    { net: { axis: "row", name: 6, from: "left" } },
    ...slvDive("G6 H6 G7 G8 H8"),
    ...slvDive("C3 C2 C1")
  ];
  const slvSamplePlay = slvRunPlay(SLV_SAMPLE_MOVES);
  SalvageSession.sample = {
    kind: "puzzle",
    gid: "salvage",
    game: "Salvage",
    art: "salvage",
    number: 21,
    hints: 1,
    date: "Tuesday 6 October",
    loss: false,
    result: "All 5 wrecks in 16 of 20 dives",
    figures: ["5 of 5 wrecks", "16 of 20 dives"],
    share: "All 5 wrecks in 16 of 20 dives",
    shareLines: slvShareLinesOf(slvSamplePlay),
    moves: SLV_SAMPLE_MOVES,
    lines: slvSamplePlay.lines
  };
  const whKm = (km) => km.toLocaleString("en-GB") + " km";
  const whDist = (km) => km === null ? "Found" : km === 0 ? "Border" : whKm(km);
  const whBand = (km) => km === null ? "found" : km >= 1e3 ? "far" : km >= 100 ? "mid" : "near";
  const WH_POINTS = ["north", "northeast", "east", "southeast", "south", "southwest", "west", "northwest"];
  const whRead = (s) => {
    const g = [];
    let hint = null;
    let answer = null;
    (s.lines || []).forEach((l) => {
      if (/^Guess/.test(l[0])) {
        const km = /^Found/.test(l[2]) ? null : /^Shares/.test(l[2]) ? 0 : Number(l[2].split(" ")[0].replace(/,/g, ""));
        g.push({ n: g.length + 1, c: l[1], km, band: whBand(km), dist: whDist(km) });
      } else if (l[0] === "Hint") {
        const m = /lies (\S+) of (.+)$/.exec(l[1]);
        if (m) hint = { dir: m[1], from: m[2], after: g.length };
      } else if (l[0] === "Answer") answer = l[1];
    });
    const live = !!s.live;
    const lost = !live && answer !== null;
    const r = live ? { tone: "live", word: "In progress" } : lost ? { tone: "bad", word: "Failed" } : { tone: "ok", word: "Solved" };
    return { g, hint, answer: lost ? answer : g.length ? g[g.length - 1].c : null, live, lost, r };
  };
  const whSay = (p) => p.hint ? p.hint.dir[0].toUpperCase() + p.hint.dir.slice(1) + " of " + p.hint.from : p.live ? "Not used yet" : "No hint";
  const WhereLog = ({ p }) => /* @__PURE__ */ React2.createElement("div", { className: "wh-log" }, /* @__PURE__ */ React2.createElement("div", { className: "wh-line is-head" }, /* @__PURE__ */ React2.createElement("span", null, "Guess"), /* @__PURE__ */ React2.createElement("span", null, "Country"), /* @__PURE__ */ React2.createElement("span", null, "Distance")), p.g.map((g) => /* @__PURE__ */ React2.createElement("div", { key: g.n, className: "wh-line is-" + g.band }, /* @__PURE__ */ React2.createElement("span", { className: "wh-n" }, g.n), /* @__PURE__ */ React2.createElement("b", null, g.c), /* @__PURE__ */ React2.createElement("span", { className: "wh-km" }, g.dist))));
  const WhereGlobe = ({ p }) => {
    const c = 60;
    const R = 52;
    const lon = [-90, -60, -30, 0, 30, 60, 90].map((d) => d * Math.PI / 180);
    const down = (l) => "A " + Math.abs(R * Math.sin(l)) + " " + R + " 0 0 " + (l < 0 ? 0 : 1) + " " + c + " " + (c + R);
    const up = (l) => "A " + Math.abs(R * Math.sin(l)) + " " + R + " 0 0 " + (l > 0 ? 0 : 1) + " " + c + " " + (c - R);
    return /* @__PURE__ */ React2.createElement("div", { className: "wh-globe" + (p.g.length ? "" : " is-none"), role: "img", "aria-label": p.g.length + " of six guesses" }, /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 120 120", "aria-hidden": "true" }, [0, 1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ React2.createElement("path", { key: i, className: i < p.g.length ? "is-" + p.g[i].band : "is-spare", d: "M " + c + " " + (c - R) + " " + down(lon[i]) + " " + up(lon[i + 1]) + " Z" })), /* @__PURE__ */ React2.createElement("line", { x1: c - R, y1: c, x2: c + R, y2: c, className: "wh-g-eq" }), /* @__PURE__ */ React2.createElement("circle", { cx: c, cy: c, r: R, className: "wh-g-rim" })), /* @__PURE__ */ React2.createElement("span", { className: "wh-say" }, p.g.length, " of 6"));
  };
  const WhereChart = ({ p }) => {
    const h = p.hint;
    const a = h ? (WH_POINTS.indexOf(h.dir) * 45 - 90) * Math.PI / 180 : 0;
    const c = 60;
    const L = 44;
    return /* @__PURE__ */ React2.createElement("div", { className: "wh-chart" + (h ? "" : " is-none"), role: "img", "aria-label": h ? "Hint: the country lies " + h.dir + " of " + h.from : whSay(p) }, /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 120 120", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("rect", { x: "8", y: "8", width: "104", height: "104", className: "wh-ch-box" }), [34, 60, 86].map((v) => /* @__PURE__ */ React2.createElement("g", { key: v }, /* @__PURE__ */ React2.createElement("line", { x1: v, y1: "8", x2: v, y2: "112", className: "wh-ch-grid" }), /* @__PURE__ */ React2.createElement("line", { x1: "8", y1: v, x2: "112", y2: v, className: "wh-ch-grid" }))), /* @__PURE__ */ React2.createElement("text", { x: "60", y: "22", className: "wh-ch-n" }, "N"), h && /* @__PURE__ */ React2.createElement("line", { x1: c, y1: c, x2: c + Math.cos(a) * L, y2: c + Math.sin(a) * L, className: "wh-ch-bear" }), h && /* @__PURE__ */ React2.createElement("circle", { cx: c + Math.cos(a) * L, cy: c + Math.sin(a) * L, r: "4", className: "wh-ch-end" }), /* @__PURE__ */ React2.createElement("circle", { cx: c, cy: c, r: "5", className: "wh-ch-from" })), /* @__PURE__ */ React2.createElement("span", { className: "wh-say" }, whSay(p)));
  };
  const WhereSession = ({ s }) => {
    const p = whRead(s);
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(
      SessionCard,
      {
        r: p.r,
        className: "wh-card",
        board: /* @__PURE__ */ React2.createElement(WhereLog, { p }),
        rows: [["Guesses", /* @__PURE__ */ React2.createElement(WhereGlobe, { p })], ["Hint", /* @__PURE__ */ React2.createElement(WhereChart, { p })]],
        last: p.lost && /* @__PURE__ */ React2.createElement("div", { className: "wh-a" }, /* @__PURE__ */ React2.createElement("span", { className: "gs-sc-cap" }, "The country"), /* @__PURE__ */ React2.createElement("b", null, p.answer))
      }
    ), /* @__PURE__ */ React2.createElement(SessionMoves, { s }));
  };
  WhereSession.read = whRead;
  WhereSession.sample = {
    kind: "puzzle",
    gid: "where",
    game: "Where",
    art: "where",
    number: 21,
    hints: 1,
    result: "Found in 3 of 6",
    date: "Tuesday 6 October",
    figures: ["3 of 6 guesses", "1 hint"],
    share: "Found in 3 of 6",
    shareLines: ["Where No. 21 · found in 3 of 6 · 1 hint", "○ ● ◉"],
    lines: [
      ["Guess 1", "Spain", "1,110 km from the hidden country, border to border"],
      ["Guess 2", "Poland", "80 km from the hidden country, border to border"],
      ["Hint", "The hidden country lies south of Poland"],
      ["Guess 3", "Hungary", "Found it"]
    ]
  };
  const GROUNDS = ["#1D1B3A", "#421A28", "#163328"];
  const INKS = ["#E5A63B", "#328A88", "#D66847", "#A390B2", "#4CC38A"];
  const PAPER = "#F2EBE0";
  const TODO_STROKE = "#918B80";
  const circle = (cx, cy, r) => "M" + (cx - r) + " " + cy + "a" + r + " " + r + " 0 1 0 " + 2 * r + " 0a" + r + " " + r + " 0 1 0 " + -2 * r + " 0Z";
  const rect = (x, y, w, h) => "M" + x + " " + y + "h" + w + "v" + h + "h" + -w + "Z";
  const SHAPES = [
    (ink) => [{ d: rect(10, 10, 20, 20), ink }, { d: circle(34, 34, 7), ink: PAPER }],
    (ink) => [{ d: "M8 40L24 10L40 40Z", ink }],
    (ink) => [{ d: circle(24, 24, 13), ink }, { d: rect(8, 38, 32, 4), ink: PAPER }],
    (ink) => [5, 15, 25, 35].map((x) => ({ d: rect(x, 14, 6, 20), ink }))
  ];
  const DAY_MONTH$1 = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
  function AchievementBadge({ index = 0, earned = false, size = 40, className = "" }) {
    const shapes = SHAPES[index % SHAPES.length](INKS[index % INKS.length]);
    return /* @__PURE__ */ React2.createElement("span", { className: ("mcp-ach-badge" + (earned ? "" : " is-todo") + " " + className).trim(), style: { width: size, height: size } }, /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 48 48", "aria-hidden": "true", focusable: "false" }, earned && /* @__PURE__ */ React2.createElement("rect", { width: "48", height: "48", fill: GROUNDS[index % GROUNDS.length] }), shapes.map((s, i) => /* @__PURE__ */ React2.createElement("path", { key: i, d: s.d, fill: earned ? s.ink : "none", stroke: earned ? void 0 : TODO_STROKE, strokeWidth: earned ? void 0 : 1.5 }))));
  }
  function achievementStatus({ earnedAt = null, progress = null, target = null }) {
    if (earnedAt != null) return "Earned " + DAY_MONTH$1.format(new Date(earnedAt));
    if (target == null) return "Not earned yet";
    return Math.min(progress ?? 0, target) + " of " + target;
  }
  function Achievement({ name, line, index = 0, earnedAt = null, progress = null, target = null, className = "" }) {
    const earned = earnedAt != null;
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-ach " + className).trim() }, /* @__PURE__ */ React2.createElement(AchievementBadge, { index, earned }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-ach-text" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-ach-name" }, name), /* @__PURE__ */ React2.createElement("span", { className: "mcp-ach-line" }, line), !earned && /* @__PURE__ */ React2.createElement("span", { className: "mcp-ach-status" }, achievementStatus({ earnedAt, progress, target }))));
  }
  function Card({ title, action, children, className = "", style, href, onClick, label, chevron = true }) {
    const { pressed, handlers } = usePress();
    const live = !!(href || onClick);
    if (!live) {
      const head = action ? /* @__PURE__ */ React2.createElement("div", { className: "mcp-card-head" }, title ? /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title) : /* @__PURE__ */ React2.createElement("span", null), action) : title && /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title);
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-card " + className).trim(), style }, head, children);
    }
    const cls = ("mcp-card is-link" + (chevron ? "" : " no-go") + (pressed ? " is-pressed" : "") + " " + className).trim();
    const inner = /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("span", { className: "mcp-card-body" }, title && /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title), children), chevron && /* @__PURE__ */ React2.createElement(Icon, { name: "next", size: 20, className: "mcp-card-go" }));
    return href ? /* @__PURE__ */ React2.createElement("a", { href, onClick, className: cls, style, "aria-label": label, ...handlers }, inner) : /* @__PURE__ */ React2.createElement("button", { type: "button", onClick, className: cls, style, "aria-label": label, ...handlers }, inner);
  }
  function Heading({ level = "card", children, as }) {
    const map = { page: ["h1", "mcp-t-page"], section: ["h2", "mcp-t-sec"], card: ["h3", "mcp-t-card"] };
    const [tag, cls] = map[level] || map.card;
    const T = as || tag;
    return /* @__PURE__ */ React2.createElement(T, { className: cls }, children);
  }
  function CardRow({ title, sub, label, as = "h2", kind = "cards", children, className = "" }) {
    const ref = React2.useRef(null), prev = React2.useRef(null), next = React2.useRef(null), pressed = React2.useRef(null);
    const [at, setAt] = React2.useState({ over: false, start: true, end: true });
    React2.useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return void 0;
      const read = () => {
        const over2 = el.scrollWidth > el.clientWidth + 1, start = el.scrollLeft <= 1, end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
        setAt((a) => a.over === over2 && a.start === start && a.end === end ? a : { over: over2, start, end });
      };
      read();
      el.addEventListener("scroll", read, { passive: true });
      const ro = window.ResizeObserver ? new ResizeObserver(read) : null;
      if (ro) ro.observe(el);
      return () => {
        el.removeEventListener("scroll", read);
        if (ro) ro.disconnect();
      };
    }, []);
    React2.useEffect(() => {
      if (pressed.current === "next" && at.end && prev.current) {
        prev.current.focus({ preventScroll: true });
        pressed.current = "prev";
      } else if (pressed.current === "prev" && at.start && next.current) {
        next.current.focus({ preventScroll: true });
        pressed.current = "next";
      }
    }, [at.start, at.end]);
    const move = (d) => {
      const el = ref.current;
      if (!el) return;
      pressed.current = d > 0 ? "next" : "prev";
      const c = el.firstElementChild, gap = parseFloat(getComputedStyle(el).columnGap) || 24, step = c ? c.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
      const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollBy({ left: d * step, behavior: still ? "auto" : "smooth" });
    };
    const T = as, name = label || (typeof title === "string" ? title : "Cards"), n = React2.Children.count(children);
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-crow" + (kind === "chat" ? " is-chat" : kind === "tiles" ? " is-tiles" : "") + " " + className).trim() }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-crow-head" }, /* @__PURE__ */ React2.createElement(T, { className: "mcp-t-sec mcp-crow-title" }, title), at.over && /* @__PURE__ */ React2.createElement("div", { className: "mcp-crow-nav" }, /* @__PURE__ */ React2.createElement("button", { ref: prev, type: "button", className: "mcp-crow-btn", "aria-label": "Previous, " + name, "aria-disabled": at.start || void 0, style: at.start ? { opacity: 0.3, cursor: "default" } : null, onClick: () => move(-1) }, /* @__PURE__ */ React2.createElement(Icon, { name: "next", style: { transform: "rotate(180deg)" } })), /* @__PURE__ */ React2.createElement("button", { ref: next, type: "button", className: "mcp-crow-btn", "aria-label": "Next, " + name, "aria-disabled": at.end || void 0, style: at.end ? { opacity: 0.3, cursor: "default" } : null, onClick: () => move(1) }, /* @__PURE__ */ React2.createElement(Icon, { name: "next" }))), sub && /* @__PURE__ */ React2.createElement("p", { className: "mcp-crow-sub" }, sub)), /* @__PURE__ */ React2.createElement("div", { ref, className: "mcp-crow-track", role: "region", "aria-label": name, tabIndex: 0, style: { "--n": n } }, children));
  }
  function FormCard({ title, children, className = "", style }) {
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-panel " + className).trim(), style }, /* @__PURE__ */ React2.createElement("svg", { className: "mcp-deco", viewBox: "0 0 120 76", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("rect", { x: "84", y: "0", width: "36", height: "44", fill: "#328A88" }), /* @__PURE__ */ React2.createElement("rect", { x: "56", y: "0", width: "28", height: "28", fill: "#EDE8DF" }), /* @__PURE__ */ React2.createElement("circle", { cx: "102", cy: "58", r: "12", fill: "#E5A63B" })), /* @__PURE__ */ React2.createElement("div", { className: "mcp-panel-in" }, title && /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title), children));
  }
  function gameMark({ soon, pass, onPass, first }) {
    if (soon) return /* @__PURE__ */ React2.createElement("span", { className: "mcp-passmark is-soon" }, "Coming soon");
    if (pass) return onPass ? /* @__PURE__ */ React2.createElement("button", { type: "button", className: "mcp-passmark is-link", onClick: (e) => {
      e.stopPropagation();
      onPass(e);
    } }, /* @__PURE__ */ React2.createElement(Icon, { name: "lock", size: 14 }), "Pass") : /* @__PURE__ */ React2.createElement("span", { className: "mcp-passmark" }, /* @__PURE__ */ React2.createElement(Icon, { name: "lock", size: 14 }), "Pass");
    if (first) return /* @__PURE__ */ React2.createElement("span", { className: "mcp-passmark" }, /* @__PURE__ */ React2.createElement(Icon, { name: "lock", size: 14 }), "First free");
    return null;
  }
  function GameCard({ art, pass, onPass, first, soon, title, mark, blurb, tags, className = "", style }) {
    const m = gameMark({ soon, pass, onPass, first });
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-card mcp-gcard " + (soon ? "is-soon " : "") + className).trim(), style }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-gcard-art" }, art, m), /* @__PURE__ */ React2.createElement("div", { className: "mcp-gcard-text" }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-gcard-name" }, /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title), mark), /* @__PURE__ */ React2.createElement("p", { className: "mcp-gcard-blurb" }, blurb)), /* @__PURE__ */ React2.createElement("div", { className: "mcp-gcard-tags" }, tags));
  }
  function GamePick({ art, pass, onPass, first, soon, label, title, blurb, tags, className = "", style }) {
    const m = gameMark({ soon, pass, onPass, first });
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-card mcp-gpick " + (soon ? "is-soon " : "") + className).trim(), style }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-gpick-art" }, art, m), /* @__PURE__ */ React2.createElement("div", { className: "mcp-gpick-text" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-gpick-label" }, label), /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title), /* @__PURE__ */ React2.createElement("p", { className: "mcp-gpick-blurb" }, blurb)), /* @__PURE__ */ React2.createElement("div", { className: "mcp-gpick-tags" }, tags));
  }
  function GameTile({ art, pass, onPass, first, soon, title, kind, className = "", style }) {
    const m = gameMark({ soon, pass, onPass, first });
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-gtile " + (soon ? "is-soon " : "") + className).trim(), style }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-gtile-art" }, art, m), /* @__PURE__ */ React2.createElement("span", { className: "mcp-gtile-name" }, title), kind && /* @__PURE__ */ React2.createElement("span", { className: "mcp-gtile-kind" }, kind));
  }
  const said = /* @__PURE__ */ new Set();
  const warn = (m) => {
    if (!said.has(m)) {
      said.add(m);
      console.warn("ListRow: " + m);
    }
  };
  const isText = (v) => typeof v === "string" || typeof v === "number";
  const toForms = (v) => {
    if (isText(v)) return [String(v)];
    if (Array.isArray(v) && v.length && v.every(isText)) return v.map(String);
    return null;
  };
  const over = (el) => el.scrollWidth > el.clientWidth + 0.5;
  const pick = (el, forms, what) => {
    for (const f of forms) {
      el.textContent = f;
      if (!over(el)) return;
    }
    warn(what + ' "' + forms[forms.length - 1] + '" doesn’t fit even in its shortest form; pass a shorter form last.');
  };
  const fitTitle = (t, n, g, full) => {
    if (g) g.style.display = "";
    n.textContent = full;
    if (!over(t)) return;
    if (g) {
      g.style.display = "none";
      if (!over(t)) return;
    }
    const at = (k) => full.slice(0, k).replace(/[\s\u00b7,\u2013-]+$/, "") + "…";
    let lo = 0, hi = full.length;
    while (lo < hi) {
      const m = lo + hi + 1 >> 1;
      n.textContent = at(m);
      if (!over(t)) lo = m;
      else hi = m - 1;
    }
    n.textContent = at(lo);
  };
  function RowList({ children, label, className = "" }) {
    return /* @__PURE__ */ React2.createElement("ul", { className: ("mcp-rows " + className).trim(), "aria-label": label }, React2.Children.map(children, (c, i) => c && /* @__PURE__ */ React2.createElement("li", { key: i }, c)));
  }
  function ListRow({ title, game, lead, result, tone = "none", when, replay, note, meta, end, sub = false, href, onClick, label, muted = false, className = "" }) {
    const { pressed, handlers } = usePress();
    const row = React2.useRef(null), tRef = React2.useRef(null), nRef = React2.useRef(null), gRef = React2.useRef(null), sRef = React2.useRef(null), wRef = React2.useRef(null);
    if (note != null && note !== "Replay") warn('note is gone; Replay is on or off (replay). "' + note + '" is shown as Replay.');
    const rep = !!replay || note != null;
    const rF = toForms(result), wF = toForms(when);
    const live = !!(href || onClick);
    const slots = sub || result != null || when != null || rep;
    const hasLead = !!lead && !sub;
    if (game && !sub && !hasLead) warn('game shows only beside a cover, in a list that mixes games; "' + game + '" is dropped.');
    const gameOn = !!game && hasLead && slots;
    const tText = isText(title);
    const fitKey = JSON.stringify([slots, tText && String(title), gameOn && game, rF, wF]);
    React2.useLayoutEffect(() => {
      const r = row.current;
      if (!r || !slots) return void 0;
      const run = () => {
        const narrow = r.clientWidth < 440;
        if (wRef.current && wF) pick(wRef.current, narrow ? wF.slice(-1) : wF, "when");
        if (sRef.current && rF) pick(sRef.current, narrow ? rF.slice(-1) : rF, "result");
        if (tRef.current && nRef.current) fitTitle(tRef.current, nRef.current, gRef.current, String(title));
      };
      run();
      if (document.fonts) document.fonts.ready.then(run);
      const ro = new ResizeObserver(run);
      ro.observe(r);
      return () => ro.disconnect();
    }, [fitKey]);
    if (end != null && slots) warn("a row with a result, when or Replay takes no end Tag; it is dropped.");
    const cls = ("mcp-row" + (live ? " is-link" : "") + (end != null && !sub && !slots ? " has-end" : "") + (hasLead ? " has-lead" : "") + (slots ? " is-slots" : "") + (slots && result != null ? " has-result" : "") + (slots && rep ? " has-note" : "") + (sub ? " is-sub" : "") + (muted ? " is-muted" : "") + (pressed ? " is-pressed" : "") + " " + className).trim();
    const go = live ? /* @__PURE__ */ React2.createElement(Icon, { name: "next", size: 20, className: "mcp-row-go" }) : /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-go", "aria-hidden": "true" });
    const leadEl = hasLead && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-lead", "aria-hidden": "true" }, lead);
    const endEl = end != null && !sub && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-end" }, end);
    const icon = tone === "ok" ? "check" : tone === "bad" ? "error" : null;
    const gameEl = gameOn && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-game", ref: gRef }, " · " + game);
    const inner = slots ? /* @__PURE__ */ React2.createElement(React2.Fragment, null, leadEl, !sub && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-head" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-title", ref: tRef }, tText ? /* @__PURE__ */ React2.createElement("span", { ref: nRef }) : title, gameEl)), result != null && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-st is-" + tone }, icon && /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: 16 }), /* @__PURE__ */ React2.createElement("span", { ref: sRef }, rF ? null : result)), when != null && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-when", ref: wRef }, wF ? null : when), rep && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-note" }, "Replay"), go) : /* @__PURE__ */ React2.createElement(React2.Fragment, null, leadEl, /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-body" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-title" }, title), meta && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-meta" }, meta)), endEl, go);
    const name = label || (slots && (tText || sub) ? [!sub && String(title), gameOn && game, rep && "Replay", rF && rF[0], wF && wF[0]].filter(Boolean).join(", ") : void 0);
    if (!live) return /* @__PURE__ */ React2.createElement("div", { ref: row, className: cls, "aria-label": slots ? name : void 0, role: slots && name ? "group" : void 0 }, inner);
    return href ? /* @__PURE__ */ React2.createElement("a", { ref: row, href, onClick, className: cls, "aria-label": name, ...handlers }, inner) : /* @__PURE__ */ React2.createElement("button", { ref: row, type: "button", onClick, className: cls, "aria-label": name, ...handlers }, inner);
  }
  function Menu({ trigger, items = [], label, align = "start", placement = "below", defaultOpen = false }) {
    const [open, setOpen] = React2.useState(defaultOpen);
    const wrap = React2.useRef(null), list = React2.useRef(null), byUser = React2.useRef(false);
    const id = React2.useId();
    const opener = () => wrap.current && wrap.current.querySelector("[aria-haspopup]");
    const close = (restore) => {
      setOpen(false);
      {
        const o = opener();
        o && o.focus({ preventScroll: true });
      }
    };
    React2.useEffect(() => {
      if (!open) return;
      let t2;
      if (byUser.current) {
        t2 = setTimeout(() => {
          const b = list.current && list.current.querySelector("[role=menuitem]");
          b && b.focus({ preventScroll: true });
        }, 20);
      }
      const out = (e) => {
        if (wrap.current && !wrap.current.contains(e.target)) setOpen(false);
      };
      document.addEventListener("pointerdown", out);
      return () => {
        clearTimeout(t2);
        document.removeEventListener("pointerdown", out);
      };
    }, [open]);
    const key = (e) => {
      const bs = [...list.current.querySelectorAll("[role=menuitem]")];
      const i = bs.indexOf(document.activeElement);
      const go = (n) => {
        e.preventDefault();
        bs[(n + bs.length) % bs.length].focus();
      };
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowDown") go(i + 1);
      else if (e.key === "ArrowUp") go(i - 1);
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(bs.length - 1);
      else if (e.key === "Tab") setOpen(false);
    };
    const t = React2.cloneElement(trigger, { "aria-haspopup": "menu", "aria-expanded": open, "aria-controls": id, onClick: (e) => {
      byUser.current = true;
      setOpen((o) => !o);
      trigger.props.onClick && trigger.props.onClick(e);
    } });
    return /* @__PURE__ */ React2.createElement("span", { className: "mcp-menu-wrap", ref: wrap }, t, /* @__PURE__ */ React2.createElement("div", { id, ref: list, role: "menu", "aria-label": label, onKeyDown: key, className: "mcp-menu" + (align === "end" ? " is-end" : "") + (placement === "above" ? " is-up" : "") + (open ? " is-open" : "") }, items.map((it, i) => /* @__PURE__ */ React2.createElement("button", { key: i, type: "button", role: "menuitem", tabIndex: -1, className: "mcp-menu-item" + (it.danger ? " is-danger" : ""), onClick: () => {
      close();
      it.onSelect && it.onSelect();
    } }, it.icon && /* @__PURE__ */ React2.createElement(Icon, { name: it.icon }), it.label))));
  }
  const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const fmt = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || "");
    return m ? +m[3] + " " + MON[+m[2] - 1] : String(s || "").toUpperCase();
  };
  const count = (n, one, many) => n + " " + (n === 1 ? one : many);
  function needsPassCopy({ game, word, words, record, total }) {
    const many = words || (word ? word + "s" : "");
    const cadence = word ? "Play every " + word + " as it comes out." : "Play the whole game.";
    if (!record) {
      return { label: null, heading: game + " comes only with the Pass.", foot: null, rightLabel: "WHAT YOU GET", lines: [cadence, total ? "Earn " + count(total, "achievement", "achievements") + "." : null].filter(Boolean), action: "Get the Pass" };
    }
    const label = !word ? "LAST PLAYED · " + fmt(record.last) : "YOUR LAST " + word.toUpperCase() + " · " + (record.chapter != null ? record.chapter : fmt(record.last));
    const played = word && record.played ? "played " + count(record.played, word, many) : null;
    const earned = record.earned ? "earned " + count(record.earned, "achievement", "achievements") : null;
    const foot = played || earned ? "You " + [played, earned].filter(Boolean).join(" and ") + "." : null;
    return { label, heading: "You stopped here. Everything you earned is still yours.", foot, rightLabel: "WHAT COMES BACK", lines: [cadence, "Pick up where you stopped."], action: "Get the Pass again" };
  }
  function NeedsPass({ game, word, words, record, total = 0, onGet, className = "", style }) {
    const c = needsPassCopy({ game, word, words, record, total });
    return /* @__PURE__ */ React2.createElement("section", { className: ("mcp-npass " + className).trim(), style, "aria-label": c.heading }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-npass-half" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-npass-label", "aria-hidden": c.label ? void 0 : true }, c.label || " "), /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-sec" }, c.heading), /* @__PURE__ */ React2.createElement("div", { className: "mcp-npass-foot" }, c.foot && /* @__PURE__ */ React2.createElement("p", { className: "mcp-npass-note" }, c.foot))), /* @__PURE__ */ React2.createElement("div", { className: "mcp-npass-half" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-npass-label" }, c.rightLabel), c.lines.map((l, i) => /* @__PURE__ */ React2.createElement("p", { key: i, className: "mcp-npass-line" }, l)), /* @__PURE__ */ React2.createElement("div", { className: "mcp-npass-foot" }, /* @__PURE__ */ React2.createElement(Button, { variant: "secondary", onClick: onGet }, c.action))));
  }
  const reveal = (el) => {
    const tile = el.closest("[data-np-tile]") || el, track = tile.parentElement;
    if (!track || track.scrollWidth <= track.clientWidth + 1) return;
    const r = tile.getBoundingClientRect(), b = track.getBoundingClientRect();
    const d = r.left < b.left ? r.left - b.left - 4 : r.right > b.right ? r.right - b.right + 4 : 0;
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (d) track.scrollBy({ left: d, behavior: still ? "auto" : "smooth" });
  };
  function NotchPicker({ label, options, value, defaultValue = null, onChange, children, closable = false, row, renderTile, tilesClassName = "", tilesStyle, aside, pointer = "top", target = "tile", panelProps, className = "", style }) {
    const [own, setOwn] = React2.useState(defaultValue);
    const picked = value === void 0 ? own : value;
    const at = options.findIndex((o) => o.id === picked);
    const base = (React2.useId ? React2.useId() : "np").replace(/:/g, "");
    const panelId = base + "-panel";
    const root = React2.useRef(null), notch = React2.useRef(null), last = React2.useRef({ id: null, mode: null });
    const mode = pointer + ":" + target;
    const press = (id, el) => {
      if (id === picked && !closable) return;
      const next = id === picked ? null : id;
      if (value === void 0) setOwn(next);
      if (onChange) onChange(next);
      if (next !== null) reveal(el);
    };
    React2.useLayoutEffect(() => {
      const r = root.current, n = notch.current;
      if (!r || !n) return void 0;
      const btn = r.querySelector('[aria-pressed="true"][aria-controls="' + panelId + '"]');
      if (!btn) return void 0;
      const tile = btn.closest("[data-np-tile]") || btn, track = tile.parentElement;
      const place = (glide) => {
        const pointed = target === "aside" ? r.querySelector("[data-np-aside]") : tile;
        if (!pointed) return;
        const pr = n.parentElement.getBoundingClientRect(), tr = pointed.getBoundingClientRect();
        n.style.transition = glide ? "" : "none";
        if (pointer === "side") {
          n.style.left = "";
          n.style.visibility = "";
          n.style.top = tr.top + Math.min(tr.height / 2, 40) - pr.top + "px";
        } else {
          const x = tr.left + tr.width / 2 - pr.left;
          n.style.top = "";
          n.style.visibility = x < 16 || x > pr.width - 16 ? "hidden" : "";
          n.style.left = x + "px";
        }
      };
      place(last.current.id !== null && last.current.id !== picked && last.current.mode === mode);
      last.current = { id: picked, mode };
      const follow = () => place(false);
      if (track) track.addEventListener("scroll", follow, { passive: true });
      const ro = window.ResizeObserver ? new ResizeObserver(follow) : null;
      if (ro) {
        ro.observe(r);
        ro.observe(tile);
      }
      return () => {
        if (track) track.removeEventListener("scroll", follow);
        if (ro) ro.disconnect();
      };
    }, [picked, mode, options.length, panelId, pointer, target]);
    const icons = options.some((o) => o.icon);
    const scrolls = !!row || options.length > 4;
    const tiles = options.map((o) => {
      const on = o.id === picked;
      const buttonProps = { id: base + "-" + o.id, type: "button", "aria-pressed": on, "aria-controls": panelId, ...closable ? { "aria-expanded": on } : null, onClick: (e) => press(o.id, e.currentTarget) };
      if (renderTile) return /* @__PURE__ */ React2.createElement(React2.Fragment, { key: o.id }, renderTile(o, { on, buttonProps }));
      return /* @__PURE__ */ React2.createElement("button", { key: o.id, ...buttonProps, className: "mcp-np-tile", "data-np-tile": "" }, o.icon && /* @__PURE__ */ React2.createElement("span", { className: "mcp-np-icon", "aria-hidden": "true" }, o.icon), /* @__PURE__ */ React2.createElement("span", { className: "mcp-np-name" }, o.label));
    });
    const { className: panelClass = "", ...panelRest } = panelProps || {};
    return /* @__PURE__ */ React2.createElement("div", { ref: root, className: ("mcp-np" + (icons ? " has-icons" : "") + (scrolls ? " is-scroll" : "") + (row ? " has-row" : "") + " " + className).trim(), "data-pointer": pointer, style: { "--np-n": options.length, ...style } }, row ? /* @__PURE__ */ React2.createElement(CardRow, { title: row.title, sub: row.sub, label: row.label || label }, tiles) : /* @__PURE__ */ React2.createElement("div", { className: ("mcp-np-tiles " + tilesClassName).trim(), role: "group", "aria-label": label, style: tilesStyle }, tiles), aside, /* @__PURE__ */ React2.createElement("div", { ...panelRest, className: ("mcp-np-panel " + panelClass).trim(), id: panelId, role: "region", "aria-labelledby": at < 0 ? void 0 : base + "-" + picked, hidden: at < 0 }, /* @__PURE__ */ React2.createElement("i", { ref: notch, className: "mcp-np-notch", "aria-hidden": "true" }), /* @__PURE__ */ React2.createElement("div", { className: "mcp-np-body" }, at < 0 ? null : typeof children === "function" ? children(picked) : children)));
  }
  function PageGrid({ children, split = "main", className = "", style }) {
    return /* @__PURE__ */ React2.createElement("div", { className: "mcp-pgrid-wrap" }, /* @__PURE__ */ React2.createElement("div", { className: ("mcp-pgrid is-" + split + " " + className).trim(), style }, children));
  }
  function useWide(ref, bp) {
    const [w, setW] = React2.useState(() => typeof window !== "undefined" ? window.innerWidth >= bp : true);
    React2.useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return;
      const f = () => {
        const x = el.offsetWidth;
        if (x) setW(x >= bp);
      };
      f();
      if (typeof ResizeObserver === "undefined") {
        window.addEventListener("resize", f);
        return () => window.removeEventListener("resize", f);
      }
      const ro = new ResizeObserver(f);
      ro.observe(el);
      return () => ro.disconnect();
    }, [bp]);
    return w;
  }
  function Popup({ open, onClose, title, children, actions, kind = "dialog", posture = "auto", breakpoint = 640, contained = false, busy = false, label }) {
    const layer = React2.useRef(null);
    const wide = useWide(layer, breakpoint);
    const panel = kind === "panel";
    const mode = !panel ? "window" : posture === "auto" ? wide ? "window" : "sheet" : posture;
    const ref = React2.useRef(null);
    const opener = React2.useRef(null);
    const dismiss = React2.useRef(null);
    dismiss.current = () => {
      if (!busy && onClose) onClose();
    };
    React2.useEffect(() => {
      if (open) {
        opener.current = document.activeElement;
        const t = setTimeout(() => {
          const b = ref.current && ref.current.querySelector("button,[href],input,select,textarea");
          b && b.focus({ preventScroll: true });
        }, 30);
        const k = (e) => {
          if (e.key === "Escape") dismiss.current();
        };
        document.addEventListener("keydown", k);
        return () => {
          clearTimeout(t);
          document.removeEventListener("keydown", k);
        };
      } else if (opener.current && opener.current.focus) {
        opener.current.focus({ preventScroll: true });
        opener.current = null;
      }
    }, [open]);
    return /* @__PURE__ */ React2.createElement("div", { ref: layer, className: "mcp-layer" + (contained ? " is-contained" : "") + (open ? " is-open" : ""), "aria-hidden": !open }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-dim", onClick: () => dismiss.current() }), /* @__PURE__ */ React2.createElement("div", { ref, className: "mcp-pop is-" + mode + " is-" + (panel ? "panel" : "dialog"), role: panel ? "dialog" : "alertdialog", "aria-modal": "true", "aria-label": label || title, "aria-busy": busy || void 0 }, title && /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title), /* @__PURE__ */ React2.createElement("div", { className: "mcp-pop-body" }, children), actions && /* @__PURE__ */ React2.createElement("div", { className: "mcp-btn-pair" }, actions)));
  }
  function SoonCard({ art, label, title, line, play, onPlay, playHref, className = "", style }) {
    const P = playHref ? "a" : "button";
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-card mcp-soon " + className).trim(), style }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-soon-art" }, art), /* @__PURE__ */ React2.createElement("div", { className: "mcp-soon-body" }, label && /* @__PURE__ */ React2.createElement("span", { className: "mcp-soon-label" }, label), /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title), line && /* @__PURE__ */ React2.createElement("p", { className: "mcp-soon-line" }, line), /* @__PURE__ */ React2.createElement("div", { className: "mcp-soon-tags" }, /* @__PURE__ */ React2.createElement(Tag, { kind: "daily" }, "Coming soon"), play && /* @__PURE__ */ React2.createElement(P, { className: "mcp-soon-play", href: playHref, type: playHref ? void 0 : "button", onClick: onPlay }, /* @__PURE__ */ React2.createElement(Tag, { kind: "open", icon: "play" }, play)))));
  }
  const keepLastTwo = (t) => typeof t === "string" ? t.replace(/ (\S+)$/, " $1") : t;
  function StepCard({ art, title, line, className = "", style }) {
    return /* @__PURE__ */ React2.createElement("li", { className: ("mcp-card mcp-scard " + className).trim(), style }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-scard-art" }, art), /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card mcp-scard-name" }, keepLastTwo(title)), /* @__PURE__ */ React2.createElement("p", { className: "mcp-scard-line" }, line));
  }
  function StepCards({ label, children, className = "", style }) {
    return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-scards-wrap " + className).trim(), style }, /* @__PURE__ */ React2.createElement("ol", { className: "mcp-scards", "aria-label": label }, children));
  }
  const DAY_MONTH = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
  const NARROW_CELLS = 6;
  const MARK_READ = { "not-played": "not played", played: "failed", won: "completed" };
  const plural = (n, word) => n === 1 ? word : word + "s";
  const dayMonth = (iso) => DAY_MONTH.format(new Date(iso));
  const shortMonth = (iso) => dayMonth(iso).split(" ")[1].slice(0, 3);
  function cellsOf(recent) {
    const cut = recent.length - NARROW_CELLS;
    const won = (i) => {
      var _a;
      return ((_a = recent[i]) == null ? void 0 : _a.mark) === "won";
    };
    return recent.map((e, i) => {
      const month = shortMonth(e.day);
      const newMonth = i === 0 || shortMonth(recent[i - 1].day) !== month;
      const early = i < cut;
      return {
        key: e.day,
        day: Number(e.day.slice(8)),
        early,
        mark: e.mark,
        now: !!e.now,
        joinsNext: won(i) && won(i + 1),
        joinsPrevious: won(i) && won(i - 1),
        month: newMonth ? month : "",
        narrowMonth: !early && (newMonth || i === cut) ? month : ""
      };
    });
  }
  function StreakCard({ streak, headingId = "streak-heading", className = "" }) {
    const { play, unit = "day", recent = [] } = streak;
    const cells = cellsOf(recent);
    const label = "The last " + recent.length + " " + plural(recent.length, unit) + ", oldest first: " + recent.map((e) => dayMonth(e.day) + " " + MARK_READ[e.mark]).join(", ");
    return /* @__PURE__ */ React2.createElement("section", { className: ("mcp-card mcp-streak " + className).trim(), "aria-labelledby": headingId }, /* @__PURE__ */ React2.createElement("h2", { className: "mcp-streak-head", id: headingId }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-streak-figure" }, play), " ", /* @__PURE__ */ React2.createElement("span", { className: "mcp-streak-label" }, plural(play, unit) + " in a row")), /* @__PURE__ */ React2.createElement("div", { className: "mcp-streak-body" }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-streak-run", role: "img", "aria-label": label }, cells.map((c) => /* @__PURE__ */ React2.createElement("span", { key: c.key, className: "mcp-streak-wk" + (c.early ? " is-early" : "") + (c.mark === "played" ? " is-fail" : "") + (c.joinsNext ? " is-join-next" : "") + (c.joinsPrevious ? " is-join-prev" : "") + (c.now ? " is-now" : "") + (c.mark === "won" ? " is-on" : "") }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-streak-month" }, /* @__PURE__ */ React2.createElement("b", { className: "is-wide" }, c.month), /* @__PURE__ */ React2.createElement("b", { className: "is-narrow" }, c.narrowMonth)), /* @__PURE__ */ React2.createElement("i", null, c.mark === "played" && /* @__PURE__ */ React2.createElement(Icon, { name: "close", size: 14 })), /* @__PURE__ */ React2.createElement("span", { className: "mcp-streak-day" }, c.day)))), /* @__PURE__ */ React2.createElement("ul", { className: "mcp-streak-legend" }, /* @__PURE__ */ React2.createElement("li", null, /* @__PURE__ */ React2.createElement("i", { className: "is-on" }), "Completed"), /* @__PURE__ */ React2.createElement("li", null, /* @__PURE__ */ React2.createElement("i", { className: "is-fail" }, /* @__PURE__ */ React2.createElement("svg", { "aria-hidden": "true", viewBox: "0 0 12 12" }, /* @__PURE__ */ React2.createElement("path", { d: "M0 0L12 12M12 0L0 12", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }))), "Failed"), /* @__PURE__ */ React2.createElement("li", null, /* @__PURE__ */ React2.createElement("i", null), "Not played"))));
  }
  const ns = window.MCPGameStoreDesignSystem_ef1abd = window.MCPGameStoreDesignSystem_ef1abd || {};
  ns.__errors = ns.__errors || [];
  ns.Button = Button;
  ns.ButtonPair = ButtonPair;
  ns.TextLink = TextLink;
  ns.ChoiceButtons = ChoiceButtons;
  ns.ClueCards = ClueCards;
  ns.ConfirmCard = ConfirmCard;
  ns.EntityCards = EntityCards;
  ns.FactRows = FactRows;
  ns.MenuRows = MenuRows;
  ns.NavButtons = NavButtons;
  ns.Picture = Picture;
  ns.PlayCard = PlayCard;
  ns.ResultCard = ResultCard;
  ns.RollLine = RollLine;
  ns.StatRow = StatRow;
  ns.StatusTag = StatusTag;
  ns.TileGrid = TileGrid;
  ns.Track = Track;
  ns.WordBoard = WordBoard;
  ns.DelveDie = DelveDie;
  ns.DelveUseDie = DelveUseDie;
  ns.DelveFoeDie = DelveFoeDie;
  ns.Loader = Loader;
  ns.ProgressBar = ProgressBar;
  ns.StatusMessage = StatusMessage;
  ns.TIME_CHIPS = TIME_CHIPS;
  ns.Tag = Tag;
  ns.Checkbox = Checkbox;
  ns.TextField = TextField;
  ns.SearchField = SearchField;
  ns.ToolCall = ToolCall;
  ns.ChatPicture = ChatPicture;
  ns.ChatSide = ChatSide;
  ns.Cover = Cover;
  ns.GameArt = GameArt;
  ns.ICON_NAMES = ICON_NAMES;
  ns.Icon = Icon;
  ns.ChatPlayback = ChatPlayback;
  ns.SpeechBubble = SpeechBubble;
  ns.AccuseNotebook = AccuseNotebook;
  ns.AccuseBoard = AccuseBoard;
  ns.AccuseCulprit = AccuseCulprit;
  ns.AccuseHints = AccuseHints;
  ns.AccuseSession = AccuseSession;
  ns.ChainTiles = ChainTiles;
  ns.ChainJoint = ChainJoint;
  ns.ChainLink = ChainLink;
  ns.ChainGuesses = ChainGuesses;
  ns.ChainSession = ChainSession;
  ns.CommonPool = CommonPool;
  ns.CommonRow = CommonRow;
  ns.CommonScore = CommonScore;
  ns.CommonSession = CommonSession;
  ns.DelveResult = DelveResult;
  ns.DelveFoeMeter = DelveFoeMeter;
  ns.DelveRollBreakdown = DelveRollBreakdown;
  ns.DelveUseEffect = DelveUseEffect;
  ns.DelveHeldRoll = DelveHeldRoll;
  ns.DelveMap = DelveMap;
  ns.DelveOpenRoom = DelveOpenRoom;
  ns.DelveEmptyMap = DelveEmptyMap;
  ns.DelveRunCard = DelveRunCard;
  ns.DelveStats = DelveStats;
  ns.DelveAdvantage = DelveAdvantage;
  ns.DelveSkills = DelveSkills;
  ns.DelveMeters = DelveMeters;
  ns.DelveSheetTabs = DelveSheetTabs;
  ns.DelveSheetPanel = DelveSheetPanel;
  ns.DelveSheetHead = DelveSheetHead;
  ns.DelveSheet = DelveSheet;
  ns.DelveSession = DelveSession;
  ns.GuessRow = GuessRow;
  ns.GuessHint = GuessHint;
  ns.GuessBoard = GuessBoard;
  ns.GuessRing = GuessRing;
  ns.GuessPlaces = GuessPlaces;
  ns.GuessAnswer = GuessAnswer;
  ns.GuessSession = GuessSession;
  ns.SalvageClue = SalvageClue;
  ns.SalvageSea = SalvageSea;
  ns.SalvageHaul = SalvageHaul;
  ns.SalvageKit = SalvageKit;
  ns.SalvageSession = SalvageSession;
  ns.CountFigure = CountFigure;
  ns.SessionCard = SessionCard;
  ns.SessionMoves = SessionMoves;
  ns.SessionResult = SessionResult;
  ns.SheetFold = SheetFold;
  ns.WhereLog = WhereLog;
  ns.WhereGlobe = WhereGlobe;
  ns.WhereChart = WhereChart;
  ns.WhereSession = WhereSession;
  ns.AchievementBadge = AchievementBadge;
  ns.Achievement = Achievement;
  ns.Card = Card;
  ns.Heading = Heading;
  ns.CardRow = CardRow;
  ns.Disclosure = Disclosure;
  ns.FormCard = FormCard;
  ns.GameCard = GameCard;
  ns.GamePick = GamePick;
  ns.GameTile = GameTile;
  ns.RowList = RowList;
  ns.ListRow = ListRow;
  ns.Menu = Menu;
  ns.MoveList = MoveList;
  ns.MoveRow = MoveRow;
  ns.NeedsPass = NeedsPass;
  ns.NotchPicker = NotchPicker;
  ns.PageGrid = PageGrid;
  ns.Popup = Popup;
  ns.SoonCard = SoonCard;
  ns.StepCard = StepCard;
  ns.StepCards = StepCards;
  ns.StreakCard = StreakCard;
})(React);
