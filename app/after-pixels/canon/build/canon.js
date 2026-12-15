(function(React$1, client) {
  "use strict";
  (function(React2) {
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
    const A2 = 'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter"';
    const LINE2 = {
      search: "<g " + A2 + '><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></g>',
      back: "<g " + A2 + '><path d="M20 12H5"/><path d="M11 5L4 12L11 19"/></g>',
      close: "<g " + A2 + '><path d="M5 5L19 19M19 5L5 19"/></g>',
      lock: "<g " + A2 + '><path d="M4.5 11H19.5V21H4.5Z"/><path d="M8 11V5H16V11"/><path d="M12 15V17"/></g>',
      play: "<g " + A2 + '><path d="M7 4L19 12L7 20Z"/></g>',
      pause: "<g " + A2 + '><path d="M8 5V19M16 5V19"/></g>',
      settings: "<g " + A2 + '><path d="M4 6H11M17 6H20"/><path d="M4 12H6M12 12H20"/><path d="M4 18H13M19 18H20"/><path d="M11 4H17V8H11Z"/><path d="M6 10H12V14H6Z"/><path d="M13 16H19V20H13Z"/></g>',
      mail: "<g " + A2 + '><path d="M3 5.5H21V18.5H3Z"/><path d="M3.5 6.5L12 13L20.5 6.5"/></g>',
      logout: "<g " + A2 + '><path d="M10 4H4V20H10"/><path d="M15 8L19 12L15 16"/><path d="M19 12H9"/></g>',
      card: "<g " + A2 + '><path d="M2.5 5.5H21.5V18.5H2.5Z"/><path d="M2.5 10H21.5"/><path d="M6 15H10"/></g>',
      stats: "<g " + A2 + '><path d="M12 2.5L20.5 7.25V16.75L12 21.5L3.5 16.75V7.25Z"/><path d="M12 9V15M9 12H15"/></g>',
      advantage: "<g " + A2 + '><path d="M5 12.5L12 5.5L19 12.5"/><path d="M5 19L12 12L19 19"/></g>',
      pack: "<g " + A2 + '><path d="M4 10H20V20.5H4Z"/><path d="M4 10A8 6 0 0 1 20 10"/><path d="M10.5 10H13.5V14H10.5Z"/></g>',
      ability: "<g " + A2 + '><path d="M3 8H11V16H3Z"/></g><path fill="currentColor" stroke="none" d="M13 8H21V16H13Z"/>',
      fight: "<g " + A2 + '><path d="M12 3V21"/><path d="M12 5.5L4 4V12.5L12 9.5"/><path d="M12 5.5L20 4V12.5L12 9.5"/></g>'
    };
    const UI2 = {
      check: '<g fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="square" stroke-linejoin="miter"><path d="M4.5 12.5L9.5 17.5L19.5 6.5"/></g>',
      warn: "<g " + A2 + '><path d="M12 3L22 20H2Z"/><path d="M12 10V14M12 16.5V17.5"/></g>',
      error: "<g " + A2 + '><circle cx="12" cy="12" r="9"/><path d="M12 7V13M12 16V17"/></g>',
      down: "<g " + A2 + '><path d="M5 9L12 16L19 9"/></g>',
      send: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/></g>',
      next: "<g " + A2 + '><path d="M9 5L16 12L9 19"/></g>',
      out: "<g " + A2 + '><path d="M14 4H20V10"/><path d="M20 4L11 13"/><path d="M17 14V20H4V7H10"/></g>',
      share: "<g " + A2 + '><path d="M12 15V4"/><path d="M7.5 8.5L12 4L16.5 8.5"/><path d="M8 11H5V20H19V11H16"/></g>',
      list: "<g " + A2 + '><path d="M4 5H20V10H4Z"/><path d="M4 14H20V19H4Z"/></g>'
    };
    const ICON_NAMES = [...Object.keys(LINE2), ...Object.keys(UI2)];
    function Icon2({ name, size = 20, className = "", style, label }) {
      const body = UI2[name] || LINE2[name];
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
      else if (doneLabel !== void 0) content = /* @__PURE__ */ React2.createElement("span", { className: "mcp-swap" }, /* @__PURE__ */ React2.createElement("span", { className: "a" }, icon && /* @__PURE__ */ React2.createElement(Icon2, { name: icon }), children), /* @__PURE__ */ React2.createElement("span", { className: "b", "aria-hidden": !done }, /* @__PURE__ */ React2.createElement(Icon2, { name: "check" }), doneLabel));
      else content = /* @__PURE__ */ React2.createElement(React2.Fragment, null, icon && /* @__PURE__ */ React2.createElement(Icon2, { name: icon }), children);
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
    function cbPress2(on, props, children) {
      if (on) return React2.createElement("button", { type: "button", onClick: on, ...props }, children);
      const { ["aria-pressed"]: _p, disabled: _d, ...rest } = props;
      return React2.createElement("span", rest, children);
    }
    function cbRich2(t) {
      if (typeof t !== "string") return t;
      return t.split(/\*\*(.+?)\*\*/g).map((s, i) => i % 2 ? React2.createElement("b", { key: i }, s) : s);
    }
    function cbFold2({ title, count: count2, closed, pad }, children) {
      return React2.createElement(
        "details",
        { className: "mcp-cb-fold", open: !closed },
        React2.createElement(
          "summary",
          { className: "mcp-cb-fold-s" },
          React2.createElement("span", { className: "mcp-cb-fold-t" }, title),
          count2 != null && React2.createElement("span", { className: "mcp-cb-fold-n" }, React2.createElement("span", { "aria-hidden": "true" }, "·"), count2),
          React2.createElement(Icon2, { name: "down", size: 16 })
        ),
        React2.createElement("div", { className: "mcp-cb-fold-b" + (pad ? " is-pad" : "") }, children)
      );
    }
    function cbState2(i, label, picked, pressed) {
      const is = (v) => v != null && (v === i || v === label);
      if (is(picked)) return " is-picked";
      if (picked != null) return " is-spent";
      return is(pressed) ? " is-pressed" : "";
    }
    function ChoiceButtons2({ items = [], picked, pressed, onChoose, label, className = "" }) {
      const done = picked != null;
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-choices " + className).trim(), role: "group", "aria-label": label || "Moves" }, items.map((it, i) => {
        const t = typeof it === "string" ? it : it.label;
        const s = cbState2(i, t, picked, pressed), p = s === " is-picked";
        return cbPress2(onChoose && !done && (() => onChoose(t, i)), { key: i, className: "mcp-cb-choice" + s, "aria-pressed": p }, /* @__PURE__ */ React2.createElement(React2.Fragment, null, p && /* @__PURE__ */ React2.createElement(Icon2, { name: "check", size: 14 }), t));
      }));
    }
    function ClueCards2({ groups = [], newLabel = "New", title, fold, className = "" }) {
      const folded = !!fold, solo = folded && groups.length === 1;
      const sections = groups.map((g, i) => /* @__PURE__ */ React2.createElement("section", { key: i, className: "mcp-cb-clue", "aria-label": g.kind }, !solo && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-clue-h" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-kind" }, g.kind), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-clue-n" }, g.facts.length)), /* @__PURE__ */ React2.createElement("ul", null, g.facts.map((f, k) => {
        const t = typeof f === "string" ? { text: f } : f;
        return /* @__PURE__ */ React2.createElement("li", { key: k, className: t.new ? "is-new" : void 0 }, /* @__PURE__ */ React2.createElement("span", null, cbRich2(t.text)), t.new && /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-new" }, newLabel));
      }))));
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-clues mcp-cb-fence " + className).trim() }, folded ? cbFold2({ title: title || (solo ? groups[0].kind : "Clues"), count: groups.reduce((n, g) => n + g.facts.length, 0), closed: fold === "closed" }, sections) : sections);
    }
    function FactRows2({ items = [], plain = false, label, title, fold, className = "" }) {
      const folded = !!fold;
      const rows = /* @__PURE__ */ React2.createElement("dl", { className: ("mcp-cb mcp-cb-facts" + (plain || folded ? "" : " mcp-cb-fence") + " " + className).trim(), "aria-label": label || title }, items.map((f, i) => /* @__PURE__ */ React2.createElement("div", { key: i }, /* @__PURE__ */ React2.createElement("dt", null, f.label), /* @__PURE__ */ React2.createElement("dd", null, cbRich2(f.value)))));
      if (!folded) return rows;
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb" + (plain ? "" : " mcp-cb-fence") + " " + className).trim() }, cbFold2({ title: title || label || "Details", count: items.length, closed: fold === "closed", pad: true }, React2.cloneElement(rows, { className: "mcp-cb-facts" })));
    }
    function ConfirmCard2({ title, question, facts, note, confirm = "Confirm", cancel = "Cancel", answer, pressed, onConfirm, onCancel, className = "" }) {
      const done = answer === "confirm" || answer === "cancel";
      const btn = (k, text, on, main) => {
        const p = answer === k;
        return cbPress2(!done && on, { className: "mcp-cb-choice" + (main ? " is-main" : "") + (p ? " is-picked" : done ? " is-spent" : pressed === k ? " is-pressed" : ""), "aria-pressed": p }, /* @__PURE__ */ React2.createElement(React2.Fragment, null, p && /* @__PURE__ */ React2.createElement(Icon2, { name: "check", size: 14 }), text));
      };
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-card mcp-cb-confirm " + className).trim(), role: "group", "aria-label": title || "Confirm" }, title && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-title" }, title), question && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-q" }, cbRich2(question)), facts && facts.length > 0 && /* @__PURE__ */ React2.createElement(FactRows2, { items: facts, plain: true }), note && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-note" }, note), /* @__PURE__ */ React2.createElement("div", { className: "mcp-cb-pair" }, btn("cancel", cancel, onCancel, false), btn("confirm", confirm, onConfirm, true)));
    }
    function EntityCards2({ title, items = [], onPick, fold, className = "" }) {
      const folded = !!fold;
      const list = /* @__PURE__ */ React2.createElement("ul", { className: "mcp-cb-ents-list" }, items.map((it, i) => {
        const pic = it.pic ? /* @__PURE__ */ React2.createElement("img", { src: it.pic, alt: "" }) : it.icon ? /* @__PURE__ */ React2.createElement(Icon2, { name: it.icon, size: 16 }) : null;
        return /* @__PURE__ */ React2.createElement("li", { key: i }, cbPress2(onPick && (() => onPick(it, i)), { className: "mcp-cb-ent" + (it.state ? " is-" + it.state : ""), "aria-pressed": it.state === "picked" }, /* @__PURE__ */ React2.createElement(React2.Fragment, null, pic && /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-ent-pic " + (it.pic ? "is-" + (it.tone || "cream") : "is-icon"), "aria-hidden": "true" }, pic), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-ent-t" }, /* @__PURE__ */ React2.createElement("b", null, it.name), it.line && /* @__PURE__ */ React2.createElement("small", null, it.line)))));
      }));
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-ents" + (folded ? " mcp-cb-fence" : "") + " " + className).trim(), role: "group", "aria-label": title || "In the game" }, folded ? cbFold2({ title: title || "In the game", count: items.length, closed: fold === "closed", pad: true }, list) : /* @__PURE__ */ React2.createElement(React2.Fragment, null, title && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-kind" }, title), list));
    }
    function StatusTag2({ tone = "live", label, children, className = "" }) {
      return /* @__PURE__ */ React2.createElement("span", { className: ("mcp-cb mcp-cb-status is-" + tone + " " + className).trim() }, label ?? children);
    }
    const Art2 = ({ art, icon }) => typeof art === "string" ? art.trim().startsWith("<svg") ? /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-mart", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: art } }) : /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-mart", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("img", { src: art, alt: "" })) : /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-mart" + (art ? "" : " is-icon"), "aria-hidden": "true" }, art || icon && /* @__PURE__ */ React2.createElement(Icon2, { name: icon, size: 18 }));
    function MenuRows2({ items = [], search, picked, pressed, onGo, onSearch, label, className = "" }) {
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-menu " + className).trim(), role: "group", "aria-label": label || "Menu" }, search && /* @__PURE__ */ React2.createElement("label", { className: "mcp-cb-search" }, /* @__PURE__ */ React2.createElement(Icon2, { name: "search", size: 16 }), /* @__PURE__ */ React2.createElement("input", { type: "search", placeholder: search, "aria-label": search, readOnly: !onSearch, tabIndex: onSearch ? void 0 : -1, onChange: onSearch ? ((e) => onSearch(e.target.value)) : void 0 })), /* @__PURE__ */ React2.createElement("ul", null, items.map((it, i) => {
        const act = typeof it.action === "string" ? { label: it.action } : it.action;
        const st = typeof it.status === "string" ? { label: it.status, tone: "idle" } : it.status;
        const s = cbState2(i, it.name, picked, pressed);
        return /* @__PURE__ */ React2.createElement("li", { key: i, className: "mcp-cb-mrow" }, /* @__PURE__ */ React2.createElement(Art2, { art: it.art, icon: it.icon }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-mtext" }, /* @__PURE__ */ React2.createElement("b", null, it.name), it.line && /* @__PURE__ */ React2.createElement("small", null, it.line), (st || it.meta) && /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-mmeta" }, st && /* @__PURE__ */ React2.createElement(StatusTag2, { tone: st.tone || "idle" }, st.label), it.meta && /* @__PURE__ */ React2.createElement("span", null, it.meta))), act && cbPress2(onGo && (() => onGo(it, i)), { className: "mcp-cb-go" + s }, /* @__PURE__ */ React2.createElement(React2.Fragment, null, s === " is-picked" ? /* @__PURE__ */ React2.createElement(Icon2, { name: "check", size: 14 }) : act.icon && /* @__PURE__ */ React2.createElement(Icon2, { name: act.icon, size: 16 }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-go-t" }, act.label))));
      })));
    }
    function NavButtons2({ items = [], stack = false, picked, pressed, onGo, label, className = "" }) {
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-nav" + (stack ? " is-stack" : "") + " " + className).trim(), role: "group", "aria-label": label || "Go to" }, items.map((it, i) => {
        const s = cbState2(i, it.label, picked, pressed);
        const cls = "mcp-cb-go" + (it.out ? " is-out" : "") + s;
        const body = /* @__PURE__ */ React2.createElement(React2.Fragment, null, s === " is-picked" ? /* @__PURE__ */ React2.createElement(Icon2, { name: "check", size: 14 }) : (it.icon || it.out) && /* @__PURE__ */ React2.createElement(Icon2, { name: it.icon || "out", size: 16 }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-go-t" }, it.label, it.out && /* @__PURE__ */ React2.createElement("small", null, it.note || "Opens in your browser")));
        if (it.href) return /* @__PURE__ */ React2.createElement("a", { key: i, className: cls, href: it.href, target: it.out ? "_blank" : void 0, rel: it.out ? "noopener" : void 0 }, body);
        return cbPress2(onGo && (() => onGo(it, i)), { key: i, className: cls }, body);
      }));
    }
    function Picture2({ src, alt, className = "" }) {
      return /* @__PURE__ */ React2.createElement("img", { className: ("mcp-cb mcp-chat-pic " + className).trim(), src, alt });
    }
    function StatRow2({ items = [], grid = false, label, className = "" }) {
      return /* @__PURE__ */ React2.createElement("dl", { className: ("mcp-cb mcp-cb-stats" + (grid ? " is-grid" : "") + " " + className).trim(), "aria-label": label, style: grid ? { "--cols": items.length === 3 ? 3 : Math.min(items.length, 2) } : void 0 }, items.map((s, i) => /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-cb-stat" }, /* @__PURE__ */ React2.createElement("dt", null, s.label), /* @__PURE__ */ React2.createElement("dd", null, s.value))));
    }
    function PlayCard2({ kind, stats = [], items = [], actions = [], picked, pressed, onChoose, label, className = "" }) {
      const live = onChoose && picked == null;
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-card mcp-cb-play " + className).trim(), role: "group", "aria-label": label || kind || "Turn" }, kind && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-kind" }, kind), stats.length > 0 && /* @__PURE__ */ React2.createElement(StatRow2, { items: stats }), items.length > 0 && /* @__PURE__ */ React2.createElement(FactRows2, { items, plain: true }), actions.length > 0 && /* @__PURE__ */ React2.createElement("div", { className: "mcp-cb-play-moves", role: "group", "aria-label": "Moves" }, actions.map((it, i) => {
        const t = it.label, s = cbState2(i, t, picked, pressed), p = s === " is-picked";
        return cbPress2(live && (() => onChoose(t, i)), { key: i, className: "mcp-cb-choice" + (it.main ? " is-main" : "") + s, "aria-pressed": p }, /* @__PURE__ */ React2.createElement(React2.Fragment, null, p && /* @__PURE__ */ React2.createElement(Icon2, { name: "check", size: 14 }), t));
      })));
    }
    function ResultCard2({ title, status, line, stats = [], actions = [], picked, pressed, onGo, className = "" }) {
      const st = typeof status === "string" ? { label: status, tone: "won" } : status;
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-card mcp-cb-result " + className).trim(), role: "group", "aria-label": title || "Result" }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-cb-result-head" }, title && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-title" }, title), st && /* @__PURE__ */ React2.createElement(StatusTag2, { tone: st.tone || "won" }, st.label)), line && /* @__PURE__ */ React2.createElement("p", { className: "mcp-cb-note" }, line), stats.length > 0 && /* @__PURE__ */ React2.createElement(StatRow2, { items: stats, grid: true }), actions.length > 0 && /* @__PURE__ */ React2.createElement(NavButtons2, { items: actions, picked, pressed, onGo, stack: true }));
    }
    const HEX2 = "18,0 36,10 36,30 18,40 0,30 0,10";
    const RIM2 = "18,-3.5 39,8 39,32 18,43.5 -3,32 -3,8";
    const SPARKLE2 = "M18 13 Q19 19 25 20 Q19 21 18 27 Q17 21 11 20 Q17 19 18 13Z";
    const HP2 = HEX2.split(" ").map((p) => p.split(",").map(Number));
    const CEN2 = [18, 20];
    const REF2 = 44;
    const RIM_W2 = 1.75;
    const RING_W2 = 1.5;
    const rimPx2 = (size) => Math.max(1, RIM_W2 * size / REF2);
    const sideNormals2 = (d) => HP2.map((a, i) => {
      const b = HP2[(i + 1) % 6];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const n = Math.hypot(dx, dy);
      let nx = dy / n;
      let ny = -dx / n;
      if (nx * (a[0] - CEN2[0]) + ny * (a[1] - CEN2[1]) < 0) {
        nx = -nx;
        ny = -ny;
      }
      return [nx, ny, nx * a[0] + ny * a[1] + d];
    });
    const offHex2 = (d) => {
      const L = sideNormals2(d);
      return HP2.map((_, i) => {
        const p = L[(i + 5) % 6];
        const q = L[i];
        const det = p[0] * q[1] - p[1] * q[0];
        return [(p[2] * q[1] - p[1] * q[2]) / det, (p[0] * q[2] - p[2] * q[0]) / det];
      });
    };
    const sideDist2 = (P) => {
      const L = sideNormals2(0);
      const m = HP2.map((_, i) => [P[i], P[(i + 1) % 6]].map((q) => q[0] * L[i][0] + q[1] * L[i][1]).reduce((x, y) => x + y) / 2 - L[i][2]);
      return (Math.min(...m) + Math.max(...m)) / 2;
    };
    const RIM_PTS2 = RIM2.split(" ").map((p) => p.split(",").map(Number));
    const biggestRing2 = (size) => {
      const k = size / 46;
      const gap = sideDist2(RIM_PTS2) * k - rimPx2(size) / 2;
      const band = -sideDist2(HP2.map(([x, y]) => [CEN2[0] + (x - CEN2[0]) * 0.8, CEN2[1] + (y - CEN2[1]) * 0.8])) * k - RING_W2 * size / REF2 / 2;
      return { points: offHex2(-(band + gap / 2) / k).map((p) => p[0].toFixed(3) + "," + p[1].toFixed(3)).join(" "), width: gap };
    };
    const GROW2 = 1.167;
    const grownHex2 = () => HP2.map(([x, y]) => (CEN2[0] + (x - CEN2[0]) * GROW2).toFixed(3) + "," + (CEN2[1] + (y - CEN2[1]) * GROW2).toFixed(3)).join(" ");
    function DelveDie2({ kind = "miss", value, other, crit = false, fumble = false, biggest = false, won = false, behind = false, selected = false, surface = "card", size: asked = 36, even = false, mini = false, num, className = "" }) {
      const size = mini ? asked * 46 / 36 : asked;
      const big = size >= 64;
      const ringed = biggest && kind === "strong";
      const grown = even && !crit && !mini;
      const ring = ringed ? biggestRing2(crit ? size : size * GROW2) : null;
      const adv = other != null && behind && !big && !selected;
      const away = -2.5 * 46 / size;
      const cls = ["mcp-dl-die", "is-" + kind, crit && "is-crit", ringed && "is-biggest", fumble && "is-fumble", won && kind === "use" && "is-won", selected && "is-sel", mini && "is-mini", surface === "popup" && "is-popup", className].filter(Boolean).join(" ");
      return /* @__PURE__ */ React2.createElement("svg", { className: cls, viewBox: "-5 -5 46 50", width: size, height: Math.round(size * 50 / 46), "aria-hidden": "true" }, adv && /* @__PURE__ */ React2.createElement("polygon", { className: "gh", points: crit ? RIM2 : grown ? grownHex2() : HEX2, transform: "translate(" + away.toFixed(3) + " " + away.toFixed(3) + ")" }), grown ? /* @__PURE__ */ React2.createElement("g", { transform: "translate(18 20) scale(" + GROW2 + ") translate(-18 -20)" }, /* @__PURE__ */ React2.createElement("polygon", { className: "hx", points: HEX2 }), ringed && /* @__PURE__ */ React2.createElement("polygon", { className: "cut", points: ring.points, style: { strokeWidth: ring.width + "px" } })) : ringed && !crit ? /* @__PURE__ */ React2.createElement("g", { transform: "translate(18 20) scale(" + GROW2 + ") translate(-18 -20)" }, /* @__PURE__ */ React2.createElement("polygon", { className: "hx", points: HEX2 }), /* @__PURE__ */ React2.createElement("polygon", { className: "cut", points: ring.points, style: { strokeWidth: ring.width + "px" } })) : /* @__PURE__ */ React2.createElement("polygon", { className: "hx", points: HEX2 }), crit && /* @__PURE__ */ React2.createElement("polygon", { className: "rim", points: RIM2, style: { strokeWidth: rimPx2(size) + "px" } }), ringed && crit && /* @__PURE__ */ React2.createElement("polygon", { className: "cut", points: ring.points, style: { strokeWidth: ring.width + "px" } }), mini ? null : kind === "use" ? /* @__PURE__ */ React2.createElement("path", { className: "gl", d: SPARKLE2 }) : /* @__PURE__ */ React2.createElement("text", { className: "nm", x: "18", y: "20.5", style: num ? { fontSize: (num * 46 / size).toFixed(3) + "px" } : void 0 }, value), other != null && big && /* @__PURE__ */ React2.createElement("g", { className: "tw", transform: "translate(25 28) scale(.42)" }, /* @__PURE__ */ React2.createElement("polygon", { points: HEX2 }), /* @__PURE__ */ React2.createElement("text", { x: "18", y: "21" }, other)), /* @__PURE__ */ React2.createElement("polygon", { className: "sl", points: RIM2 }));
    }
    function DelveUseDie2({ won = false, behind = false, selected = false, surface = "card", size = 36, className = "" }) {
      return /* @__PURE__ */ React2.createElement(DelveDie2, { kind: "use", won, selected, surface, size, className });
    }
    function DelveFoeDie2({ value, other, hit = false, surface = "card", size = 34, className = "" }) {
      const cls = ["mcp-dl-foe", other != null && "has-other", hit && "is-hit", surface === "popup" && "is-popup", className].filter(Boolean).join(" ");
      return /* @__PURE__ */ React2.createElement("svg", { className: cls, viewBox: "-2 -2 40 44", width: size, height: Math.round(size * 44 / 40), "aria-hidden": "true" }, other != null && /* @__PURE__ */ React2.createElement("polygon", { className: "gf", points: "18,0 36,20 18,40 0,20", transform: "translate(-3.5 -4.5)" }), /* @__PURE__ */ React2.createElement("polygon", { className: "fx", points: "18,0 36,20 18,40 0,20" }), /* @__PURE__ */ React2.createElement("text", { className: "nm", x: "18", y: "20.5" }, value));
    }
    const KIND2 = { hit: "strong", weak: "weak", miss: "miss" };
    const WORD2 = { hit: "Hit", weak: "Weak hit", miss: "Miss", use: "Used" };
    const FOE_WORD2 = { hit: "You’re hit", miss: "They miss" };
    const TONE2 = { hit: "won", weak: "warn", miss: "lost", use: "idle" };
    const FOE_TONE2 = { hit: "lost", miss: "won" };
    const DIE2 = 34;
    const FOE2 = Math.round(DIE2 * 40 / 46);
    function RollLine2({ label, die = "d20", roll, other, mod = 0, total, target, result = "hit", by = "you", outcome, className = "" }) {
      const foe = by === "foe";
      const use = result === "use";
      const sum = total ?? roll + mod;
      const text = outcome || (foe ? FOE_WORD2[result] : WORD2[result]) || "";
      const say = use ? (label ? label + ": " : "") + text + "." : (label ? label + ": " : "") + (foe ? "The foe rolled " : "") + die + (foe ? " " : " rolled ") + roll + (other != null ? " and " + other + " with advantage" : "") + (mod ? (mod > 0 ? " plus " : " minus ") + Math.abs(mod) : "") + ", " + sum + (target != null ? " against " + target : "") + ". " + text + ".";
      const nat20 = die === "d20" && roll === 20;
      const nat1 = die === "d20" && roll === 1;
      const face2 = use ? /* @__PURE__ */ React2.createElement(DelveUseDie2, { size: DIE2 }) : foe ? /* @__PURE__ */ React2.createElement(DelveFoeDie2, { value: roll, other, hit: result === "hit", size: FOE2, className: nat1 ? "is-nat1" : "" }) : /* @__PURE__ */ React2.createElement(DelveDie2, { kind: KIND2[result] || "miss", value: roll, other, behind: other != null, crit: nat20 && result === "hit", fumble: nat1, size: DIE2, num: 13 });
      return /* @__PURE__ */ React2.createElement("p", { className: ("mcp-cb mcp-cb-roll " + (foe ? "is-foe " : "") + className).trim() }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-sr" }, say), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-roll-in", "aria-hidden": "true" }, label && /* @__PURE__ */ React2.createElement("b", null, label), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-roll-eq" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-roll-die" }, face2), !use && mod !== 0 && /* @__PURE__ */ React2.createElement("span", null, mod > 0 ? "+ " + mod : "− " + Math.abs(mod)), !use && /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-roll-sum" }, "= ", /* @__PURE__ */ React2.createElement("b", null, sum)), !use && target != null && /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-roll-vs" }, "vs ", target))), /* @__PURE__ */ React2.createElement(StatusTag2, { tone: (foe ? FOE_TONE2[result] : TONE2[result]) || "idle", className: "mcp-cb-roll-out" }, text));
    }
    const MARK$12 = { h: "hit", n: "near", x: "miss" };
    const SAY2 = { hit: "right place", near: "in it, wrong place", miss: "not in it", filled: "" };
    function TileGrid2({ rows = [], length, count: count2, label, className = "" }) {
      const n = Math.max(1, length || Math.max(0, ...rows.map((r) => (r.letters || "").length)));
      const all = [...rows];
      while (count2 && all.length < count2) all.push({ letters: "" });
      const grid = all.map((r) => Array.from({ length: n }, (_, i) => {
        const c = ((r.letters || "")[i] || " ").trim();
        const s = (r.marks || "")[i] === "_" ? "blank" : c ? MARK$12[(r.marks || "")[i]] || "filled" : "empty";
        return { c, s };
      }));
      const say = label || grid.map((row, i) => "Row " + (i + 1) + (row.every((x) => x.s === "empty" || x.s === "blank") ? " empty" : ": " + row.filter((x) => x.s !== "blank").map((x) => x.c ? x.c + (SAY2[x.s] ? " " + SAY2[x.s] : "") : "blank").join(", "))).join(". ");
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-tiles " + className).trim(), role: "img", "aria-label": say }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-cb-tiles-in" + (all.length > 1 ? " mcp-cb-fence" : ""), style: { "--n": n } }, grid.map((row, i) => /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-cb-tiles-row" }, row.map((x, k) => /* @__PURE__ */ React2.createElement("span", { key: k, className: "mcp-cb-tile is-" + x.s, "aria-hidden": x.s === "blank" || void 0 }, x.s === "blank" ? null : x.c))))));
    }
    function Track2({ items = [], className = "" }) {
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-track " + className).trim() }, items.map((t, i) => {
        const max = t.max || 6;
        const v = Math.max(0, Math.min(max, t.value || 0));
        const steps = t.steps ?? max <= 12;
        return /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-cb-track-row is-" + (t.tone || "progress"), role: "meter", "aria-label": t.label, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": v, "aria-valuetext": v + " of " + max }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-track-l" }, t.label), steps ? /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-steps", "aria-hidden": "true" }, Array.from({ length: max }, (_, k) => /* @__PURE__ */ React2.createElement("i", { key: k, className: k < v ? "is-on" : void 0 }))) : /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-bar", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("i", { style: { width: v / max * 100 + "%" } })), /* @__PURE__ */ React2.createElement("span", { className: "mcp-cb-track-n" }, v, " of ", max));
      }));
    }
    const TONES2 = ["amber", "teal", "orange", "lilac"];
    function WordBoard2({ words = [], solved = [], picked = [], cols = 4, onPick, label, className = "" }) {
      const on = new Set(picked.map((w) => String(w).toUpperCase()));
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-board " + className).trim(), style: { "--cols": cols }, role: "group", "aria-label": label || "Word board" }, solved.map((g, i) => /* @__PURE__ */ React2.createElement("div", { key: "s" + i, className: "mcp-cb-band is-" + (g.tone || TONES2[i % 4]) }, /* @__PURE__ */ React2.createElement("b", null, g.label), /* @__PURE__ */ React2.createElement("span", null, g.words.join(", ")))), words.length > 0 && /* @__PURE__ */ React2.createElement("div", { className: "mcp-cb-chips" }, words.map((w) => {
        const p = on.has(w.toUpperCase());
        return cbPress2(onPick && (() => onPick(w)), { key: w, className: "mcp-cb-chip" + (p ? " is-picked" : ""), "aria-pressed": p }, w);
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
      return /* @__PURE__ */ React2.createElement("p", { className: "mcp-msg mcp-msg-" + kind, role: kind === "error" ? "alert" : "status" }, /* @__PURE__ */ React2.createElement(Icon2, { name: G[kind] }), /* @__PURE__ */ React2.createElement("span", null, children));
    }
    const TIME_CHIPS = { tiny: "5–15 min", small: "25–45 min" };
    function Tag({ kind = "daily", children, icon, go }) {
      const ic = icon || (kind === "locked" ? "lock" : null);
      const g = go ?? (kind === "locked" || kind === "open");
      return /* @__PURE__ */ React2.createElement("span", { className: "mcp-tag mcp-tag-" + kind + (g ? " has-go" : "") }, ic && /* @__PURE__ */ React2.createElement(Icon2, { name: ic, size: 14 }), children, g && /* @__PURE__ */ React2.createElement(Icon2, { name: "next", size: 14, className: "mcp-tag-go" }));
    }
    function Checkbox({ label, checked, defaultChecked, onChange, className = "", ...rest }) {
      return /* @__PURE__ */ React2.createElement("label", { className: ("mcp-check " + className).trim() }, /* @__PURE__ */ React2.createElement("input", { type: "checkbox", checked, defaultChecked, onChange, ...rest }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-box" }, /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("g", { fill: "none", stroke: "currentColor", strokeWidth: "2.25", strokeLinecap: "square", strokeLinejoin: "miter" }, /* @__PURE__ */ React2.createElement("path", { d: "M4.5 12.5L9.5 17.5L19.5 6.5" })))), /* @__PURE__ */ React2.createElement("span", null, label));
    }
    function TextField({ label, id, error, hint, type = "text", value, defaultValue, placeholder, onChange, inputRef, autoComplete, className = "", ...rest }) {
      const auto = React2.useId ? React2.useId() : "f";
      const fid = id || "mcp-" + auto;
      const eid = fid + "-err";
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-fld " + className).trim() }, label && /* @__PURE__ */ React2.createElement("label", { htmlFor: fid }, label), /* @__PURE__ */ React2.createElement("input", { ref: inputRef, className: "mcp-in" + (error ? " is-bad" : ""), id: fid, type, value, defaultValue, placeholder, onChange, autoComplete, "aria-invalid": error ? true : void 0, "aria-describedby": error ? eid : void 0, ...rest }), error && /* @__PURE__ */ React2.createElement("span", { className: "mcp-fmsg", id: eid }, /* @__PURE__ */ React2.createElement(Icon2, { name: "error" }), error), hint && !error && /* @__PURE__ */ React2.createElement("span", { className: "mcp-hint" }, hint));
    }
    function SearchField({ label, id, placeholder = "Find a game", value, onChange, className = "", ...rest }) {
      const auto = React2.useId ? React2.useId() : "s";
      const fid = id || "mcp-" + auto;
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-fld " + className).trim() }, label && /* @__PURE__ */ React2.createElement("label", { htmlFor: fid }, label), /* @__PURE__ */ React2.createElement("div", { className: "mcp-srch" }, /* @__PURE__ */ React2.createElement(Icon2, { name: "search" }), /* @__PURE__ */ React2.createElement("input", { className: "mcp-in", id: fid, type: "search", placeholder, value, onChange, "aria-label": label ? void 0 : placeholder, ...rest })));
    }
    const PARTS2 = { tilegrid: TileGrid2, wordboard: WordBoard2, choices: ChoiceButtons2, confirm: ConfirmCard2, facts: FactRows2, stats: StatRow2, status: StatusTag2, entities: EntityCards2, clues: ClueCards2, result: ResultCard2, track: Track2, roll: RollLine2, nav: NavButtons2, menu: MenuRows2, picture: Picture2, playcard: PlayCard2 };
    const WHO2 = { x: "not in the word", y: "in the word", g: "right spot" };
    function Tiles2({ rows }) {
      const label = rows.map((r) => r.word + ": " + r.marks.split("").map((m, i) => r.word[i] + " " + WHO2[m]).join(", ")).join(". ");
      return /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-board", role: "img", "aria-label": label }, rows.map((r, i) => /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-chat-row" }, r.word.split("").map((c, k) => /* @__PURE__ */ React2.createElement("span", { key: k, className: "is-" + r.marks[k] }, c)))));
    }
    function chatPart2({ b }) {
      if (b.type === "tiles") return /* @__PURE__ */ React2.createElement(Tiles2, { rows: b.rows });
      if (b.type === "list") return /* @__PURE__ */ React2.createElement("ul", { className: "mcp-chat-list" }, b.items.map((t, i) => /* @__PURE__ */ React2.createElement("li", { key: i }, chatRich2(t))));
      if (b.type === "mono") return /* @__PURE__ */ React2.createElement("pre", { className: "mcp-chat-mono" }, b.text.split(/(\/(?!\/))/).map((t, i) => t === "/" ? /* @__PURE__ */ React2.createElement(React2.Fragment, { key: i }, "/", /* @__PURE__ */ React2.createElement("wbr", null)) : t));
      const P = PARTS2[b.type];
      if (P) {
        const { type, ...p } = b;
        return /* @__PURE__ */ React2.createElement(P, { ...p });
      }
      return null;
    }
    const Part$12 = chatPart2;
    const paras2 = (t) => t == null ? [] : Array.isArray(t) ? t : [t];
    const MARK2 = /\*\*(\S(?:.*?\S)??)\*\*|__(\S(?:.*?\S)??)__|\*([^*\s](?:[^*]*?[^*\s])?)\*/;
    function chatRuns2(text, f = {}) {
      const s = String(text), out = [];
      let rest = s;
      for (; ; ) {
        const m = MARK2.exec(rest);
        if (!m) {
          if (rest) out.push({ s: rest, ...f });
          return out;
        }
        if (m.index) out.push({ s: rest.slice(0, m.index), ...f });
        const g = m[1] != null ? { b: 1 } : m[2] != null ? { u: 1 } : { i: 1 };
        out.push(...chatRuns2(m[1] ?? m[2] ?? m[3], { ...f, ...g }));
        rest = rest.slice(m.index + m[0].length);
      }
    }
    const chatPlain = (t) => chatRuns2(t).map((r) => r.s).join("");
    const styled2 = (r, node, key) => {
      let n = node;
      if (r.u) n = /* @__PURE__ */ React2.createElement("u", null, n);
      if (r.i) n = /* @__PURE__ */ React2.createElement("em", null, n);
      if (r.b) n = /* @__PURE__ */ React2.createElement("strong", null, n);
      return React2.isValidElement(n) && n !== node ? React2.cloneElement(n, { key }) : /* @__PURE__ */ React2.createElement(React2.Fragment, { key }, n);
    };
    function chatRich2(text) {
      const runs = chatRuns2(text);
      if (runs.every((r) => !r.b && !r.i && !r.u)) return String(text);
      return runs.map((r, k) => styled2(r, r.s, k));
    }
    function chatRichWords(text, wordFn) {
      let j = 0;
      return chatRuns2(text).map((r, k) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: k }, styled2(r, r.s.split(/(\s+)/).map((w, x) => !w || /^\s+$/.test(w) ? w : /* @__PURE__ */ React2.createElement(React2.Fragment, { key: x }, wordFn(w, j++))), "r")));
    }
    function useChatScroll2(body, turns, start) {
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
    function ToolCall2({ tool, mark, toolBy, style }) {
      return /* @__PURE__ */ React2.createElement("span", { className: "mcp-chat-call", style }, mark && /* @__PURE__ */ React2.createElement("img", { src: mark, alt: "", width: "16", height: "16" }), /* @__PURE__ */ React2.createElement("span", { className: "mcp-chat-calltxt" }, toolBy && /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("em", null, toolBy, " ·"), " "), "Called ", tool));
    }
    function chatTapTarget(prev, tap) {
      var _a;
      if (!prev || prev.from !== "ai" || !tap) return false;
      const b = (_a = (tap.in || "after") === "blocks" ? prev.blocks : prev.after || []) == null ? void 0 : _a[tap.block ?? 0];
      return !!b && chatTapBlock2(b, tap, "taken") !== b;
    }
    const tapItems2 = (b) => b.type === "choices" ? (b.items || []).map((x) => typeof x === "string" ? x : x.label) : b.type === "nav" ? (b.items || []).map((x) => x.label) : b.type === "result" ? (b.actions || []).map((x) => x.label) : b.type === "menu" ? (b.items || []).map((x) => x.name) : b.type === "playcard" ? (b.actions || []).map((x) => x.label) : null;
    function chatTapBlock2(b, tap, state) {
      if (!tap || !state) return b;
      const item = tap.item ?? 0;
      if (b.type === "confirm") {
        const k = typeof item === "number" ? ["cancel", "confirm"][item] : item;
        return k !== "confirm" && k !== "cancel" ? b : state === "taken" ? { ...b, answer: k } : { ...b, pressed: k };
      }
      const names = tapItems2(b);
      if (!names) return b;
      const i = typeof item === "number" ? item : names.indexOf(item);
      return i < 0 ? b : state === "taken" ? { ...b, picked: i } : { ...b, pressed: i };
    }
    function chatTurn2(t, i, { mark, toolBy, fx, next }) {
      if (t.from === "user") {
        if (!fx) return /* @__PURE__ */ React2.createElement("p", { key: i, className: "mcp-chat-me" }, paras2(t.text).map(chatRich2));
        const st = fx.piece(i, "u");
        return st && /* @__PURE__ */ React2.createElement("p", { key: i, className: "mcp-chat-me", style: st }, paras2(t.text).map(chatRich2));
      }
      const tap = next && next.from === "user" && next.tap || null, tapState = tap && (fx ? fx.tap(i + 1) : "taken");
      const hit = (where, k, b) => tap && (tap.in || "after") === where && (tap.block ?? 0) === k ? chatTapBlock2(b, tap, tapState) : b;
      if (!fx) return /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-chat-ai" }, t.tool && /* @__PURE__ */ React2.createElement(ToolCall2, { tool: t.tool, mark, toolBy }), (t.blocks || []).map((b, k) => /* @__PURE__ */ React2.createElement(Part$12, { key: k, b: hit("blocks", k, b) })), paras2(t.text).map((p, k) => /* @__PURE__ */ React2.createElement("p", { key: k }, chatRich2(p))), (t.after || []).map((b, k) => /* @__PURE__ */ React2.createElement(Part$12, { key: "a" + k, b: hit("after", k, b) })));
      const blk = (list, pre) => (list || []).map((b, k) => {
        const st = fx.piece(i, pre + k);
        return st && /* @__PURE__ */ React2.createElement("div", { key: pre + k, className: "mcp-chat-fx", style: st }, /* @__PURE__ */ React2.createElement(Part$12, { b: hit(pre === "b" ? "blocks" : "after", k, b) }));
      });
      const call = t.tool && fx.piece(i, "c");
      const kids = [
        call && /* @__PURE__ */ React2.createElement(ToolCall2, { key: "c", tool: t.tool, mark, toolBy, style: call }),
        ...blk(t.blocks, "b"),
        ...paras2(t.text).map((p, k) => {
          const st = fx.piece(i, "p" + k);
          return st && /* @__PURE__ */ React2.createElement("p", { key: "p" + k, style: st }, fx.words(i, "p" + k, p));
        }),
        ...blk(t.after, "a")
      ].filter(Boolean);
      return kids.length ? /* @__PURE__ */ React2.createElement("div", { key: i, className: "mcp-chat-ai" }, kids) : null;
    }
    function chatShell2({ body, bodyRef, up, toStart, start, title, height, width, fill, label, more, className, comp, control, extraClass }) {
      const name = label || "A game being played in a chat";
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-chat" + (fill ? " is-fill" : "") + (start === "top" ? " is-top" : "") + (extraClass ? " " + extraClass : "") + " " + className).trim(), style: fill ? void 0 : { width: "min(100%," + width + "px)" }, role: "group", "aria-label": name }, title && /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-head" }, title), /* @__PURE__ */ React2.createElement("div", { ref: bodyRef, className: "mcp-chat-body" + (height === "auto" && !fill ? " is-auto" : ""), style: fill || height === "auto" ? void 0 : { height }, tabIndex: 0, role: "region", "aria-label": name + ", scrolls" }, body), /* @__PURE__ */ React2.createElement("button", { type: "button", className: "mcp-chat-up" + (start === "top" ? comp ? " is-down" : " is-down is-bare" : ""), hidden: !up, onClick: toStart, "aria-label": more }, /* @__PURE__ */ React2.createElement(Icon2, { name: "down", size: 16, style: start === "top" ? void 0 : { transform: "rotate(180deg)" } })), control, comp);
    }
    const chatParas = paras2;
    function chatReply2({ action, placeholder = "Reply" }) {
      return /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-comp has-action", role: "group", "aria-label": "Reply" }, /* @__PURE__ */ React2.createElement("span", null, placeholder), action);
    }
    const Reply2 = chatReply2;
    function ChatPicture({ turns, start, title, toolBy, mark, height = 290, width = 360, fill = false, composer = true, action, placeholder = "Reply", label, more = start === "top" ? "On to the latest" : "Back to the start", className = "" }) {
      const body = React2.useRef(null);
      const [up, toStart] = useChatScroll2(body, turns, start);
      return chatShell2({
        bodyRef: body,
        up,
        toStart,
        start,
        title,
        height,
        width,
        fill,
        label,
        more,
        className,
        body: turns.map((t, i) => chatTurn2(t, i, { mark, toolBy, next: turns[i + 1] })),
        comp: composer && action ? /* @__PURE__ */ React2.createElement(Reply2, { action, placeholder }) : composer && /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-comp", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("span", null, placeholder), /* @__PURE__ */ React2.createElement("i", null, /* @__PURE__ */ React2.createElement(Icon2, { name: "send", size: 16 })))
      });
    }
    const Part2 = chatPart2;
    function ChatSide2({ label, blocks, name, className = "" }) {
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-chat mcp-chat-side " + className).trim(), role: "group", "aria-label": name || "The game beside the chat" }, label && /* @__PURE__ */ React2.createElement("p", { className: "mcp-chat-side-ed" }, label), /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-side-body" }, blocks.map((b, k) => /* @__PURE__ */ React2.createElement(Part2, { key: k, b }))));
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
          if (!p || T >= p.at + Math.max(0, p.n - 1) * p.word + tl.wordIn) return chatRich2(text);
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
    function ChatPlayback({ turns, time, autoplay = true, loop = false, speed = 1, pace, title, toolBy, mark, height = 290, width = 360, fill = false, composer = true, placeholder = "Reply", label, more = "Back to the start", pauseLabel = "Pause", playLabel = "Play", replayLabel = "Play again", className = "" }) {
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
      if (reduced) return /* @__PURE__ */ React2.createElement(ChatPicture, { turns, title, toolBy, mark, height, width, fill, composer, placeholder, label, more, className });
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
      const ctl = given ? null : /* @__PURE__ */ React2.createElement("button", { type: "button", className: "mcp-chat-pause", onClick: press, "aria-label": playing ? pauseLabel : done ? replayLabel : playLabel }, /* @__PURE__ */ React2.createElement(Icon2, { name: playing ? "pause" : "play", size: 16 }));
      return chatShell2({
        bodyRef: body,
        up,
        toStart,
        title,
        height,
        width,
        fill,
        label,
        more,
        className,
        extraClass: "is-playback",
        control: ctl,
        body: turns.map((t, i) => chatTurn2(t, i, { mark, toolBy, fx, next: turns[i + 1] })),
        comp: composer && /* @__PURE__ */ React2.createElement("div", { className: "mcp-chat-comp", "aria-hidden": "true" }, typed ? /* @__PURE__ */ React2.createElement("span", { className: "mcp-chat-typed" }, typed.text, /* @__PURE__ */ React2.createElement("span", { className: "mcp-chat-caret", style: { opacity: typed.caret ? 1 : 0 } })) : /* @__PURE__ */ React2.createElement("span", null, placeholder), /* @__PURE__ */ React2.createElement("i", { className: sent ? "is-sent" : void 0 }, /* @__PURE__ */ React2.createElement(Icon2, { name: "send", size: 16 })))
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
      return /* @__PURE__ */ React2.createElement("div", { className: "mcp-disc" }, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "mcp-disc-btn" + (pressed ? " is-pressed" : ""), "aria-expanded": open, "aria-controls": id, onClick: () => setOpen((o) => !o), ...handlers }, /* @__PURE__ */ React2.createElement("span", null, title), /* @__PURE__ */ React2.createElement(Icon2, { name: "down" })), /* @__PURE__ */ React2.createElement("div", { className: "mcp-disc-body" + (open ? " is-open" : ""), id }, /* @__PURE__ */ React2.createElement("div", null, typeof children === "string" ? /* @__PURE__ */ React2.createElement("p", null, children) : children)));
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
    const accLow2 = (x) => x.charAt(0).toLowerCase() + x.slice(1);
    const accWithWhere = (cs) => "with the " + accLow2(cs.truth[1]) + ", in the " + accLow2(cs.truth[2]) + ".";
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
    const cmPlay2 = ({ c, m }, live) => {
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
      const p = cmPlay2(s.play, s.live);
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
    CommonSession.read = (s) => cmPlay2(s.play, s.live);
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
      lines: cmPlay2(CM_SAMPLE_PLAY, false).lines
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
    function dlRecorder2(hero, hpMax, { threatMax = 12, magic = 0, name = hero } = {}) {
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
    function dlRecord2(hero, hpMax, steps, opts) {
      const rec = dlRecorder2(hero, hpMax, opts);
      steps.forEach(([k, ...a]) => rec.step(k, ...a));
      return rec.done();
    }
    const dlFigures2 = (rec, hpMax, threatMax = 12) => ["Threat " + rec.threat + "/" + threatMax, rec.rolls + (rec.rolls === 1 ? " roll" : " rolls"), ...rec.nat20 ? [rec.nat20 + " natural 20"] : [], "HP " + rec.hp + "/" + hpMax];
    const dlShareRow2 = ({ marks }) => {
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
    const DlDie = ({ r, size = 36, sel, behind = false, surface, even = false, num }) => r.lost ? /* @__PURE__ */ React2.createElement("svg", { className: "dl-cross", viewBox: "0 0 12 12", width: Math.round(size * 0.45), height: Math.round(size * 0.45), "aria-hidden": "true", focusable: "false" }, /* @__PURE__ */ React2.createElement("path", { d: "M2 2l8 8M10 2l-8 8" })) : r.use ? /* @__PURE__ */ React2.createElement(DelveUseDie2, { selected: sel, surface, size, won: !!r.won }) : /* @__PURE__ */ React2.createElement(DelveDie2, { even, num, kind: r.tier, value: r.kept, other: r.two ? r.other : void 0, behind, crit: r.crit, biggest: !!r.big && r.tier === "strong", fumble: r.fumble, selected: sel, surface, size });
    const DlDieBtn = ({ r, size, act, on, lit, even, num }) => r.lost ? /* @__PURE__ */ React2.createElement("span", { className: "dv2-lost", role: "img", "aria-label": dlSay(r), style: { width: size, height: Math.round(size * 40 / 36) } }, /* @__PURE__ */ React2.createElement(DlDie, { r, size })) : /* @__PURE__ */ React2.createElement("button", { type: "button", className: "dv2-dbtn", "aria-pressed": act === r.t, "aria-label": dlSay(r), "data-t": r.t, onClick: () => on.sel(r.t), onMouseEnter: () => on.hov(r.t), onMouseLeave: () => on.hov(null) }, /* @__PURE__ */ React2.createElement(DlDie, { r, size, even, num, sel: act === r.t || lit === r.t }));
    const dlWord = (m) => ({ live: "In progress", fallen: "Fallen", won: "Triumphed", overrun: "Overwhelmed" })[m.end];
    const dlTone = (m) => m.end === "won" ? "ok" : m.end === "live" ? "live" : "bad";
    const DelveResult = ({ s, m }) => {
      const line = m.end === "live" ? null : s.result;
      return /* @__PURE__ */ React2.createElement("div", { className: "dv7r-band" }, /* @__PURE__ */ React2.createElement("h2", { className: "dv7r-word is-" + dlTone(m) }, dlWord(m)), line && /* @__PURE__ */ React2.createElement("p", { className: "dv7r-line" }, line));
    };
    const DlFoeDie = ({ f, size = 34 }) => /* @__PURE__ */ React2.createElement(DelveFoeDie2, { value: f.roll, other: f.other != null ? f.other : void 0, hit: f.hit, surface: "popup", size });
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
    const DlMapMark = ({ m, r }) => r.lost ? /* @__PURE__ */ React2.createElement(DlDie, { r, size: 20 }) : m.mom[r.t] ? /* @__PURE__ */ React2.createElement(DlDie, { r, size: 20, even: true, num: DL_MAP_NUM }) : r.use ? /* @__PURE__ */ React2.createElement("svg", { className: "dvG-spark", viewBox: "0 0 10 10", "aria-hidden": "true", focusable: "false" }, /* @__PURE__ */ React2.createElement("path", { d: DL_SPARK })) : /* @__PURE__ */ React2.createElement(DelveDie2, { mini: true, kind: r.tier || "miss", size: 8 });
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
    const DelveSheetTabs = ({ groups, card, setCard }) => /* @__PURE__ */ React2.createElement("div", { className: "esx-cards dl-tabs", style: { "--dl-tabs": groups.length } }, groups.map((g) => /* @__PURE__ */ React2.createElement("button", { key: g.key, type: "button", className: "esx-card dl-tab" + (card === g.key ? " is-open" : ""), "aria-expanded": card === g.key, "aria-label": g.say ? g.head + ", " + g.say : g.head, onClick: () => setCard(card === g.key ? null : g.key) }, /* @__PURE__ */ React2.createElement(Icon2, { name: g.icon, size: 24 }), /* @__PURE__ */ React2.createElement("span", { className: "dl-tab-w" }, g.head))));
    const DelveSheetPanel = ({ groups, card }) => {
      const grp = groups.find((g) => g.key === card);
      return /* @__PURE__ */ React2.createElement(SheetFold, { open: !!grp }, grp && (grp.rows ? /* @__PURE__ */ React2.createElement("div", { key: grp.key, className: "dvp-rows dl-panel esx-in", role: "group", "aria-label": grp.head }, grp.rows.map((r) => /* @__PURE__ */ React2.createElement(DlTapRow, { key: r.key, ...r }))) : /* @__PURE__ */ React2.createElement("div", { key: grp.key, className: "dl-panel dl-cellpanel esx-in " + grp.cls, role: "group", "aria-label": grp.head }, /* @__PURE__ */ React2.createElement("div", { className: "dv7-cells" }, grp.cells), grp.after)));
    };
    const DelveSheetHead = ({ c, folded, fold }) => /* @__PURE__ */ React2.createElement("div", { className: "dl-head is-fold" }, /* @__PURE__ */ React2.createElement("div", { className: "dv7-grp is-hero" }, /* @__PURE__ */ React2.createElement("p", { className: "dv7-hero" }, /* @__PURE__ */ React2.createElement("b", null, c.name), /* @__PURE__ */ React2.createElement("span", null, c.cls))), /* @__PURE__ */ React2.createElement(DelveMeters, { c }), /* @__PURE__ */ React2.createElement("button", { type: "button", className: "dl-fold", "aria-expanded": !folded, "aria-controls": "dl-sheet-tabs", "aria-label": "Character sheet details", onClick: fold }, /* @__PURE__ */ React2.createElement(Icon2, { name: "next", size: 20 })));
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
    DelveSession.record = dlRecord2;
    DelveSession.recorder = dlRecorder2;
    DelveSession.figures = dlFigures2;
    DelveSession.shareRow = dlShareRow2;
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
    const DL_SAMPLE_REC = dlRecord2("Bryn the Fighter", 24, DL_SAMPLE_STEPS, { name: "delve" });
    DelveSession.sample = {
      kind: "delve",
      gid: "delve",
      game: "Delve",
      art: "delve",
      result: "Elsie rescued",
      date: "Monday 5 October",
      figures: dlFigures2(DL_SAMPLE_REC, 24),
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
      shareLines: ["The Goblin Warren", "Bryn the Fighter · ✅ Elsie rescued · " + DL_SAMPLE_REC.rolls + " rolls", dlShareRow2(DL_SAMPLE_REC)]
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
    const SLV_WRECKS2 = [["A5", "B5", "C5", "D5"], ["E3", "F3", "G3"], ["F6", "G6", "H6"], ["G8", "H8"], ["C1", "C2"]];
    const SLV_SHOWN = { row: [3, 5, 6, 7], col: ["C", "E", "F", "H"] };
    const SLV_DIVES2 = 20;
    const SLV_TOOLS = { sonar: "Sonar", detector: "Metal detector", net: "Dragnet" };
    const SLV_ALL2 = Object.keys(SLV_TOOLS);
    const slvColOf = (sq) => SLV_COLS.indexOf(sq[0]);
    const slvRowOf = (sq) => +sq.slice(1) - 1;
    const slvAt = (c, r) => SLV_COLS[c] + (r + 1);
    const slvWreckOf = (sq) => SLV_WRECKS2.findIndex((w) => w.includes(sq));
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
        if (SLV_WRECKS2[w].every((s) => hit.has(s)) && !raised.has(w)) {
          raised.add(w);
          return SLV_WRECKS2[w].length;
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
      const state = raised.size === 5 ? "won" : dives >= SLV_DIVES2 ? "lost" : "live";
      if (state === "lost") SLV_WRECKS2.forEach((w) => lines.push(["Wreck", "The wreck of " + w.length + ": " + w[0] + " to " + w[w.length - 1]]));
      return { state, dives, hit, raised, miss, tools, lines, marks, sweep: tools.sonar ? tools.sonar.line : null };
    };
    const slvShareLinesOf2 = (p) => {
      const wrecks = p.raised.size === 5 ? "all 5 wrecks" : p.raised.size + " of 5 wrecks";
      const rows = [];
      for (let i = 0; i < p.marks.length; i += 10) rows.push(p.marks.slice(i, i + 10).join(" "));
      return ["Salvage No. 21 · " + wrecks + " · " + p.dives + " of " + SLV_DIVES2 + " dives", "", ...rows];
    };
    const SLV_RESULT2 = { won: { tone: "ok", word: "Completed" }, lost: { tone: "bad", word: "Failed" }, live: { tone: "live", word: "In progress" } };
    const slvGc = (i) => i + 2;
    const slvGr = (i) => i + 3;
    const cell = (s) => ({ gridColumn: slvGc(slvColOf(s)), gridRow: slvGr(slvRowOf(s)) });
    const SalvageClue = ({ v, swept, style }) => v === void 0 ? null : /* @__PURE__ */ React2.createElement("span", { className: "slv-chip" + (swept ? " is-swept" : ""), style, "aria-hidden": "true" }, v);
    const SalvageSea = ({ p }) => {
      const sw = p.sweep;
      const isSw = (axis, name) => !!sw && sw.axis === axis && sw.name === name;
      const clue = (axis, name) => slvIsShown({ axis, name }) || isSw(axis, name) ? slvLineCount({ axis, name }) : void 0;
      const dots = [...p.hit];
      return /* @__PURE__ */ React2.createElement("div", { className: "slv-sea", role: "img", "aria-label": "The sea: " + p.raised.size + " of 5 wrecks raised, " + p.dives + " of " + SLV_DIVES2 + " dives" }, SLV_COLS.split("").map((c, i) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: c }, /* @__PURE__ */ React2.createElement(SalvageClue, { v: clue("col", c), swept: isSw("col", c), style: { gridColumn: slvGc(i), gridRow: 1 } }), /* @__PURE__ */ React2.createElement("span", { className: "slv-ml", style: { gridColumn: slvGc(i), gridRow: 2 }, "aria-hidden": "true" }, c))), SLV_N8.map((r) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: r }, /* @__PURE__ */ React2.createElement("span", { className: "slv-ml", style: { gridColumn: 1, gridRow: slvGr(r - 1) }, "aria-hidden": "true" }, r), /* @__PURE__ */ React2.createElement(SalvageClue, { v: clue("row", r), swept: isSw("row", r), style: { gridColumn: 10, gridRow: slvGr(r - 1) } }))), SLV_COLS.split("").flatMap((c, i) => SLV_N8.map((r) => /* @__PURE__ */ React2.createElement("span", { key: c + r, className: "slv-sq", style: { gridColumn: slvGc(i), gridRow: slvGr(r - 1) } }))), SLV_ALL2.filter((k) => p.tools[k]).flatMap((k) => p.tools[k].squares.map((s) => /* @__PURE__ */ React2.createElement("i", { key: k + s, className: "slv-cv t-" + k, style: cell(s) }))), p.miss.map((s) => /* @__PURE__ */ React2.createElement("span", { key: s, className: "slv-mk", style: cell(s) }, /* @__PURE__ */ React2.createElement("i", { className: "slv-dot is-miss" }))), dots.map((s) => /* @__PURE__ */ React2.createElement("span", { key: s, className: "slv-mk is-hit", style: cell(s) }, /* @__PURE__ */ React2.createElement("i", { className: "slv-dot is-hit" + (p.state === "lost" && !p.raised.has(slvWreckOf(s)) ? " is-lost" : "") }))), SLV_WRECKS2.map((w, i) => {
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
    const SalvageHaul = ({ p }) => /* @__PURE__ */ React2.createElement("div", { className: "slv-haul" }, /* @__PURE__ */ React2.createElement(CountFigure, { n: p.dives, of: SLV_DIVES2, cap: "dives" }), /* @__PURE__ */ React2.createElement(CountFigure, { n: p.raised.size, of: 5, cap: "wrecks" }));
    const SLV_ST = { fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "square", strokeLinejoin: "miter" };
    const ICON = {
      sonar: /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("circle", { cx: "5", cy: "12", r: "1.6", fill: "currentColor" }), /* @__PURE__ */ React2.createElement("path", { d: "M9 8.5a5 5 0 0 1 0 7M12.5 5.5a9.5 9.5 0 0 1 0 13M16 3a13 13 0 0 1 0 18" })),
      detector: /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("path", { d: "M5 3l7 12" }), /* @__PURE__ */ React2.createElement("ellipse", { cx: "15", cy: "18", rx: "6", ry: "3" })),
      net: /* @__PURE__ */ React2.createElement("path", { d: "M3 4h18l-3 16H6z M8 4l1.5 16 M16 4l-1.5 16 M4 10h16 M5 15h14" })
    };
    const slvToolIcon = (k, size) => /* @__PURE__ */ React2.createElement("svg", { viewBox: "0 0 24 24", width: size, height: size, "aria-hidden": "true", ...SLV_ST }, ICON[k]);
    const SalvageKit = ({ p }) => /* @__PURE__ */ React2.createElement("ul", { className: "slv-kit" }, SLV_ALL2.map((k) => {
      const u = !!p.tools[k];
      return /* @__PURE__ */ React2.createElement("li", { key: k, className: "slv-tool t-" + k + (u ? " is-used" : "") }, /* @__PURE__ */ React2.createElement("span", { className: "slv-bx" }, slvToolIcon(k, 22)), /* @__PURE__ */ React2.createElement("span", { className: "slv-nm" }, SLV_TOOLS[k], /* @__PURE__ */ React2.createElement("span", { className: "slv-sr" }, u ? ", used" : ", not used")));
    }));
    const SalvageSession = ({ s, play }) => {
      if (!play) return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(SessionResult, { s }), s.lines.length > 0 && /* @__PURE__ */ React2.createElement(SessionMoves, { s }));
      return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(SessionCard, { r: SLV_RESULT2[play.state], className: "slv-card", board: /* @__PURE__ */ React2.createElement(SalvageSea, { p: play }), rows: [["Haul", /* @__PURE__ */ React2.createElement(SalvageHaul, { p: play })], ["Kit", /* @__PURE__ */ React2.createElement(SalvageKit, { p: play })]] }), /* @__PURE__ */ React2.createElement(SessionMoves, { s }));
    };
    SalvageSession.read = (src) => slvRunPlay(Array.isArray(src) ? src : src.moves);
    SalvageSession.rules = { wrecks: SLV_WRECKS2, dives: SLV_DIVES2, tools: SLV_ALL2 };
    SalvageSession.result = SLV_RESULT2;
    SalvageSession.shareLines = slvShareLinesOf2;
    SalvageSession.toolIcon = (k) => slvToolIcon(k);
    const slvDive2 = (s) => s.split(" ").map((d) => ({ dive: d }));
    const SLV_SAMPLE_MOVES = [
      { sonar: { axis: "col", name: "G" } },
      ...slvDive2("A5 B5 C5 D5"),
      { detector: "F4" },
      ...slvDive2("D3 E3 F3 G3"),
      { net: { axis: "row", name: 6, from: "left" } },
      ...slvDive2("G6 H6 G7 G8 H8"),
      ...slvDive2("C3 C2 C1")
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
      shareLines: slvShareLinesOf2(slvSamplePlay),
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
    function Card({ title, action, children, className = "", style, href, onClick, label, chevron = true }) {
      const { pressed, handlers } = usePress();
      const live = !!(href || onClick);
      if (!live) {
        const head = action ? /* @__PURE__ */ React2.createElement("div", { className: "mcp-card-head" }, title ? /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title) : /* @__PURE__ */ React2.createElement("span", null), action) : title && /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title);
        return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-card " + className).trim(), style }, head, children);
      }
      const cls = ("mcp-card is-link" + (chevron ? "" : " no-go") + (pressed ? " is-pressed" : "") + " " + className).trim();
      const inner = /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("span", { className: "mcp-card-body" }, title && /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title), children), chevron && /* @__PURE__ */ React2.createElement(Icon2, { name: "next", size: 20, className: "mcp-card-go" }));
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
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-crow" + (kind === "chat" ? " is-chat" : kind === "tiles" ? " is-tiles" : "") + " " + className).trim() }, /* @__PURE__ */ React2.createElement("div", { className: "mcp-crow-head" }, /* @__PURE__ */ React2.createElement(T, { className: "mcp-t-sec mcp-crow-title" }, title), at.over && /* @__PURE__ */ React2.createElement("div", { className: "mcp-crow-nav" }, /* @__PURE__ */ React2.createElement("button", { ref: prev, type: "button", className: "mcp-crow-btn", "aria-label": "Previous, " + name, "aria-disabled": at.start || void 0, style: at.start ? { opacity: 0.3, cursor: "default" } : null, onClick: () => move(-1) }, /* @__PURE__ */ React2.createElement(Icon2, { name: "next", style: { transform: "rotate(180deg)" } })), /* @__PURE__ */ React2.createElement("button", { ref: next, type: "button", className: "mcp-crow-btn", "aria-label": "Next, " + name, "aria-disabled": at.end || void 0, style: at.end ? { opacity: 0.3, cursor: "default" } : null, onClick: () => move(1) }, /* @__PURE__ */ React2.createElement(Icon2, { name: "next" }))), sub && /* @__PURE__ */ React2.createElement("p", { className: "mcp-crow-sub" }, sub)), /* @__PURE__ */ React2.createElement("div", { ref, className: "mcp-crow-track", role: "region", "aria-label": name, tabIndex: 0, style: { "--n": n } }, children));
    }
    function FormCard({ title, children, className = "", style }) {
      return /* @__PURE__ */ React2.createElement("div", { className: ("mcp-panel " + className).trim(), style }, /* @__PURE__ */ React2.createElement("svg", { className: "mcp-deco", viewBox: "0 0 120 76", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("rect", { x: "84", y: "0", width: "36", height: "44", fill: "#328A88" }), /* @__PURE__ */ React2.createElement("rect", { x: "56", y: "0", width: "28", height: "28", fill: "#EDE8DF" }), /* @__PURE__ */ React2.createElement("circle", { cx: "102", cy: "58", r: "12", fill: "#E5A63B" })), /* @__PURE__ */ React2.createElement("div", { className: "mcp-panel-in" }, title && /* @__PURE__ */ React2.createElement("h3", { className: "mcp-t-card" }, title), children));
    }
    function gameMark({ soon, pass, onPass, first }) {
      if (soon) return /* @__PURE__ */ React2.createElement("span", { className: "mcp-passmark is-soon" }, "Coming soon");
      if (pass) return onPass ? /* @__PURE__ */ React2.createElement("button", { type: "button", className: "mcp-passmark is-link", onClick: (e) => {
        e.stopPropagation();
        onPass(e);
      } }, /* @__PURE__ */ React2.createElement(Icon2, { name: "lock", size: 14 }), "Pass") : /* @__PURE__ */ React2.createElement("span", { className: "mcp-passmark" }, /* @__PURE__ */ React2.createElement(Icon2, { name: "lock", size: 14 }), "Pass");
      if (first) return /* @__PURE__ */ React2.createElement("span", { className: "mcp-passmark" }, /* @__PURE__ */ React2.createElement(Icon2, { name: "lock", size: 14 }), "First free");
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
      const go = live ? /* @__PURE__ */ React2.createElement(Icon2, { name: "next", size: 20, className: "mcp-row-go" }) : /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-go", "aria-hidden": "true" });
      const leadEl = hasLead && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-lead", "aria-hidden": "true" }, lead);
      const endEl = end != null && !sub && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-end" }, end);
      const icon = tone === "ok" ? "check" : tone === "bad" ? "error" : null;
      const gameEl = gameOn && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-game", ref: gRef }, " · " + game);
      const inner = slots ? /* @__PURE__ */ React2.createElement(React2.Fragment, null, leadEl, !sub && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-head" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-title", ref: tRef }, tText ? /* @__PURE__ */ React2.createElement("span", { ref: nRef }) : title, gameEl)), result != null && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-st is-" + tone }, icon && /* @__PURE__ */ React2.createElement(Icon2, { name: icon, size: 16 }), /* @__PURE__ */ React2.createElement("span", { ref: sRef }, rF ? null : result)), when != null && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-when", ref: wRef }, wF ? null : when), rep && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-note" }, "Replay"), go) : /* @__PURE__ */ React2.createElement(React2.Fragment, null, leadEl, /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-body" }, /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-title" }, title), meta && /* @__PURE__ */ React2.createElement("span", { className: "mcp-row-meta" }, meta)), endEl, go);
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
      } }, it.icon && /* @__PURE__ */ React2.createElement(Icon2, { name: it.icon }), it.label))));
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
    const ns = window.MCPGameStoreDesignSystem_ef1abd = window.MCPGameStoreDesignSystem_ef1abd || {};
    ns.__errors = ns.__errors || [];
    ns.Button = Button;
    ns.ButtonPair = ButtonPair;
    ns.TextLink = TextLink;
    ns.ChoiceButtons = ChoiceButtons2;
    ns.ClueCards = ClueCards2;
    ns.ConfirmCard = ConfirmCard2;
    ns.EntityCards = EntityCards2;
    ns.FactRows = FactRows2;
    ns.MenuRows = MenuRows2;
    ns.NavButtons = NavButtons2;
    ns.Picture = Picture2;
    ns.PlayCard = PlayCard2;
    ns.ResultCard = ResultCard2;
    ns.RollLine = RollLine2;
    ns.StatRow = StatRow2;
    ns.StatusTag = StatusTag2;
    ns.TileGrid = TileGrid2;
    ns.Track = Track2;
    ns.WordBoard = WordBoard2;
    ns.DelveDie = DelveDie2;
    ns.DelveUseDie = DelveUseDie2;
    ns.DelveFoeDie = DelveFoeDie2;
    ns.Loader = Loader;
    ns.ProgressBar = ProgressBar;
    ns.StatusMessage = StatusMessage;
    ns.TIME_CHIPS = TIME_CHIPS;
    ns.Tag = Tag;
    ns.Checkbox = Checkbox;
    ns.TextField = TextField;
    ns.SearchField = SearchField;
    ns.ToolCall = ToolCall2;
    ns.ChatPicture = ChatPicture;
    ns.ChatSide = ChatSide2;
    ns.Cover = Cover;
    ns.GameArt = GameArt;
    ns.ICON_NAMES = ICON_NAMES;
    ns.Icon = Icon2;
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
  })(React);
  const KIT_ICONS = {
    check: '<polyline points="20 6 9 17 4 12"></polyline>',
    x: '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',
    "chevron-down": '<polyline points="6 9 12 15 18 9"></polyline>',
    link: '<path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"></path><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"></path>',
    settings: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>',
    list: '<line x1="9" y1="6" x2="20" y2="6"></line><line x1="9" y1="12" x2="20" y2="12"></line><line x1="9" y1="18" x2="20" y2="18"></line><circle cx="4.5" cy="6" r="1.2" fill="currentColor" stroke="none"></circle><circle cx="4.5" cy="12" r="1.2" fill="currentColor" stroke="none"></circle><circle cx="4.5" cy="18" r="1.2" fill="currentColor" stroke="none"></circle>'
  };
  const Icon$1 = ({ name, size = 20, color = "currentColor", style = {}, strokeWidth = 1.5 }) => {
    return /* @__PURE__ */ React$1.createElement(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        style: { display: "block", ...style },
        "aria-hidden": "true",
        dangerouslySetInnerHTML: { __html: KIT_ICONS[name] || "" }
      }
    );
  };
  const kitCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        return ok;
      } catch (e2) {
        return false;
      }
    }
  };
  const kitScrollLocks = /* @__PURE__ */ new Map();
  const kitLockScroll = () => {
    const scroller = document.querySelector(".kit-phone-screen") || document.scrollingElement || document.documentElement;
    const held = kitScrollLocks.get(scroller) || { count: 0, prevOverflow: scroller.style.overflow };
    held.count += 1;
    kitScrollLocks.set(scroller, held);
    scroller.style.overflow = "hidden";
    return () => {
      held.count -= 1;
      if (held.count > 0) return;
      scroller.style.overflow = held.prevOverflow;
      kitScrollLocks.delete(scroller);
    };
  };
  const DS = window.MCPGameStoreDesignSystem_ef1abd;
  const { record: dlRecord, recorder: dlRecorder, figures: dlFigures, shareRow: dlShareRow } = DS.DelveSession;
  const GsCtx = React$1.createContext(null);
  const useGs = () => React$1.useContext(GsCtx);
  const GS = {
    today: "Tuesday 6 October",
    link: "https://play.afterpixels.com",
    tax: "Prices include tax",
    // no full stop where it stands alone (the user, 2026-11-18); Plans adds one because it runs into the purchase sentence.
    taxShort: "includes tax",
    purchase: "Purchases only ever happen on this site; your AI will never ask you to pay.",
    works: "ChatGPT · Claude · Muse · Grok · Gemini · and more"
  };
  const GS_SVG = (body) => '<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">' + body + "</svg>";
  const GS_ART = {
    delve: { ground: "wine", extend: "bottom", svg: GS_SVG('<rect width="160" height="120" fill="#421A28"/><rect x="50" y="40" width="60" height="80" fill="#A390B2"/><circle cx="80" cy="40" r="30" fill="#A390B2"/><rect x="64" y="52" width="32" height="68" fill="#1D1B3A"/><circle cx="80" cy="52" r="16" fill="#1D1B3A"/><rect x="64" y="88" width="32" height="8" fill="#E5A63B"/><rect x="68" y="100" width="24" height="8" fill="#E5A63B"/><rect x="72" y="112" width="16" height="8" fill="#E5A63B"/><rect x="29" y="46" width="6" height="30" fill="#F2EBE0"/><circle cx="32" cy="38" r="8" fill="#D66847"/><rect x="125" y="46" width="6" height="30" fill="#F2EBE0"/><circle cx="128" cy="38" r="8" fill="#D66847"/>') },
    escape: { ground: "indigo", extend: "bottom", svg: GS_SVG('<rect width="160" height="120" fill="#1D1B3A"/><rect x="60" y="26" width="44" height="94" fill="#328A88"/><circle cx="94" cy="76" r="5" fill="#E5A63B"/><rect x="22" y="22" width="16" height="16" fill="#F2EBE0"/>') },
    murder: { ground: "wine", extend: "centre", svg: GS_SVG('<rect width="160" height="120" fill="#421A28"/><circle cx="72" cy="60" r="30" fill="none" stroke="#D66847" stroke-width="12"/><rect x="114" y="24" width="10" height="72" fill="#F2EBE0"/><rect x="114" y="24" width="10" height="20" fill="#E5A63B"/>') },
    // Daily Groups: four rows of four, one colour a group, as a solved board.
    groups: { ground: "indigo", extend: "centre", svg: GS_SVG('<rect width="160" height="120" fill="#1D1B3A"/>' + ["#E5A63B", "#328A88", "#D66847", "#A390B2"].map((c, r) => [0, 1, 2, 3].map((k) => '<rect x="' + (31 + k * 26) + '" y="' + (11 + r * 26) + '" width="20" height="20" fill="' + c + '"/>').join("")).join("")) },
    word: { ground: "forest", extend: "centre", svg: '<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice"><rect width="160" height="120" fill="#163328"/><rect x="24" y="44" width="32" height="32" fill="#4CC38A"/><rect x="64" y="44" width="32" height="32" fill="#E5A63B"/><rect class="wd-cover-miss" x="104" y="44" width="32" height="32" fill="#918B80" stroke="#918B80"/></svg>' },
    derelict: { ground: "indigo", extend: "centre", svg: GS_SVG('<rect width="160" height="120" fill="#1D1B3A"/><circle cx="100" cy="56" r="32" fill="none" stroke="#A390B2" stroke-width="10"/><rect x="28" y="74" width="20" height="20" fill="#D66847"/><circle cx="40" cy="30" r="4" fill="#F2EBE0"/>') },
    barrow: { ground: "wine", extend: "bottom", svg: GS_SVG('<rect width="160" height="120" fill="#421A28"/><path d="M20 120L56 52L92 120Z" fill="#E5A63B"/><path d="M68 120L104 64L140 120Z" fill="#328A88"/><rect x="100" y="20" width="16" height="16" fill="#F2EBE0"/>') },
    casebook: { ground: "indigo", extend: "bottom", svg: GS_SVG('<rect width="160" height="120" fill="#1D1B3A"/><rect x="30" y="40" width="18" height="80" fill="#D66847"/><rect x="62" y="28" width="18" height="92" fill="#A390B2"/><rect x="94" y="46" width="18" height="74" fill="#F2EBE0"/><circle cx="128" cy="26" r="12" fill="#E5A63B"/>') },
    hunter: { ground: "forest", extend: "bottom", svg: GS_SVG('<rect width="160" height="120" fill="#163328"/><circle cx="52" cy="74" r="26" fill="#E5A63B"/><path d="M40 120L88 50L136 120Z" fill="#A390B2"/><rect x="22" y="104" width="14" height="14" fill="#328A88"/><rect x="128" y="20" width="10" height="10" fill="#F2EBE0"/>') }
  };
  const GS_NAME = { casebook: "Casebook", hunter: "36,000 Summers Ago" };
  const GS_GAMES = {
    word: { real: true, access: "daily", name: "Guess", category: "PUZZLE", art: "word", route: "word", ed: ["word", "words"], daily: true, once: true, blurb: "One hidden word a day: find it in six guesses.", tags: ["Daily"], size: "tiny" },
    groups: { real: false, access: "pass", name: "Daily Groups", category: "PUZZLE", art: "groups", route: "groups", ed: ["puzzle", "puzzles"], edLink: "See all groups", edAll: "All groups", daily: true, once: true, blurb: "Sixteen words hide four groups of four.", tags: ["Daily", "10 min"] },
    mystery: { real: true, access: "daily", name: "Accuse", category: "PUZZLE", art: "murder", route: "mystery", ed: ["case", "cases"], daily: true, once: true, blurb: "Four suspects, four weapons, four places. Who do you accuse?", tags: ["Daily"], size: "tiny" },
    escape: { real: true, access: "first", soon: true, name: "Escape", category: "PUZZLE", art: "escape", route: "escape", ed: ["room", "rooms"], blurb: "The door’s locked and you’re on the wrong side of it.", tags: ["Weekly"], size: "small" },
    // Casebook is episodic: cases are its editions, with no schedule.
    casebook: { real: false, access: "pass", name: GS_NAME.casebook, category: "MYSTERY", art: "casebook", route: "casebook", ed: ["case", "cases"], once: true, blurb: "Ask the question they haven’t prepared for.", tags: ["25–40 min"] },
    delve: { real: true, access: "first", name: "Delve", category: "ADVENTURE", art: "delve", route: "delve", ed: ["run", "runs"], blurb: "A new world every week: fight room by room to the villain at its heart.", tags: ["Weekly"], size: "small" },
    // Chapters are its editions; a free player gets chapter 1. Sample content.
    barrow: { real: false, access: "first", name: "The Barrow of Hollowmere", category: "ADVENTURE", art: "barrow", route: "barrow", ed: ["chapter", "chapters"], edLink: "All chapters", edAll: "All chapters", blurb: "Bring the lost bell home from the barrow. Your hero carries on.", tags: ["Several sessions"] },
    hunter: { real: false, access: "pass", name: GS_NAME.hunter, category: "LEARNING", art: "hunter", route: "hunter", ed: ["summer", "summers"], blurb: "Grey dawn below Chauvet cave. Go where you like.", tags: ["2 hours"] }
  };
  const gsAccess = (g) => {
    g.free = g.access === "daily";
    g.first = g.access === "first";
    g.tags = [{ daily: "FREE", first: "FIRST", pass: "PASS" }[g.access], ...g.tags.filter((t) => !["FREE", "FIRST", "PASS"].includes(t)), ...g.size ? [DS.TIME_CHIPS[g.size]] : []];
    return g;
  };
  Object.values(GS_GAMES).forEach(gsAccess);
  const GS_GAME_ORDER = ["word", "groups", "mystery", "escape", "casebook", "delve", "barrow", "hunter"];
  const gsRhythm = (k) => {
    const t = GS_GAMES[k].tags;
    return t.includes("Daily") ? "daily" : t.includes("Weekly") ? "weekly" : null;
  };
  const GS_RHYTHMS = [["daily", "Daily"], ["weekly", "Weekly"]];
  const gsStartsOver = (k) => !!k && !!GS_GAMES[k] && !gsRhythm(k) && !GS_GAMES[k].once;
  const GS_ONCE_LINE = "You’ve played this one. It can’t be played again.";
  const gsGameOfRoute = (route) => GS_GAME_ORDER.find((k) => GS_GAMES[k].route === route) || null;
  const GS_TODAY_PLAYED = {
    out: {},
    free: { word: "word-today", mystery: "mystery-today" },
    pass: { word: "word-today", groups: "groups-today", mystery: "mystery-today", escape: "escape-week" }
  };
  const gsFresh = (gs) => {
    gs = gs || window.gsApi;
    return !!(gs && gs.user && gs.user.fresh);
  };
  const GS_ENDED_SAMPLE = new Date(2026, 8, 18);
  const gsEndedOn = (gs) => {
    gs = gs || window.gsApi;
    return gs && gs.sub && gs.sub.endedOn ? new Date(gs.sub.endedOn) : GS_ENDED_SAMPLE;
  };
  const gsNorm = (s) => (s || "").toLowerCase().replace(/(\d),(?=\d)/g, "$1").replace(/[’'‘]/g, "").trim();
  const GS_SOON = [
    { name: "Derelict", art: "derelict", line: "The same game, in science fiction" },
    { name: GS_GAMES.barrow.name, art: "barrow", line: GS_GAMES.barrow.blurb, label: "CHAPTER 3", play: "Play chapter 1", route: "barrow" }
  ];
  const GS_LINK_ID = { word: "guess", mystery: "accuse" };
  const gsLink = (gid) => "https://afterpixels.com/" + (["word", "mystery", "casebook", "escape", "delve", "barrow"].includes(gid) ? "discover/" : "") + (GS_LINK_ID[gid] || GS_GAMES[gid].route);
  const GS_BARROW_CREDIT = "Rules material from the System Reference Document 5.2.1 by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd, licensed under the Creative Commons Attribution 4.0 International License (https://creativecommons.org/licenses/by/4.0/legalcode).";
  const GS_ORD = ["first", "second", "third", "fourth", "fifth", "sixth"];
  const gsJoin = (xs) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1];
  const gsGuessParts = (word, answer) => {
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
    if (marks.every((m) => m === "hit")) return ["Every letter is in place"];
    const name = (ch, i) => w.filter((x) => x === ch).length > 1 ? "the " + GS_ORD[w.slice(0, i + 1).filter((x) => x === ch).length - 1] + " " + ch : ch;
    const say = (kind, tail) => {
      const n = w.map((ch, i) => marks[i] === kind ? name(ch, i) : null).filter(Boolean);
      if (!n.length) return null;
      const t = gsJoin(n) + (n.length === 1 ? " is " : " are ") + tail;
      return t.charAt(0).toUpperCase() + t.slice(1);
    };
    return [say("hit", "in place"), say("near", "in the word"), say("miss", "not in the word")].filter(Boolean);
  };
  const gsWordLines = (answer, seq) => {
    let n = 0;
    return seq.map((x) => typeof x === "string" ? ["Guess " + (n += 1), x, ...gsGuessParts(x, answer)] : x);
  };
  const gsEsLines = (steps) => {
    let n = 0;
    return steps.map((x) => x[0] === "Hint" || x[0] === "Item" ? x : ["Move " + (n += 1), ...x]);
  };
  const gsEsHint = (lock, rung, text) => ["Hint", "The " + lock, "Hint " + rung + " of 3", text];
  const GS_ES_WORDS4 = ["GEAR", "TIME", "HAND", "BELL", "HOUR", "SAND", "WIND", "DUST"];
  const GS_ES_DIG4 = ["1234", "1479", "9147", "4719", "7149", "1947", "4179", "9741", "7491", "1974", "4197", "9471", "7194", "1497", "4917", "9174", "7941", "4971"];
  const GS_ES_WORDS5 = ["TRAIN", "STEAM", "TRACK", "PLATE"];
  const GS_ES_DIG3 = ["123", "482", "907", "256"];
  const GS_DV_TURNCOAT = "As the sentries come at you, a scrawny goblin chained to the wall behind them wrenches at his rusted staple, his back striped from the whip. It gives, and he scrambles free and turns on his masters with murder in his eyes.";
  const GS_DV_WON_STEPS = [
    ["chk", "Wisdom", "Search the lock-keeper's niche", "Perception", 17, 15],
    ["room", "the chime run"],
    ["chk", "Strength", null, null, 1, 10, { harm: 2 }],
    ["chk", "Strength", null, null, 16, 18],
    ["chk", "Dexterity", "Gather up the fallen bones", null, 11, 15, { harm: 1 }],
    ["room", "the warren"],
    ["raw", ["Turn", "The turncoat joins", GS_DV_TURNCOAT]],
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
    ["room", "the shrine cavern"]
  ];
  const GS_DV_WON_END = [
    ["atk", 19, { faces: [3], foe: { roll: 5, faces: [1] } }],
    ["use", "Ability", "shield bash", { dmg: 8, foe: { roll: 7, faces: [1] } }],
    ["weak", "A flask of lamp oil", 8],
    ["atk", 17, { faces: [3], foe: { roll: 7, faces: [1] } }],
    ["atk", 14, { faces: [4], foe: { roll: 7, faces: [1] } }],
    ["atk", 15, { faces: [2], foe: { roll: 7, faces: [1] } }],
    ["atk", 15, { faces: [1] }]
  ];
  const GS_DV_WON_BY_USE_END = [
    ["atk", 19, { faces: [3], foe: { roll: 5, faces: [1] } }],
    ["weak", "A flask of lamp oil", 8],
    ["atk", 17, { faces: [3], foe: { roll: 7, faces: [1] } }],
    ["atk", 14, { faces: [3], foe: { roll: 7, faces: [1] } }],
    ["atk", 15, { faces: [3], foe: { roll: 7, faces: [1] } }],
    ["atk", 15, { faces: [2], foe: { roll: 7, faces: [1] } }],
    ["use", "Ability", "shield bash", { dmg: 8 }]
  ];
  const GS_DV_WON = dlRecord("Bryn the Fighter", 24, [...GS_DV_WON_STEPS, ...GS_DV_WON_END], { name: "delve" });
  const GS_DV_WON_BY_USE = dlRecord("Bryn the Fighter", 24, [...GS_DV_WON_STEPS, ...GS_DV_WON_BY_USE_END], { name: "delve-won-by-use" });
  const GS_DV_LIVE = dlRecord("Wren the Rogue", 22, [
    ["room", "the chime run"],
    ["chk", "Dexterity", null, null, 3, 18, { harm: 1 }],
    ["chk", "Dexterity", null, null, 13, 18, { harm: 1 }],
    ["room", "the warren"],
    ["raw", ["Gear", "Took a pepper pouch"]],
    ["raw", ["Turn", "The turncoat joins", GS_DV_TURNCOAT]],
    ["atk", 14, { faces: [2], foe: { roll: 3, faces: [1] } }],
    ["atk", 14, { faces: [3] }],
    ["chk", "Dexterity", "Search the sentries", null, 12, 15],
    ["chk", "Intelligence", "Study the wall scratchings", null, 19, 18],
    ["chk", "Dexterity", "Climb to the skeleton on the high ledge", null, 20, 18],
    ["room", "Snaggle's den"],
    ["atk", 14, { faces: [2], foe: { roll: 9, faces: [1] } }],
    ["atk", 18, { faces: [3], foe: { roll: 4, faces: [1] } }]
  ], { name: "delve-live" });
  const GS_DV_ENDINGS = ["Elsie rescued", "Too late: the chant was completed", "Fell in the warren"];
  const GS_ES1 = {
    bench: "A workbench scattered with tools. On a tray sits a train of four brass gears with 20, 9, 3 and 11 teeth. The crank turns the 20-tooth gear, which turns the 9, which turns the 3, which turns the 11. The tray reads “One tooth, one letter.” Below it, a drawer with a four-letter lock.",
    clock: "A tall case clock, stopped, its hands stiff. There is a winding hole in its face.",
    cabinet: "A glass cabinet with a four-digit lock. Through the glass, four pocket watches hang on tagged chains: Thursday’s shows nine o’clock, Monday’s seven, Wednesday’s one, Tuesday’s four. A brass plate on the frame: “My code is my watches’ hours, Monday to Thursday.”",
    portrait: "A girl of about ten, reaching up to a tall clock, a locket at her throat lost in the gloom. Beneath, in Ezra’s hand: “Ada.”",
    fire: "Cold ashes in an iron grate. The panelling beside it is carved with tiny gears, too shadowed to make out.",
    door: "A narrow oak door, hidden in the panelling until now, with a four-letter lock.",
    drawer: "Inside the drawer lies a small brass key, its bow shaped like a clock face.",
    diary: "Among the pocket watches lies a page torn from Ezra’s diary: “Ada went to live with her mother across the sea. Her train left at four o’clock. I said goodbye to her on the platform a quarter of an hour before it went, and stood there alone until it had gone. I stopped every clock in the house that day. Set the case clock to the moment I said goodbye, and this room will show you where I am.”",
    clockWound: "A tall case clock, wound but silent. Its hands now turn freely: the hour hand to any hour, the minute hand to the hour, quarter past, half past or quarter to.",
    hands: "The hands click home at a quarter to four, and the case clock begins to tick. The cloud outside breaks."
  };
  const GS_ES1_LINES = gsEsLines([
    ["Examined the workbench", GS_ES1.bench],
    ["Tried GEAR on the workbench drawer", "Wrong"],
    gsEsHint("workbench drawer", 1, "Count the gears’ teeth, and read each count as a letter."),
    ["Tried TICK on the workbench drawer", GS_ES1.drawer],
    ["Item", "Picked up the brass winding key", "A small brass key, its bow shaped like a clock face."],
    ["Examined the case clock", GS_ES1.clock],
    ["Used the brass winding key on the case clock", "Used up", GS_ES1.clockWound],
    ["Examined the glass cabinet", GS_ES1.cabinet],
    ["Tried 1479 on the cabinet lock", "Wrong"],
    ["Tried 7419 on the cabinet lock", GS_ES1.diary],
    ["Set the clock hands: Hour hand 3, Minute hand 45", GS_ES1.hands],
    ["Examined the portrait", GS_ES1.portrait],
    ["Examined the fireplace", GS_ES1.fire],
    ["Examined the oak door", GS_ES1.door],
    ["Tried TOCK on the oak door lock", "Out"]
  ]);
  const GS_CB_REC = [
    { c: "F", act: "Search", what: "Searched the hotel bar", out: "Found the bar ledger" },
    { c: "F", act: "Search", what: "Searched the harbour noticeboard", out: "Found the ferry notice" },
    { c: "F", act: "Search", what: "Searched the lighthouse stairs", out: "Found a green silk scarf, Pike’s broken watch" },
    { c: "F", act: "Search", what: "Searched Pike’s office", out: "Found a letter of dismissal, a partnership deed, Pike’s will" },
    { c: "Q", act: "Question", what: "Asked Maeve Doyle about Tobias Pike" },
    { c: "B", act: "Show evidence", what: "Showed the bar ledger to Maeve Doyle", out: "Lie exposed" },
    { c: "B", act: "Show evidence", what: "Showed the ferry notice to Tobias Pike", out: "Lie exposed" },
    { c: "Q", act: "Question", what: "Asked Dr. Celia Rourke about Pike’s broken watch" },
    { c: "B", act: "Show evidence", what: "Showed a green silk scarf to Dr. Celia Rourke", out: "Lie exposed" },
    { c: "H", act: "Show evidence", what: "Showed Pike’s will to Dr. Celia Rourke", out: "Their story stood" },
    { c: "B", act: "Show evidence", what: "Showed What Tobias heard to Dr. Celia Rourke", out: "Lie exposed" },
    { c: "A", act: "Accusation", what: "Dr. Celia Rourke", out: "Right" }
  ];
  const gsCbLines = (rec) => rec.map((r, i) => r.c === "A" ? ["Accused " + r.what, r.out] : ["Turn " + (i + 1), r.what, ...r.out ? [r.out] : []]);
  const GS_CB_HARD = [
    ...GS_CB_REC.slice(0, 5),
    { c: "H", act: "Show evidence", what: "Showed a letter of dismissal to Maeve Doyle", out: "Their story stood" },
    { c: "Q", act: "Question", what: "Asked Tobias Pike about the ferry" },
    { c: "H", act: "Show evidence", what: "Showed a partnership deed to Tobias Pike", out: "Their story stood" },
    ...GS_CB_REC.slice(5, 11),
    { c: "Q", act: "Question", what: "Asked Maeve Doyle about the harbour" },
    { c: "H", act: "Show evidence", what: "Showed a green silk scarf to Maeve Doyle", out: "Their story stood" },
    GS_CB_REC[11]
  ];
  const GS_CB_FAILED = [...GS_CB_REC.slice(0, 7), { c: "A", act: "Accusation", what: "Tobias Pike", out: "Wrong" }];
  const GS_SESSIONS = {
    // Delve run 1 won, Bryn the Fighter.
    delve: {
      kind: "delve",
      gid: "delve",
      game: "Delve",
      art: "delve",
      result: "Elsie rescued",
      date: "Monday 5 October",
      figures: dlFigures(GS_DV_WON, 24),
      tracks: { progress: 12, threat: GS_DV_WON.threat, threatMax: 12 },
      lines: GS_DV_WON.lines,
      detail: GS_DV_WON.detail,
      endings: GS_DV_ENDINGS,
      reached: "Elsie rescued",
      // What the session page's sheet and run card read (the design system's DelveSession): the setting, the hero, the tracks' ends, abilities used, inspiration.
      setting: "The Goblin Warren",
      end: "won",
      hero: "Bryn the Fighter",
      hpMax: 24,
      threat: GS_DV_WON.threat,
      threatMax: 12,
      lightName: "the torch",
      light: 1,
      lightMax: 6,
      sheet: { used: { "Shield bash": 1 }, insp: true },
      share: "Elsie rescued",
      foeMax: { "snaggle's den": 27, "the shrine cavern": 44 },
      shareLines: ["The Goblin Warren", "Bryn the Fighter · ✅ Elsie rescued · " + GS_DV_WON.rolls + " rolls", dlShareRow(GS_DV_WON)]
    },
    // Guess and Accuse tell one story per game on every surface: today's play, its in-progress form and one earlier play.
    "word-today": {
      kind: "puzzle",
      gid: "word",
      game: "Guess",
      art: "word",
      number: 34,
      answer: "STILL",
      hints: 1,
      result: "Solved in 3 of 6",
      date: GS.today,
      share: "Solved in 3 of 6",
      lines: gsWordLines("STILL", ["CRANE", "SLATE", ["Hint", "Letter 2 is T."], "STILL"])
    },
    // Sample plays for the session page (1236). No. 32, the hard play (pushes the guess count to the limit, 6 of 6): solved on the sixth and last guess with the hint; after ROBOT only
    // letter 4 was green, so the hint gave letter 1. No. 30, lost: the SHA_E trap, four letters in place from guess 2 to 6.
    "word-hard": {
      kind: "puzzle",
      gid: "word",
      game: "Guess",
      art: "word",
      number: 32,
      answer: "FLOOR",
      hints: 1,
      result: "Solved in 6 of 6",
      date: "Sunday 4 October",
      share: "Solved in 6 of 6",
      lines: gsWordLines("FLOOR", ["CRANE", "ROBOT", ["Hint", "Letter 1 is F."], "FROGS", "FLOAT", "FLOUR", "FLOOR"])
    },
    "word-failed": {
      kind: "puzzle",
      gid: "word",
      game: "Guess",
      art: "word",
      number: 30,
      answer: "STEAL",
      loss: true,
      hints: 1,
      result: "Failed",
      date: "Friday 2 October",
      share: "Failed",
      lines: gsWordLines("STEAL", ["CRANE", ["Hint", "Letter 4 is A."], "METAL", "PETAL", "DECAL", "SEPAL", "SHOAL"])
    },
    // This week's room, No. 1 The Clockmaker’s Study, played on Tuesday: escaped in 28 min, under par, 1 hint, 2 wrong tries.
    "escape-week": {
      kind: "puzzle",
      gid: "escape",
      game: "Escape",
      art: "escape",
      result: "Escaped in 28 min, under par",
      date: GS.today,
      figures: ["28 min, under par", "1 hint", "2 wrong tries"],
      share: "Escaped in 28 min, under par",
      shareLines: ["Escape No. 1 · escaped in 28 min, under par · 1 hint 💡 · 2 wrong tries"],
      lines: GS_ES1_LINES
    },
    "word-1005": {
      kind: "puzzle",
      gid: "word",
      game: "Guess",
      art: "word",
      number: 33,
      answer: "CHAIN",
      result: "Solved in 4 of 6",
      date: "Monday 5 October",
      share: "Solved in 4 of 6",
      lines: gsWordLines("CHAIN", ["CRANE", "CHANT", "CHAIR", "CHAIN"])
    },
    // Daily Groups. Fish 🟦, weather 🟨, music 🟪, fence 🟩. Share rows hide every word.
    "groups-today": {
      kind: "puzzle",
      gid: "groups",
      game: "Daily Groups",
      art: "groups",
      result: "All 4 groups, 1 mistake",
      date: GS.today,
      figures: ["4 of 4 groups", "1 mistake"],
      share: "All 4 groups, 1 mistake",
      shareHead: "Daily Groups #88 · 1 mistake",
      rows: ["🟪🟦🟦🟦", "🟦🟦🟦🟦", "🟨🟨🟨🟨", "🟪🟪🟪🟪", "🟩🟩🟩🟩"],
      lines: [
        ["Try 1", "BASS · PIKE · CARP · SOLE", "One away"],
        ["Try 2", "PIKE · CARP · SOLE · PERCH", "Found: fish"],
        ["Try 3", "FROST · MIST · HAIL · SLEET", "Found: weather"],
        ["Try 4", "BASS · CHORD · SCALE · NOTE", "Found: music"],
        ["Try 5", "RAIL · GATE · POST · PANEL", "Found: parts of a fence"]
      ]
    },
    "groups-1005": {
      kind: "puzzle",
      gid: "groups",
      game: "Daily Groups",
      art: "groups",
      result: "All 4 groups, no mistakes",
      date: "Monday 5 October",
      figures: ["4 of 4 groups", "No mistakes"],
      share: "All 4 groups, no mistakes",
      shareHead: "Daily Groups #87 · no mistakes",
      rows: ["🟨🟨🟨🟨", "🟦🟦🟦🟦", "🟩🟩🟩🟩", "🟪🟪🟪🟪"],
      lines: [
        ["Try 1", "OAK · ASH · ELM · YEW", "Found: trees"],
        ["Try 2", "JACK · KING · QUEEN · ACE", "Found: playing cards"],
        ["Try 3", "MARS · VENUS · PLUTO · EARTH", "Found: planets"],
        ["Try 4", "BOW · STERN · DECK · HULL", "Found: parts of a ship"]
      ]
    },
    // Case 1, The Last Night at Gull Point, solved.
    casebook: {
      kind: "case",
      gid: "casebook",
      game: GS_NAME.casebook,
      art: "casebook",
      result: "Solved",
      date: "Monday 5 October",
      figures: ["11 of 16 turns", "4 of 4 lies exposed", "You accused Dr. Celia Rourke"],
      share: "Solved",
      shareLines: ["Casebook: The Last Night at Gull Point", "✅ solved · 11 of 16 turns · 4 lies exposed"],
      lines: gsCbLines(GS_CB_REC)
    }
  };
  Object.assign(GS_SESSIONS, {
    // Hard pushes to the limit: the guess count (6 of 6, the last guess) with the hint taken.
    "word-today-hard": {
      ...GS_SESSIONS["word-today"],
      result: "Solved in 6 of 6",
      share: "Solved in 6 of 6",
      lines: gsWordLines("STILL", ["CRANE", "SLATE", ["Hint", "Letter 2 is T."], "STOOL", "STALL", "SKILL", "STILL"])
    },
    "word-today-failed": {
      ...GS_SESSIONS["word-today"],
      loss: true,
      result: "Failed",
      share: "Failed",
      lines: gsWordLines("STILL", ["CRANE", "SLATE", ["Hint", "Letter 2 is T."], "STALL", "SPILL", "SKILL", "SWILL"])
    },
    // Hard pushes to the limit: the mistakes (3, the most a win allows) and the tries (7). Item length is unspecced, so words stay as they are.
    "groups-today-hard": {
      ...GS_SESSIONS["groups-today"],
      now: { line: "You found all four groups with three mistakes, and no hints.", bar: ["4 of 4 groups", 4, 4] },
      result: "All 4 groups, 3 mistakes",
      share: "All 4 groups, 3 mistakes",
      figures: ["4 of 4 groups", "3 mistakes"],
      shareHead: "Daily Groups #88 · 3 mistakes",
      rows: ["🟪🟦🟦🟦", "🟦🟦🟦🟦", "🟨🟨🟨🟪", "🟨🟨🟨🟨", "🟪🟪🟪🟩", "🟪🟪🟪🟪", "🟩🟩🟩🟩"],
      lines: [
        ["Try 1", "BASS · PIKE · CARP · SOLE", "One away"],
        ["Try 2", "PIKE · CARP · SOLE · PERCH", "Found: fish"],
        ["Try 3", "FROST · MIST · HAIL · NOTE", "One away"],
        ["Try 4", "FROST · MIST · HAIL · SLEET", "Found: weather"],
        ["Try 5", "CHORD · SCALE · NOTE · RAIL", "One away"],
        ["Try 6", "BASS · CHORD · SCALE · NOTE", "Found: music"],
        ["Try 7", "RAIL · GATE · POST · PANEL", "Found: parts of a fence"]
      ]
    },
    "groups-today-failed": {
      ...GS_SESSIONS["groups-today"],
      now: { line: "You found 2 of the 4 groups before your fourth mistake.", bar: ["2 of 4 groups", 2, 4] },
      loss: true,
      result: "2 of 4 groups",
      share: "2 of 4 groups",
      figures: ["2 of 4 groups", "4 mistakes"],
      shareHead: "Daily Groups #88 · 4 mistakes",
      rows: ["🟪🟦🟦🟦", "🟦🟦🟦🟦", "🟨🟨🟨🟪", "🟨🟨🟨🟨", "🟪🟪🟪🟩", "🟪🟩🟩🟪"],
      lines: [
        ["Try 1", "BASS · PIKE · CARP · SOLE", "One away"],
        ["Try 2", "PIKE · CARP · SOLE · PERCH", "Found: fish"],
        ["Try 3", "FROST · MIST · HAIL · NOTE", "One away"],
        ["Try 4", "FROST · MIST · HAIL · SLEET", "Found: weather"],
        ["Try 5", "CHORD · SCALE · NOTE · RAIL", "One away"],
        ["Try 6", "NOTE · RAIL · GATE · BASS", "Not a group"]
      ]
    }
  });
  Object.assign(GS_SESSIONS, {
    "casebook-hard": { ...GS_SESSIONS.casebook, figures: ["16 of 16 turns", "4 of 4 lies exposed", "You accused Dr. Celia Rourke"], lines: gsCbLines(GS_CB_HARD) },
    "casebook-failed": {
      ...GS_SESSIONS.casebook,
      loss: true,
      result: "Wrong accusation",
      share: "Wrong accusation",
      figures: ["7 of 16 turns", "2 of 4 lies exposed", "You accused Tobias Pike"],
      shareLines: ["Casebook: The Last Night at Gull Point", "❌ wrong accusation · 7 of 16 turns · 2 lies exposed"],
      lines: gsCbLines(GS_CB_FAILED)
    }
  });
  const GS_ED_SIDS = {
    word: { average: "word-today", hard: "word-today-hard", failed: "word-today-failed" },
    groups: { average: "groups-today", hard: "groups-today-hard", failed: "groups-today-failed" },
    mystery: { average: "mystery-today-avg", hard: "mystery-today-hard", failed: "mystery-today" },
    escape: { hard: "escape-hard" },
    delve: { average: "delve", hard: "delve-hard", failed: "delve-fallen", live: "delve-live", "won-by-use": "delve-won-by-use", "lost-no-roll": "delve-lost-no-roll", "long-run": "delve-route-25", "long-live": "delve-route-20-live", "five-moments": "delve-five-moments" },
    casebook: { average: "casebook", hard: "casebook-hard", failed: "casebook-failed" }
  };
  const gsSessStatus = (s) => ({ kind: s.live ? "live" : s.loss ? "bad" : "ok", label: s.result });
  const gsEdPick = (gid, gs) => {
    gs = gs || window.gsApi;
    const e = gs && gs.review && gs.review.ed;
    return e && GS_ED_SIDS[gid] && GS_ED_SIDS[gid][e] || null;
  };
  Object.assign(GS_SESSIONS, {
    "word-live": {
      kind: "puzzle",
      gid: "word",
      game: "Guess",
      art: "word",
      number: 34,
      answer: "STILL",
      live: true,
      result: "In progress",
      date: GS.today,
      share: null,
      lines: gsWordLines("STILL", ["CRANE", "SLATE"])
    },
    "groups-live": {
      kind: "puzzle",
      gid: "groups",
      game: "Daily Groups",
      art: "groups",
      live: true,
      result: "In progress",
      date: GS.today,
      figures: ["2 of 4 groups", "1 mistake"],
      share: null,
      lines: [["Try 1", "BASS · PIKE · CARP · SOLE", "One away"], ["Try 2", "PIKE · CARP · SOLE · PERCH", "Found: fish"], ["Try 3", "FROST · MIST · HAIL · SLEET", "Found: weather"]]
    },
    "escape-live": {
      kind: "puzzle",
      gid: "escape",
      game: "Escape",
      art: "escape",
      live: true,
      result: "In progress",
      date: GS.today,
      share: null,
      lines: GS_SESSIONS["escape-week"].lines.slice(0, 4)
    },
    // Delve run 1 in progress, Wren the Rogue.
    "delve-live": {
      ...GS_SESSIONS.delve,
      live: true,
      result: "In progress",
      figures: dlFigures(GS_DV_LIVE, 22),
      tracks: { progress: 4, threat: GS_DV_LIVE.threat, threatMax: 12 },
      lines: GS_DV_LIVE.lines,
      detail: GS_DV_LIVE.detail,
      reached: null,
      share: null,
      shareLines: null,
      hero: "Wren the Rogue",
      hpMax: 22,
      threat: GS_DV_LIVE.threat,
      light: 2,
      foeMax: { "snaggle's den": 27 },
      sheet: { used: {}, insp: true }
    }
  });
  const gsBegunId = (sid) => sid.replace(/-live$/, "-begun");
  const gsLiveSid = (sid, gs) => {
    gs = gs || window.gsApi;
    const b = gsBegunId(sid);
    return gs && gs.review && gs.review.begun && GS_SESSIONS[b] ? b : sid;
  };
  Object.assign(GS_SESSIONS, {
    "word-begun": { ...GS_SESSIONS["word-live"], lines: [] },
    "groups-begun": { ...GS_SESSIONS["groups-live"], figures: ["0 of 4 groups", "No mistakes"], lines: [] },
    "escape-begun": { ...GS_SESSIONS["escape-live"], lines: [] },
    "delve-begun": { ...GS_SESSIONS["delve-live"], figures: ["Threat 0/12", "0 rolls", "HP 22/22"], tracks: { progress: 0, threat: 0, threatMax: 12 }, lines: [], threat: 0, light: 6, sheet: { used: {}, insp: true } }
  });
  GS_SESSIONS["escape-0928"] = GS_SESSIONS["escape-week"];
  const gsLapsed = (gs) => gs.view !== "pass" && !!gs.sub.hadPass;
  const gsSessDate = (s) => s.date;
  const gsScroller = () => document.querySelector(".kit-phone-screen") || document.scrollingElement || document.documentElement;
  const gsScrollTop = () => {
    gsScroller().scrollTop = 0;
  };
  const gsMis = (n) => n === 0 ? "no mistakes" : n === 1 ? "1 mistake" : n + " mistakes";
  const GS_RESULT = {
    word: (r) => r.ok ? "Solved in " + r.guesses + " of 6" : "Failed",
    groups: (r) => r.found === 4 ? "All 4 groups, " + gsMis(r.mistakes) : r.found + " of 4 groups",
    mystery: (r) => r.ok ? "Solved" : "Failed",
    // Escape has no lost outcome: every room can be finished. par: 'under par' | 'at par' | 'over par'.
    escape: (r) => "Escaped in " + r.min + " min, " + r.par,
    casebook: (r) => r.ok ? "Solved" : "Wrong accusation",
    // The setting's own ending words (The Goblin Warren).
    delve: (r) => ({ won: "Elsie rescued", ritual: "Too late: the chant was completed", fell: "Fell in the warren" })[r.end],
    // A restarted day (no ending) reads Not finished.
    hunter: (r) => r.restarted ? "Not finished" : "Finished"
  };
  const GS_ES1_PAR = 30;
  const GS_ES1_CLOSED = { "oak door lock": "The chimney hatch" };
  const GS_ES_PARTS = { "clock hands": 2 };
  GS_SESSIONS["escape-week"].esTimes = { min: 28, opened: [6, 17, 19, 28] };
  GS_SESSIONS["escape-par"] = {
    ...GS_SESSIONS["escape-week"],
    result: GS_RESULT.escape({ min: 30, par: "under par" }),
    share: GS_RESULT.escape({ min: 30, par: "under par" }),
    figures: ["30 min, on par", "1 hint", "2 wrong tries"],
    shareLines: ["Escape No. 1 · escaped in 30 min, on par · 1 hint 💡 · 2 wrong tries"],
    esTimes: { min: 30, opened: [7, 18, 21, 30] }
  };
  GS_SESSIONS["escape-over"] = {
    ...GS_SESSIONS["escape-week"],
    result: GS_RESULT.escape({ min: 41, par: "over par" }),
    share: GS_RESULT.escape({ min: 41, par: "over par" }),
    figures: ["41 min, over par", "4 hints", "7 wrong tries"],
    shareLines: ["Escape No. 1 · escaped in 41 min, over par · 4 hints 💡 · 7 wrong tries"],
    esTimes: { min: 41, opened: [9, 27, 34, 41] },
    esParts: { 12: [1, 2] },
    lines: gsEsLines([
      ["Examined the workbench", GS_ES1.bench],
      ["Tried GEAR on the workbench drawer", "Wrong"],
      ["Tried TIME on the workbench drawer", "Wrong"],
      gsEsHint("workbench drawer", 1, "Count the gears’ teeth, and read each count as a letter."),
      ["Tried TICK on the workbench drawer", GS_ES1.drawer],
      ["Item", "Picked up the brass winding key", "A small brass key, its bow shaped like a clock face."],
      ["Examined the case clock", GS_ES1.clock],
      ["Examined the glass cabinet", GS_ES1.cabinet],
      ["Tried 1479 on the cabinet lock", "Wrong"],
      gsEsHint("cabinet lock", 1, "Each watch has a day on its tag. The plate says what order to read them in."),
      ["Tried 9147 on the cabinet lock", "Wrong"],
      gsEsHint("cabinet lock", 2, "Put the watches in order Monday to Thursday, then read the hour each one shows."),
      ["Tried 4719 on the cabinet lock", "Wrong"],
      gsEsHint("cabinet lock", 3, "Monday 7, Tuesday 4, Wednesday 1, Thursday 9. The answer is 7419."),
      ["Tried 7419 on the cabinet lock", GS_ES1.diary],
      ["Used the brass winding key on the case clock", "Used up", GS_ES1.clockWound],
      ["Set the clock hands: Hour hand 4, Minute hand 45", "1 of 2 hands click into place."],
      ["Set the clock hands: Hour hand 3, Minute hand 45", GS_ES1.hands],
      ["Examined the portrait", GS_ES1.portrait],
      ["Examined the fireplace", GS_ES1.fire],
      ["Examined the oak door", GS_ES1.door],
      ["Tried TICK on the oak door lock", "Wrong"],
      ["Tried TOCK on the oak door lock", "Out"]
    ])
  };
  GS_SESSIONS["escape-hard"] = (() => {
    const L = [];
    let n = 0;
    let wrong = 0;
    const parts = {};
    const mv = (what, res, more) => {
      n += 1;
      if (res === "Wrong") wrong += 1;
      L.push(more ? [what, res, more] : [what, res]);
    };
    const tryOn = (lock, code, res) => mv("Tried " + code + " on the " + lock, res || "Wrong");
    const setHands = (h, m, lit) => {
      mv("Set the clock hands: Hour hand " + h + ", Minute hand " + m, lit === 2 ? "Both hands click home." : lit + " of 2 hands click into place.");
      if (lit < 2) {
        wrong += 1;
        parts[n] = [lit, 2];
      }
    };
    const hint = (lock, rung, text) => L.push(gsEsHint(lock, rung, text));
    mv("Examined the workbench", "Gears of four sizes lie by the drawer.");
    tryOn("workbench drawer", "GEAR");
    hint("workbench drawer", 1, "Count the gears’ teeth, and read each count as a letter.");
    tryOn("workbench drawer", "TIME");
    hint("workbench drawer", 2, "Follow the gears from the crank, one to the next. A is 1, B is 2, and so on.");
    tryOn("workbench drawer", "KCIT");
    hint("workbench drawer", 3, "20 is T, 9 is I, 3 is C, 11 is K. The answer is TICK.");
    tryOn("workbench drawer", "TICK", "The drawer slides open.");
    L.push(["Item", "Picked up the brass winding key", "A small brass key, its bow shaped like a clock face."]);
    mv("Examined the glass cabinet", "Seven watches behind glass, each stopped.");
    GS_ES_DIG4.slice(0, 9).forEach((c) => tryOn("cabinet lock", c));
    hint("cabinet lock", 1, "Each watch has a day on its tag. The plate says what order to read them in.");
    GS_ES_DIG4.slice(9, 13).forEach((c) => tryOn("cabinet lock", c));
    hint("cabinet lock", 2, "Put the watches in order Monday to Thursday, then read the hour each one shows.");
    GS_ES_DIG4.slice(13, 17).forEach((c) => tryOn("cabinet lock", c));
    hint("cabinet lock", 3, "Monday 7, Tuesday 4, Wednesday 1, Thursday 9. The answer is 7419.");
    tryOn("cabinet lock", "7419", "The cabinet door swings open.");
    mv("Examined the case clock", "Its hands are stopped; the winding hole is empty.");
    mv("Used the brass winding key on the case clock", "Used up", GS_ES1.clockWound);
    setHands(5, 30, 0);
    hint("clock hands", 1, "The moment to set is written on something kept in the glass cabinet.");
    setHands(3, 30, 1);
    setHands(4, 45, 1);
    hint("clock hands", 2, "What the glass cabinet holds tells of a goodbye said a quarter of an hour before four o’clock.");
    setHands(3, 15, 1);
    setHands(4, 15, 0);
    hint("clock hands", 3, "A quarter to four: set the hour hand to 3 and the minute hand to 45.");
    setHands(3, 45, 2);
    mv("Examined the writing desk", "A three-dial lock on the lid.");
    tryOn("writing desk lock", GS_ES_DIG3[0]);
    hint("writing desk lock", 1, "Look at what the blotter on the desk has been pressed against.");
    tryOn("writing desk lock", GS_ES_DIG3[1]);
    hint("writing desk lock", 2, "Three marks show on the blotter. Read them from left to right.");
    tryOn("writing desk lock", GS_ES_DIG3[2]);
    hint("writing desk lock", 3, "The marks read 7, 3 and 1. The answer is 731.");
    tryOn("writing desk lock", "731", "The lid lifts.");
    mv("Examined the map case", "A five-letter lock under the railway map.");
    tryOn("map case lock", GS_ES_WORDS5[0]);
    hint("map case lock", 1, "The map marks one station in red.");
    tryOn("map case lock", GS_ES_WORDS5[1]);
    hint("map case lock", 2, "Follow the line that runs to the red station. What do passengers call it?");
    tryOn("map case lock", GS_ES_WORDS5[2]);
    hint("map case lock", 3, "The line to the red station is a route. The answer is ROUTE.");
    tryOn("map case lock", "ROUTE", "The drawer opens on a ticket.");
    mv("Examined the oak door", "Four letters, and the ticket fits the slot.");
    tryOn("oak door lock", "TICK");
    hint("oak door lock", 1, "Since the clock started, the light shows things it did not before. Look again at what the beam crosses.");
    tryOn("oak door lock", "TCOK");
    hint("oak door lock", 2, "The beam touches four things in turn, and each shows a letter. Read them in the beam’s order.");
    tryOn("oak door lock", "KCOT");
    hint("oak door lock", 3, "The workbench shows T and the cabinet shows C. The answer is TOCK.");
    tryOn("oak door lock", "TOCK", "Out");
    const r = GS_RESULT.escape({ min: 117, par: "over par" });
    const hints = L.filter((x) => x[0] === "Hint").length;
    return {
      ...GS_SESSIONS["escape-week"],
      result: r,
      share: r,
      figures: ["117 min, over par", hints + " hints", wrong + " wrong tries"],
      shareLines: ["Escape No. 1 · escaped in 117 min, over par · " + hints + " hints 💡 · " + wrong + " wrong tries"],
      lines: gsEsLines(L),
      esTimes: { min: 117, opened: [6, 38, 59, 71, 96, 117] },
      esParts: parts
    };
  })();
  const gsForms = (s) => {
    let m;
    if (!s) return s;
    if (m = /^(?:Solved|Escaped) in (.+)$/.exec(s)) return [s, m[1]];
    if (m = /^All 4 groups, (.+)$/.exec(s)) return [s, m[1][0].toUpperCase() + m[1].slice(1)];
    if ((m = /^Found in (.+)$/.exec(s)) || (m = /^All 5 wrecks, (.+)$/.exec(s))) return [s, m[1]];
    if (m = /^Solved, (.+)$/.exec(s)) return [s, m[1][0].toUpperCase() + m[1].slice(1)];
    if (s === "Fell in the warren") return [s, "Fallen"];
    if (/ (is|are) ready$/.test(s)) return [s, "Ready"];
    if (/^Done (today|this week)$/.test(s) || /^(Every|Free) \w+ done$/.test(s)) return [s, "Done"];
    return s;
  };
  const GS_GLYPH_A = 'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter"';
  const GS_GLYPHS = {
    mail: "<g " + GS_GLYPH_A + '><path d="M3 5.5H21V18.5H3Z"/><path d="M3.5 6.5L12 13L20.5 6.5"/></g>',
    logout: "<g " + GS_GLYPH_A + '><path d="M10 4H4V20H10"/><path d="M15 8L19 12L15 16"/><path d="M19 12H9"/></g>',
    card: "<g " + GS_GLYPH_A + '><path d="M2.5 5.5H21.5V18.5H2.5Z"/><path d="M2.5 10H21.5"/><path d="M6 15H10"/></g>',
    pass: "<g " + GS_GLYPH_A + '><path d="M3 6.5H21V10H19V14H21V17.5H3V14H5V10H3Z"/><path d="M9.5 6.5V8M9.5 11V13M9.5 16V17.5"/></g>',
    account: "<g " + GS_GLYPH_A + '><path d="M8 4H16V12H8Z"/><path d="M4 20.5V16H20V20.5"/></g>',
    x: '<g fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="square"><path d="M6 6L18 18M18 6L6 18"/></g>',
    arrow: "<g " + GS_GLYPH_A + '><path d="M4 12H19"/><path d="M13 6L19 12L13 18"/></g>',
    apple: '<path fill="currentColor" d="M16.37 12.62c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.54 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.29-.88-2.31-3.5zM14.2 6.16c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.64-1.05 1.67-.92 2.66.97.07 1.96-.49 2.56-1.21z"/>',
    google: '<g transform="scale(.5)"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></g>'
  };
  const GsGlyph = ({ name, size = 20, style }) => /* @__PURE__ */ React$1.createElement("svg", { className: "mcp-ico", viewBox: "0 0 24 24", width: size, height: size, style: { width: size, height: size, ...style }, "aria-hidden": "true", focusable: "false", dangerouslySetInnerHTML: { __html: GS_GLYPHS[name] } });
  const GsMark = ({ size = 32 }) => /* @__PURE__ */ React$1.createElement("span", { className: "gs-brand-mark", "aria-hidden": "true", style: { width: size, height: size } }, /* @__PURE__ */ React$1.createElement("span", { className: "mcp-loader-m", style: { transform: `scale(${size / 120})`, transformOrigin: "0 0" } }, /* @__PURE__ */ React$1.createElement("i", { className: "tl" }), /* @__PURE__ */ React$1.createElement("i", { className: "tr" }), /* @__PURE__ */ React$1.createElement("i", { className: "br" }), /* @__PURE__ */ React$1.createElement("i", { className: "bl" })));
  const GsStaticBrand = () => /* @__PURE__ */ React$1.createElement("span", { className: "gs-brand", style: { cursor: "default", pointerEvents: "none" } }, /* @__PURE__ */ React$1.createElement(GsMark, null), /* @__PURE__ */ React$1.createElement("span", null, "After Pixels"));
  const GsWordmark = () => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-brand", "aria-label": "After Pixels, home", onClick: () => gs.go("home") }, /* @__PURE__ */ React$1.createElement(GsMark, null), /* @__PURE__ */ React$1.createElement("span", null, "After Pixels"));
  };
  const GS_LOADER = { withhold: 300 };
  const GS_WORK_MS = 900;
  const useGsBusy = (ms = GS_WORK_MS) => {
    const [busy, setBusy] = React$1.useState(false);
    const live = React$1.useRef(true);
    const held = React$1.useRef(false);
    const t = React$1.useRef(null);
    React$1.useEffect(() => {
      live.current = true;
      return () => {
        live.current = false;
        clearTimeout(t.current);
      };
    }, []);
    const run = (fn) => {
      if (held.current) return;
      held.current = true;
      setBusy(true);
      t.current = setTimeout(() => {
        held.current = false;
        if (!live.current) return;
        setBusy(false);
        fn();
      }, ms);
    };
    const cancel = () => {
      clearTimeout(t.current);
      held.current = false;
      setBusy(false);
    };
    return [busy, run, cancel];
  };
  const GsInkSpin = () => /* @__PURE__ */ React$1.createElement("span", { className: "mcp-spin gs-spin-ink", "aria-hidden": "true" });
  const GsSpin = ({ label = "Loading" }) => {
    const [shown, setShown] = React$1.useState(false);
    React$1.useEffect(() => {
      const t = setTimeout(() => setShown(true), GS_LOADER.withhold);
      return () => clearTimeout(t);
    }, []);
    return /* @__PURE__ */ React$1.createElement("div", { className: "gs-spin-slot", role: "status", "aria-label": label }, shown && /* @__PURE__ */ React$1.createElement(DS.Loader, { size: 100, label }));
  };
  const GsFullLoader = ({ label, ms, onDone }) => {
    React$1.useEffect(() => {
      if (!ms || !onDone) return void 0;
      const t = setTimeout(onDone, ms);
      return () => clearTimeout(t);
    }, []);
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-full" }, /* @__PURE__ */ React$1.createElement(GsSpin, { label }));
  };
  const GS_LOAD_MS = /[?&]fast(?:[=&]|$)/.test(window.location.search) ? 0 : 1200;
  const useGsPart = (deps) => {
    const gs = useGs();
    const [on, setOn] = React$1.useState(false);
    const first = React$1.useRef(true);
    React$1.useEffect(() => {
      if (first.current) {
        first.current = false;
        return void 0;
      }
      setOn(true);
      const t = setTimeout(() => setOn(false), GS_LOAD_MS);
      return () => clearTimeout(t);
    }, deps);
    return on || gs.route.hold === "part";
  };
  const GsPart = ({ label }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-inplace", "aria-busy": "true" }, /* @__PURE__ */ React$1.createElement(GsSpin, { label }));
  const GsLoadFailed = ({ full, onRetry }) => {
    const [busy, run] = useGsBusy(GS_LOAD_MS);
    return /* @__PURE__ */ React$1.createElement("div", { className: full ? "gs-full" : "gs-inplace" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-failed" }, /* @__PURE__ */ React$1.createElement("p", { className: "gs-strong" }, "This didn’t load."), !full && /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, "Something went wrong fetching the games."), /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", loading: busy, onClick: () => run(onRetry) }, "Try again")));
  };
  const GsOffline = () => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement(GsLoadFailed, { full: true, onRetry: () => gs.go("games") });
  };
  const GS_SUPPORT = "support@afterpixels.com";
  const GS_HELLO = "hello@afterpixels.com";
  const GS_LEGAL_LINKS = [["privacy", "Privacy"], ["terms", "Terms"], ["refunds", "Refunds"]];
  const GsFooter = () => {
    const gs = useGs();
    const legal = (doc) => gs.go("legal", { doc });
    const mail = /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-ft-link", onClick: () => legal("contact") }, "Get in touch");
    return /* @__PURE__ */ React$1.createElement("footer", { className: "gs-ft" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-wrap" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-ft-wide" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-ft-brand" }, /* @__PURE__ */ React$1.createElement(GsStaticBrand, null), /* @__PURE__ */ React$1.createElement("div", { className: "gs-ft-legalese" }, /* @__PURE__ */ React$1.createElement("p", { className: "gs-ft-copy" }, "© 2026 Harness Intent Ltd"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-ft-reg" }, "Registered in England and Wales, No. 17277971"))), /* @__PURE__ */ React$1.createElement("div", { className: "gs-ft-col" }, /* @__PURE__ */ React$1.createElement("h2", { className: "gs-ft-h" }, "contact"), mail), /* @__PURE__ */ React$1.createElement("div", { className: "gs-ft-col" }, /* @__PURE__ */ React$1.createElement("h2", { className: "gs-ft-h" }, "legal"), GS_LEGAL_LINKS.map(([d, l]) => /* @__PURE__ */ React$1.createElement("button", { key: d, type: "button", className: "gs-ft-link", onClick: () => legal(d) }, l)))), /* @__PURE__ */ React$1.createElement("div", { className: "gs-ft-narrow" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-ft-top" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-ft-mark" }, /* @__PURE__ */ React$1.createElement(GsStaticBrand, null)), mail), /* @__PURE__ */ React$1.createElement("div", { className: "gs-ft-bottom" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-ft-run" }, GS_LEGAL_LINKS.map(([d, l], i) => /* @__PURE__ */ React$1.createElement(React$1.Fragment, { key: d }, i > 0 && /* @__PURE__ */ React$1.createElement("span", { className: "gs-ft-dot", "aria-hidden": "true" }, "·"), /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-ft-link", onClick: () => legal(d) }, l)))), /* @__PURE__ */ React$1.createElement("div", { className: "gs-ft-legalese" }, /* @__PURE__ */ React$1.createElement("p", { className: "gs-ft-copy" }, "© 2026 Harness Intent Ltd"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-ft-reg" }, "Registered in England and Wales, No. 17277971"))))));
  };
  const GS_LEGAL = {
    terms: { title: "Terms and Conditions", sections: ["Who we are", "What After Pixels is", "Your account", "Payments", "When the Pass ends", "Support", "Your content", "Ending things", "Our liability", "Changes to these terms", "Governing law"] },
    privacy: { title: "Privacy", opening: "This page isn’t written yet.", sections: ["On the website", ["In the app", ["Your account", "Your play history", "Payments", "App analytics", "Server logs"]], "Where your data lives", "Cookies and storage", "Children", "Keeping and deleting your data", "Contact", "Updates"] },
    refunds: { title: "Refund Policy", sections: ["The short version", "How refunds work", "Your legal rights", "Complaints"] }
  };
  const GS_UNWRITTEN = "This section isn’t written yet.";
  const GsContact = () => /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-legal" }, /* @__PURE__ */ React$1.createElement("article", { className: "gs-legal-col" }, /* @__PURE__ */ React$1.createElement("header", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-legal-h1" }, "Get in touch")), /* @__PURE__ */ React$1.createElement("section", { className: "gs-legal-sec" }, /* @__PURE__ */ React$1.createElement("h2", { className: "gs-legal-h2" }, "Get help"), /* @__PURE__ */ React$1.createElement("p", null, "Email support about anything to do with a game, your account or the Pass. Say where you got stuck."), /* @__PURE__ */ React$1.createElement("p", null, /* @__PURE__ */ React$1.createElement("a", { href: "mailto:" + GS_SUPPORT }, GS_SUPPORT))), /* @__PURE__ */ React$1.createElement("section", { className: "gs-legal-sec" }, /* @__PURE__ */ React$1.createElement("h2", { className: "gs-legal-h2" }, "Talk to the team"), /* @__PURE__ */ React$1.createElement("p", null, "If you’d like to contribute, or have anything else in mind, email the team."), /* @__PURE__ */ React$1.createElement("p", null, /* @__PURE__ */ React$1.createElement("a", { href: "mailto:" + GS_HELLO }, GS_HELLO))), /* @__PURE__ */ React$1.createElement("p", { className: "gs-legal-foot" }, "After Pixels is made by ", /* @__PURE__ */ React$1.createElement("a", { href: "https://www.harnessintent.com/", target: "_blank", rel: "noopener" }, "Harness Intent"), ".")));
  const GsLegal = () => {
    const gs = useGs();
    if (gs.route.doc === "contact") return /* @__PURE__ */ React$1.createElement(GsContact, null);
    const doc = GS_LEGAL[gs.route.doc] || GS_LEGAL.terms;
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-legal" }, /* @__PURE__ */ React$1.createElement("article", { className: "gs-legal-col" }, /* @__PURE__ */ React$1.createElement("header", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-legal-h1" }, doc.title), /* @__PURE__ */ React$1.createElement("p", { className: "gs-legal-rev" }, "Last revised · [date]")), doc.opening && /* @__PURE__ */ React$1.createElement("p", null, doc.opening), doc.sections.map((s) => Array.isArray(s) ? /* @__PURE__ */ React$1.createElement("section", { key: s[0], className: "gs-legal-sec" }, /* @__PURE__ */ React$1.createElement("h2", { className: "gs-legal-h2" }, s[0]), s[1].map((h) => /* @__PURE__ */ React$1.createElement("div", { key: h, className: "gs-legal-sub" }, /* @__PURE__ */ React$1.createElement("h3", { className: "gs-legal-h3" }, h), /* @__PURE__ */ React$1.createElement("p", null, GS_UNWRITTEN)))) : /* @__PURE__ */ React$1.createElement("section", { key: s, className: "gs-legal-sec" }, /* @__PURE__ */ React$1.createElement("h2", { className: "gs-legal-h2" }, s), /* @__PURE__ */ React$1.createElement("p", null, GS_UNWRITTEN)))));
  };
  const gsAnnounce = (msg) => {
    const el = document.getElementById("gs-announce");
    if (!el) return;
    el.textContent = "";
    setTimeout(() => {
      el.textContent = msg;
    }, 60);
  };
  (() => {
    if (window.__gsTrap) return;
    window.__gsTrap = true;
    const SEL = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
    const top = () => {
      const l = document.querySelectorAll(".mcp-layer.is-open > .mcp-pop");
      return l.length ? l[l.length - 1] : null;
    };
    const items = (p) => Array.from(p.querySelectorAll(SEL)).filter((el) => el.getClientRects().length > 0);
    const aid = (el) => !!(el && el.closest && el.closest('[class^="kit-"],[class*=" kit-"]'));
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const p = top();
      if (!p || aid(document.activeElement)) return;
      const l = items(p);
      if (!l.length) {
        e.preventDefault();
        return;
      }
      const i = l.indexOf(document.activeElement);
      if (i === -1) {
        e.preventDefault();
        (e.shiftKey ? l[l.length - 1] : l[0]).focus();
      } else if (e.shiftKey && i === 0) {
        e.preventDefault();
        l[l.length - 1].focus();
      } else if (!e.shiftKey && i === l.length - 1) {
        e.preventDefault();
        l[0].focus();
      }
    }, true);
    document.addEventListener("focusin", (e) => {
      const p = top();
      if (!p || p.contains(e.target) || aid(e.target)) return;
      const l = items(p);
      if (l.length) l[0].focus({ preventScroll: true });
    });
  })();
  const GsNotFound = () => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-nf" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-nf-mark" }, /* @__PURE__ */ React$1.createElement(GsWordmark, null)), /* @__PURE__ */ React$1.createElement("div", { className: "gs-nf-col" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1" }, "Page not found."), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, "Either this address doesn’t exist, or it isn’t available to you."), /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: () => gs.go("home") }, "Go home")));
  };
  const GS_CHAT_BY = "After Pixels";
  const GS_CHAT_MARK = "assets/logo.svg";
  const gscU = (text) => ({ from: "user", text });
  const gscAi = (tool, text, blocks, after) => ({ from: "ai", tool, text, blocks, after });
  const GSC_WIN = [{ label: "Share result", icon: "share" }, { label: "Back to the games", icon: "list" }];
  const GSC_CB_SEARCH = [
    gscU("Ask Maeve Doyle where she was at ten"),
    gscAi("Casebook", "“In the bar, all evening. Ask anyone.” Maeve doesn’t look up from her glass."),
    gscU("Search the bar"),
    gscAi("Casebook", "The last drink on Maeve’s tab was poured at 9.40.", [{ type: "clues", groups: [{ kind: "Evidence", facts: [{ text: "The bar ledger", new: true }] }] }, { type: "stats", items: [{ label: "Turn", value: "4 of 16" }] }])
  ];
  const GSC_CB_LIE = [
    gscU("Show Maeve the bar ledger"),
    gscAi("Casebook", "“Fine. I stepped out at quarter to ten. I went to the cliff stair, but he was already gone.”", [{ type: "clues", groups: [{ kind: "Evidence", facts: ["The bar ledger"] }, { kind: "Statements", facts: [{ text: "Maeve Doyle: lie exposed", new: true }] }] }, { type: "stats", items: [{ label: "Turn", value: "5 of 16" }] }])
  ];
  let GS_CHATS;
  let GS_HERO_CHAT;
  const GsChatPic = ({ turns, height, width, label }) => /* @__PURE__ */ React$1.createElement(DS.ChatPicture, { turns, mark: GS_CHAT_MARK, toolBy: GS_CHAT_BY, height, width, label });
  const GsChatRow = ({ id }) => {
    const name = GS_GAMES[id].name;
    return /* @__PURE__ */ React$1.createElement(DS.CardRow, { kind: "chat", title: "In your chat" }, (GS_CHATS[id] || []).map((x, i) => /* @__PURE__ */ React$1.createElement("figure", { key: i, className: "mcp-chatfig" }, /* @__PURE__ */ React$1.createElement(GsChatPic, { turns: x.turns, label: name + " being played in a chat" }), /* @__PURE__ */ React$1.createElement("figcaption", null, x.cap))));
  };
  function initGsChats() {
    GS_CHATS = {
      // Guess: the product page's three chats, written for the page from the game spec, as an invented edition (No. 198), never a real one:
      // every turn shows something the game really does, marked as the engine marks. The demo path (SPRAY, GUARD, then the word)
      // is chosen so that the two guesses shown and the share row leave fifteen words open: no chat gives the invented edition's word away.
      word: [
        { cap: "Ask for today’s word and the board opens on your first guess.", turns: [
          gscU("Play Guess on After Pixels"),
          gscAi("Guess", ["Guess No. 198 is ready. You have six guesses and one hint to find the hidden five-letter word.", "What’s your first guess?"])
        ] },
        { cap: "Each guess builds on the letters the one before it found.", turns: [
          gscU("Spray"),
          gscAi("Guess", ["R and A are in the word, both in other places."], [{ type: "tilegrid", length: 5, count: 1, rows: [{ letters: "SPRAY", marks: "xxnnx" }] }]),
          gscU("Guard"),
          gscAi("Guess", ["A is in place now."], [{ type: "tilegrid", length: 5, count: 2, rows: [{ letters: "SPRAY", marks: "xxnnx" }, { letters: "GUARD", marks: "xxhnx" }] }])
        ] },
        { cap: "Your shared result shows how you did and hides every letter.", turns: [
          gscU("Share my result"),
          gscAi("Guess", "You found it in 3 of 6 guesses, and you didn’t use your hint.", null, [{ type: "mono", text: "Guess No. 198 · 3/6\n\n⬛⬛🟨🟨⬛\n⬛⬛🟩🟨⬛\n🟩🟩🟩🟩🟩\nhttps://afterpixels.com/discover/guess" }])
        ] }
      ],
      groups: [
        { cap: "Ask for today’s groups and the board opens with all sixteen words.", turns: [
          gscU("Play Daily Groups on After Pixels"),
          gscAi("Daily Groups", "Find four groups of four. You can make four mistakes.", [{ type: "wordboard", words: ["BASS", "PIKE", "FROST", "RAIL", "CARP", "CHORD", "MIST", "GATE", "SOLE", "SCALE", "HAIL", "POST", "PERCH", "NOTE", "SLEET", "PANEL"] }])
        ] },
        { cap: "One word out still costs a mistake. Get all four and the group is solved.", turns: [
          gscU("Bass, pike, carp, sole"),
          gscAi("Daily Groups", "One away. 3 mistakes left."),
          gscU("Pike, carp, sole, perch"),
          gscAi("Daily Groups", "Three groups to go.", [{ type: "wordboard", solved: [{ label: "Fish", words: ["PIKE", "CARP", "SOLE", "PERCH"] }], words: ["BASS", "FROST", "RAIL", "CHORD", "MIST", "GATE", "SCALE", "HAIL", "POST", "NOTE", "SLEET", "PANEL"] }])
        ] },
        { cap: "Afterwards, your AI explains the groups.", turns: [
          gscU("Rail, gate, post, panel"),
          gscAi("Daily Groups", ["All four groups, one mistake.", "BASS was the trap: a fish, and a note."], [{ type: "wordboard", solved: [{ label: "Fish", words: ["PIKE", "CARP", "SOLE", "PERCH"] }, { label: "Weather", words: ["FROST", "MIST", "HAIL", "SLEET"] }, { label: "Music", words: ["BASS", "CHORD", "SCALE", "NOTE"] }, { label: "Parts of a fence", words: ["RAIL", "GATE", "POST", "PANEL"] }], words: [] }])
        ] }
      ],
      // Accuse: the product page's three chats, written for the page from a real play (2026-11-07) and the game spec. The case is not a real
      // edition: the monorepo case generator's deal for an unused seed (900001), dressed in the circus cast, numbered 112 to clear every real edition.
      // The clues settle Madame Zara, the brass bugle and the big top; the hint is that solver's first step. The share link is a literal: the build's init-order check rejects gsLink here.
      mystery: [
        { cap: "You can set the clues against each other before you commit to anything.", turns: [
          gscU("Play Accuse on After Pixels"),
          gscAi(
            "Accuse",
            [
              "The Marvello Circus has played its last show, and Signor Marvello, the ringmaster, is dead.",
              "Each suspect was in a different place with a different weapon. One of them is the killer.",
              "Every clue is given. You have 2 hints and one accusation."
            ],
            null,
            [
              { type: "entities", className: "is-compact", title: "Suspects", items: [{ name: "Coco" }, { name: "Bella Flint" }, { name: "Ivan the Mighty" }, { name: "Madame Zara" }] },
              { type: "entities", className: "is-compact", title: "Weapons", items: [{ name: "Poisoned toffee apple" }, { name: "Iron tent peg" }, { name: "Sleeping draught" }, { name: "Brass bugle" }] },
              { type: "entities", className: "is-compact", title: "Places", items: [{ name: "Big top" }, { name: "Cook tent" }, { name: "Generator truck" }, { name: "Costume tent" }] },
              { type: "clues", fold: "closed", groups: [{ kind: "Clues", facts: ["1. Madame Zara handled the brass bugle.", "2. Whoever handled the brass bugle was not in the costume tent.", "3. Coco was in the cook tent.", "4. Ivan the Mighty was in the generator truck.", "5. The killer was in the big top."] }] }
            ]
          )
        ] },
        { cap: "When you’re stuck, a hint shows you the next step toward the answer.", turns: [
          gscU("A hint, please"),
          gscAi("Accuse", ["Madame Zara was not in the costume tent."], null, [{ type: "clues", groups: [{ kind: "Hint", facts: [{ text: "Madame Zara was not in the costume tent.", new: true }] }] }])
        ] },
        { cap: "You get the verdict on your accusation, and a short ending.", turns: [
          gscU("Madame Zara, the brass bugle, the big top"),
          gscAi("Accuse", null, [{ type: "confirm", title: "Confirm your accusation", question: "Accuse **Madame Zara**, with the **brass bugle**, in the **big top**?", confirm: "Confirm accusation", cancel: "Cancel" }]),
          gscU("Confirm accusation"),
          gscAi("Accuse", ["Solved: suspect, weapon and place were all right.", "Madame Zara did it, with the brass bugle, in the big top. She left incense behind."]),
          gscU("Share my result"),
          gscAi("Accuse", null, null, [{ type: "mono", text: "Accuse No. 112 · solved · 1 hint 💡\nhttps://afterpixels.com/discover/accuse" }])
        ] }
      ],
      // Escape No. 1 as played in the staged record (gs-data.jsx GS_ES1). No answer is ever printed.
      escape: [
        { cap: "The door locks behind you. Look around.", turns: [
          gscU("Play Escape on After Pixels"),
          gscAi("Escape", ["**Escape No. 1, The Clockmaker’s Study.** Ezra Vale, the clockmaker, has not been seen for a week. You let yourself into his study to look for him, and the door locks behind you.", "What do you examine first?"])
        ] },
        { cap: "Every lock has three hints. A hint never costs a try.", turns: [
          gscU("Examine the workbench"),
          gscAi("Escape", GS_ES1.bench),
          gscU("Give me a hint for the drawer"),
          gscAi("Escape", "Count the gears’ teeth, and read each count as a letter.", [{ type: "facts", items: [{ label: "Lock", value: "The workbench drawer" }, { label: "Hint", value: "1 of 3" }] }])
        ] },
        { cap: "Out, with your time against par.", turns: [
          gscU("I try my answer on the oak door lock"),
          gscAi("Escape", "The lock gives and the oak door swings open. Escaped in 28 min, under par, with 1 hint and 2 wrong tries.", null, [{ type: "result", title: "The Clockmaker’s Study", status: "Escaped", stats: [{ label: "Time", value: "28 min, under par" }, { label: "Hints", value: 1 }, { label: "Wrong tries", value: 2 }], actions: GSC_WIN }])
        ] }
      ],
      casebook: [
        { cap: "Three guests were still up. Sixteen turns to find out why.", turns: [
          gscU("Play Casebook on After Pixels"),
          gscAi("Casebook", ["**The Last Night at Gull Point.** The hotel’s owner was found at the foot of the cliff stair at midnight. Three guests were still up.", "You have sixteen turns. Where do you start?"])
        ] },
        { cap: "Every statement is kept word for word, so any story can be checked.", turns: GSC_CB_SEARCH },
        { cap: "The evidence breaks her story.", turns: GSC_CB_LIE }
      ],
      // Delve: the product page's four chats, copied from the deployed Delve page (delve.page.ts on the monorepo's main), Delve #40, The Orc Caves under Raven Hill.
      // Each block is the design system's part for what the game's script has the AI draw: entities, roll, track (health and threat).
      delve: [
        { cap: "See each hero’s strengths, health and defence side by side before you pick.", turns: [
          gscU("Play Delve on After Pixels"),
          gscAi(
            "Delve",
            ["**Delve #40: The Orc Caves under Raven Hill**", "Orcs from the caves under Raven Hill have burned the watchtower above Brackenford. At dawn they march on the village.", "Which hero will you take?"],
            null,
            [{ type: "entities", title: "Heroes", items: [{ name: "Garrick, the Knight", line: "Best at Strength, Constitution · 23 HP · Defence 10" }, { name: "Tamsin, the Ranger", line: "Best at Dexterity, Charisma · 21 HP · Defence 14" }, { name: "Selwyn, the Wizard", line: "Best at Intelligence, Wisdom · 17 HP · Defence 12" }] }]
          )
        ] },
        { cap: "A slip costs you health. Then try it another way.", turns: [
          gscU("I cross slowly and test every plank"),
          gscAi("Delve", "The fourth plank snaps under your boot. You swing down hard against the rock and haul yourself back. Deep in the hill, the drums beat faster.", null, [{ type: "roll", label: "Dexterity", roll: 6, mod: 1, target: 12, result: "miss", outcome: "Failure · 4 damage" }, { type: "track", items: [{ label: "Garrick’s health", value: 19, max: 23, tone: "health" }] }]),
          gscU("I haul myself along the ropes"),
          gscAi("Delve", "You grip the ropes and haul yourself across, hand over hand, to the far side.", null, [{ type: "roll", label: "Strength", roll: 15, mod: 3, target: 12, result: "hit", outcome: "Success" }])
        ] },
        { cap: "Every hero has a heavy swing of their own, and it hits harder.", turns: [
          gscU("I use Sunder on the troll"),
          gscAi("Delve", "Your blade bites deep, and the troll roars loud enough to shake dust from the roof. Its club swings round in answer, and your shield takes the worst of it.", null, [{ type: "roll", label: "Sunder", roll: 13, mod: 3, target: 14, result: "hit", outcome: "Hit · 7 damage" }])
        ] },
        { cap: "Your result is ready to post, with the moments that made your run.", turns: [
          gscU("Sunder, on the orc chief"),
          gscAi("Delve", ["**The Orc Caves under Raven Hill: Won**", "Skarn, the orc chief, crashes down among his own war drums, and the caves fall silent.", "You climb out into the grey light of dawn. The drums are silent, and Brackenford wakes safe."], null, [{ type: "roll", label: "Sunder", roll: 20, mod: 3, target: 14, result: "hit", outcome: "Critical hit · 14 damage" }]),
          gscU("Can I get the share card?"),
          gscAi("Delve", "Here’s your share card:", null, [{ type: "mono", text: "The Orc Caves under Raven Hill\nGarrick the Knight · ✅ Brackenford is safe · 17 rolls · longest streak 3\nBest roll 🟩19 · Worst roll 🟥2 · Last roll ✨20\nhttps://afterpixels.com/discover/delve" }])
        ] }
      ],
      barrow: [
        { cap: "Choose a hero. The engine sets the world.", turns: [
          gscU("Play The Barrow of Hollowmere on After Pixels"),
          gscAi("The Barrow of Hollowmere", ["Mist lies on the marsh, and the village of Hollowmere has lost its bell to the barrow. Elder Maud is asking for help.", "Will you go as a fighter, a rogue or a wizard?"])
        ] },
        { cap: "Every attack is a roll the engine makes, and the dice are the truth.", turns: [
          gscU("I attack the skeleton with my longsword"),
          gscAi("The Barrow of Hollowmere", "Your blade bites through old bone. The barrow skeleton falls apart on the stone.", [{ type: "mono", text: "Attack  d20 14 + 5 = 19 vs 13\nHit, 8 damage" }])
        ] },
        { cap: "Stop when you like. Your hero carries on to the next chapter.", turns: [
          gscU("I ring the bell in the chapel tower"),
          gscAi("The Barrow of Hollowmere", "The Bell of Hollowmere is home. The mist draws back from the marsh. Your hero is ready for the next chapter.", [{ type: "mono", text: "Quest complete\n+100 XP" }])
        ] }
      ],
      hunter: [
        { cap: "Grey dawn. The band sets out without waiting.", turns: [
          gscU("Play 36,000 Summers Ago on After Pixels"),
          gscAi("36,000 Summers Ago", ["Grey dawn. The fire is ash and the band is already moving. Hunters head for the cliffs; gatherers set out for the plateau.", "What do you do?"])
        ] },
        { cap: "The engine rolls the dice and keeps the time.", turns: [
          gscU("I follow the gatherers up to the plateau"),
          gscAi("36,000 Summers Ago", "Ren shows you where wild onions grow under the scree. By midday your bag is heavy.", [{ type: "roll", label: "Foraging", roll: 14, mod: 2, target: 12, result: "hit" }])
        ] },
        { cap: "At the fire you hear what you missed.", turns: [
          gscU("I head back to the fire at dusk"),
          gscAi("36,000 Summers Ago", ["The hunters are back with one ibex and a story: the young ones lost the herd at the river.", "You weren’t at the river. Next time, you might be."])
        ] }
      ]
    };
    GS_HERO_CHAT = GS_CHATS.delve.flatMap((c) => c.turns);
  }
  const cbMake = (id, week, month, title, played, verdict, total, rec) => {
    const turns = rec.filter((r) => r.c !== "A");
    const lies = turns.filter((r) => r.c === "B").length;
    return { id, week, month, title, played, live: played && !verdict, verdict, total, turns: turns.length, lies, searched: turns.filter((r) => r.c === "F").length, seq: turns.map((r) => r.c).join(""), rec };
  };
  const CB_ID = "gull";
  const CB_TITLE = "The Last Night at Gull Point";
  const CB_CAST = ["Maeve Doyle", "Tobias Pike", "Dr. Celia Rourke"];
  let CB_DONE;
  let CB_LIVE;
  let CB_BEGUN;
  let CB_ALL;
  let CB_BY_SID;
  const cbDone = (gs) => CB_BY_SID[gsEdPick("casebook", gs)] || CB_DONE;
  const cbRight = (p) => p.src.verdict === "right";
  let CB_ACH;
  let CB_BADGES;
  const cbLies = (n) => n === 1 ? "1 lie exposed" : n + " lies exposed";
  const cbShareLines = (c) => ["Casebook: " + c.title, (c.verdict === "right" ? "✅ solved" : "❌ wrong accusation") + " · " + c.turns + " of 16 turns · " + cbLies(c.lies), gsLink("casebook")];
  const cbRecap = (c) => c.live ? "You’ve used " + c.turns + " of 16 turns and exposed " + (c.lies === 1 ? "1 lie" : c.lies + " lies") + ". You haven’t named the killer yet." : "You used " + c.turns + " of 16 turns and exposed " + c.lies + " of " + c.total + " lies.";
  function initGsCasebookData() {
    CB_DONE = { ...cbMake(CB_ID, "5 October", "October", CB_TITLE, true, "right", 4, GS_CB_REC), cast: CB_CAST, places: 4 };
    CB_BY_SID = {
      casebook: CB_DONE,
      "casebook-hard": { ...cbMake(CB_ID, "5 October", "October", CB_TITLE, true, "right", 4, GS_CB_HARD), cast: CB_CAST, places: 4 },
      "casebook-failed": { ...cbMake(CB_ID, "5 October", "October", CB_TITLE, true, "wrong", 4, GS_CB_FAILED), cast: CB_CAST, places: 4 }
    };
    CB_LIVE = { ...cbMake(CB_ID, "5 October", "October", CB_TITLE, true, null, 4, GS_CB_REC.filter((r) => r.c !== "A").slice(0, 6)), cast: CB_CAST };
    CB_BEGUN = { ...cbMake(CB_ID, "5 October", "October", CB_TITLE, true, null, 4, []), cast: CB_CAST };
    CB_ALL = [CB_LIVE];
    CB_ACH = [
      { k: "first", n: "First Lie Exposed", how: "Expose a suspect’s lie with proof.", first: true, by: (p) => p.src.lies >= 1 },
      { k: "solved", n: "Case Solved", how: "Name the killer.", first: true, by: cbRight },
      { k: "eleven", n: "Solved in Eleven Turns", how: "Name the killer using eleven turns or fewer.", first: true, by: (p) => cbRight(p) && p.src.turns <= 11 },
      { k: "every", n: "Every Lie Exposed", how: "Expose every lie in one case.", first: true, by: (p) => p.src.lies === p.src.total },
      { k: "rooms", n: "Every Room Searched", how: "Search every place in one case.", first: true, by: (p) => p.src.searched >= p.src.places },
      { k: "quick", n: "Solved in Eight Turns", how: "Name the killer using eight turns or fewer.", first: true, by: (p) => cbRight(p) && p.src.turns <= 8 },
      { k: "five", n: "Five Cases Solved", how: "Solve five cases.", of: 5, count: (ps) => ps.filter(cbRight) },
      { k: "ten", n: "Ten Cases Solved", how: "Solve ten cases.", of: 10, count: (ps) => ps.filter(cbRight) }
    ];
    CB_BADGES = {
      first: ["#1D1B3A", [["path", 'd="M7 40L21 12L35 40Z"', "#F2EBE0"], ["rect", 'x="28" y="7" width="13" height="13"', "#D66847"]]],
      solved: ["#163328", [["circle", 'cx="24" cy="20" r="11"', "#4CC38A"], ["rect", 'x="10" y="36" width="28" height="5"', "#F2EBE0"]]],
      eleven: ["#1D1B3A", [["rect", 'x="7" y="28" width="7" height="13"', "#328A88"], ["rect", 'x="17" y="20" width="7" height="21"', "#328A88"], ["rect", 'x="27" y="12" width="7" height="29"', "#328A88"], ["circle", 'cx="40" cy="9" r="4"', "#F2EBE0"]]],
      every: ["#421A28", [["path", 'd="M7 41V17A24 24 0 0 1 31 41Z"', "#E5A63B"], ["rect", 'x="33" y="7" width="8" height="8"', "#A390B2"], ["rect", 'x="33" y="19" width="8" height="8"', "#A390B2"]]],
      five: ["#163328", [5, 13, 21, 29, 37].map((x) => ["rect", 'x="' + x + '" y="12" width="5" height="24"', "#E5A63B"])],
      quick: ["#163328", [["path", 'd="M8 38L24 10L40 38Z"', "#D66847"], ["circle", 'cx="38" cy="10" r="4"', "#F2EBE0"]]],
      ten: ["#421A28", [7, 15, 23, 31, 39].flatMap((x) => [["rect", 'x="' + (x - 3) + '" y="14" width="6" height="8"', "#F2EBE0"], ["rect", 'x="' + (x - 3) + '" y="26" width="6" height="8"', "#E5A63B"]])],
      rooms: ["#163328", [["circle", 'cx="20" cy="20" r="11"', "#328A88"], ["rect", 'x="29" y="29" width="12" height="12"', "#F2EBE0"]]]
    };
  }
  const GS_LIBRARY = {};
  const GS_EDITIONS = {};
  const GS_SESSION_BODY = {};
  const GS_NOW = {};
  const cbGo = (gs, sid) => gs.go("casebook", sid ? { page: "record", sid } : { page: "record" });
  const cbWeek = (gs) => lbWeekDone(gs) ? cbDone(gs) : gs.review.begun ? CB_BEGUN : CB_LIVE;
  let CB_FIRST;
  const cbFirstOf = (gs) => {
    const st = phFirstSt ? phFirstSt(gs, "casebook") : "done";
    if (st === "none") return null;
    return st === "live" ? CB_LIVE : cbDone(gs);
  };
  const cbStatus = (c) => !c.played ? { kind: "none", label: "Not played" } : c.live ? { kind: "live", label: "In progress" } : { kind: c.verdict === "right" ? "ok" : "bad", label: GS_RESULT.casebook({ ok: c.verdict === "right" }) };
  let CB_KINDS;
  const cbCap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const CbOut = ({ r }) => {
    if (r.act === "Show evidence") return /* @__PURE__ */ React$1.createElement("span", { className: "lb-out" + (r.c === "B" ? " is-hit" : "") }, r.out);
    if (r.act === "Search") return /* @__PURE__ */ React$1.createElement("span", { className: "lb-out" + (r.c === "F" ? " is-found" : "") }, r.out);
    return null;
  };
  const CbCase = ({ c }) => {
    const gs = useGs();
    const rec = c.rec.map((r, i) => ({ ...r, n: i + 1 }));
    const acc = rec.find((r) => r.c === "A");
    const ed = edList(gs, "casebook").find((x) => x.key === String(c.id));
    const share = !c.live && /* @__PURE__ */ React$1.createElement(LbShare, { lines: cbShareLines(c) });
    const acts = c.live ? /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: () => gs.playReq({ kind: "edition", e: ed }) }, "Play") : share || null;
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbBackTo, { gid: "casebook" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-top" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, "A CASE"), /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1" }, c.title)), acts && /* @__PURE__ */ React$1.createElement("div", { className: "gs-pairwrap" }, acts)), !c.live && /* @__PURE__ */ React$1.createElement("p", { style: { margin: 0 } }, GS_ONCE_LINE), /* @__PURE__ */ React$1.createElement("section", { className: "lb-card" }, /* @__PURE__ */ React$1.createElement("dl", { className: "lb-figs" }, /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement("dt", null, "Result"), /* @__PURE__ */ React$1.createElement("dd", null, /* @__PURE__ */ React$1.createElement(LbResult, { s: cbStatus(c) }))), /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement("dt", null, "Turns used"), /* @__PURE__ */ React$1.createElement("dd", null, c.turns, /* @__PURE__ */ React$1.createElement("span", { className: "lb-of" }, " of 16"))), /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement("dt", null, "Lies exposed"), /* @__PURE__ */ React$1.createElement("dd", null, c.lies, !c.live && /* @__PURE__ */ React$1.createElement("span", { className: "lb-of" }, " of " + c.total))), /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement("dt", null, "You accused"), /* @__PURE__ */ React$1.createElement("dd", null, acc ? acc.what : /* @__PURE__ */ React$1.createElement("span", { className: "lb-of" }, "No one yet"))))), /* @__PURE__ */ React$1.createElement("div", { className: "lb-kinds" }, CB_KINDS.map(([act, name]) => {
      const rs = rec.filter((r) => r.act === act);
      return /* @__PURE__ */ React$1.createElement("section", { key: act, className: "lb-box" }, /* @__PURE__ */ React$1.createElement("div", { className: "lb-kindhead" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, name), /* @__PURE__ */ React$1.createElement("span", { className: "gs-muted" }, rs.length === 1 ? "1 turn" : rs.length + " turns")), rs.length ? /* @__PURE__ */ React$1.createElement("ol", { className: "lb-turns" }, rs.map((r) => /* @__PURE__ */ React$1.createElement("li", { key: r.n }, /* @__PURE__ */ React$1.createElement("span", { className: "lb-tn" }, "Turn " + r.n), /* @__PURE__ */ React$1.createElement("span", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement("span", null, cbCap(r.what)), /* @__PURE__ */ React$1.createElement(CbOut, { r }))))) : /* @__PURE__ */ React$1.createElement("p", { className: "lb-none gs-muted" }, "You haven’t taken one of these yet."));
    })));
  };
  const CbLibrary = () => {
    const gs = useGs();
    const access = lbAccess(gs, "casebook");
    const pass = access === "all";
    const sid = gs.route.sid;
    const k = gs.view + (gs.sub.hadPass ? "u" : "") + (lbWeekDone(gs) ? "d" : "");
    const c = sid && (!pass && sid === CB_FIRST.id ? cbFirstOf(gs) : pass && sid === CB_LIVE.id ? cbWeek(gs) : null);
    if (c) return /* @__PURE__ */ React$1.createElement(CbCase, { key: k + sid, c });
    const ach = phAch(gs, "casebook", CB_ACH);
    return /* @__PURE__ */ React$1.createElement("main", { key: k, className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id: "casebook" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, pass ? !lbNow(gs, "casebook") ? /* @__PURE__ */ React$1.createElement(LbFreshNow, { gid: "casebook", title: CB_LIVE.title, line: "You haven’t opened the case yet. Ask the question they haven’t prepared for.", span: true, onPlay: () => gs.play(GS_NAME.casebook) }) : /* @__PURE__ */ React$1.createElement(CbNow, { c: cbWeek(gs) }) : null, /* @__PURE__ */ React$1.createElement(LbAch, { items: ach, badges: CB_BADGES, access, ed: GS_GAMES.casebook.ed }), /* @__PURE__ */ React$1.createElement(LbRecent, { title: "Your cases", allLabel: "See in History", empty: "Your cases appear here once you have played one." })));
  };
  const registerCasebook = () => {
    GS_LIBRARY.casebook = CbLibrary;
    GS_EDITIONS.casebook = (gs) => edRuns(gs, "casebook", { all: CB_ALL, done: CB_DONE, doneStatus: (g) => cbStatus(cbDone(g)), status: cbStatus, openCur: (g, x) => cbGo(g, x.id), open: (g, x) => cbGo(g, x.id) });
  };
  function initGsCasebook() {
    CB_FIRST = CB_DONE;
    CB_KINDS = [["Show evidence", "Evidence shown"], ["Search", "Searches"], ["Question", "Questions"]];
  }
  let BW_CH1;
  let BW_CH2;
  let BW_T1;
  let BW_T2;
  let BW_REC1;
  const bwEds = (gs) => {
    const out = gs.view === "out";
    const plays = out || !phVisible ? [] : phVisible(gs).filter((p) => p.gid === "barrow");
    const st = (key) => {
      const p = plays.find((x) => x.ed === key);
      return out ? null : p ? p.status : { kind: "none", label: "Not played" };
    };
    const open = (key) => {
      const p = plays.find((x) => x.ed === key);
      return p ? () => p.open(gs) : null;
    };
    return [
      { key: "bw2", gid: "barrow", n: 2, title: BW_T2, date: "", nodate: true, month: "October", free: false, now: true, status: st("bw2"), open: open("bw2") },
      { key: "bw1", gid: "barrow", n: 1, title: BW_T1, date: "", nodate: true, month: "October", free: true, now: false, status: st("bw1"), open: open("bw1") }
    ];
  };
  const registerBarrowLibrary = () => {
    GS_EDITIONS.barrow = bwEds;
  };
  let CPR_BW_JOURNAL;
  let BW_ACH;
  let BW_BADGES;
  function initGsBarrowLibrary() {
    BW_CH1 = { title: GS_PAGES.barrow.week.title, line: GS_PAGES.barrow.week.line };
    BW_CH2 = { title: GS_PAGES.barrow.week2.title, line: GS_PAGES.barrow.week2.line };
    BW_T1 = "The Barrow of Hollowmere";
    BW_T2 = "The Barrow of Hollowmere — Chapter 2: The Abbey on the Mere";
    BW_REC1 = { earns: ["seal", "deep"] };
    CPR_BW_JOURNAL = [
      [1, "Wren the Rogue took up Elder Maud’s quest: Recover the Bell of Hollowmere from the barrow and bring it home to the village."],
      [1, "Reached St. Ebba’s churchyard."],
      [1, "Took the Storm lantern."],
      [1, "Forced a way through the lodge door."],
      [1, "Reached The sexton’s lodge."],
      [1, "Took the Iron key."],
      [1, "Rested and recovered. Session 1 ended."],
      [2, "Reached Whisperwood."],
      [2, "Defeated Grey wolf in Whisperwood."],
      [2, "Defeated Grey wolf in Whisperwood."],
      [2, "Reached The barrow mound."],
      [2, "Opened the barrow door with the Iron key."],
      [2, "Rested and recovered. Session 2 ended."],
      [3, "Reached The barrow hall."],
      [3, "Defeated Barrow skeleton in The barrow hall."],
      [3, "Defeated Barrow skeleton in The barrow hall."],
      [3, "Reached The wight’s crypt."],
      [3, "Defeated The barrow wight in The wight’s crypt."],
      [3, "Wren reached level 2."],
      [3, "Took the Bell of Hollowmere."],
      [3, "Rang the Bell of Hollowmere in the chapel tower again. The mist drew back from the marsh. Quest complete."]
    ];
    GS_SESSIONS["gs-pu-barrow-ch1"] = {
      kind: "chapter",
      gid: "barrow",
      edKey: "bw1",
      game: GS_GAMES.barrow.name,
      art: "barrow",
      result: "Quest complete",
      figures: ["3 sessions", "Level 2"],
      lines: CPR_BW_JOURNAL.map(([n, t]) => ["Session " + n, t]),
      share: "Quest complete",
      shareLines: ["Adventure: The Barrow of Hollowmere", "Wren the Rogue, level 2 · ✅ Bell returned · 3 sessions"],
      credit: true
    };
    BW_ACH = [
      { k: "seal", n: "Into the Barrow", how: "Open the barrow door.", first: true, by: (p) => p.src.earns.includes("seal") },
      { k: "deep", n: "The Wight’s Crypt", how: "Reach the wight’s crypt.", first: true, by: (p) => p.src.earns.includes("deep") },
      { k: "unhurt", n: "Out Without a Scratch", how: "Finish Chapter 1 with full HP.", first: true, by: (p) => p.src.earns.includes("unhurt") }
    ];
    BW_BADGES = lbAutoBadges(BW_ACH);
  }
  const gsKind = (c) => c.charAt(0) + c.slice(1).toLowerCase();
  const gsKinds = () => GS_GAME_ORDER.map((k) => GS_GAMES[k].category).filter((c, i, a) => a.indexOf(c) === i);
  const gsFind = (q, k) => {
    const s = gsNorm(q);
    return !s || gsNorm(GS_GAMES[k].name).includes(s);
  };
  let GS_LIB_READY;
  function initGsDiscover() {
    GS_LIB_READY = { barrow: "Chapter 1 is ready", word: "Today’s word is ready", groups: "Today’s groups are ready", mystery: "Today’s case is ready", where: "Today’s country is ready", chain: "Today’s chain is ready", salvage: "Today’s sea is ready", common: "Today’s threads are ready", escape: "This week’s room is ready", hunter: "Today’s hunt is ready" };
  }
  const CPR_DEFAULTS = { bwDone: false, newEds: "seed", lapsed: "seed", freeNew: true };
  let cprStore;
  const useCpr = () => {
    const [, bump] = React$1.useState(0);
    React$1.useEffect(() => {
      const f = () => bump((n) => n + 1);
      cprStore.subs.add(f);
      return () => cprStore.subs.delete(f);
    }, []);
    return cprStore.v;
  };
  let CPR_STAGE;
  let CPR_SHOWN;
  const cprLocked = (gs, k) => CPR_STAGE[k] === "pass" && gs.view !== "pass";
  const cprFirstFree = (gs, k) => CPR_STAGE[k] === "first" && gs.view !== "pass";
  let CPR_LAPSED;
  const cprLapsedOf = (id) => (CPR_LAPSED[cprStore.get().lapsed] || CPR_LAPSED.seed)[id] || { used: true, pass: true };
  const cprFirstState = (gs, id) => {
    if (gs.view === "pass") return id === "barrow" && cprStore.get().bwDone && !!phFirstPlay(gs, id) ? "done" : "pass";
    if (!phFirstPlay(gs, id)) return "none";
    if (gsLapsed(gs)) return cprLapsedOf(id).used ? id === "delve" && !lbWeekDone(gs) ? "live" : "done" : "none";
    if (gsFresh(gs)) return "none";
    if (id === "barrow") return cprStore.get().bwDone ? "done" : "none";
    if (id === "escape" && phSeedNew(gs, "escape")) return "none";
    if (!lbWeekDone(gs)) return "live";
    return "done";
  };
  const cprPlayed = (gs, k) => {
    if (GS_GAMES[k].added) return false;
    if (cprStore.get().newEds === "most" && !gsFresh(gs)) return k === "word";
    if (gsFresh(gs)) return false;
    if (k === "barrow") {
      const s = cprFirstState(gs, "barrow");
      return s === "live" || s === "done";
    }
    if (k === "hunter") return gs.view === "pass" || gsLapsed(gs);
    return true;
  };
  let CPR_NUM;
  const cprPassLine = () => {
    const st = Object.values(CPR_STAGE);
    const n = st.filter((k) => k === "daily").length;
    const first = st.includes("first");
    const parts = [];
    if (n) parts.push((CPR_NUM[n] || String(n)) + " daily puzzle" + (n > 1 ? "s" : ""));
    if (first) parts.push(parts.length ? "the start of select games" : "The start of select games");
    const p1 = parts.length ? parts.join(" and ") + (parts.length > 1 || n > 1 ? " come" : " comes") + " with your account. " : "";
    return { p1, lead: (parts.length ? "Everything else" : "Everything") + " comes with " };
  };
  const cprBoxCopy = (id) => {
    const k = CPR_STAGE[id];
    const u = GS_GAMES[id].ed[0];
    const U = u.toUpperCase();
    if (k === "daily" && id === "groups") return null;
    if (k === "daily") {
      const no = { word: 34, mystery: 64 }[id];
      return ["TODAY’S " + U + " · #" + no, "Free with an account. A new " + u + " every day."];
    }
    if (k === "first") return [id === "barrow" ? "CHAPTER 1" : "THE FIRST " + U, "The first " + u + " is free with an account. Every " + u + " after it needs the Pass."];
    if (k === "pass") return ["WITH THE PASS", (GS_NAME[id] || GS_GAMES[id].name) + " comes with the Pass."];
    return null;
  };
  let GsPassStage;
  function initGsPassStore() {
    cprStore = {
      v: { ...CPR_DEFAULTS },
      subs: /* @__PURE__ */ new Set(),
      get() {
        return this.v;
      },
      set(p) {
        this.v = { ...this.v, ...p };
        this.subs.forEach((f) => f());
      }
    };
    CPR_STAGE = Object.fromEntries(GS_GAME_ORDER.map((k) => [k, GS_GAMES[k].access]));
    CPR_SHOWN = GS_GAME_ORDER.filter((k) => !!CPR_STAGE[k]);
    CPR_LAPSED = {
      seed: { escape: { used: true, pass: false }, delve: { used: true, pass: true }, barrow: { used: true, pass: true } },
      every: { escape: { used: false, pass: true }, barrow: { used: true, pass: true }, delve: { used: true, pass: false } }
    };
    CPR_NUM = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
    GsPassStage = cprStore;
  }
  const ESX_ROOM = {
    text: "A dim study at the top of a narrow house: a workbench under a cold lamp, a glass cabinet of pocket watches, a tall case clock, a portrait of a girl, and a fireplace with carved panelling. Grey light seeps through a small round window. The door behind you is shut fast.",
    lit: "Late-afternoon sun pours through the round window, and a single beam crosses the study: first over the workbench, then the portrait, then the glass cabinet, and last the fireplace, where a panel has swung back on a narrow oak door."
  };
  const ESX_OBJS = [
    {
      id: "bench",
      key: "workbench",
      name: "The workbench",
      text: "A workbench scattered with tools. On a tray sits a train of four brass gears with 20, 9, 3 and 11 teeth. The crank turns the 20-tooth gear, which turns the 9, which turns the 3, which turns the 11. The tray reads “One tooth, one letter.” Below it, a drawer with a four-letter lock.",
      open: "A workbench scattered with tools. On a tray sits a train of four brass gears with 20, 9, 3 and 11 teeth, and the crank still turns them. Below it, the drawer hangs open and empty.",
      lit: "A workbench scattered with tools, now in a bar of sunlight. Where the beam lands, a letter scratched into the wood, too faint to see before, stands out in shadow: T. The gear tray sits beside it, and the drawer hangs open."
    },
    {
      id: "cabinet",
      key: "glass cabinet",
      name: "The glass cabinet",
      text: "A glass cabinet with a four-digit lock. Through the glass, four pocket watches hang on tagged chains: Thursday’s shows nine o’clock, Monday’s seven, Wednesday’s one, Tuesday’s four. A brass plate on the frame: “My code is my watches’ hours, Monday to Thursday.”",
      lit: "A glass cabinet with a four-digit lock. Four pocket watches hang on tagged chains: Thursday’s shows nine o’clock, Monday’s seven, Wednesday’s one, Tuesday’s four. A brass plate on the frame: “My code is my watches’ hours, Monday to Thursday.” The sunlight through the glass throws a shadow on the wall behind, where the watch chains hang in the curve of a letter: C."
    },
    {
      id: "clock",
      key: "case clock",
      name: "The case clock",
      text: "A tall case clock, stopped, its hands stiff. There is a winding hole in its face.",
      lit: "A tall case clock, ticking again, its hands at a quarter to four."
    },
    {
      id: "portrait",
      key: "portrait",
      name: "The portrait",
      text: "A girl of about ten, reaching up to a tall clock, a locket at her throat lost in the gloom. Beneath, in Ezra’s hand: “Ada.”",
      lit: "A girl of about ten, reaching up to a tall clock. The sunbeam catches the gilt locket at her throat, and you see it is shaped like a letter: O. Beneath, in Ezra’s hand: “Ada.”"
    },
    {
      id: "fireplace",
      key: "fireplace",
      name: "The fireplace",
      text: "Cold ashes in an iron grate. The panelling beside it is carved with tiny gears, too shadowed to make out.",
      lit: "Cold ashes in an iron grate. In the low, raking light, one of the tiny gears carved in the panelling shows a letter cut into its centre: K. Beside it, a narrow oak door stands in the wall."
    }
  ];
  const ESX_OAK = { id: "oak", key: "oak door", name: "The oak door", text: GS_ES1.door };
  const ESX_KEY = { id: "key", name: "Brass winding key", text: "A small brass key, its bow shaped like a clock face.", use: "Used on the case clock" };
  const esxKeyOf = (n) => n.replace(/^the /i, "").toLowerCase();
  const esxCap = (n) => n.replace(/^./, (c) => c.toUpperCase());
  const esxRead = (sid) => {
    const objs = ESX_OBJS.slice();
    const extra = [];
    const seen = /* @__PURE__ */ new Set();
    const text = {};
    const fixed = /* @__PURE__ */ new Set();
    const notes = [];
    let room = ESX_ROOM.text;
    let n = 0;
    const at = {};
    const stamp = (id) => {
      if (!(id in at)) at[id] = ++n;
    };
    let held = false;
    let used = false;
    let reveal = false;
    const objOf = (k) => objs.find((o) => o.key === k) || (k === ESX_OAK.key ? ESX_OAK : null) || extra.find((o) => o.key === k);
    const rewrite = (field) => objs.forEach((o) => {
      if (o[field]) {
        text[o.id] = o[field];
        fixed.add(o.id);
      }
    });
    GS_SESSIONS[sid].lines.forEach(([label, what = "", res = "", more]) => {
      let m;
      if (label === "Item") {
        held = true;
        stamp("key");
        return;
      }
      if (!/^Move \d+$/.test(label)) return;
      if (m = /^Examined the (.+)$/.exec(what)) {
        let o = objOf(m[1]);
        if (!o) {
          o = { id: m[1], key: m[1], name: "The " + m[1], text: res };
          extra.push(o);
        }
        seen.add(o.id);
        stamp(o.id);
        if (!fixed.has(o.id)) text[o.id] = res;
        return;
      }
      if (m = /^Used the brass winding key on the (.+)$/.exec(what)) {
        used = true;
        const o = objOf(m[1]);
        if (o && more) {
          text[o.id] = more;
          fixed.add(o.id);
        }
        return;
      }
      const typed = /^Tried (\S+) on (.+)$/.exec(what);
      const mech = /^Set (the .+?): /.exec(what);
      const name = typed ? typed[2] : mech && mech[1];
      if (!name) return;
      if (typed ? res === "Wrong" : /^\d+ of \d+ .* into place\.$/.test(res)) return;
      if (res !== "Out") {
        notes.push({ id: esxKeyOf(name), name: esxCap(name), text: res, kind: "note" });
        stamp(esxKeyOf(name));
      }
      if (esxKeyOf(name) === "workbench drawer" && res === GS_ES1.drawer) {
        held = true;
        stamp("key");
        rewrite("open");
      }
      if (esxKeyOf(name) === "clock hands") {
        reveal = true;
        if (res === GS_ES1.hands) {
          room = ESX_ROOM.lit;
          rewrite("lit");
        }
      }
    });
    const shown = [...objs, ...extra, ...reveal || seen.has(ESX_OAK.id) ? [ESX_OAK] : []].map((o) => ({ id: o.id, kind: "thing", name: o.name, seen: seen.has(o.id), text: text[o.id] || o.text, at: at[o.id] }));
    return { room, shown, held, used, notes: notes.map((x) => ({ ...x, at: at[x.id] })), keyAt: at.key };
  };
  const esxGroups = (sid) => {
    const r = esxRead(sid);
    return [
      { key: "room", head: "Room", items: [{ id: "room", kind: "room", name: "The room", text: r.room, at: 0 }, ...r.shown] },
      { key: "pockets", head: "Pockets", items: r.held ? [{ ...ESX_KEY, kind: "item", used: r.used, at: r.keyAt }] : [] },
      { key: "notes", head: "Notes", items: r.notes }
    ];
  };
  const esxOpens = (it) => it.kind === "thing" ? it.seen : it.kind === "item" ? !it.used : true;
  const esxThings = (grp) => grp.items.filter((i) => i.kind === "thing");
  const esxCount = (grp) => grp.key === "room" ? esxThings(grp).filter((i) => i.seen).length + "/" + esxThings(grp).length : grp.key === "pockets" ? String(grp.items.filter((i) => !i.used).length) : String(grp.items.length);
  const esxCountParts = (grp) => {
    const c = esxCount(grp);
    const i = c.indexOf("/");
    return i < 0 ? [c, ""] : [c.slice(0, i), c.slice(i)];
  };
  const esxShortName = (it) => it.kind === "room" ? it.name : it.name.replace(/^The /, "").replace(/^./, (c) => c.toUpperCase());
  const ESX_POUCH = "M5 9h14l-1.5 11h-11zM9 9V7a3 3 0 0 1 6 0v2";
  const ESX_DOOR = "M6 21V3.5h12V21M3.5 21h17M14.5 12.5h.01";
  const EsxIcon = ({ d, cls }) => /* @__PURE__ */ React$1.createElement("span", { className: cls, "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("svg", { viewBox: "0 0 24 24", width: "16", height: "16", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "square", strokeLinejoin: "miter" }, /* @__PURE__ */ React$1.createElement("path", { d })));
  const EsxMark = ({ it }) => {
    if (it.kind === "item") return /* @__PURE__ */ React$1.createElement(EsxIcon, { d: ESX_POUCH, cls: "dv4-g esx-g" + (it.used ? " is-used" : "") });
    if (it.kind === "room") return /* @__PURE__ */ React$1.createElement(EsxIcon, { d: ESX_DOOR, cls: "esx-mk esx-door" });
    if (it.kind === "note") return /* @__PURE__ */ React$1.createElement("span", { className: "esx-mk", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("i", { className: "esx-slip" }));
    return /* @__PURE__ */ React$1.createElement("span", { className: "esx-mk", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("i", { className: "esx-sq" + (it.seen ? "" : " is-unread") }));
  };
  const ESX_GMARK = { room: { kind: "room" }, notes: { kind: "note" }, pockets: { kind: "item", used: false } };
  const esxReveal = (el, wait = 260) => setTimeout(() => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const lim = window.innerHeight - 150;
    if (r.bottom > lim) window.scrollBy({ top: Math.max(0, Math.min(r.bottom - lim, el.closest(".esx-sheet").getBoundingClientRect().top - 80)), behavior: "smooth" });
  }, wait);
  const useEsxReveal = (ref, key) => React$1.useEffect(() => {
    if (!key || !ref.current) return void 0;
    const t = esxReveal(ref.current);
    return () => clearTimeout(t);
  }, [key]);
  const EsxRead = ({ it }) => /* @__PURE__ */ React$1.createElement("div", { key: it.id, className: "esx-read esx-in" }, /* @__PURE__ */ React$1.createElement("span", { className: "esx-nm" }, /* @__PURE__ */ React$1.createElement(EsxMark, { it }), /* @__PURE__ */ React$1.createElement("b", null, it.name)), /* @__PURE__ */ React$1.createElement("p", { className: "esx-tx" }, it.text));
  const EsxStill = ({ it }) => /* @__PURE__ */ React$1.createElement("div", { className: "esx-still esx-chip " + (it.kind === "thing" ? "is-unread" : "is-used"), "aria-label": it.name + ", " + (it.kind === "thing" ? "not looked at" : it.use.toLowerCase()) }, /* @__PURE__ */ React$1.createElement(EsxMark, { it }), /* @__PURE__ */ React$1.createElement("span", { className: "esx-rn" }, esxShortName(it)));
  const EsxChip = ({ it, sel, pick }) => esxOpens(it) ? /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "esx-chip", "aria-expanded": sel === it.id, onClick: () => pick(it.id) }, /* @__PURE__ */ React$1.createElement(EsxMark, { it }), /* @__PURE__ */ React$1.createElement("b", null, esxShortName(it))) : /* @__PURE__ */ React$1.createElement(EsxStill, { it });
  const EsxReader = ({ it }) => {
    const read = React$1.useRef(null);
    useEsxReveal(read, it && it.id);
    return /* @__PURE__ */ React$1.createElement("div", { ref: read }, /* @__PURE__ */ React$1.createElement(DS.SheetFold, { open: !!it }, it && /* @__PURE__ */ React$1.createElement(EsxRead, { it })));
  };
  const EsxChips = ({ grp, sel, pick }) => /* @__PURE__ */ React$1.createElement("div", { key: grp.key, className: "esx-chips esx-in", role: "group", "aria-label": grp.head }, grp.items.map((it) => /* @__PURE__ */ React$1.createElement(EsxChip, { key: it.id, it, sel, pick })));
  const esxLastLine = (sid) => GS_SESSIONS[sid].lines.filter(([label]) => /^(Move \d+|Hint|Item)$/.test(label)).pop();
  const esxLatest = (sid) => {
    const last = esxLastLine(sid);
    if (!last) return null;
    const [label, what = "", res = "", more = ""] = last;
    let l1;
    let l2;
    let tail = "";
    if (label === "Hint") {
      l1 = res + " · " + what;
      l2 = more;
    } else if (label === "Item") {
      l1 = what;
      l2 = res;
    } else {
      l1 = what;
      l2 = res;
      if (res.length <= 20) tail = res;
    }
    return { head: GS_SESSIONS[sid].live ? "Latest" : "Last move", l1, l2, tail };
  };
  const EsxLatest = ({ lt }) => lt && /* @__PURE__ */ React$1.createElement("div", { className: "esx-latest" }, /* @__PURE__ */ React$1.createElement("span", { className: "esx-lh" }, lt.head), /* @__PURE__ */ React$1.createElement("b", { className: "esx-l1" }, lt.l1), lt.tail && /* @__PURE__ */ React$1.createElement("span", { className: "esx-lt" }, " · " + lt.tail), lt.l2 && /* @__PURE__ */ React$1.createElement("p", { className: "esx-l2" }, lt.l2));
  const EsSheet = ({ sid }) => {
    const g = React$1.useMemo(() => esxGroups(sid), [sid]);
    const lt = React$1.useMemo(() => esxLatest(sid), [sid]);
    const [open, setOpen] = React$1.useState(null);
    const [sel, setSel] = React$1.useState(null);
    const it = sel && g.flatMap((x) => x.items).find((x) => x.id === sel);
    const grp = g.find((x) => x.key === open);
    const tiles = ["room", "notes", "pockets"].map((k) => g.find((x) => x.key === k));
    const tap = (x) => {
      const shut = open === x.key;
      setOpen(shut ? null : x.key);
      setSel(!shut && x.items.length === 1 && esxOpens(x.items[0]) ? x.items[0].id : null);
    };
    return /* @__PURE__ */ React$1.createElement("section", { className: "dv4 esx-sheet", "aria-label": "Character sheet" }, /* @__PURE__ */ React$1.createElement("div", { className: "esx-stat" }, /* @__PURE__ */ React$1.createElement("div", { className: "esx-cards" }, tiles.map((x) => {
      const [n, of] = esxCountParts(x);
      return /* @__PURE__ */ React$1.createElement(
        "button",
        {
          key: x.key,
          type: "button",
          className: "esx-card is-" + x.key + (open === x.key ? " is-open" : ""),
          "aria-expanded": open === x.key,
          "aria-label": x.head + " " + esxCount(x),
          disabled: !x.items.length,
          onClick: () => tap(x)
        },
        /* @__PURE__ */ React$1.createElement("span", { className: "esx-hole", "aria-hidden": "true" }),
        /* @__PURE__ */ React$1.createElement("span", { className: "esx-cl1" }, /* @__PURE__ */ React$1.createElement(EsxMark, { it: ESX_GMARK[x.key] }), /* @__PURE__ */ React$1.createElement("span", null, x.head)),
        /* @__PURE__ */ React$1.createElement("b", { className: "esx-num" }, n, of && /* @__PURE__ */ React$1.createElement("i", null, of))
      );
    })), /* @__PURE__ */ React$1.createElement(EsxLatest, { lt })), /* @__PURE__ */ React$1.createElement(DS.SheetFold, { open: !!grp }, grp && /* @__PURE__ */ React$1.createElement(EsxChips, { grp, sel, pick: (id) => setSel(sel === id ? null : id) })), /* @__PURE__ */ React$1.createElement(EsxReader, { it }));
  };
  const ES_SIDS = { under: "escape-week", par: "escape-par", over: "escape-over", hard: "escape-hard" };
  const esFinished = (gs) => gsEdPick("escape", gs) || ES_SIDS[gs.review.escape] || "escape-week";
  const esSid = (gs) => gs.review.week === "live" ? gsLiveSid("escape-live", gs) : esFinished(gs);
  const esPlural = (n, a, b) => n + " " + (n === 1 ? a : b);
  const esBuild = (s) => {
    const t = s.esTimes || null;
    const live = !!s.live || !t;
    const parts = s.esParts || {};
    const byKey = {};
    const locks = [];
    let moves = 0;
    let wrong = 0;
    const lockFor = (name) => {
      const k = String(name).toLowerCase().replace(/^the\s+/, "").trim();
      if (!byKey[k]) byKey[k] = { key: k, name: "The " + k, short: k.charAt(0).toUpperCase() + k.slice(1), tries: 0, hints: 0, rows: [] };
      return byKey[k];
    };
    (s.lines || []).forEach(([label, what = "", res = ""]) => {
      const mv = /^Move (\d+)$/.exec(label);
      if (label === "Hint") {
        const lk2 = lockFor(what);
        lk2.hints = Math.min(3, lk2.hints + 1);
        lk2.rows.push({ k: "hint", rung: lk2.hints });
        return;
      }
      if (!mv) return;
      moves += 1;
      const n = Number(mv[1]);
      let m;
      let lk;
      let kind;
      let slots;
      if (m = /^Tried (\S+) on (.+)$/.exec(what)) {
        lk = lockFor(m[2]);
        kind = "typed";
        slots = m[1].length;
      } else if (m = /^Set (the .+?): /.exec(what)) {
        lk = lockFor(m[1]);
        kind = "mech";
        slots = GS_ES_PARTS[lockFor(m[1]).key] || 2;
      }
      if (!lk) return;
      const ok = !(res === "Wrong" || /^\d+ of \d+ .* into place\.$/.test(res));
      lk.tries += 1;
      if (!ok) wrong += 1;
      const lit = ok ? slots : kind === "mech" && parts[n] ? parts[n][0] : 0;
      lk.rows.push({ k: "try", n, kind, slots, lit, ok });
      if (ok) {
        lk.exit = res === "Out";
        lk.index = locks.push(lk);
        lk.closed = GS_ES1_CLOSED[lk.key] || null;
      }
    });
    const at = live ? GS_SESSIONS["escape-week"].esTimes.opened : t.opened;
    locks.forEach((lk, i) => {
      lk.minute = at[i];
    });
    const par = GS_ES1_PAR;
    const min = live ? null : t.min;
    return {
      live,
      min,
      par,
      over: !live && min > par,
      locks,
      moves,
      wrong,
      hints: locks.reduce((a, l) => a + l.hints, 0),
      end: live ? locks.length ? locks[locks.length - 1].minute : 0 : min
    };
  };
  const esFacts = (l) => [l.tries <= 1 ? "First try" : l.tries + " tries", l.hints ? esPlural(l.hints, "hint", "hints") : null, l.exit && l.closed ? l.closed + " closed" : null].filter(Boolean).join(" · ");
  const esFigs = (m) => m.live ? [esPlural(m.locks.length, "lock", "locks") + " open", esPlural(m.moves, "move", "moves") + " so far"] : [esPlural(m.moves, "move", "moves"), m.hints ? esPlural(m.hints, "hint", "hints") : "No hints", m.wrong ? esPlural(m.wrong, "wrong try", "wrong tries") : "No wrong tries"];
  const esSpare = (m) => m.over ? m.min - m.par + " min over par" : m.min === m.par ? "On par" : m.par - m.min + " min under par";
  const esWord = (r) => r.ok ? "Open" : r.kind === "mech" ? r.lit + " of " + r.slots : "Wrong";
  const EsDoor = ({ w = 12, h = 20 }) => /* @__PURE__ */ React$1.createElement("span", { className: "es-door", "aria-hidden": "true", style: { width: w, height: h } }, /* @__PURE__ */ React$1.createElement("i", null));
  const EsOpen = ({ w, h }) => /* @__PURE__ */ React$1.createElement("span", { className: "es-od", style: { width: w, height: h }, "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("i", null, /* @__PURE__ */ React$1.createElement("b", null)));
  const EsNum = ({ n, size = 24 }) => /* @__PURE__ */ React$1.createElement("span", { className: "es-num", style: { "--n": size + "px" }, "aria-hidden": "true" }, n);
  const EsMark = ({ r, size }) => /* @__PURE__ */ React$1.createElement("span", { className: "es-mk" + (r.ok ? " is-on" : ""), style: { "--t": size + "px" }, "aria-hidden": "true" }, r.kind === "mech" && !r.ok ? Array.from({ length: r.slots }, (_, j) => /* @__PURE__ */ React$1.createElement("i", { key: j, className: j < r.lit ? "is-on" : "" })) : null);
  const useEsWidth = (ref) => {
    const [w, setW] = React$1.useState(0);
    React$1.useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return void 0;
      const f = () => setW(Math.floor(el.getBoundingClientRect().width));
      f();
      const ro = new ResizeObserver(f);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    return w;
  };
  const esCanvas = document.createElement("canvas");
  const esMeasure = (text, font) => {
    const c = esCanvas.getContext("2d");
    c.font = font;
    return Math.ceil(c.measureText(text).width);
  };
  const ES_FONT = '"Hanken Grotesk", system-ui, sans-serif';
  const esRows = (items) => {
    const ends = [];
    return items.map((it) => {
      let r = 0;
      while (ends[r] != null && ends[r] + 12 > it.l) r += 1;
      ends[r] = it.l + it.w;
      return r;
    });
  };
  const EsLine = ({ m, sel, onSel, card }) => {
    const ref = React$1.useRef(null);
    const W = useEsWidth(ref);
    const [hov, setHov] = React$1.useState(null);
    const hp = (k) => ({ onMouseEnter: () => setHov(k), onMouseLeave: () => setHov((h) => h === k ? null : h), onFocus: () => setHov(k), onBlur: () => setHov((h) => h === k ? null : h) });
    const [BAR, OH, DW, NUM, ROW] = card ? [20, 6, 12, 20, 24] : [28, 8, 14, 24, 32];
    const TOP = 20;
    const R = 10;
    const inner = W - R;
    const parText = "Par " + m.par + " min";
    const parW = esMeasure(parText, "400 13px " + ES_FONT);
    const outText = "Out " + m.min + " min";
    const outW = esMeasure(outText, "600 14px " + ES_FONT) + 8;
    const end = m.end;
    const fit = (t, w) => t * inner / Math.max(1, W - w / 2 - 2);
    const span = Math.max(Math.max(end || 0, m.par) + (m.live ? 3 : 0), fit(m.par, parW), m.live ? 0 : fit(m.min, outW));
    const x = (t) => Math.round(t / span * inner);
    const barT = TOP + 6 + OH;
    const barB = barT + BAR;
    const parX = x(m.par);
    const endX = x(end);
    const onPar = !m.live && m.min === m.par;
    const GAP = 32;
    const dx = m.locks.map((lk) => x(lk.minute));
    const nd = dx.length;
    if (nd > 1 && dx.some((c, i) => i && c - dx[i - 1] < GAP)) {
      const t0 = m.locks[0].minute;
      const tl = m.locks[nd - 1].minute;
      const k = (dx[nd - 1] - dx[0] - GAP * (nd - 1)) / Math.max(1, tl - t0);
      if (k >= 0) {
        const x0 = dx[0];
        m.locks.forEach((lk, i) => {
          dx[i] = Math.round(x0 + GAP * i + (lk.minute - t0) * k);
        });
      } else {
        for (let i = 1; i < nd; i += 1) dx[i] = Math.max(dx[i], dx[i - 1] + GAP);
      }
    }
    const labs = m.locks.map((lk, i) => {
      const out = lk.exit && !m.live;
      const w = out ? outW : NUM;
      return { lk, xx: dx[i], w, l: Math.max(0, Math.min(dx[i] - w / 2, W - w)), out };
    });
    const ls = labs.slice().sort((a, b) => a.l - b.l);
    esRows(ls).forEach((r, i) => {
      ls[i].r = r;
    });
    const nRows = labs.length ? Math.max(...labs.map((b) => b.r)) + 1 : 1;
    const labT = barB + OH + 8;
    const H = labT + nRows * ROW;
    const label = m.live ? "In progress. " + esPlural(m.locks.length, "lock", "locks") + " open." : "Out at minute " + m.min + ", par " + m.par + ".";
    return /* @__PURE__ */ React$1.createElement("div", { className: "es-line" + (card ? " is-card" : ""), ref, style: { height: H }, "aria-label": label, role: "group" }, W > 0 && /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("span", { className: "es-ptxt", style: { left: Math.round(parX - parW / 2), top: 0 } }, parText), /* @__PURE__ */ React$1.createElement("span", { className: "es-ptk", style: { left: parX - 1, top: TOP, height: onPar ? Math.max(2, barT - OH - TOP - 10) : barT - TOP - 2 } }), !onPar && /* @__PURE__ */ React$1.createElement("span", { className: "es-ptk", style: { left: parX - 1, top: barB + 2, height: OH + 2 } }), /* @__PURE__ */ React$1.createElement("span", { className: "es-track", style: { top: barT, height: BAR, width: inner } }), /* @__PURE__ */ React$1.createElement("span", { className: "es-fill", style: { top: barT, height: BAR, width: m.over ? parX : endX } }), m.over && /* @__PURE__ */ React$1.createElement("span", { className: "es-fill is-over", style: { top: barT, height: BAR, left: parX, width: endX - parX } }), m.live && /* @__PURE__ */ React$1.createElement("span", { className: "es-edge", style: { top: barT - 4, height: BAR + 8, left: endX - 1 } }), m.locks.map((lk, i) => {
      const out = lk.exit && !m.live;
      return /* @__PURE__ */ React$1.createElement(
        "button",
        {
          key: lk.key,
          type: "button",
          className: "es-dr" + (sel === lk.key ? " is-sel" : "") + (hov === lk.key ? " is-hov" : ""),
          ...hp(lk.key),
          style: { left: dx[i] - GAP / 2, width: GAP, top: barT - OH, height: BAR + OH * 2 },
          "aria-pressed": card ? void 0 : sel === lk.key,
          "aria-label": lk.name + (m.live ? "" : ", minute " + lk.minute),
          onClick: () => onSel(lk.key)
        },
        out ? /* @__PURE__ */ React$1.createElement(EsOpen, { w: DW, h: BAR + OH * 2 }) : /* @__PURE__ */ React$1.createElement(EsDoor, { w: DW, h: BAR + OH * 2 })
      );
    }), labs.map((b) => {
      const top = labT + b.r * ROW;
      return /* @__PURE__ */ React$1.createElement(React$1.Fragment, { key: b.lk.key }, b.r > 0 && /* @__PURE__ */ React$1.createElement("span", { className: "es-lead", style: { left: b.xx, top: barB + OH, height: top - barB - OH } }), /* @__PURE__ */ React$1.createElement(
        "button",
        {
          type: "button",
          className: "es-lab" + (b.out ? " is-out" : "") + (sel === b.lk.key ? " is-sel" : "") + (hov === b.lk.key ? " is-hov" : ""),
          ...hp(b.lk.key),
          style: { left: b.l, top, width: b.w, height: NUM },
          "aria-hidden": "true",
          tabIndex: -1,
          onClick: () => onSel(b.lk.key)
        },
        b.out ? outText : /* @__PURE__ */ React$1.createElement(EsNum, { n: b.lk.index, size: NUM })
      ));
    })));
  };
  const EsResult = ({ m }) => /* @__PURE__ */ React$1.createElement("div", { className: "es-res" }, m.live ? /* @__PURE__ */ React$1.createElement(EsDoor, { w: 40, h: 68 }) : /* @__PURE__ */ React$1.createElement(EsOpen, { w: 40, h: 68 }), /* @__PURE__ */ React$1.createElement("div", { className: "es-rest" }, /* @__PURE__ */ React$1.createElement("div", { className: "dv7r-band" }, /* @__PURE__ */ React$1.createElement("h2", { className: "dv7r-word is-" + (m.live ? "live" : "ok") }, m.live ? "Still inside" : "Escaped"), !m.live && /* @__PURE__ */ React$1.createElement("p", { className: "dv7r-line" + (m.over ? " is-over" : "") }, esSpare(m))), /* @__PURE__ */ React$1.createElement("p", { className: "es-cap" }, esFigs(m).join(" · "))));
  const esNowResult = (m) => m.live ? { kind: "live", label: "In progress" } : { kind: "ok", label: "Escaped" };
  const EsLanes = ({ m, sel, onSel }) => /* @__PURE__ */ React$1.createElement("div", { className: "es-lanes" }, m.locks.map((l) => /* @__PURE__ */ React$1.createElement("button", { key: l.key, type: "button", className: "es-lane" + (sel === l.key ? " is-sel" : ""), "aria-pressed": sel === l.key, onClick: () => onSel(l.key) }, /* @__PURE__ */ React$1.createElement("span", { className: "es-lnh" }, /* @__PURE__ */ React$1.createElement("span", { className: "es-lname" }, /* @__PURE__ */ React$1.createElement(EsNum, { n: l.index, size: 24 }), /* @__PURE__ */ React$1.createElement("b", null, l.short)), /* @__PURE__ */ React$1.createElement("span", { className: "es-cap" }, esFacts(l))), /* @__PURE__ */ React$1.createElement("span", { className: "es-steps" }, l.rows.map((r, i) => r.k === "hint" ? /* @__PURE__ */ React$1.createElement("span", { key: "h" + i, className: "es-step is-hint" }, /* @__PURE__ */ React$1.createElement("i", { className: "es-hm" }), /* @__PURE__ */ React$1.createElement("small", null, "Hint " + r.rung)) : /* @__PURE__ */ React$1.createElement("span", { key: r.n, className: "es-step" }, /* @__PURE__ */ React$1.createElement(EsMark, { r, size: 24 }), /* @__PURE__ */ React$1.createElement("small", null, !r.ok && r.kind === "typed" ? " " : esWord(r)))), /* @__PURE__ */ React$1.createElement("span", { className: "es-step is-door" }, l.exit && !m.live ? /* @__PURE__ */ React$1.createElement(EsOpen, { w: 12, h: 24 }) : /* @__PURE__ */ React$1.createElement(EsDoor, { w: 12, h: 24 }), /* @__PURE__ */ React$1.createElement("small", null, l.exit && !m.live ? "Out" : " "))))));
  const EsBody = ({ s, sid }) => {
    const gs = useGs();
    const m = React$1.useMemo(() => esBuild(s), [s]);
    const def = (m.locks.find((l) => l.exit) || m.locks[m.locks.length - 1] || {}).key;
    const [sel, setSel] = React$1.useState(() => m.locks.some((l) => l.key === gs.route.lock) ? gs.route.lock : def);
    return /* @__PURE__ */ React$1.createElement("div", { className: "dv4-lay" }, /* @__PURE__ */ React$1.createElement(EsSheet, { sid }), /* @__PURE__ */ React$1.createElement("section", { className: "es-card", "aria-label": "How you got out" }, /* @__PURE__ */ React$1.createElement(EsResult, { m }), /* @__PURE__ */ React$1.createElement(EsLine, { m, sel, onSel: setSel }), m.locks.length > 0 && /* @__PURE__ */ React$1.createElement("div", { className: "es-detail", "aria-label": "The locks" }, /* @__PURE__ */ React$1.createElement(EsLanes, { m, sel, onSel: setSel }))), /* @__PURE__ */ React$1.createElement(DS.SessionMoves, { s }));
  };
  const EsSessBody = (props) => /* @__PURE__ */ React$1.createElement(EsBody, { key: props.sid, ...props });
  const EsNow = ({ label, title, next, pass, first }) => {
    const gs = useGs();
    const sid = first ? gs.review.week === "live" ? gsLiveSid("escape-live", gs) : ES_SIDS[gs.review.escape] || "escape-week" : esSid(gs);
    const s = GS_SESSIONS[sid];
    const m = React$1.useMemo(() => esBuild(s), [s]);
    const open = (lock) => gs.go("session", lock ? { id: sid, lock } : { id: sid });
    return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "escape", className: "es-now", label, title, result: esNowResult(m), open: () => open(), next, pass }, /* @__PURE__ */ React$1.createElement(EsLine, { m, onSel: open, card: true }));
  };
  const registerEscape = () => {
    GS_SESSION_BODY.escape = EsSessBody;
  };
  const registerWord = () => {
    GS_SESSION_BODY.word = DS.GuessSession;
  };
  const WD_NR_R = 52;
  const WD_NR_C = 2 * Math.PI * WD_NR_R;
  const WD_NR_SEG = WD_NR_C / 6;
  const WD_NR_GAP = 7;
  const WdNowRing = ({ s, p }) => {
    const seg = (i) => i <= p.n ? p.won && i === p.n ? "win" : s.loss ? "lost" : "used" : "spare";
    return /* @__PURE__ */ React$1.createElement("div", { className: "wd-nring", role: "img", "aria-label": p.n + (p.n === 1 ? " guess" : " guesses") + " of six" }, /* @__PURE__ */ React$1.createElement("svg", { viewBox: "0 0 128 128", "aria-hidden": "true" }, [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ React$1.createElement(
      "circle",
      {
        key: i,
        className: "is-" + seg(i),
        cx: "64",
        cy: "64",
        r: WD_NR_R,
        strokeDasharray: WD_NR_SEG - WD_NR_GAP + " " + (WD_NR_C - WD_NR_SEG + WD_NR_GAP),
        transform: "rotate(" + (-90 + (i - 1) * 60 + WD_NR_GAP / WD_NR_C * 180) + " 64 64)"
      }
    ))), /* @__PURE__ */ React$1.createElement("span", { className: "wd-nring-n", "aria-hidden": "true" }, p.n));
  };
  const WdNowHint = ({ s, p }) => /* @__PURE__ */ React$1.createElement("div", { className: "wd-nhint", role: "img", "aria-label": p.hint ? "Hint: " + p.hint.text : s.live ? "Hint not used yet" : "No hint" }, /* @__PURE__ */ React$1.createElement("span", { className: "wd-nhint-box" + (p.hint ? " is-hint" : ""), "aria-hidden": "true" }, p.hint ? p.hint.letter : ""), p.hint ? /* @__PURE__ */ React$1.createElement("span", { className: "wd-nhint-cap", "aria-hidden": "true" }, "Hint") : /* @__PURE__ */ React$1.createElement("span", { className: "wd-nhint-note", "aria-hidden": "true" }, s.live ? "Not used yet" : "None taken"));
  const WdNowTiles = ({ s, p }) => s.loss && s.answer ? /* @__PURE__ */ React$1.createElement("div", { className: "wd-ntiles", role: "img", "aria-label": "The word was " + s.answer }, s.answer.split("").map((ch, j) => /* @__PURE__ */ React$1.createElement("span", { key: j, className: "wd-t wd-nans-t", "aria-hidden": "true" }, ch))) : /* @__PURE__ */ React$1.createElement("div", { className: "wd-ntiles", role: "img", "aria-label": DS.GuessSession.say(p.last) }, p.last.word.split("").map((ch, j) => /* @__PURE__ */ React$1.createElement("span", { key: j, className: "wd-t is-" + p.last.marks[j], "aria-hidden": "true" }, ch)));
  const WD_NONE = { n: 0, hint: null, won: false, last: { word: "     ", marks: ["empty", "empty", "empty", "empty", "empty"] } };
  const WdNow = ({ c, done, none }) => {
    const gs = useGs();
    const sid = none || done ? c.today : c.liveSid;
    const s0 = GS_SESSIONS[sid];
    const s = none ? { ...s0, live: true, loss: false } : s0;
    const p = React$1.useMemo(() => {
      if (none) return WD_NONE;
      const ev = DS.GuessSession.read(s).events;
      const g = ev.filter((e) => e.kind === "guess");
      return { n: g.length, last: g[g.length - 1] || WD_NONE.last, hint: ev.find((e) => e.kind === "hint") || null, won: !s.live && !s.loss };
    }, [s, none]);
    const r = DS.GuessSession.read(s).r;
    return /* @__PURE__ */ React$1.createElement(
      LbNowCard,
      {
        gid: "word",
        className: "wd-now",
        title: "#" + s.number,
        result: none ? null : { kind: r.tone, label: r.word },
        play: none ? () => gs.playReq({ kind: "edition", e: edList(gs, "word")[0] }) : null,
        open: () => gs.go("session", { id: sid }),
        next: c.next
      },
      /* @__PURE__ */ React$1.createElement("div", { className: "wd-now-pic" }, /* @__PURE__ */ React$1.createElement(WdNowTiles, { s, p }), /* @__PURE__ */ React$1.createElement("div", { className: "wd-now-facts" }, /* @__PURE__ */ React$1.createElement(WdNowRing, { s, p }), /* @__PURE__ */ React$1.createElement(WdNowHint, { s, p })))
    );
  };
  const DL = DS.DelveSession;
  const DlBody = ({ s }) => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement(DS.DelveSession, { s, roll: gs.route && gs.route.roll, turn: gs.route && gs.route.turn, phone: gs.width < DL.phoneWidth });
  };
  const DL_NOW_MAX = 12;
  const DL_NOW_GAP_FEW = 56;
  const dlNowNames = (kickers) => DL.title(kickers.map((x) => x === DL.ends.overrun ? DL.ends.live : x)).split(" · ");
  const DL_NOW_NUM_MIN = 20;
  const useDlNowWide = (n) => {
    const ref = React$1.useRef(null);
    const measure = React$1.useCallback((el) => el.clientWidth / n >= DL_NOW_NUM_MIN, [n]);
    return [ref, DL.useWidth(ref, measure, true)];
  };
  const DlNowRooms = ({ rooms }) => {
    const [ref, numbered] = useDlNowWide(rooms);
    return /* @__PURE__ */ React$1.createElement("div", { className: "dl-now-rooms", role: "img", "aria-label": "No room entered yet" }, /* @__PURE__ */ React$1.createElement("div", { className: "dl-now-strip" }, /* @__PURE__ */ React$1.createElement("div", { ref, className: "dl-now-boxes" }, DL.emptyStops(rooms).map((st) => numbered ? /* @__PURE__ */ React$1.createElement("span", { key: st.i, className: DL.num(st, "") }, st.num) : /* @__PURE__ */ React$1.createElement("i", { key: st.i, className: "dl-now-tick" })))));
  };
  const dlNowFit = (el) => Math.max(1, Math.floor((el.clientWidth + DL.map.inset * 2 + DL.map.gap) / (DL.map.col + DL.map.gap)));
  const DL_KEY_COL = 96;
  const DL_KEY_GAP = 4;
  const DlNowKeys = ({ m, keys }) => {
    const ref = React$1.useRef(null);
    const n = keys.length;
    const [two, setTwo] = React$1.useState(false);
    const names = keys.map((r) => dlNowNames(m.mom[r.t].kickers));
    const sig = names.map((x) => x.join("|")).join("/");
    React$1.useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return void 0;
      const read = () => {
        const col = (el.clientWidth - DL_KEY_GAP * (n - 1)) / n;
        const cs = getComputedStyle(el.querySelector(".dl-now-name"));
        const ctx = document.createElement("canvas").getContext("2d");
        ctx.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
        setTwo(!names.every((x) => x.every((t) => ctx.measureText(t).width <= col)));
      };
      read();
      const ro = new ResizeObserver(read);
      ro.observe(el);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(read);
      return () => ro.disconnect();
    }, [sig, n]);
    return /* @__PURE__ */ React$1.createElement("div", { ref, className: "dl-now-keys" + (two ? " is-two" : ""), style: { "--k": n, "--col": DL_KEY_COL + "px", "--kgap": DL_KEY_GAP + "px" } }, keys.map((r, i) => /* @__PURE__ */ React$1.createElement("span", { key: r.t, className: "dl-now-key" }, /* @__PURE__ */ React$1.createElement(DL.Die, { r, size: 44, even: true }), /* @__PURE__ */ React$1.createElement("span", { className: "dl-now-name" }, names[i].map((k) => /* @__PURE__ */ React$1.createElement("span", { key: k, className: "dl-now-k" }, k.split(" ").map((w, j) => /* @__PURE__ */ React$1.createElement(React$1.Fragment, { key: j }, j > 0 && " ", /* @__PURE__ */ React$1.createElement("span", null, w)))))))));
  };
  const DlNowPic = ({ m }) => {
    const ref = React$1.useRef(null);
    const fit = DL.useWidth(ref, dlNowFit, DL_NOW_MAX);
    const shown = m.stops.length ? m.stops.slice(-Math.min(DL_NOW_MAX, fit)) : DL.emptyStops(1);
    const keys = m.turns.filter((r) => m.mom[r.t]).reverse();
    const few = shown.length <= DL.map.few;
    return /* @__PURE__ */ React$1.createElement("div", { ref, className: "dl-now-pic", role: "group", "aria-label": "The way you went" }, /* @__PURE__ */ React$1.createElement("div", { className: "dl-now-stops" + (few ? " is-few" : ""), style: { "--n": shown.length, "--few": DL_NOW_GAP_FEW + "px" }, role: "img", "aria-label": m.stops.length ? "The last " + shown.length + " stops" : "The run has started, no stop yet" }, shown.map((st) => /* @__PURE__ */ React$1.createElement("span", { key: st.i, className: DL.num(st, "") }, st.back && /* @__PURE__ */ React$1.createElement(DL.BackArrow, null), st.num, m.lostMark && m.lostMark.stop === st.i && /* @__PURE__ */ React$1.createElement("span", { className: "dl-now-loss", role: "img", "aria-label": DL.say(m.lostMark) }, /* @__PURE__ */ React$1.createElement(DL.Die, { r: m.lostMark, size: 30 }))))), keys.length > 0 && /* @__PURE__ */ React$1.createElement(DlNowKeys, { m, keys }));
  };
  const DL_EMPTY_ROOMS = 5;
  const DlNowEmpty = ({ label, title, next, onPlay, laterWeek }) => /* @__PURE__ */ React$1.createElement(
    LbNowCard,
    {
      gid: "delve",
      className: "dl-now",
      label,
      title,
      play: onPlay,
      next,
      ...laterWeek ? { bare: true, pass: "nostop", passText: "Play it with the Pass." } : {}
    },
    /* @__PURE__ */ React$1.createElement("div", { className: "dl-now-route" }, /* @__PURE__ */ React$1.createElement(DlNowRooms, { rooms: DL_EMPTY_ROOMS }))
  );
  const DlNow = ({ s: wk, label, sids = ["delve", "delve-live"], next = "Next run: " + DV_NEXT, pass }) => {
    const gs = useGs();
    const sid = wk.end ? gsEdPick("delve", gs) || sids[0] : gsLiveSid(sids[1], gs);
    const s = GS_SESSIONS[sid];
    const m = React$1.useMemo(() => DL.read(s), [s]);
    const open = () => gs.go("session", { id: sid });
    const result = m.end === "live" ? { kind: "live", label: "In progress" } : { kind: m.end === "won" ? "ok" : "bad", label: DL.word(m) };
    return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "delve", className: "dl-now", label, title: wk.title, result, open: () => open(), next, pass }, /* @__PURE__ */ React$1.createElement("div", { className: "dl-now-route" }, /* @__PURE__ */ React$1.createElement(DlNowPic, { m })));
  };
  const registerDelve = () => {
    GS_SESSION_BODY.delve = (p) => /* @__PURE__ */ React$1.createElement(DlBody, { key: p.sid, ...p });
  };
  function initGsDelve() {
    GS_SESSIONS["delve-replay"] = { ...GS_SESSIONS.delve, replay: true };
    const dvPlay = (rec, hpMax, base, more = {}) => ({ ...base, hpMax, lines: rec.lines, detail: rec.detail, threat: rec.threat, figures: dlFigures(rec, hpMax, more.threatMax || base.threatMax || 12), tracks: { ...base.tracks, threat: rec.threat }, ...more });
    const dvTurn = ["raw", ["Turn", "The turncoat joins", GS_DV_TURNCOAT]];
    const dvFallen = dlRecord("Bryn the Fighter", 24, [
      ["chk", "Wisdom", "Search the lock-keeper's niche", "Perception", 12, 15, { harm: 1 }],
      ["room", "the chime run"],
      ["chk", "Strength", null, null, 3, 15, { harm: 2 }],
      ["chk", "Strength", null, null, 17, 18],
      ["chk", "Dexterity", "Gather up the fallen bones", null, 13, 15, { harm: 1 }],
      ["room", "the warren"],
      dvTurn,
      ["atk", 6, { foe: { roll: 14, faces: [3, 3] } }],
      ["atk", 5, { foe: { roll: 15, faces: [3, 2] } }],
      ["atk", 1, { foe: { roll: 16, faces: [3, 3] } }],
      ["atk", 4, { foe: { roll: 14, faces: [3, 3] } }]
    ], { name: "delve-fallen" });
    GS_SESSIONS["delve-fallen"] = dvPlay(dvFallen, 24, { ...GS_SESSIONS.delve, loss: true, end: "fallen", result: "Fell in the warren", reached: "Fell in the warren", share: "Fell in the warren", shareLines: null, light: 4, tracks: { progress: 3, threatMax: 12 }, sheet: { used: {}, insp: false } });
    GS_SESSIONS["delve-lost-no-roll"] = {
      ...GS_SESSIONS.delve,
      loss: true,
      end: "fallen",
      lostOff: { name: "Collapsing tunnel", harm: 24 },
      result: "Fell in the warren",
      reached: "Fell in the warren",
      share: "Fell in the warren",
      shareLines: null,
      figures: ["Threat 0/12", "0 rolls", "HP 0/24"],
      tracks: { progress: 1, threat: 0, threatMax: 12 },
      threat: 0,
      sheet: { used: {}, insp: true },
      lines: [["Room", "Entered the warren"]],
      detail: {}
    };
    GS_SESSIONS["delve-no-roll-live"] = { ...GS_SESSIONS["delve-lost-no-roll"], live: true, loss: false, end: null, lostOff: null, result: "In progress", figures: ["Threat 0/12", "0 rolls", "HP 24/24"], lines: [["Room", "Entered the gate"], ["Room", "Entered the warren"]] };
    GS_SESSIONS["delve-no-roll-lost"] = { ...GS_SESSIONS["delve-lost-no-roll"], lines: [["Room", "Entered the gate"], ["Room", "Entered the warren"]] };
    const dvStory = dlRecord("Wren the Rogue", 22, [
      ["room", "the cryo deck"],
      ["chk", "Intelligence", "Read the wake log", null, 15, 15],
      ["chk", "Dexterity", "Slip the frozen vent", null, 5, 15, { harm: 4 }],
      ["room", "the armoury"],
      ["chk", "Strength", "Pry the locker", null, 7, 15, { harm: 6 }],
      ["chk", "Wisdom", "Listen for the hunt", null, 11, 15, { threat: 1 }],
      ["chk", "Dexterity", "Force the cage", null, 4, 15, { harm: 7 }],
      ["room", "the medbay"]
    ], { name: "delve-story-fall" });
    GS_SESSIONS["delve-story-fall"] = dvPlay(dvStory, 22, {
      ...GS_SESSIONS.delve,
      loss: true,
      end: "fallen",
      lostOff: { name: "Crank panel", harm: 5 },
      setting: "Cold Sleep",
      hero: "Wren the Rogue",
      threatMax: 12,
      lightName: null,
      light: 0,
      lightMax: 0,
      foeMax: {},
      result: "Fell in the medbay",
      reached: "Fell in the medbay",
      share: "Fell in the medbay",
      shareLines: null,
      tracks: { progress: 3, threatMax: 12 },
      sheet: { used: {}, insp: false }
    }, { figures: dlFigures({ ...dvStory, hp: 0 }, 22) });
    GS_SESSIONS["delve-won-by-use"] = dvPlay(GS_DV_WON_BY_USE, 24, GS_SESSIONS.delve, { shareLines: ["The Goblin Warren", "Bryn the Fighter · ✅ Elsie rescued · " + GS_DV_WON_BY_USE.rolls + " rolls", dlShareRow(GS_DV_WON_BY_USE)] });
    const dvHardSteps = (overrunBack) => [
      ["chk", "Wisdom", "Search the lock-keeper's niche", "Perception", 1, 10, { harm: 2, threat: 1 }],
      ["room", "the chime run"],
      ["chk", "Dexterity", null, null, 8, 15, { harm: 1 }],
      ["chk", "Dexterity", "Check the chime wires", null, 16, 18],
      ["chk", "Dexterity", "Gather up the fallen bones", null, 9, 15, { harm: 1 }],
      ["room", "the warren"],
      dvTurn,
      ["atk", 14, { faces: [2], foe: { roll: 6, faces: [1] } }],
      ["atk", 4, { foe: { roll: 11, faces: [1] } }],
      ["atk", 3, { foe: { roll: 15, faces: [1] } }],
      ["atk", 3, { foe: { roll: 4, faces: [1] } }],
      ["atk", 8, { faces: [3] }],
      ["back", "the chime run"],
      ["chk", "Intelligence", "Read the chime wires", null, 13, 15, { harm: 1 }],
      ["back", "the warren"],
      ["room", "Snaggle's den"],
      ["atk", 8, { faces: [3], foe: { roll: 9, faces: [1] } }],
      ["atk", 20, { heavy: true, faces: [4, 4], foe: { roll: 8, faces: [1] } }],
      ["atk", 12, { faces: [4] }],
      ["back", "the warren"],
      ["back", "Snaggle's den"],
      ["chk", "Wisdom", "Listen at the den door", null, 11, 15, { harm: 1 }],
      ["back", "the warren"],
      ["chk", "Strength", "Force the bone gate", null, 9, 15, { harm: 1, threat: 1 }],
      ["chk", "Strength", "Force the bone gate", null, 8, 15, { harm: 1, threat: 1 }],
      overrunBack ? ["chk", "Strength", "Force the bone gate", null, 14, 15, { threat: 2 }] : ["chk", "Strength", "Force the bone gate", null, 15, 15, { threat: 1 }],
      ["back", "the chime run"],
      ["chk", "Dexterity", "Slip past the chime wires", null, 15, 18],
      ["room", "the flooded cellar"],
      ["chk", "Dexterity", "Cross the flooded cellar", null, 14, 15],
      ["room", "the armoury"],
      ["chk", "Intelligence", "Read the maker's marks", null, 12, 10],
      ["room", "the shrine of the drowned saint"],
      ["chk", "Wisdom", "Hear the saint's bell", null, 15, 15],
      ["chk", "Constitution", "Hold your breath", null, 14, 15],
      ["room", "the well shaft"],
      ["chk", "Strength", "Climb the well shaft", null, 12, 10],
      ["chk", "Dexterity", "Slip the rope", null, 17, 18],
      ["room", "the barracks"],
      ["chk", "Dexterity", "Slip past the sleeping guard", null, 16, 18],
      ["room", "the chapel"],
      ["chk", "Wisdom", "Listen at the altar", null, 14, 15],
      ["chk", "Intelligence", "Read the psalm board", null, 13, 10],
      ["room", "the crypt"],
      ["chk", "Dexterity", "Pick the crypt lock", null, 15, 18],
      ["room", "the bone pit"],
      ["chk", "Strength", "Cross the bone pit", null, 18, 18],
      ["chk", "Dexterity", "Slip the trap", null, 11, 10],
      ["room", "the watchtower"],
      ["chk", "Dexterity", "Cross the watchtower", null, 14, 15],
      ["back", "the warren"],
      ...overrunBack ? [] : [["chk", "Wisdom", "Find the way out", null, 11, 15, { threat: 1 }]]
    ];
    const dvHardBase = {
      ...GS_SESSIONS.delve,
      loss: true,
      end: "overrun",
      result: "Too late: the chant was completed",
      reached: "Too late: the chant was completed",
      share: "Too late: the chant was completed",
      shareLines: null,
      hero: "Wren the Rogue",
      foeMax: { "the shrine cavern": 44 },
      // The light is The Midas Vault's (content/delve/7.v2.json), borrowed so the sheet carries the longest light name an edition has.
      lightName: "the watchman's round",
      light: 0,
      lightMax: 9,
      tracks: { progress: 20, threatMax: 12 },
      sheet: { used: {}, insp: false }
    };
    const dvHard = dlRecord("Wren the Rogue", 22, dvHardSteps(false), { magic: 1, name: "delve-hard" });
    GS_SESSIONS["delve-hard"] = dvPlay(dvHard, 22, { ...dvHardBase, foeMax: { ...dvHardBase.foeMax, "snaggle's den": 27 } });
    const dvOver = dlRecord("Wren the Rogue", 22, dvHardSteps(true), { magic: 1, name: "delve-overrun-back" });
    GS_SESSIONS["delve-overrun-back"] = dvPlay(dvOver, 22, { ...dvHardBase, foeMax: { ...dvHardBase.foeMax, "snaggle's den": 27 }, lostOff: { over: true, name: "Going back" } });
    const dvHazard = dlRecord("Hal the Woodcutter", 24, [
      ["chk", "Intelligence", "Read the rhyme on the gatepost", null, 17, 15],
      ["room", "the rose walk"],
      ["chk", "Dexterity", "Climb the garden wall to the sundial", null, 16, 15],
      ["room", "the well court"],
      ["chk", "Charisma", "Flatter the witch", null, 13, 15, { harm: 1 }],
      ["room", "the great hall"],
      ["atk", 10, { faces: [2], foe: { roll: 4, faces: [1] } }],
      ["atk", 12, { faces: [3], foe: { roll: 13, faces: [2] } }],
      ["atk", 14, { faces: [2] }],
      ["room", "the thorn stair"],
      ["chk", "Strength", null, null, 11, 15],
      ["chk", "Strength", null, null, 6, 15],
      ["chk", "Strength", null, null, 15, 15],
      ["chk", "Strength", null, null, 16, 15]
    ], { threatMax: 14, name: "delve-hazard" });
    GS_SESSIONS["delve-hazard"] = dvPlay(dvHazard, 24, {
      ...GS_SESSIONS.delve,
      noEd: true,
      date: "Monday 12 October",
      live: true,
      loss: false,
      end: "won",
      result: "In progress",
      reached: null,
      share: null,
      shareLines: null,
      setting: "The Briar Keep",
      hero: "Hal the Woodcutter",
      threatMax: 14,
      lightName: null,
      light: 0,
      lightMax: 0,
      foeMax: {},
      tracks: { progress: 4, threatMax: 14 },
      sheet: { used: {}, insp: true }
    });
  }
  const cnRead = (P, live) => {
    const end = P.w.length - 1;
    const w = P.w.map((word, i) => ({ i, word, state: i === 0 || i === end ? "end" : "hidden", shown: i === 0 || i === end ? word.length : 1 }));
    let last = null;
    const g = P.p.map(([guess, k], j) => {
      const x = w[k];
      let res;
      if (guess === x.word) {
        res = "right";
        x.state = "found";
        last = k;
      } else {
        x.shown += 1;
        res = x.shown >= x.word.length ? "given" : "wrong";
        if (res === "given") {
          x.state = "given";
          x.shown = x.word.length;
          last = k;
        }
      }
      return { n: j + 1, res };
    });
    const mid = w.slice(1, end);
    const r = live ? { kind: "live", label: "In progress" } : mid.some((x) => x.state === "given") ? { kind: "bad", label: "Failed" } : { kind: "ok", label: "Solved" };
    return { w, g, r, last, mid, found: mid.filter((x) => x.state === "found").length };
  };
  const CnWord = ({ x, n }) => n ? /* @__PURE__ */ React$1.createElement("span", { className: "cn-word", "aria-hidden": "true" }, Array.from({ length: n }, (_, j) => /* @__PURE__ */ React$1.createElement("span", { key: j, className: "wd-t cn-t is-more" }))) : x.state === "hidden" ? /* @__PURE__ */ React$1.createElement("span", { className: "cn-word", role: "img", "aria-label": "Starts " + x.word.slice(0, x.shown) }, x.word.slice(0, x.shown).split("").map((ch, j) => /* @__PURE__ */ React$1.createElement("span", { key: j, className: "wd-t cn-t is-shown", "aria-hidden": "true" }, ch)), /* @__PURE__ */ React$1.createElement("span", { className: "wd-t cn-t is-more", "aria-hidden": "true" })) : /* @__PURE__ */ React$1.createElement("span", { className: "cn-word", role: "img", "aria-label": x.word + (x.state === "given" ? ", given away" : "") }, x.word.split("").map((ch, j) => /* @__PURE__ */ React$1.createElement(
    "span",
    {
      key: j,
      "aria-hidden": "true",
      className: "wd-t cn-t is-" + (x.state === "end" ? "end" : x.state === "given" ? "given" : j < x.shown ? "shown" : "found")
    },
    ch
  )));
  const CnJoint = () => /* @__PURE__ */ React$1.createElement("span", { className: "cn-joint", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("svg", { width: "22", height: "16", viewBox: "0 0 22 16" }, /* @__PURE__ */ React$1.createElement("rect", { x: "1.5", y: "1.5", width: "12", height: "8", rx: "4" }), /* @__PURE__ */ React$1.createElement("rect", { x: "8.5", y: "6.5", width: "12", height: "8", rx: "4" })));
  const CN_W = 16;
  const CN_H = 30;
  const CN_STEP = CN_H + 8;
  const CN_GAP = { wrong: 14, given: 8 };
  const cnLoop = (res, len, th) => {
    const per = 2 * (len - th) + Math.PI * th;
    const gap = CN_GAP[res];
    return res === "right" ? {} : { strokeDasharray: (res === "given" ? per / 2 - gap : per - gap) + " " + gap, strokeDashoffset: per - gap / 2 - (len - th) / 2 };
  };
  const CN_SAY = { right: "right", wrong: "wrong", given: "given away" };
  const CnLinkRow = ({ items }) => {
    const len = 8 + (items.length - 1) * CN_STEP + CN_H;
    return /* @__PURE__ */ React$1.createElement("svg", { width: len, height: "48", viewBox: "0 0 " + len + " 48", "aria-hidden": "true" }, items.slice(1).map((t, i) => /* @__PURE__ */ React$1.createElement("line", { key: "b" + i, className: "cn-bar", x1: 4 + i * CN_STEP + CN_H, y1: 4 + CN_W / 2, x2: 4 + (i + 1) * CN_STEP, y2: 4 + CN_W / 2 })), items.map((t, i) => /* @__PURE__ */ React$1.createElement("rect", { key: i, x: 4 + i * CN_STEP, y: 4, width: CN_H, height: CN_W, rx: CN_W / 2, className: "cn-loop is-" + t.res, ...cnLoop(t.res, CN_H, CN_W) })), items.map((t, i) => /* @__PURE__ */ React$1.createElement("text", { key: "n" + i, x: 4 + i * CN_STEP + CN_H / 2, y: "44", textAnchor: "middle" }, t.n)));
  };
  const cnFold = (g, per) => {
    const rows = Math.ceil(g.length / per);
    const size = Math.ceil(g.length / rows);
    const out = [];
    for (let i = 0; i < g.length; i += size) out.push(g.slice(i, i + size));
    return out;
  };
  const CnLinks = ({ g }) => {
    const ref = React$1.useRef(null);
    const [per, setPer] = React$1.useState(8);
    React$1.useLayoutEffect(() => {
      const me = ref.current;
      const pic = me.closest(".cn-pic");
      if (!pic) return void 0;
      const fit = () => {
        let room = pic.clientWidth;
        const par = me.parentElement;
        if (getComputedStyle(par).flexDirection === "row") room -= [...par.children].filter((c) => c !== me).reduce((n, c) => n + c.offsetWidth + 24, 0);
        setPer(Math.max(1, Math.floor((room - 8 - CN_H) / CN_STEP) + 1));
      };
      fit();
      const ro = new ResizeObserver(fit);
      ro.observe(pic);
      return () => ro.disconnect();
    }, []);
    return /* @__PURE__ */ React$1.createElement("span", { ref, className: "cn-links", role: "img", "aria-label": g.length + (g.length === 1 ? " guess: " : " guesses: ") + g.map((t) => CN_SAY[t.res]).join(", ") }, cnFold(g, per).map((row, r) => /* @__PURE__ */ React$1.createElement(CnLinkRow, { key: r, items: row })));
  };
  const CnCount = ({ p }) => /* @__PURE__ */ React$1.createElement("span", { className: "cn-cap", role: "img", "aria-label": p.found + " of " + p.mid.length + " words" }, /* @__PURE__ */ React$1.createElement("b", { "aria-hidden": "true" }, p.found), /* @__PURE__ */ React$1.createElement("span", { "aria-hidden": "true" }, " of " + p.mid.length + " words"));
  const CnPic = ({ p }) => {
    const solved = p.r.kind === "ok";
    const k = p.last == null ? 1 : p.last;
    const x = p.w[k];
    return /* @__PURE__ */ React$1.createElement("div", { className: "cn-pic cn-stack" }, solved ? /* @__PURE__ */ React$1.createElement("div", { className: "cn-focus is-ends" }, /* @__PURE__ */ React$1.createElement(CnWord, { x: p.w[0] }), /* @__PURE__ */ React$1.createElement("span", { className: "cn-joints", role: "img", "aria-label": p.mid.length + " words between" }, p.mid.map((m) => /* @__PURE__ */ React$1.createElement(CnJoint, { key: m.i }))), /* @__PURE__ */ React$1.createElement(CnWord, { x: p.w[p.w.length - 1] })) : /* @__PURE__ */ React$1.createElement("div", { className: "cn-focus" }, /* @__PURE__ */ React$1.createElement(CnWord, { x })), /* @__PURE__ */ React$1.createElement("div", { className: "cn-under" }, p.g.length > 0 && /* @__PURE__ */ React$1.createElement(CnLinks, { g: p.g }), /* @__PURE__ */ React$1.createElement(CnCount, { p })));
  };
  const CN_FRESH = { found: 0, mid: [0, 1, 2, 3] };
  const CnFresh = () => /* @__PURE__ */ React$1.createElement("div", { className: "cn-pic cn-stack" }, /* @__PURE__ */ React$1.createElement("div", { className: "cn-focus" }, /* @__PURE__ */ React$1.createElement(CnWord, { n: 5 })), /* @__PURE__ */ React$1.createElement("div", { className: "cn-under" }, /* @__PURE__ */ React$1.createElement(CnCount, { p: CN_FRESH })));
  const ChNow = ({ c, done, none }) => {
    const gs = useGs();
    const title = "#" + GS_SESSIONS[c.today].number;
    if (none) return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "chain", title, play: () => gs.playReq({ kind: "edition", e: edList(gs, "chain")[0] }), next: c.next, className: "cn" }, /* @__PURE__ */ React$1.createElement(CnFresh, null));
    const sid = done ? c.today : c.liveSid;
    const s = GS_SESSIONS[sid];
    const p = cnRead(s.play, !done);
    return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "chain", title, result: p.r, open: () => gs.go("session", { id: sid }), next: c.next, className: "cn" }, /* @__PURE__ */ React$1.createElement(CnPic, { p }));
  };
  const SLV_WRECKS = DS.SalvageSession.rules.wrecks;
  const SLV_DIVES = DS.SalvageSession.rules.dives;
  const SLV_ALL = DS.SalvageSession.rules.tools;
  const SLV_RESULT = DS.SalvageSession.result;
  const slvShareLinesOf = DS.SalvageSession.shareLines;
  const slvDive = (s) => s.split(" ").map((d) => ({ dive: d }));
  const SLV_WON_HEAD = [
    { sonar: { axis: "col", name: "G" } },
    ...slvDive("A5 B5 C5 D5"),
    { detector: "F4" },
    ...slvDive("D3 E3 F3 G3"),
    { net: { axis: "row", name: 6, from: "left" } },
    ...slvDive("G6 H6 G7 G8 H8")
  ];
  const SLV_MOVES = {
    begun: [],
    won: [...SLV_WON_HEAD, ...slvDive("C3 C2 C1")],
    hard: [...SLV_WON_HEAD, ...slvDive("A1 H1 H2 A8 C3 C2 C1")],
    // Lost: all 20 dives spent with two wrecks not raised; the dragnet not used.
    lost: [...slvDive("A1 B1 C1 C2 D3 E3 F3 G3 A5 B5 C5 D5"), { sonar: { axis: "row", name: 8 } }, { detector: "G5" }, ...slvDive("H4 F5 G6 G7 E8 F8 A8 B8")],
    // In progress: 9 dives, sonar and detector used, a hit on the wreck in column C.
    live: [{ sonar: { axis: "col", name: "A" } }, ...slvDive("A5 B5 C5 D5"), { detector: "E4" }, ...slvDive("D3 E3 F3 G3 C1")]
  };
  const SLV_PLAYS = Object.fromEntries(Object.entries(SLV_MOVES).map(([fx, moves]) => [fx, DS.SalvageSession.read(moves)]));
  const SlvSessBody = ({ s }) => /* @__PURE__ */ React$1.createElement(DS.SalvageSession, { s, play: SLV_PLAYS[s.fx] });
  const initGsSalvage = () => {
    GS_SESSION_BODY.salvage = SlvSessBody;
  };
  const SVN_H = 11;
  const SVN_R = 2.5;
  const SvnHull = ({ w, p }) => {
    const up = w.every((s) => p.hit.has(s));
    const n = w.length;
    const L = 9 * n - 2;
    return /* @__PURE__ */ React$1.createElement("svg", { className: "svn-hull " + (up ? "is-raised" : "is-open" + (p.state === "lost" ? " is-lost" : "")), style: { "--n": n }, viewBox: "0 0 " + L + " " + SVN_H, "aria-hidden": "true" }, up ? /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("rect", { x: ".3", y: ".3", width: L - 0.6, height: SVN_H - 0.6, rx: SVN_H / 2 - 0.3 }), w.map((s, i) => {
      const g = (L - 2 * n * SVN_R) / (n + 1);
      return /* @__PURE__ */ React$1.createElement("circle", { key: s, cx: g + SVN_R + i * (g + 2 * SVN_R), cy: SVN_H / 2, r: SVN_R });
    })) : /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("rect", { className: "svn-dash", x: ".3", y: ".3", width: L - 0.6, height: SVN_H - 0.6, rx: SVN_H / 2 - 0.3, strokeDasharray: "1.1 .9" }), p.state === "live" ? null : w.filter((s) => p.hit.has(s)).map((s, i) => /* @__PURE__ */ React$1.createElement("circle", { key: s, cx: 9 * i + SVN_H / 2, cy: SVN_H / 2, r: SVN_R }))));
  };
  const SvnTools = ({ p }) => /* @__PURE__ */ React$1.createElement("ul", { className: "svn-tools", "aria-hidden": "true" }, SLV_ALL.map((k) => /* @__PURE__ */ React$1.createElement("li", { key: k, className: "slv-tool t-" + k + (p.tools[k] ? " is-used" : "") }, /* @__PURE__ */ React$1.createElement("span", { className: "slv-bx" }, DS.SalvageSession.toolIcon(k)))));
  const SvnPic = ({ p }) => {
    const raised = SLV_WRECKS.filter((w) => w.every((s) => p.hit.has(s))).length;
    const used = SLV_ALL.filter((k) => p.tools[k]).length;
    return /* @__PURE__ */ React$1.createElement("div", { className: "svn-pic", role: "img", "aria-label": raised + " of 5 wrecks raised, " + p.dives + " of " + SLV_DIVES + " dives, " + used + " of 3 tools used" }, /* @__PURE__ */ React$1.createElement("div", { className: "svn-fleet" }, SLV_WRECKS.map((w) => /* @__PURE__ */ React$1.createElement(SvnHull, { key: w[0], w, p }))), /* @__PURE__ */ React$1.createElement("div", { className: "svn-line" }, /* @__PURE__ */ React$1.createElement("span", { className: "svn-dives", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("b", null, p.dives), "/" + SLV_DIVES + " dives"), /* @__PURE__ */ React$1.createElement(SvnTools, { p })));
  };
  const SVN_FRESH = { hit: /* @__PURE__ */ new Set(), tools: {}, dives: 0 };
  const SvNow = ({ c, done, none }) => {
    const gs = useGs();
    const title = "#" + GS_SESSIONS[c.today].number;
    if (none) return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "salvage", title, play: () => gs.playReq({ kind: "edition", e: edList(gs, "salvage")[0] }), next: c.next, className: "svn" }, /* @__PURE__ */ React$1.createElement(SvnPic, { p: SVN_FRESH }));
    const sid = done ? c.today : c.liveSid;
    const s = GS_SESSIONS[sid];
    const p = SLV_PLAYS[s.fx];
    const r = SLV_RESULT[p.state];
    return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "salvage", title, result: { kind: r.tone, label: r.word }, open: () => gs.go("session", { id: sid }), next: c.next, className: "svn" }, /* @__PURE__ */ React$1.createElement(SvnPic, { p }));
  };
  const AcnPic = ({ no, p }) => /* @__PURE__ */ React$1.createElement(
    "div",
    {
      className: "acn-pic",
      role: "img",
      "aria-label": "Case " + no + ", " + p.r.word.toLowerCase() + ", " + p.hints + " of 2 hints." + (p.live ? "" : " The culprit: " + p.cs.truth[0] + ", " + p.where)
    },
    /* @__PURE__ */ React$1.createElement("div", { className: "acn-pair", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("div", { className: "acn-col" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-sc-cap" }, "Hints"), /* @__PURE__ */ React$1.createElement(DS.AccuseHints, { p })), /* @__PURE__ */ React$1.createElement("div", { className: "acn-col" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-sc-cap" }, "The culprit"), /* @__PURE__ */ React$1.createElement(DS.AccuseCulprit, { p })))
  );
  const ACN_FRESH = { hints: 0, live: true, right: false, r: { tone: "live", word: "In progress" } };
  const AcNow = ({ c, done, none }) => {
    const gs = useGs();
    const no = GS_SESSIONS[c.today].number;
    const title = "#" + no;
    if (none) return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "mystery", title, play: () => gs.playReq({ kind: "edition", e: edList(gs, "mystery")[0] }), next: c.next, className: "acn" }, /* @__PURE__ */ React$1.createElement(AcnPic, { no, p: ACN_FRESH }));
    const sid = done ? c.today : c.liveSid;
    const s = GS_SESSIONS[sid];
    const p = DS.AccuseSession.read(s);
    const r = p.r;
    return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "mystery", title, result: { kind: r.tone, label: r.word }, open: () => gs.go("session", { id: sid }), next: c.next, className: "acn" }, /* @__PURE__ */ React$1.createElement(AcnPic, { no, p }));
  };
  const CPR_SHIP_LIB = {};
  const cprEscFirst = () => PZ.escape.all[PZ.escape.all.length - 1];
  let CPR_FIRST;
  const CprFirst = ({ id }) => {
    const gs = useGs();
    useCpr();
    const f = CPR_FIRST[id](gs);
    const st = cprFirstState(gs, id);
    const done = st === "done";
    const pass = done && gs.view !== "pass";
    if (id === "escape" && st !== "none") return /* @__PURE__ */ React$1.createElement(EsNow, { label: f.label, title: f.title, pass, first: true });
    if (id === "delve" && done && gs.review.later) return /* @__PURE__ */ React$1.createElement(DlNowEmpty, { title: "Not started", laterWeek: true });
    if (id === "delve" && st !== "none") return /* @__PURE__ */ React$1.createElement(DlNow, { s: done ? DV_DONE : DV_LIVE, label: f.label, sids: ["delve-first", "delve-first-live"], next: null, pass: pass && "nostop" });
    if (id === "delve") return /* @__PURE__ */ React$1.createElement(DlNowEmpty, { label: f.label, title: f.title, onPlay: f.play });
    const bar = st === "live" ? f.liveBar : done ? f.doneBar : null;
    const soon = id === "barrow" && gs.view === "pass" ? "Chapter 3: coming soon" : null;
    if (id === "barrow" && gs.view === "pass" && done) return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "barrow", label: GS_PAGES.barrow.week2.label, title: BW_CH2.title, play: () => gs.playReq({ kind: "edition", e: bwEds(gs)[0] }), next: soon, span: true }, /* @__PURE__ */ React$1.createElement("p", null, BW_CH2.line));
    return /* @__PURE__ */ React$1.createElement(
      LbNowCard,
      {
        gid: id,
        label: f.label,
        title: f.title,
        result: st === "live" ? { kind: "live", label: "In progress" } : done ? f.result : null,
        tag: f.tag,
        play: st === "none" ? f.play : null,
        open: f.open,
        next: soon,
        pass,
        span: id === "barrow" || id === "casebook"
      },
      /* @__PURE__ */ React$1.createElement("p", null, st === "live" ? f.live : done ? f.done : f.none),
      bar && /* @__PURE__ */ React$1.createElement(DS.ProgressBar, { label: bar[0], value: bar[1], max: bar[2], showValue: false })
    );
  };
  const cprIso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const LbNeedsPass = ({ id, had, ach, access }) => {
    const gs = useGs();
    const g = GS_GAMES[id];
    const items = ach || [];
    let word = g.ed[0];
    let words = g.ed[1];
    let record = null;
    if (had) {
      const earned = lbAchEarned(lbAchView(items, access || lbAccess(gs, id), gs));
      const keys = new Set(edList(gs, id).map((e) => e.key));
      const plays = phVisible(gs).filter((p) => p.gid === id);
      const eds = new Set(plays.map((p) => p.ed).filter((k) => keys.has(k)));
      if (id === "barrow") {
        const ch = Math.max(1, ...plays.map((p) => +p.ed.replace(/\D/g, "") || 1));
        record = { chapter: ch, played: eds.size, earned };
      } else record = { last: plays[0] ? cprIso(plays[0].at) : "", played: eds.size, earned };
      if (!eds.size) {
        word = void 0;
        words = void 0;
      }
    }
    return /* @__PURE__ */ React$1.createElement(DS.NeedsPass, { game: GS_NAME[id] || g.name, word, words, record, total: items.length, onGet: () => gs.go("pass"), style: id === "barrow" || id === "casebook" ? { gridColumn: "1 / -1" } : void 0 });
  };
  const cprNowCard = (gs, id, ach) => {
    const f = cprLapsedOf(id);
    return gsLapsed(gs) && f.used && f.pass && cprFirstState(gs, id) !== "live" ? /* @__PURE__ */ React$1.createElement(LbNeedsPass, { id, had: true, ach }) : /* @__PURE__ */ React$1.createElement(CprFirst, { id });
  };
  const cprKey = (gs) => gs.view + (gs.sub.hadPass ? "u" : "") + (lbWeekDone(gs) ? "d" : "") + (gsFresh(gs) ? "f" : "") + cprStore.get().lapsed;
  const CprCbLibrary = () => {
    const gs = useGs();
    if (gs.view === "pass" || gs.route.sid) return /* @__PURE__ */ React$1.createElement(CPR_SHIP_LIB.casebook, null);
    const had = gsLapsed(gs) && phVisible(gs).some((p) => p.gid === "casebook");
    const ach = phAch(gs, "casebook", CB_ACH);
    if (!had) return /* @__PURE__ */ React$1.createElement("main", { key: cprKey(gs), className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id: "casebook" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, /* @__PURE__ */ React$1.createElement(LbNeedsPass, { id: "casebook", ach: CB_ACH, access: "all" })));
    return /* @__PURE__ */ React$1.createElement("main", { key: cprKey(gs), className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id: "casebook" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, /* @__PURE__ */ React$1.createElement(LbNeedsPass, { id: "casebook", had: true, ach, access: "all" }), /* @__PURE__ */ React$1.createElement(LbAch, { items: ach, badges: CB_BADGES, access: "all", ed: GS_GAMES.casebook.ed }), /* @__PURE__ */ React$1.createElement(LbRecent, { title: "Your cases", allLabel: "See in History", empty: "Your cases appear here once you have played one." })));
  };
  const CprDvLibrary = () => {
    const gs = useGs();
    if (gs.view === "pass") return /* @__PURE__ */ React$1.createElement(CPR_SHIP_LIB.delve, null);
    const access = lbAccess(gs, "delve");
    const lapsed = gsLapsed(gs);
    gsFresh(gs);
    const ach = phAch(gs, "delve", DV_ACH);
    return /* @__PURE__ */ React$1.createElement("main", { key: cprKey(gs), className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id: "delve" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, cprNowCard(gs, "delve", ach), !lapsed && /* @__PURE__ */ React$1.createElement(LbRunPass, { unit: "weeks", weeks: lbRunOf(DV_ALL) }), lapsed && (() => {
      const list = dvRun(gs);
      const f = lbFrozen(lbRunOf(list), list, (s) => s.date);
      return /* @__PURE__ */ React$1.createElement(LbRun, { n: f.n, unit: "weeks", weeks: f.weeks });
    })(), /* @__PURE__ */ React$1.createElement(LbAch, { items: ach, badges: DV_BADGES, access, ed: GS_GAMES.delve.ed }), /* @__PURE__ */ React$1.createElement(LbRecent, { title: "Your runs", allLabel: "See in History", empty: "Your runs appear here once you have played one." })));
  };
  const CprEsLibrary = () => {
    const gs = useGs();
    if (gs.view === "pass") return /* @__PURE__ */ React$1.createElement(CPR_SHIP_LIB.escape, null);
    const c = PZ.escape;
    const lapsed = gsLapsed(gs);
    const items = phAch(gs, "escape", c.ach.map((a) => ({ ...a, first: !a.of })));
    return /* @__PURE__ */ React$1.createElement("main", { key: cprKey(gs), className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id: "escape" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, cprNowCard(gs, "escape", items), !lapsed && /* @__PURE__ */ React$1.createElement(LbRunPass, { unit: "weeks", weeks: lbRunOf(c.all) }), lapsed && (() => {
      const run = pzRun(gs, "escape");
      const f = lbFrozen(lbRunOf(run), run, (y) => y.date);
      return /* @__PURE__ */ React$1.createElement(LbRun, { n: f.n, unit: "weeks", weeks: f.weeks });
    })(), /* @__PURE__ */ React$1.createElement(LbAch, { items, badges: c.badges, access: lbAccess(gs, "escape"), ed: GS_GAMES.escape.ed }), /* @__PURE__ */ React$1.createElement(LbRecent, { title: "Your rooms", allLabel: "See in History", empty: "Your rooms appear here once you have played one." })), /* @__PURE__ */ React$1.createElement(CprPassEnd, { className: "gs-muted gs-pu-wrap", text: "Earlier " + GS_GAMES.escape.ed[1] + " need the Pass." }));
  };
  const CprBwLibrary = () => {
    const gs = useGs();
    useCpr();
    const st = cprFirstState(gs, "barrow");
    const ach = phAch(gs, "barrow", BW_ACH);
    return /* @__PURE__ */ React$1.createElement("main", { key: cprKey(gs) + st, className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id: "barrow" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, gs.view === "pass" ? /* @__PURE__ */ React$1.createElement(CprFirst, { id: "barrow" }) : cprNowCard(gs, "barrow", ach), /* @__PURE__ */ React$1.createElement(LbAch, { items: ach, badges: BW_BADGES, access: lbAccess(gs, "barrow"), ed: GS_GAMES.barrow.ed }), /* @__PURE__ */ React$1.createElement(LbRecent, { title: "Your chapters", allLabel: "See in History", empty: "Your chapters appear here once you have played one." })));
  };
  const cprPzLibrary = (id) => () => {
    const gs = useGs();
    gs.route;
    const c = PZ[id];
    const k = gs.view + (gs.sub.hadPass ? "u" : "") + (lbWeekDone(gs) ? "d" : "") + (gs.review.today || "");
    const { recent } = c;
    const locked = cprLocked(gs, id);
    const had = locked && gsLapsed(gs) && phVisible(gs).some((p) => p.gid === id);
    if (locked && !had) return /* @__PURE__ */ React$1.createElement("main", { key: k, className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, /* @__PURE__ */ React$1.createElement(LbNeedsPass, { id, ach: c.ach, access: "all" })));
    const never = gs.review.never === id || gsFresh(gs);
    const now = never ? null : lbNow(gs, id);
    const none = !now;
    const run = pzRun(gs, id);
    const fz = had ? lbFrozen(lbRunOf(run), run, (x) => x.date) : null;
    const n = fz ? fz.n : lbStreak(run);
    const ach = phAch(gs, id, c.ach, n);
    return /* @__PURE__ */ React$1.createElement("main", { key: k, className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, locked ? /* @__PURE__ */ React$1.createElement(LbNeedsPass, { id, had: true, ach, access: "all" }) : /* @__PURE__ */ React$1.createElement(PzNow, { c, done: lbWeekDone(gs), none, id }), /* @__PURE__ */ React$1.createElement(LbRun, { n, unit: c.weekly ? "weeks" : "days", weeks: fz ? fz.weeks : lbRunOf(run) }), /* @__PURE__ */ React$1.createElement(LbAch, { items: ach, badges: c.badges, access: "all" }), /* @__PURE__ */ React$1.createElement(LbRecent, { title: recent, allLabel: "See in History", empty: recent + " appear here once you have played one." })), gs.view !== "pass" && !locked && /* @__PURE__ */ React$1.createElement(CprPassEnd, { className: "gs-muted gs-pu-wrap", text: "Earlier " + GS_GAMES[id].ed[1] + " need the Pass." }));
  };
  const cprRow = (result, tone, when, at) => ({ result, tone, when, at });
  let CPR_FREE_READY;
  let CPR_PASS_READY;
  const gsLibRow = (gs, k) => {
    const pass = gs.view === "pass";
    if (GS_GAMES[k].added) return cprRow(pass ? GS_LIB_READY[k] : "Pass only", null, "", 0);
    const p = phVisible(gs).find((x) => x.gid === k);
    const row = (result, tone) => cprRow(result, tone || null, p ? phWhen(p.at) : "", p ? p.at.getTime() : 0);
    if (p && p.status.kind === "live") return row("In progress");
    if (!pass && CPR_STAGE[k] === "first") {
      if (p && PH_FIRST[k] === p.ed) return row("Free " + GS_GAMES[k].ed[0] + " done", "ok");
      return row(cprFirstState(gs, k) === "none" ? CPR_FREE_READY[k] : "Pass only");
    }
    if (cprLocked(gs, k) || lbAccess(gs, k) === "none") return row("Pass only");
    if (k === "barrow") return row(p ? "Chapter 2 is ready" : GS_LIB_READY.barrow);
    if (k === "hunter") return row(GS_LIB_READY.hunter);
    if (p && p.cur) return row(k === "casebook" ? "Every case done" : PZ[k] && !PZ[k].weekly ? "Done today" : "Done this week", "ok");
    return row(GS_LIB_READY[k] || CPR_PASS_READY[k] || null);
  };
  const cprNewFor = (gs, k) => {
    if (cprLocked(gs, k)) return false;
    if (gs.view === "pass") return cprStore.get().newEds !== "most" && (PZ[k] || k === "casebook" || k === "delve") ? !phThis(gs, k) : !cprPlayed(gs, k);
    if (CPR_STAGE[k] === "daily") return gsFresh(gs) || (cprStore.get().newEds === "most" ? k !== "word" : !phThis(gs, k));
    if (CPR_STAGE[k] === "first") return cprFirstState(gs, k) === "none";
    return false;
  };
  const GsLibrary = () => {
    const gs = useGs();
    useCpr();
    const [q, setQ] = React$1.useState("");
    const [cat, setCat] = React$1.useState(gs.route.kind || "all");
    const [sort, setSort] = React$1.useState("last");
    const [rhy, setRhy] = React$1.useState(gs.route.rhythm || "all");
    React$1.useEffect(() => {
      setCat(gs.route.kind || "all");
      setRhy(gs.route.rhythm || "all");
    }, [gs.route]);
    const wait = useGsPart([q, cat, rhy, sort]);
    const lay = React$1.useRef(null);
    const showAll = () => {
      setQ("");
      setCat("all");
      setRhy("all");
      setTimeout(() => {
        const i = lay.current && lay.current.querySelector("input");
        if (i) i.focus({ preventScroll: true });
      }, 0);
    };
    const rows = {};
    CPR_SHOWN.forEach((k) => {
      rows[k] = gsLibRow(gs, k);
    });
    const az = (a, b) => GS_GAMES[a].name.localeCompare(GS_GAMES[b].name);
    const listed = CPR_SHOWN.filter((k) => lbAccess(gs, k) !== "none" && !cprLocked(gs, k) || lbPast(gs));
    const ids = listed.filter((k) => (cat === "all" || GS_GAMES[k].category === cat) && (rhy === "all" || gsRhythm(k) === rhy) && gsFind(q, k)).sort((a, b) => sort === "az" ? az(a, b) : rows[b].at - rows[a].at || CPR_SHOWN.indexOf(a) - CPR_SHOWN.indexOf(b));
    const fresh = ids.filter((k) => cprNewFor(gs, k));
    const mine = ids.filter((k) => !fresh.includes(k));
    const row = (k) => {
      const g = GS_GAMES[k];
      const me = rows[k];
      return /* @__PURE__ */ React$1.createElement(DS.ListRow, { key: k, lead: /* @__PURE__ */ React$1.createElement(PhLead, { gid: k }), title: g.name, result: gsForms(me.result), tone: me.tone || void 0, when: me.when || void 0, onClick: () => gs.go(g.route, { page: "record" }) });
    };
    const list = (ks) => /* @__PURE__ */ React$1.createElement("div", { className: "lb-box" }, /* @__PURE__ */ React$1.createElement(DS.RowList, { label: "Library" }, ks.map(row)));
    const tile = (k) => /* @__PURE__ */ React$1.createElement(GsTile, { key: k, id: k, pass: cprLocked(gs, k), page: "record" });
    const empty = /* @__PURE__ */ React$1.createElement("div", { className: "gs-nomatch" }, /* @__PURE__ */ React$1.createElement("p", null, "Nothing matches that."), /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: showAll }, "Clear all"));
    const free = gs.view === "free";
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1" }, "Library"), /* @__PURE__ */ React$1.createElement("div", { className: "lb-alllay", ref: lay }, /* @__PURE__ */ React$1.createElement(LbTools, null, /* @__PURE__ */ React$1.createElement(DS.SearchField, { label: "Find a game", placeholder: "Name", value: q, onChange: (e) => setQ(e.target.value) }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Genre", value: cat, opts: [["all", "All games"], ...gsKinds().map((c) => [c, gsKind(c)])], onPick: setCat }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Schedule", value: rhy, opts: [["all", "All games"], ...GS_RHYTHMS], onPick: setRhy }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Order", value: sort, opts: [["last", "Last played"], ["az", "A to Z"]], onPick: setSort })), /* @__PURE__ */ React$1.createElement("div", { className: "gs-pu-libbody" }, wait ? /* @__PURE__ */ React$1.createElement(GsPart, { label: "Loading games" }) : !ids.length ? empty : fresh.length ? /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("section", { className: "gs-pu-libgrp" }, /* @__PURE__ */ React$1.createElement(DS.CardRow, { title: "New for you", kind: "tiles" }, fresh.map(tile))), mine.length > 0 && /* @__PURE__ */ React$1.createElement("section", { className: "gs-pu-libgrp" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-sec" }, "Your games"), list(mine))) : list(ids)), free && !wait && ids.length > 0 && /* @__PURE__ */ React$1.createElement(CprPassEnd, { className: "gs-muted gs-pu-wrap", text: "Everything else comes with the Pass." }))));
  };
  const CprPzNow = ({ c, done, none, id }) => {
    const gs = useGs();
    const s = GS_SESSIONS[c.today];
    const st = done ? { ...c.done, ...s.now, st: gsSessStatus(s) } : c.live;
    if (none) return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: id, title: c.title, play: () => gs.playReq({ kind: "edition", e: edList(gs, id)[0] }), next: c.next }, /* @__PURE__ */ React$1.createElement("p", null, GS_PAGES[id].week.line));
    return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: id, title: c.title, result: done ? st.st : !c.tag && { kind: "live", label: "In progress" }, tag: c.tag, open: () => gs.go("session", { id: done ? c.today : c.liveSid }), next: c.next }, /* @__PURE__ */ React$1.createElement("p", null, st.line), st.bar && /* @__PURE__ */ React$1.createElement(DS.ProgressBar, { label: st.bar[0], value: st.bar[1], max: st.bar[2], showValue: false }));
  };
  const CbNow = ({ c }) => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "casebook", title: c.title, result: !c.live && cbStatus(c), tag: true, open: () => cbGo(gs, c.id), span: true }, /* @__PURE__ */ React$1.createElement("p", null, cbRecap(c)), /* @__PURE__ */ React$1.createElement(DS.ProgressBar, { label: c.turns + " of 16 turns used", value: c.turns, max: 16, showValue: false }));
  };
  const PzNow = (props) => {
    const own = props.id === "word" ? /* @__PURE__ */ React$1.createElement(WdNow, { c: props.c, done: props.done, none: props.none }) : props.id === "escape" && !props.none ? /* @__PURE__ */ React$1.createElement(EsNow, { title: props.c.title, next: props.c.next }) : props.id === "chain" ? /* @__PURE__ */ React$1.createElement(ChNow, { c: props.c, done: props.done, none: props.none }) : props.id === "salvage" ? /* @__PURE__ */ React$1.createElement(SvNow, { c: props.c, done: props.done, none: props.none }) : props.id === "mystery" ? /* @__PURE__ */ React$1.createElement(AcNow, { c: props.c, done: props.done, none: props.none }) : /* @__PURE__ */ React$1.createElement(CprPzNow, { ...props });
    const Pg = GS_NOW[props.id];
    return Pg ? /* @__PURE__ */ React$1.createElement(Pg, { ...props }, own) : own;
  };
  const registerPassLibrary = () => {
    Object.assign(CPR_SHIP_LIB, GS_LIBRARY);
    Object.assign(GS_LIBRARY, { casebook: CprCbLibrary, delve: CprDvLibrary, escape: CprEsLibrary, barrow: CprBwLibrary });
    ["word", "groups", "mystery", ...DP_IDS].forEach((id) => {
      GS_LIBRARY[id] = cprPzLibrary(id);
    });
  };
  function initGsPassLibrary() {
    CPR_FIRST = {
      // Delve's and Escape's first parts: this card only before a play (Play); once played or started, DlNow and EsNow take over.
      delve: (gs) => ({
        label: "THE FIRST RUN · FREE",
        title: DV_FIRST.title,
        play: () => gs.play("Delve")
      }),
      escape: (gs) => ({
        label: "THE FIRST ROOM · FREE",
        title: cprEscFirst().title,
        none: "The game’s very first room, the same for everyone. Play it free.",
        play: () => gs.play("Escape")
      }),
      // The Barrow: Chapter 1's card. A Pass holder's reads A QUEST, a free player's keeps its free label. Finished, it shows the
      // chapter's now line (the record holds no recap of its own) and no bar.
      barrow: (gs) => ({
        label: gs.view === "pass" ? GS_PAGES.barrow.week.label : "CHAPTER 1 · FREE",
        title: BW_CH1.title,
        none: BW_CH1.line,
        done: BW_CH1.line,
        result: { kind: "ok", label: "Quest complete" },
        tag: true,
        open: () => gs.go("session", { id: "gs-pu-barrow-ch1" }),
        play: () => gs.playReq({ kind: "edition", e: bwEds(gs)[1] })
      })
    };
    CPR_FREE_READY = { escape: "Your free room is ready", barrow: "Chapter 1 is ready", delve: "Your free run is ready" };
    CPR_PASS_READY = { casebook: "Case 1 is ready", delve: "This week’s run is ready" };
  }
  const ACC_CASE = {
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
  };
  const ACC_CASE_13 = {
    scene: [{ id: "scene", name: "The scene", text: "The city’s richest people have come in evening dress to see the museum’s new treasures, and the doors were locked at nine. Sir Basil had paid for every treasure in the building, and he had just accused one of his guests of selling him a fake without saying which." }],
    suspects: [
      ["Lady Clementine Hartwell", "His sister, who has run the museum for twenty years and is afraid of being sent away."],
      ["Mr Owen Price", "A night watchman with a gambling problem."],
      ["Dr Marion Pike", "The curator, who chose every piece and would be ruined by a fake."],
      ["Mr Teodor Lukas", "A dealer who sold Sir Basil many of his finest pieces."]
    ],
    weapons: [
      ["Velvet rope", "Unhooked from the barriers."],
      ["Poisoned toffee apple", "Sticky, and bitter underneath."],
      ["Ceremonial sword", "With a jewelled handle."],
      ["Marble bust", "The head of a Roman emperor."]
    ],
    places: [
      ["Grand foyer", "Where the guests were greeted."],
      ["Butterfly room", "Glass cases of pinned wings."],
      ["Dinosaur hall", "A great skeleton under the dome."],
      ["Portrait corridor", "Where old portraits stare down from the walls."]
    ],
    clues: [
      "The killer handled the poisoned toffee apple.",
      "Whoever was in the portrait corridor handled the poisoned toffee apple.",
      "Dr Marion Pike was in the dinosaur hall.",
      "Mr Teodor Lukas was not in the portrait corridor.",
      "Lady Clementine Hartwell was in the butterfly room."
    ],
    hints: ["The killer was in the portrait corridor.", "Mr Teodor Lukas was not the killer."],
    truth: ["Mr Owen Price", "Poisoned toffee apple", "Portrait corridor"]
  };
  const ACC_TRUTH = ACC_CASE.truth;
  const accLow = (x) => x.charAt(0).toLowerCase() + x.slice(1);
  const accWrong = (part) => ACC_TRUTH.map((t, k) => k === part ? [ACC_CASE.suspects, ACC_CASE.weapons, ACC_CASE.places][k].map((c) => c[0]).find((n) => n !== t) : t);
  const accSession = ({ no, date, hints, pick, cs = ACC_CASE }) => {
    const live = !pick;
    const right = !live && pick.every((x, i) => x === cs.truth[i]);
    const hintLines = cs.hints.slice(0, hints).map((h) => ["Hint", h]);
    const accPart = (x, k) => (k ? "the " + accLow(x) : x) + ": " + (x === cs.truth[k] ? "Right" : "Wrong");
    const lines = live ? hintLines : [...hintLines, ["Accusation", ...pick.map(accPart)]];
    const result = DS.AccuseSession.read({ acc: { live, right } }).r.word;
    const shareLines = live ? null : [
      "Accuse No. " + no + " · " + result.toLowerCase() + (hints ? " · " + hints + (hints === 1 ? " hint " : " hints ") + "💡".repeat(hints) : ""),
      ...right ? [] : [["suspect", "weapon", "place"].map((k, i) => k + " " + (pick[i] === cs.truth[i] ? "✓" : "✗")).join(" · ")]
    ];
    return {
      kind: "puzzle",
      gid: "mystery",
      game: "Accuse",
      art: "murder",
      number: no,
      date,
      hints,
      live,
      loss: !live && !right,
      result,
      share: live ? null : result,
      shareLines,
      lines,
      acc: { hints, pick, live, right, cs }
    };
  };
  const AccBody = ({ s, sid }) => /* @__PURE__ */ React$1.createElement(DS.AccuseSession, { key: sid, s });
  const initGsAccuse = () => {
    GS_SESSION_BODY.mystery = AccBody;
    Object.assign(GS_SESSIONS, {
      "mystery-today": accSession({ no: ACC_CASE.no, date: GS.today, hints: 2, pick: ["Rick Dawson", "Snow shovel", "Cable car hut"] }),
      "mystery-today-avg": accSession({ no: ACC_CASE.no, date: GS.today, hints: 0, pick: ACC_TRUTH }),
      "mystery-today-hard": accSession({ no: ACC_CASE.no, date: GS.today, hints: 2, pick: ACC_CASE_13.truth, cs: ACC_CASE_13 }),
      "mystery-live": accSession({ no: ACC_CASE.no, date: GS.today, hints: 1, pick: null }),
      "mystery-begun": accSession({ no: ACC_CASE.no, date: GS.today, hints: 0, pick: null }),
      "mystery-1004": accSession({ no: 62, date: "Sunday 4 October", hints: 1, pick: ACC_TRUTH })
    });
  };
  let pzMis;
  let PZ;
  let PZ_WORDS;
  let PZ_OPEN;
  let PZ_GROUPS;
  const pzLong = (d) => d.toLocaleString("en-GB", { weekday: "long" }) + " " + lbDate(d);
  const pzSession = (id, c, x) => {
    const i = x.i;
    const sid = id + "-e" + i;
    const base = { kind: "puzzle", gid: id, game: GS_GAMES[id].name, art: GS_GAMES[id].art, date: pzLong(x.d), result: x.line, loss: !x.ok };
    let s;
    if (DP_PZ[id]) s = dpSession(id, c, x, base);
    else if (id === "word") {
      const answer = PZ_WORDS[i % PZ_WORDS.length];
      const n = x.ok ? 3 + i % 4 : 6;
      const guesses = Array.from({ length: n }, (_, k) => x.ok && k === n - 1 ? answer : k === 0 ? PZ_OPEN[i % PZ_OPEN.length] : PZ_WORDS[(i + k * 5) % PZ_WORDS.length] === answer ? PZ_OPEN[(i + k) % PZ_OPEN.length] : PZ_WORDS[(i + k * 5) % PZ_WORDS.length]);
      s = { ...base, number: 34 - i, answer, share: x.line, lines: guesses.map((g, k) => ["Guess " + (k + 1), g, ...gsGuessParts(g, answer)]) };
    } else if (id === "groups") {
      const mis = x.ok ? i === 1 ? 0 : i % 4 : 4;
      const found = x.ok ? 4 : 2;
      const lines = [];
      const rows = [];
      for (let k = 0, f = 0, m = 0; f < found || m < mis; k++) {
        if (m < mis && (k % 2 === 1 || f >= found)) {
          const g = PZ_GROUPS[f % 4][0];
          const o = PZ_GROUPS[(f + 1) % 4][0];
          rows.push(g + g + g + o);
          lines.push(["Try " + (k + 1), "Mixed four", m === 0 ? "One away" : "Not a group"]);
          m++;
        } else {
          const [g, w] = PZ_GROUPS[f];
          rows.push(g + g + g + g);
          lines.push(["Try " + (k + 1), w.split(": ")[1], "Found: " + w.split(": ")[0]]);
          f++;
        }
      }
      s = {
        ...base,
        figures: [found + " of 4 groups", mis ? pzMis(mis).replace(/^./, (ch) => ch.toUpperCase()) : "No mistakes"],
        share: x.line,
        shareHead: "Daily Groups #" + (88 - i) + " · " + pzMis(mis),
        rows,
        lines
      };
    } else if (id === "mystery") {
      s = accSession({ no: 64 - i, date: base.date, hints: i % 3, pick: x.ok ? ACC_TRUTH : accWrong(i % 3) });
    } else {
      s = { ...GS_SESSIONS["escape-week"], date: base.date };
    }
    GS_SESSIONS[sid] = s;
    return sid;
  };
  const pzStatus = (c, x) => !x.played ? { kind: "none", label: "Not played" } : x.ok ? { kind: "ok", label: x.line } : { kind: "bad", label: x.line };
  const pzRun = (gs, id) => {
    const by = {};
    phVisible(gs).forEach((p) => {
      if (p.gid === id && !by[p.ed]) by[p.ed] = p;
    });
    return PZ[id].all.map((x) => {
      const p = by[x.id];
      const k = p && !p.late ? p.status.kind : "none";
      return { ...x, played: !!p, done: k === "ok", failed: k === "bad" };
    });
  };
  const pzLibrary = (id) => () => {
    const gs = useGs();
    const c = PZ[id];
    const k = gs.view + (gs.sub.hadPass ? "u" : "") + (lbWeekDone(gs) ? "d" : "") + (gs.review.today || "");
    const { recent } = c;
    const allLabel = "See in History";
    const never = gs.review.never === id || gsFresh(gs);
    const now = never ? null : lbNow(gs, id);
    const none = !now;
    const run = pzRun(gs, id);
    const n = lbStreak(run);
    const ach = phAch(gs, id, c.ach, n);
    return /* @__PURE__ */ React$1.createElement("main", { key: k, className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, /* @__PURE__ */ React$1.createElement(PzNow, { c, done: lbWeekDone(gs), none, id }), /* @__PURE__ */ React$1.createElement(LbRun, { n, unit: c.weekly ? "weeks" : "days", weeks: lbRunOf(run) }), /* @__PURE__ */ React$1.createElement(LbAch, { items: ach, badges: c.badges, access: "all" }), /* @__PURE__ */ React$1.createElement(
      LbRecent,
      {
        title: recent,
        allLabel,
        empty: recent + " appear here once you have played one."
      }
    )));
  };
  const registerPuzzlesLibrary = () => {
    ["word", "groups", "mystery", "escape", ...DP_IDS].forEach((id) => {
      GS_LIBRARY[id] = pzLibrary(id);
      GS_EDITIONS[id] = (gs) => edPuzzle(gs, id);
    });
  };
  function initGsPuzzlesLibrary() {
    pzMis = gsMis;
    PZ = {
      word: {
        no: (i) => "Guess #" + (34 - i),
        count: 34,
        salt: 0,
        keep: { 1: true },
        pin: { 2: "word-hard", 4: "word-failed" },
        past: "word-1005",
        today: "word-today",
        get liveSid() {
          return gsLiveSid("word-live");
        },
        ok: (i) => GS_RESULT.word({ ok: true, guesses: 3 + i % 4 }),
        bad: GS_RESULT.word({ ok: false }),
        title: "Today’s word",
        next: "Next word: tomorrow",
        live: { line: "You’ve used 2 of your 6 guesses. One letter is in place and two more are in the word.", bar: ["Guess 2 of 6", 2, 6] },
        done: { st: { kind: "ok", label: GS_RESULT.word({ ok: true, guesses: 3 }) }, line: "You found the word on your third guess, with one hint.", bar: ["Guess 3 of 6", 3, 6] },
        recent: "Your words",
        // The game's six achievements (verbatim from the platform).
        ach: [
          { k: "w7", n: "Week", how: "Solve the word 7 days running.", of: 7 },
          { k: "w30", n: "Month", how: "Solve the word 30 days running.", of: 30 },
          { k: "w365", n: "Year", how: "Solve the word 365 days running.", of: 365 },
          { k: "w1", n: "One Shot", how: "Solve the word with your first guess.", by: (p) => p.status.label === GS_RESULT.word({ ok: true, guesses: 1 }) },
          { k: "w6", n: "Just in Time", how: "Solve the word with your sixth and last guess.", by: (p) => p.status.label === GS_RESULT.word({ ok: true, guesses: 6 }) },
          { k: "w10", n: "Ten Wins", how: "Solve 10 words.", of: 10, count: (ps) => ps.filter((p) => p.status.kind === "ok") }
        ]
      },
      groups: {
        no: (i) => "Daily Groups #" + (88 - i),
        salt: 1,
        keep: { 1: true },
        past: "groups-1005",
        today: "groups-today",
        get liveSid() {
          return gsLiveSid("groups-live");
        },
        ok: (i) => GS_RESULT.groups({ found: 4, mistakes: i === 1 ? 0 : i % 4 }),
        bad: GS_RESULT.groups({ found: 2 }),
        // tag: not a launch game, so its now card keeps the finished result as the tag with its icon.
        title: "Today’s groups",
        next: "Next groups: tomorrow",
        tag: true,
        live: { line: "You’ve found 2 of the 4 groups, with 1 mistake so far.", bar: ["2 of 4 groups", 2, 4] },
        done: { st: { kind: "ok", label: GS_RESULT.groups({ found: 4, mistakes: 1 }) }, line: "You found all four groups with one mistake, and no hints.", bar: ["4 of 4 groups", 4, 4] },
        recent: "Your groups",
        ach: [
          { k: "g1", n: "Solved", how: "Find all four groups in a Daily Groups.", by: (p) => p.status.kind === "ok" },
          { k: "g0", n: "Solved with no mistakes", how: "Find all four groups without a mistake.", by: (p) => p.status.label === GS_RESULT.groups({ found: 4, mistakes: 0 }) },
          { k: "g7", n: "Seven Days in a Row", how: "Play Daily Groups seven days running.", of: 7 }
        ]
      },
      mystery: {
        no: (i) => "Accuse #" + (64 - i),
        salt: 2,
        keep: { 2: true },
        past: "mystery-1004",
        today: "mystery-today",
        get liveSid() {
          return gsLiveSid("mystery-live");
        },
        ok: () => GS_RESULT.mystery({ ok: true }),
        bad: GS_RESULT.mystery({ ok: false }),
        title: "Today’s case",
        next: "Next case: tomorrow",
        done: { st: { kind: "bad", label: GS_RESULT.mystery({ ok: false }) } },
        recent: "Your cases",
        ach: [
          { k: "m1", n: "Case Closed", how: "Solve an Accuse case.", by: (p) => p.status.kind === "ok" },
          { k: "m0", n: "Unaided", how: "Solve a case without a hint.", by: (p) => {
            const s = GS_SESSIONS[p.sid];
            return p.status.kind === "ok" && !!s && !s.hints;
          } },
          { k: "m7", n: "Seven Days in a Row", how: "Solve a case seven days running.", of: 7 }
        ]
      },
      // Escape: this week's room is No. 1 The Clockmaker’s Study; its finished play is escape-week. Earlier rooms: the foot of this file.
      escape: {
        weekly: true,
        count: 1,
        rooms: ["The Clockmaker’s Study"],
        no: (i) => PZ.escape.rooms[i] || PZ.escape.rooms[0],
        salt: 3,
        keep: {},
        past: "escape-week",
        today: "escape-week",
        get liveSid() {
          return gsLiveSid("escape-live");
        },
        ok: () => GS_RESULT.escape({ min: 28, par: "under par" }),
        bad: GS_RESULT.escape({ min: 28, par: "under par" }),
        title: "The Clockmaker’s Study",
        next: "Next room: Monday 12 October",
        live: { line: "You’ve made three moves." },
        done: { st: { kind: "ok", label: GS_RESULT.escape({ min: 28, par: "under par" }) }, line: "You got out in 13 moves, with one hint." },
        recent: "Your rooms",
        // The game's five achievements (verbatim). This room's finished play (1 hint, 2 wrong tries, under par) meets Beat the Clock only.
        ach: [
          { k: "e1", n: "Clean Getaway", how: "Escape without a hint or a wrong try.", by: (p) => {
            const s = GS_SESSIONS[p.sid];
            return !!s && (s.figures || []).includes("No hints") && (s.figures || []).includes("No wrong tries");
          } },
          { k: "e2", n: "Beat the Clock", how: "Escape under par.", by: (p) => /under par/.test(p.status.label) },
          { k: "e3", n: "Not So Fast", how: "Discover there’s more than one door to get through." },
          { k: "e4", n: "Regular", how: "Escape four weeks in a row.", of: 4, count: (ps) => ps.filter((p) => p.status.kind === "ok") },
          { k: "e5", n: "Ten Rooms", how: "Escape ten rooms.", of: 10, count: (ps) => ps.filter((p) => p.status.kind === "ok") }
        ]
      },
      // Where, Chain and Salvage (app/gs-where-chain-salvage.jsx).
      ...DP_PZ
    };
    PZ_WORDS = ["TORCH", "SHIRE", "GLOVE", "PLANK", "CRISP", "BLOOM", "FROST", "NERVE", "QUILT", "SPOKE", "CHALK", "DRIFT"];
    PZ_OPEN = ["SLATE", "CRANE", "AUDIO", "ROUTE", "MOIST", "PRISM"];
    PZ_GROUPS = [["🟦", "colours: TEAL · RUBY · JADE · AMBER"], ["🟨", "birds: WREN · KITE · ROOK · TERN"], ["🟩", "card games: SNAP · BRAG · RUMMY · WHIST"], ["🟪", "things with keys: PIANO · MAP · LOCK · CODE"]];
    Object.entries(PZ).forEach(([id, c]) => {
      c.gid = id;
      c.all = Array.from({ length: c.count || (c.weekly ? 30 : 40) }, (_, i) => {
        const d = new Date(2026, 9, c.weekly ? 5 - 7 * i : 6 - i);
        const played = i === 0 || !!c.keep[i] || (i + c.salt) % 6 !== 5 && (i + c.salt) % 9 !== 6;
        const ok = played && (!!c.keep[i] || !!c.alwaysCompletes || (i + 2 * c.salt) % 5 !== 4);
        return { id: id + i, i, d, date: lbDate(d), month: lbMonth(d), title: c.no(i), played, ok, done: played && ok, line: ok ? c.ok(i) : c.bad };
      });
      c.all.slice(1).forEach((x) => {
        if (x.played) x.sid = c.keep[x.i] ? c.past : pzSession(id, c, x);
      });
      c.badges = lbAutoBadges(c.ach);
      Object.entries(c.pin || {}).forEach(([i, sid]) => {
        const x = c.all[+i];
        const s = GS_SESSIONS[sid];
        Object.assign(x, { played: true, ok: !s.loss, done: !s.loss, line: s.result, sid });
      });
      const base = c.today;
      c.todayBase = base;
      Object.defineProperty(c, "today", { configurable: true, get: () => id === "escape" && window.gsApi && typeof esFinished === "function" ? esFinished(window.gsApi) : gsEdPick(id) || base });
    });
    (() => {
      const c = PZ.word;
      const y = c.all[1];
      const keep = GS_SESSIONS["word-e1"];
      pzSession("word", c, { ...y, ok: false, line: c.bad });
      GS_SESSIONS["word-broken-first"] = GS_SESSIONS["word-e1"];
      if (keep) GS_SESSIONS["word-e1"] = keep;
      else delete GS_SESSIONS["word-e1"];
    })();
    (() => {
      const c = PZ.escape;
      const PAST = [
        // [room, played, minutes, par word, wrong tries, hints]
        ["The Botanist’s Glasshouse", true, 24, "under par", 1, 0],
        ["The Signal Box", true, 33, "over par", 3, 2],
        ["The Bell Foundry", true, 27, "under par", 0, 1],
        ["The Map Room", true, 22, "under par", 2, 0],
        ["The Printer’s Shop", true, 30, "under par", 1, 1],
        ["The Ice House", false],
        ["The Observatory", true, 36, "over par", 4, 2],
        ["The Toy Maker’s Attic", false],
        ["The Night Ferry", true, 26, "under par", 1, 0]
      ];
      c.rooms = [c.rooms[0], ...PAST.map((p) => p[0])];
      c.count = c.rooms.length;
      const cur = c.all[0];
      const fig = (n, one, many, none) => n ? n + " " + (n === 1 ? one : many) : none;
      c.all = [cur, ...PAST.map((p, k) => {
        const i = k + 1;
        const d = new Date(2026, 9, 5 - 7 * i);
        const [title, played, min, par, wrong, hints] = p;
        const line = played ? GS_RESULT.escape({ min, par }) : c.bad;
        const x = { id: "escape" + i, i, d, date: lbDate(d), month: lbMonth(d), title, played, ok: played, done: played, line };
        if (played) {
          const sid = "escape-e" + i;
          const lines = [["Move 1", "Examined the room", "Two locks stand between you and the way out."]];
          let n = 1;
          for (let w = 0; w < wrong; w += 1) lines.push(["Move " + ++n, "Tried " + GS_ES_WORDS4[w % GS_ES_WORDS4.length] + " on the iron box", "Wrong"]);
          for (let h = 0; h < hints; h += 1) lines.push(gsEsHint("iron box", Math.min(h + 1, 3), "Sample hint."));
          lines.push(["Move " + ++n, "Tried KEYS on the iron box", "The lid lifts."]);
          lines.push(["Move " + ++n, "Tried EXIT on the door lock", "Out"]);
          GS_SESSIONS[sid] = {
            kind: "puzzle",
            gid: "escape",
            game: "Escape",
            art: "escape",
            date: pzLong(d),
            result: line,
            share: line,
            figures: [min + " min, " + par, fig(hints, "hint", "hints", "No hints"), fig(wrong, "wrong try", "wrong tries", "No wrong tries")],
            shareLines: ["Escape · " + title + " · escaped in " + min + " min, " + par],
            lines,
            esTimes: { min, opened: [Math.round(min * 0.55), min] }
          };
          x.sid = sid;
        }
        return x;
      })];
    })();
  }
  const DP_IDS = ["where", "chain", "salvage", "common"];
  const DP_NO = 21;
  const CM_NO = 7;
  const dpWrong = (n) => n === 0 ? "no wrong guesses" : n === 1 ? "1 wrong guess" : n + " wrong guesses";
  const dpKm = (n) => n.toLocaleString("en-GB") + " km";
  const dpWhMark = (km) => km >= 1e3 ? "○" : km >= 100 ? "◐" : "●";
  const dpWhere = (t, ok) => {
    const rows = t.g.map(([c, km]) => [c, km, dpWhMark(km)]);
    if (ok) rows.push([t.a, null, "◉"]);
    const far = (km) => km === null ? "Found it" : km === 0 ? "Shares a border with the hidden country" : dpKm(km) + " from the hidden country, border to border";
    const lines = rows.map((r, k) => ["Guess " + (k + 1), r[0], far(r[1])]);
    const h = t.hint && /^From (.+), the country lies (.+)$/.exec(t.hint);
    if (h) lines.splice(t.hintAfter ?? lines.length - 1, 0, ["Hint", "The hidden country lies " + h[2] + " of " + h[1]]);
    if (!ok) lines.push(["Answer", t.a]);
    return { lines, guesses: rows.length, hints: t.hint ? 1 : 0, marks: rows.map((r) => r[2]).join(" ") };
  };
  const dpWhHead = (n, r, ok) => "Where No. " + n + " · " + (ok ? "found in " + r.guesses + " of 6" : "not found") + (r.hints ? " · 1 hint" : "");
  let WH_TODAY;
  let WH_OK;
  let WH_FAIL;
  let DP_NUM;
  const dpChain = (t) => {
    const last = t.w.length - 1;
    const pre = t.w.map(() => 1);
    const res = t.w.map(() => null);
    const miss = t.w.map(() => 0);
    const lines = [["Ends", t.w[0] + " to " + t.w[last], DP_NUM[t.w.length] + " words in all"]];
    t.p.forEach(([guess, k], j) => {
      let note;
      if (guess === t.w[k]) {
        res[k] = "found";
        note = ["Right"];
      } else {
        miss[k] += 1;
        pre[k] += 1;
        note = pre[k] >= t.w[k].length ? (res[k] = "given", ["Wrong, so it was given away", "The word was " + t.w[k]]) : ["Wrong", "Now shows " + t.w[k].slice(0, pre[k])];
      }
      lines.push(["Guess " + (j + 1), guess, "Word " + (k + 1), ...note]);
    });
    const hidden = t.w.length - 2;
    const given = res.filter((r) => r === "given").length;
    const found = res.filter((r) => r === "found").length;
    const marks = t.w.map((_, k) => res[k] === "given" ? "○" : miss[k] ? "◐" : "●").join("—");
    return { lines, words: t.w.length, hidden, found, given, wrong: miss.reduce((a, b) => a + b, 0), marks };
  };
  const dpChResult = (r) => GS_RESULT.chain(r.given ? { given: true, found: r.found, of: r.hidden } : { wrong: r.wrong });
  const dpChHead = (n, r) => "Chain No. " + n + " · " + (r.given ? r.found + " of " + r.hidden + " words found" : "solved · " + dpWrong(r.wrong));
  let CH_TODAY;
  let CH_OK;
  let CH_FAIL;
  let CH_HARD;
  let SV_COLS;
  const svCell = ([x, y]) => SV_COLS[x] + (y + 1);
  const svAt = (ships) => {
    const at = {};
    ships.forEach((s, i) => s.forEach(([x, y]) => {
      at[x + "," + y] = i;
    }));
    return at;
  };
  const svLines = (log) => log.map(([c, r, n], k) => ["Dive " + (k + 1), svCell(c), r === "miss" ? "Miss" : r === "hit" ? "Hit" : "Sunk: the wreck of " + n]);
  const svMarks = (log) => {
    const m = log.map(([, r]) => r === "miss" ? "○" : r === "hit" ? "✕" : "■").join("");
    const out = [];
    for (let k = 0; k < m.length; k += 10) out.push(m.slice(k, k + 10));
    return out;
  };
  const SV_CHAT_SEA = { cols: { B: 2, D: 2, E: 1, F: 3 }, rows: { 1: 4, 3: 1, 6: 1, 7: 1 } };
  const svGrid = (miss, hit, raised, swept = {}) => {
    const cnt = { cols: { ...SV_CHAT_SEA.cols, ...swept.cols }, rows: { ...SV_CHAT_SEA.rows, ...swept.rows } };
    const mark = {};
    miss.forEach((sq) => {
      mark[sq] = ["○", ""];
    });
    hit.forEach((sq) => {
      mark[sq] = ["✕", "n"];
    });
    raised.forEach((sq) => {
      mark[sq] = ["■", "h"];
    });
    const cols = "ABCDEFGH".split("");
    const head = [{ l: " ", m: "_" }, ...cols.map((c) => ({ l: String(cnt.cols[c] || "-"), m: "x" })), { l: " ", m: "_" }];
    const letters = [{ l: " ", m: "_" }, ...cols.map((c) => ({ l: c, m: "x" })), { l: " ", m: "_" }];
    const body = [1, 2, 3, 4, 5, 6, 7, 8].map((r) => [{ l: String(r), m: "x" }, ...cols.map((c) => ({ l: (mark[c + r] || [" "])[0], m: (mark[c + r] || [" ", " "])[1] || " " })), { l: String(cnt.rows[r] || "-"), m: "x" }]);
    return { type: "tilegrid", length: 10, rows: [head, letters, ...body].map((r) => ({ letters: r.map((x) => x.l).join(""), marks: r.map((x) => x.m).join("") })) };
  };
  const SV_WRECK_SQUARES = ["D1", "E1", "F1", "G1", "B5", "C5", "D5", "A8", "B8", "C8", "F6", "F7", "A2", "A3"];
  const svSunk = (log) => log.filter((l) => l[1] === "sunk").length;
  const dpSvHead = (n, log, hint) => "Salvage No. " + n + " · " + (svSunk(log) === 5 ? "all 5 wrecks" : svSunk(log) + " of 5 wrecks") + " · " + log.length + " of " + SLV_DIVES + " dives";
  const svSea = () => SLV_WRECKS.map((w) => w.map((sq) => [SV_COLS.indexOf(sq[0]), +sq.slice(1) - 1]));
  const svRng = (seed) => {
    let s = seed * 9301 + 49297;
    return () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  };
  const svLayout = (seed) => {
    const r = svRng(seed);
    for (let t = 0; t < 500; t++) {
      const near = /* @__PURE__ */ new Set();
      const ships = [];
      let ok = true;
      for (const len of [4, 3, 3, 2, 2]) {
        let placed = false;
        for (let a = 0; a < 200 && !placed; a++) {
          const h = r() < 0.5;
          const c = Math.floor(r() * (h ? 9 - len : 8));
          const rw = Math.floor(r() * (h ? 8 : 9 - len));
          const cells = Array.from({ length: len }, (_, k) => h ? [c + k, rw] : [c, rw + k]);
          if (cells.some(([x, y]) => near.has(x + "," + y))) continue;
          cells.forEach(([x, y]) => {
            for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) near.add(x + dx + "," + (y + dy));
          });
          ships.push(cells);
          placed = true;
        }
        if (!placed) {
          ok = false;
          break;
        }
      }
      if (ok) return ships;
    }
    return svSea();
  };
  const svPlay = (ships, seed) => {
    const r = svRng(seed + 77);
    const at = svAt(ships);
    const tried = /* @__PURE__ */ new Set();
    const clear = /* @__PURE__ */ new Set();
    const hits = ships.map(() => []);
    const log = [];
    let sunk = 0;
    let queue = [];
    const par = Math.floor(r() * 2);
    const first = [];
    const rest = [];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) ((x + y) % 2 === par ? first : rest).push([x, y]);
    for (let i = first.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [first[i], first[j]] = [first[j], first[i]];
    }
    const hunt = first.concat(rest);
    const open = ([x, y]) => x >= 0 && y >= 0 && x < 8 && y < 8 && !tried.has(x + "," + y) && !clear.has(x + "," + y);
    const around = ([x, y]) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]];
    while (log.length < SLV_DIVES && sunk < 5) {
      let cell = null;
      while (queue.length && !cell) {
        const q = queue.shift();
        if (open(q)) cell = q;
      }
      if (!cell) cell = hunt.find(open);
      const k = cell[0] + "," + cell[1];
      tried.add(k);
      const si = at[k];
      if (si == null) {
        log.push([cell, "miss"]);
        continue;
      }
      hits[si].push(cell);
      if (hits[si].length === ships[si].length) {
        sunk += 1;
        log.push([cell, "sunk", ships[si].length]);
        queue = [];
        ships[si].forEach(([x, y]) => {
          for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) clear.add(x + dx + "," + (y + dy));
        });
        hits.forEach((h, j) => {
          if (j !== si && h.length && h.length < ships[j].length) h.forEach((c) => queue.push(...around(c)));
        });
      } else {
        log.push([cell, "hit"]);
        const h = hits[si];
        if (h.length >= 2) {
          const xs = h.map((c) => c[0]);
          const ys = h.map((c) => c[1]);
          queue = (h[0][1] === h[1][1] ? [[Math.min(...xs) - 1, h[0][1]], [Math.max(...xs) + 1, h[0][1]]] : [[h[0][0], Math.min(...ys) - 1], [h[0][0], Math.max(...ys) + 1]]).concat(queue);
        } else queue = around(cell).concat(queue);
      }
    }
    return log;
  };
  let dpSvDay;
  let dpWhT;
  let dpChT;
  let dpCmToday;
  let dpChL;
  const cmPlay = (play, live) => DS.CommonSession.read({ play, live });
  const CM_SQ = ["🟧", "🟦", "🟪"];
  const cmMarks = (t, k) => (t[2] ? "⬜" : CM_SQ[k]).repeat(t[0]) + "⬛".repeat(4 - t[0]);
  const cmScore = (day) => day.reduce((a, t) => a + t[1], 0);
  const cmFound = (day) => day.filter((t) => !t[2]).length;
  const cmResult = (day) => GS_RESULT.common({ score: cmScore(day) });
  const cmHead = (n, day) => "Common No. " + n + " · " + cmScore(day) + "/15";
  const cmShare = (n, day) => [cmHead(n, day), ...day.map((t, k) => cmMarks(t, k) + "  " + t[1])];
  const cmFigures = (day) => [cmScore(day) + " of 15", cmFound(day) + " of 3 connections found"];
  const cmSess = (n, play) => {
    const p = cmPlay(play);
    const res = cmResult(p.day);
    return { number: n, play, result: res, figures: cmFigures(p.day), shareLines: cmShare(n, p.day), lines: p.lines, day: p.day };
  };
  const CM_C7 = [
    { items: ["EGG", "TORTOISE", "PEANUT", "HERMIT CRAB"], link: "Shell", fits: "An egg, a tortoise, a peanut and a hermit crab all have one." },
    { items: ["A PRINTER", "A ZIP", "A DOOR", "A RADIO SIGNAL"], link: "Jam", fits: "A printer, a zip, a door and a radio signal can all jam." },
    { items: ["A DRUM", "THE TRAFFIC", "A DUSTY RUG", "THE OTHER TEAM"], link: "Beat", fits: "You can beat a drum, the traffic, a dusty rug and the other team." }
  ];
  const CM_CA = [
    { items: ["A CLOWN", "A TRAPEZE", "A TIGHTROPE WALKER", "A RINGMASTER"], link: "Things at the circus", fits: "A clown, a trapeze, a tightrope walker and a ringmaster are all at the circus." },
    { items: ["A PIANIST", "A SINGER", "A SALMON", "A SNAKE"], link: "Things with scales", fits: "A pianist and a singer practise scales; a salmon and a snake are covered in them." },
    { items: ["THE SALT", "A NOTE IN CLASS", "THE TIME", "A DRIVING TEST"], link: "Things you can pass", fits: "You can pass the salt, a note in class, the time and a driving test." }
  ];
  const CM_CB = [
    { items: ["A SLICE OF PIZZA", "A COAT HANGER", "A SAIL", "A SANDWICH CUT CORNER TO CORNER"], link: "Things shaped like a triangle", fits: "A slice of pizza, a coat hanger, a sail and a sandwich cut corner to corner are all triangles." },
    { items: ["A SHARK", "A DOLPHIN", "A ROCKET", "A SURFBOARD"], link: "Things with fins", fits: "A shark, a dolphin, a rocket and a surfboard all have fins." },
    { items: ["YOUR VOICE", "YOUR TEMPER", "WEIGHT", "YOUR KEYS"], link: "Things you can lose", fits: "You can lose your voice, your temper, weight and your keys." }
  ];
  const CM_TODAY = { c: CM_C7, m: [
    [0, "more"],
    [0, "Things that are slow.", false],
    [0, "They all have a shell.", true],
    [1, "A jam.", true],
    [2, "more"],
    [2, "more"],
    [2, "more"],
    [2, "Beat.", true]
  ] };
  const CM_LIVE = { c: CM_C7, m: CM_TODAY.m.slice(0, 2) };
  const CM_OK = [
    { c: CM_CA, m: [[0, "The circus.", true], [1, "more"], [1, "Scales.", true], [2, "Things you can catch.", false], [2, "more"], [2, "more"], [2, "Things you can pass.", true]] },
    { c: CM_CB, m: [[0, "Pointy things.", false], [0, "Triangles.", true], [1, "Fins.", true], [2, "more"], [2, "more"], [2, "Things you can lose.", true]] },
    { c: CM_CA, m: [[0, "more"], [0, "Things in a show.", false], [0, "The circus.", true], [1, "more"], [1, "more"], [1, "Scales.", true], [2, "more"], [2, "Things you can pass.", true]] },
    { c: CM_CB, m: [[0, "Triangles.", true], [1, "Fins.", true], [2, "Things you can drop.", false], [2, "Things you can lose.", true]] },
    { c: CM_CA, m: [
      [0, "more"],
      [0, "more"],
      [0, "more"],
      [0, "The circus.", true],
      [1, "more"],
      [1, "Scales.", true],
      [2, "Things you can hand over.", false],
      [2, "Things you can fail.", false],
      [2, "Things you can pass.", true]
    ] }
  ];
  const CM_FAIL = { c: CM_CB, m: [
    [0, "Things in a kitchen.", false],
    [0, "Things you hang up.", false],
    [0, "Flat things.", false],
    [0, "Triangles.", true],
    [1, "Things that swim.", false]
  ] };
  const CM_PARTWAY = { c: CM_CB, m: [[0, "Pointy things.", false], [0, "Triangles.", true], [1, "more"]] };
  const cmPartway = (x) => {
    const { number, play, lines } = cmSess(CM_NO - x.i, CM_PARTWAY);
    return { number, play, lines };
  };
  const CM_FAIL_TODAY = { c: CM_C7, m: [
    [0, "Things that are slow.", false],
    [0, "Round things.", false],
    [0, "Things you can crack.", false],
    [0, "Shell.", true],
    [1, "Things in an office.", false]
  ] };
  const CM_HC = [CM_CB[0], CM_CA[1], CM_CA[0]];
  const CM_HARD = { c: CM_HC, m: [
    [0, "Things you might pack in a lunch box.", false],
    [0, "more"],
    [0, "more"],
    [0, CM_HC[0].link + ".", true],
    [1, "Things you find in an aquarium or on a stage.", false],
    [1, "more"],
    [1, "more"],
    [1, CM_HC[1].link + ".", true],
    [2, "more"],
    [2, "more"],
    [2, "more"],
    [2, CM_HC[2].link + ".", true]
  ] };
  const dpSession = (id, c, x, base) => {
    const n = (id === "common" ? CM_NO : DP_NO) - x.i;
    const i = x.i;
    if (id === "where") {
      const r = dpWhere(x.ok ? WH_OK[i % WH_OK.length] : WH_FAIL, x.ok);
      return { ...base, number: n, hints: r.hints, figures: [r.guesses + " of 6 guesses", r.hints ? "1 hint" : "No hints"], share: x.line, shareLines: [dpWhHead(n, r, x.ok), r.marks], lines: r.lines };
    }
    if (id === "chain") {
      const play = x.ok ? CH_OK[i % CH_OK.length] : CH_FAIL;
      const r = dpChain(play);
      return { ...base, number: n, play, figures: [r.words + " words", dpWrong(r.wrong).replace(/^./, (ch) => ch.toUpperCase())], share: x.line, shareLines: [dpChHead(n, r), r.marks], lines: r.lines };
    }
    if (id === "common") {
      const { day, result, ...own } = cmSess(n, x.ok ? CM_OK[i % CM_OK.length] : CM_FAIL);
      return { ...base, ...own, share: x.line };
    }
    const d = dpSvDay(i, x.ok);
    return { ...base, number: n, figures: [svSunk(d.log) + " of 5 wrecks", d.log.length + " of " + SLV_DIVES + " dives"], share: x.line, shareLines: [dpSvHead(n, d.log), "", ...svMarks(d.log)], lines: svLines(d.log) };
  };
  const cmFoundIn = (p) => {
    const m = /^(\d) of 3 connections found$/.exec(((GS_SESSIONS[p.sid] || {}).figures || [])[1] || "");
    return m ? +m[1] : 0;
  };
  let DP_PZ;
  const dpStep = (b, rest) => /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, b), rest);
  let dpSeeResult;
  const chBoard = (words, open) => ({ type: "facts", items: words.map((w, i) => ({ label: String(i + 1), value: (w.length < 3 ? w + "…" : "**" + w + "**") + (open.includes(i) ? "  ← open" : "") })) });
  const cmBoard = (items) => [{ type: "facts", items: items.map((w, i) => ({ label: String(i + 1), value: "**" + w + "**" })) }];
  const dpSessAt = (k) => k === "chain" ? ["Screens", "7. Session page: "] : ["Daily puzzles 1213", "Session page: "];
  const dpEarlier = (k, ok) => () => {
    const x = PZ[k].all.find((e) => e.i > 0 && e.played && e.ok === ok);
    return x.sid;
  };
  let DP_SESSION_STATES;
  let DP_PZ_STATES;
  let DP_STATES;
  function initGsWhereChainSalvage() {
    Object.assign(GS_NAME, { where: "Where", chain: "Chain", salvage: "Salvage", common: "Common" });
    Object.assign(GS_GAMES, {
      where: gsAccess({
        real: true,
        access: "pass",
        name: GS_NAME.where,
        category: "PUZZLE",
        art: "where",
        route: "where",
        ed: ["country", "countries"],
        daily: true,
        once: true,
        blurb: "Which country is hidden? Each guess shows how far off you are.",
        tags: ["Daily"],
        size: "tiny"
      }),
      chain: gsAccess({
        real: true,
        access: "pass",
        name: GS_NAME.chain,
        category: "PUZZLE",
        art: "chain",
        route: "chain",
        ed: ["chain", "chains"],
        daily: true,
        once: true,
        blurb: "Work out the missing words in a chain where each joins the next.",
        tags: ["Daily"],
        size: "tiny"
      }),
      salvage: gsAccess({
        real: true,
        access: "pass",
        name: GS_NAME.salvage,
        category: "PUZZLE",
        art: "salvage",
        route: "salvage",
        ed: ["sea", "seas"],
        daily: true,
        once: true,
        blurb: "Five wrecks lie somewhere on the sea bed. Find them in twenty dives.",
        tags: ["Daily"],
        size: "tiny"
      }),
      common: gsAccess({
        real: true,
        access: "pass",
        name: GS_NAME.common,
        category: "PUZZLE",
        art: "common",
        route: "common",
        ed: ["day", "days"],
        daily: true,
        once: true,
        blurb: "An egg, a tortoise and a peanut share something. Guess it early for more points.",
        tags: ["Daily"],
        size: "tiny"
      })
    });
    GS_GAME_ORDER.splice(GS_GAME_ORDER.indexOf("mystery") + 1, 0, ...DP_IDS);
    Object.assign(GS_ART, {
      where: { ground: "forest", extend: "centre", svg: GS_SVG('<rect width="160" height="120" fill="#163328"/><g transform="rotate(45 52 60)"><path d="M52 32L60 60L44 60Z" fill="#D66847"/><path d="M44 60L60 60L52 88Z" fill="#F2EBE0"/></g><rect x="96" y="44" width="32" height="32" fill="#E5A63B"/>') },
      chain: { ground: "wine", extend: "centre", svg: GS_SVG('<rect width="160" height="120" fill="#421A28"/><g fill="#F2EBE0"><rect x="32" y="57.33" width="16" height="5.33"/><rect x="112" y="57.33" width="16" height="5.33"/><rect x="24" y="52" width="16" height="16"/><rect x="120" y="52" width="16" height="16"/></g><g fill="none" stroke-width="2.67"><rect x="49.33" y="53.33" width="13.33" height="13.33" stroke="#D66847"/><rect x="73.33" y="53.33" width="13.33" height="13.33" stroke="#E5A63B"/><rect x="97.33" y="53.33" width="13.33" height="13.33" stroke="#A390B2"/></g>') },
      salvage: { ground: "indigo", extend: "centre", svg: GS_SVG('<rect width="160" height="120" fill="#1D1B3A"/><circle cx="32" cy="60" r="6" fill="#F2EBE0"/><circle cx="104" cy="36" r="6" fill="#F2EBE0"/><circle cx="56" cy="84" r="6" fill="#F2EBE0"/><circle cx="128" cy="84" r="6" fill="#F2EBE0"/><circle cx="56" cy="60" r="6" fill="#D66847"/><circle cx="80" cy="60" r="6" fill="#D66847"/>') },
      common: { ground: "indigo", extend: "centre", svg: GS_SVG('<rect width="160" height="120" fill="#1D1B3A"/><circle cx="34" cy="60" r="10" fill="#D66847"/><rect x="54" y="50" width="20" height="20" fill="#328A88"/><polygon points="96,51 106,68.32 86,68.32" fill="#A390B2"/><polygon points="126,50 136,60 126,70 116,60" fill="#F2EBE0"/>') }
    });
    Object.assign(GS_ART_LOCAL, {
      where: { bg: "is-forest", body: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, I("ga-wh-needle"), I("ga-wh-ans")) },
      chain: { bg: "is-wine", body: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, I("ga-ch-l ga-ch-l1"), I("ga-ch-l ga-ch-l2"), I("ga-ch ga-ch-1"), I("ga-ch ga-ch-o ga-ch-2"), I("ga-ch ga-ch-o ga-ch-3"), I("ga-ch ga-ch-o ga-ch-4"), I("ga-ch ga-ch-5")) },
      salvage: { bg: "", body: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, I("ga-sv-p ga-sv-miss ga-sv-m1"), I("ga-sv-p ga-sv-miss ga-sv-m2"), I("ga-sv-p ga-sv-miss ga-sv-m3"), I("ga-sv-p ga-sv-miss ga-sv-m4"), I("ga-sv-hull"), I("ga-sv-p ga-sv-hit ga-sv-h1"), I("ga-sv-p ga-sv-hit ga-sv-h2"), I("ga-sv-p ga-sv-hit ga-sv-h3")) },
      common: { bg: "", body: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, I("ga-cm ga-cm-1"), I("ga-cm ga-cm-2"), I("ga-cm ga-cm-3"), I("ga-cm ga-cm-4")) }
    });
    Object.assign(GS_RESULT, {
      where: (r) => r.ok ? "Found in " + r.guesses + " of 6" : "Not found",
      chain: (r) => r.given ? r.found + " of " + r.of + " words found" : "Solved, " + dpWrong(r.wrong),
      salvage: (r) => r.found === 5 ? "All 5 wrecks in " + r.dives + " of " + SLV_DIVES + " dives" : r.found + " of 5 wrecks found",
      common: (r) => "Completed · " + r.score + " of 15"
    });
    WH_TODAY = { a: "Hungary", g: [["Spain", 1110], ["Poland", 80]], hint: "From Poland, the country lies south" };
    WH_OK = [
      { a: "Portugal", g: [["Italy", 1020], ["France", 400], ["Spain", 0]], hint: "From Spain, the country lies west" },
      { a: "Belgium", g: [["Spain", 810], ["Germany", 0]] },
      { a: "Austria", g: [["Poland", 170], ["Italy", 0]], hint: "From Italy, the country lies north" },
      { a: "Finland", g: [["Greece", 2e3], ["Estonia", 60], ["Sweden", 0]] },
      { a: "Czechia", g: [["Hungary", 60], ["Germany", 0]] },
      { a: "Ireland", g: [["France", 410], ["United Kingdom", 0]], hint: "From the United Kingdom, the country lies west" }
    ];
    WH_FAIL = { a: "Slovenia", g: [["Greece", 720], ["Serbia", 200], ["Hungary", 0], ["Austria", 0], ["Croatia", 0], ["Italy", 0]], hint: "From Croatia, the country lies north" };
    DP_NUM = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];
    CH_TODAY = { w: ["SNOW", "BALL", "ROOM", "SERVICE", "STATION", "WAGON"], p: [["BALL", 1], ["RACE", 2], ["ROOM", 2], ["STATION", 4], ["SUITE", 3], ["SERVICE", 3]] };
    CH_OK = [
      { w: ["RAIN", "BOW", "TIE", "BREAK", "FAST", "FOOD"], p: [["BOW", 1], ["TIE", 2], ["FROZEN", 4], ["FAST", 4], ["BREAK", 3]] },
      { w: ["SEA", "SHELL", "FISH", "CAKE", "WALK"], p: [["SHORE", 1], ["SHELL", 1], ["FISH", 2], ["CAT", 3], ["CAKE", 3]] },
      { w: ["HEAD", "LINE", "UP", "TOWN", "HALL"], p: [["LIGHT", 1], ["LINE", 1], ["TOWN", 3], ["UP", 2]] },
      { w: ["MOON", "LIGHT", "HOUSE", "BOAT", "YARD"], p: [["LIGHT", 1], ["BOAT", 3], ["HOUSE", 2]] },
      { w: ["KEY", "BOARD", "WALK", "WAY", "SIDE", "CAR"], p: [["BOARD", 1], ["SIDE", 4], ["WAY", 3], ["WAR", 2], ["WALK", 2]] },
      { w: ["HAND", "BAG", "PIPE", "LINE", "DANCE"], p: [["BALL", 1], ["BAG", 1], ["LINE", 3], ["PIPE", 2]] }
    ];
    CH_HARD = { w: ["SOUP", "KITCHEN", "TABLE", "TENNIS", "MATCH", "POINT"], p: [
      ["KNIFE", 1],
      ["KITTEN", 1],
      ["KITE", 1],
      ["KITCHENETTE", 1],
      ["KITCHENWARE", 1],
      ["KITCHEN", 1],
      ["TRAIN", 2],
      ["TAXI", 2],
      ["TABLET", 2],
      ["TABLE", 2],
      ["TOWER", 3],
      ["TEXT", 3],
      ["TENOR", 3],
      ["TENNER", 3],
      ["TENNIS", 3],
      ["MOVIE", 4],
      ["MAPLE", 4],
      ["MATTER", 4],
      ["MATCH", 4]
    ] };
    CH_FAIL = { w: CH_TODAY.w, p: [["BELL", 1], ["BALL", 1], ["RACE", 2], ["ROAD", 2], ["ROOF", 2], ["SUITE", 3], ["SERVICE", 3], ["STORE", 4], ["STATION", 4]] };
    SV_COLS = "ABCDEFGH";
    dpSvDay = /* @__PURE__ */ (() => {
      const memo = {};
      return (i, ok) => {
        const k = i + (ok ? "y" : "n");
        if (memo[k]) return memo[k];
        for (let s = i * 13 + 1; s < i * 13 + 3e3; s++) {
          const ships = svLayout(s);
          const log = svPlay(ships, s);
          if (svSunk(log) === (ok ? 5 : 3)) return memo[k] = { ships, log };
        }
        return memo[k] = { ships: svSea(), log: svPlay(svSea(), i) };
      };
    })();
    dpWhT = dpWhere(WH_TODAY, true);
    dpCmToday = cmSess(CM_NO, CM_TODAY);
    dpChT = dpChain(CH_TODAY);
    const svSession = (fx) => {
      const p = SLV_PLAYS[fx];
      const done = fx !== "live" && fx !== "begun";
      const found = p.raised.size;
      const result = done ? GS_RESULT.salvage({ found, dives: p.dives }) : "In progress";
      return {
        kind: "puzzle",
        gid: "salvage",
        game: GS_NAME.salvage,
        art: "salvage",
        number: DP_NO,
        fx,
        date: GS.today,
        ...done ? { hints: 1 } : { live: true },
        loss: p.state === "lost",
        result,
        figures: [found + " of 5 wrecks", p.dives + " of " + SLV_DIVES + " dives"],
        share: done ? result : null,
        shareLines: done ? slvShareLinesOf(p) : void 0,
        lines: p.lines
      };
    };
    dpChL = dpChain({ ...CH_TODAY, p: CH_TODAY.p.slice(0, 3) });
    Object.assign(GS_SESSIONS, {
      "where-today": {
        kind: "puzzle",
        gid: "where",
        game: GS_NAME.where,
        art: "where",
        number: DP_NO,
        hints: 1,
        result: GS_RESULT.where({ ok: true, guesses: dpWhT.guesses }),
        date: GS.today,
        figures: [dpWhT.guesses + " of 6 guesses", "1 hint"],
        share: GS_RESULT.where({ ok: true, guesses: dpWhT.guesses }),
        shareLines: [dpWhHead(DP_NO, dpWhT, true), dpWhT.marks],
        lines: dpWhT.lines
      },
      "where-live": {
        kind: "puzzle",
        gid: "where",
        game: GS_NAME.where,
        art: "where",
        number: DP_NO,
        hints: 0,
        live: true,
        result: "In progress",
        date: GS.today,
        figures: ["2 of 6 guesses", "No hints"],
        share: null,
        lines: dpWhT.lines.slice(0, 2)
      },
      "chain-today": {
        kind: "puzzle",
        gid: "chain",
        game: GS_NAME.chain,
        art: "chain",
        number: DP_NO,
        play: CH_TODAY,
        result: dpChResult(dpChT),
        date: GS.today,
        figures: [dpChT.words + " words", dpWrong(dpChT.wrong).replace(/^./, (c) => c.toUpperCase())],
        share: dpChResult(dpChT),
        shareLines: [dpChHead(DP_NO, dpChT), dpChT.marks],
        lines: dpChT.lines
      },
      "chain-live": {
        kind: "puzzle",
        gid: "chain",
        game: GS_NAME.chain,
        art: "chain",
        number: DP_NO,
        play: { ...CH_TODAY, p: CH_TODAY.p.slice(0, 3) },
        live: true,
        result: "In progress",
        date: GS.today,
        figures: [dpChL.found + " of " + dpChL.hidden + " words", dpWrong(dpChL.wrong).replace(/^./, (c) => c.toUpperCase())],
        share: null,
        lines: dpChL.lines
      },
      "salvage-today": svSession("won"),
      "salvage-live": svSession("live"),
      "salvage-begun": svSession("begun"),
      "common-today": { kind: "puzzle", gid: "common", game: GS_NAME.common, art: "common", date: GS.today, ...dpCmToday, share: dpCmToday.result, recovered: true },
      "common-live": {
        kind: "puzzle",
        gid: "common",
        game: GS_NAME.common,
        art: "common",
        number: CM_NO,
        play: CM_LIVE,
        live: true,
        result: "In progress",
        date: GS.today,
        figures: ["Thread 1 of 3", "0 points so far"],
        share: null,
        lines: cmPlay(CM_LIVE, true).lines
      }
    });
    const dpChB = dpChain({ ...CH_TODAY, p: [] });
    Object.assign(GS_SESSIONS, {
      "where-begun": { ...GS_SESSIONS["where-live"], figures: ["0 of 6 guesses", "No hints"], lines: [] },
      "chain-begun": { ...GS_SESSIONS["chain-live"], play: { ...CH_TODAY, p: [] }, figures: [dpChB.found + " of " + dpChB.hidden + " words", dpWrong(dpChB.wrong).replace(/^./, (c) => c.toUpperCase())], lines: [] },
      "common-begun": { ...GS_SESSIONS["common-live"], play: { c: CM_C7, m: [] }, figures: ["Thread 1 of 3", "0 points so far"], lines: [] }
    });
    DP_IDS.forEach((k) => {
      GS_TODAY_PLAYED.pass[k] = k + "-today";
    });
    const dpHardWh = { a: "Peru", g: [["Thailand", 17700], ["Australia", 12150], ["Democratic Republic of the Congo", 8930], ["Mexico", 2420], ["Saint Vincent and the Grenadines", 2160]], hint: "From Saint Vincent and the Grenadines, the country lies southwest", hintAfter: 5 };
    const dpPickWh = (ok) => {
      const r = dpWhere(ok ? dpHardWh : { ...dpHardWh, g: [...dpHardWh.g, ["Ecuador", 0]] }, ok);
      const res = GS_RESULT.where({ ok, guesses: r.guesses });
      return {
        ...GS_SESSIONS["where-today"],
        loss: !ok,
        hints: r.hints,
        result: res,
        share: res,
        figures: [r.guesses + " of 6 guesses", "1 hint"],
        shareLines: [dpWhHead(DP_NO, r, ok), r.marks],
        lines: r.lines,
        now: { line: ok ? "You found the country on your sixth guess, with the hint." : "You used all six guesses and the hint without finding the country.", bar: ["Guess 6 of 6", 6, 6] }
      };
    };
    const dpPickCh = (play) => {
      const r = dpChain(play);
      const res = dpChResult(r);
      return { ...GS_SESSIONS["chain-today"], loss: r.given > 0, play, result: res, share: res, figures: [r.words + " words", dpWrong(r.wrong).replace(/^./, (c) => c.toUpperCase())], shareLines: [dpChHead(DP_NO, r), r.marks], lines: r.lines };
    };
    const dpPickCm = (play, recovered, now) => {
      const { day, ...own } = cmSess(CM_NO, play);
      return { ...GS_SESSIONS["common-today"], loss: false, recovered, ...own, share: own.result, now };
    };
    Object.assign(GS_SESSIONS, {
      "where-today-hard": dpPickWh(true),
      "where-today-failed": dpPickWh(false),
      "chain-today-hard": dpPickCh(CH_HARD),
      "chain-today-failed": dpPickCh(CH_FAIL),
      "salvage-today-hard": { ...svSession("hard"), now: { line: "You found all five wrecks on your last dive.", bar: [SLV_PLAYS.hard.dives + " of " + SLV_DIVES + " dives", SLV_PLAYS.hard.dives, SLV_DIVES] } },
      "salvage-today-failed": { ...svSession("lost"), now: { line: "You used all " + SLV_PLAYS.lost.dives + " dives and found " + SLV_PLAYS.lost.raised.size + " of the 5 wrecks.", bar: [SLV_PLAYS.lost.dives + " of " + SLV_DIVES + " dives", SLV_PLAYS.lost.dives, SLV_DIVES] } },
      "common-today-hard": dpPickCm(CM_HARD, false, { line: "You found all three connections and scored 3 of 15.", bar: ["3 of 15", 3, 15] }),
      "common-today-failed": dpPickCm(CM_FAIL_TODAY, true, { line: "You found 1 of the 3 connections and scored 1 of 15.", bar: ["1 of 15", 1, 15] })
    });
    DP_IDS.forEach((k) => {
      GS_ED_SIDS[k] = { average: k + "-today", hard: k + "-today-hard", failed: k + "-today-failed" };
    });
    DP_PZ = {
      where: {
        count: DP_NO,
        no: (i) => GS_NAME.where + " #" + (DP_NO - i),
        salt: 7,
        keep: {},
        today: "where-today",
        get liveSid() {
          return gsLiveSid("where-live");
        },
        ok: (i) => GS_RESULT.where({ ok: true, guesses: dpWhere(WH_OK[i % WH_OK.length], true).guesses }),
        bad: GS_RESULT.where({ ok: false }),
        title: "Today’s country",
        next: "Next country: tomorrow",
        live: { line: "You’ve used 2 of your 6 guesses. The closer one was " + dpKm(WH_TODAY.g[1][1]) + " away.", bar: ["Guess 2 of 6", 2, 6] },
        done: { st: { kind: "ok", label: GS_SESSIONS["where-today"].result }, line: "You found the country on your third guess, with the hint.", bar: ["Guess " + dpWhT.guesses + " of 6", dpWhT.guesses, 6] },
        recent: "Your countries",
        ach: [
          { k: "wh1", n: "Found", how: "Find the country in a Where.", by: (p) => p.status.kind === "ok" },
          { k: "wh0", n: "Found Without the Hint", how: "Find the country without taking the hint.", by: (p) => {
            const s = GS_SESSIONS[p.sid];
            return p.status.kind === "ok" && !!s && !s.hints;
          } },
          { k: "wh7", n: "Seven Days in a Row", how: "Find the country seven days running.", of: 7 }
        ]
      },
      chain: {
        count: DP_NO,
        no: (i) => GS_NAME.chain + " #" + (DP_NO - i),
        salt: 8,
        keep: {},
        today: "chain-today",
        get liveSid() {
          return gsLiveSid("chain-live");
        },
        ok: (i) => dpChResult(dpChain(CH_OK[i % CH_OK.length])),
        bad: dpChResult(dpChain(CH_FAIL)),
        title: "Today’s chain",
        next: "Next chain: tomorrow",
        live: { line: "You’ve found " + dpChL.found + " of the " + dpChL.hidden + " words, with " + dpWrong(dpChL.wrong).replace(/^1 /, "one ") + ".", bar: [dpChL.found + " of " + dpChL.hidden + " words", dpChL.found, dpChL.hidden] },
        done: { st: { kind: "ok", label: GS_SESSIONS["chain-today"].result }, line: "You found all " + dpChT.hidden + " words with two wrong guesses.", bar: [dpChT.hidden + " of " + dpChT.hidden + " words", dpChT.hidden, dpChT.hidden] },
        recent: "Your chains",
        ach: [
          { k: "ch1", n: "Solved", how: "Find every word in a Chain.", by: (p) => p.status.kind === "ok" },
          { k: "ch0", n: "Solved With No Wrong Guesses", how: "Find every word without a wrong guess.", by: (p) => p.status.label === GS_RESULT.chain({ wrong: 0 }) },
          { k: "ch7", n: "Seven Days in a Row", how: "Solve Chain seven days running.", of: 7 }
        ]
      },
      salvage: {
        count: DP_NO,
        no: (i) => GS_NAME.salvage + " #" + (DP_NO - i),
        salt: 12,
        keep: {},
        today: "salvage-today",
        get liveSid() {
          return gsLiveSid("salvage-live");
        },
        ok: (i) => GS_RESULT.salvage({ found: 5, dives: dpSvDay(i, true).log.length }),
        bad: GS_RESULT.salvage({ found: 3 }),
        // tag: not a launch game, so its now card keeps the finished result as the tag with its icon.
        title: "Today’s sea",
        next: "Next dive: tomorrow",
        tag: true,
        live: { line: "You’ve found " + SLV_PLAYS.live.raised.size + " of the 5 wrecks in " + SLV_PLAYS.live.dives + " dives.", bar: [SLV_PLAYS.live.dives + " of " + SLV_DIVES + " dives", SLV_PLAYS.live.dives, SLV_DIVES] },
        done: { st: { kind: "ok", label: GS_SESSIONS["salvage-today"].result }, line: "You found all five wrecks with " + (SLV_DIVES - SLV_PLAYS.won.dives) + " dives to spare.", bar: [SLV_PLAYS.won.dives + " of " + SLV_DIVES + " dives", SLV_PLAYS.won.dives, SLV_DIVES] },
        recent: "Your seas",
        ach: [
          { k: "sv1", n: "Every Wreck Found", how: "Find all five wrecks in a Salvage.", by: (p) => p.status.kind === "ok" },
          // a deployed achievement (monorepo play-records.ts, "Last Dive"); the platform has nine, the library shows three.
          { k: "sv5", n: "Last Dive", how: "Find the last wreck with your twentieth and final dive.", by: (p) => {
            const m = new RegExp("^All 5 wrecks in (\\d+) of " + SLV_DIVES).exec(p.status.label);
            return !!m && +m[1] === SLV_DIVES;
          } },
          { k: "sv7", n: "Seven Days in a Row", how: "Find every wreck seven days running.", of: 7 }
        ]
      },
      common: {
        count: CM_NO,
        no: (i) => GS_NAME.common + " #" + (CM_NO - i),
        salt: 11,
        keep: {},
        alwaysCompletes: true,
        today: "common-today",
        get liveSid() {
          return gsLiveSid("common-live");
        },
        ok: (i) => cmSess(0, CM_OK[i % CM_OK.length]).result,
        bad: cmSess(0, CM_FAIL).result,
        title: "Today’s threads",
        next: "Next set: tomorrow",
        live: { line: "You’re on thread 1 of 3, with 0 points so far.", bar: ["Thread 1 of 3", 1, 3] },
        done: { st: { kind: "ok", label: GS_SESSIONS["common-today"].result }, line: "You found all three connections and scored " + cmScore(dpCmToday.day) + " of 15.", bar: [cmScore(dpCmToday.day) + " of 15", cmScore(dpCmToday.day), 15] },
        recent: "Your days",
        // Common's eight achievements (verbatim from the platform), in the platform's order. Every finished day completes, so a day's status is always ok.
        ach: [
          { k: "cm1", n: "First Thread", how: "Find a connection.", by: (p) => cmFoundIn(p) > 0 },
          { k: "cm2", n: "Clean Sweep", how: "Find all three connections in a day.", by: (p) => cmFoundIn(p) === 3 },
          { k: "cm3", n: "Ten Days", how: "Finish ten days.", of: 10, count: (ps) => ps },
          { k: "cm4", n: "Seven Days in a Row", how: "Finish a day seven days running.", of: 7 },
          { k: "cm5", n: "Thirty Days in a Row", how: "Finish a day thirty days running.", of: 30 },
          { k: "cm6", n: "Sharp Eye", how: "Find a connection from its first item alone.", by: (p) => ((GS_SESSIONS[p.sid] || {}).shareLines || []).some((l) => /●○○○ {2}5$/.test(l)) },
          { k: "cm7", n: "Full Marks", how: "Score 15 in a day.", by: (p) => /· 15 of 15$/.test(p.status.label) },
          { k: "cm8", n: "Second Wind", how: "Recover from a false start.", by: (p) => !!(GS_SESSIONS[p.sid] || {}).recovered }
        ]
      }
    };
    dpSeeResult = /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "See your result"), " on your session page.");
    Object.assign(GS_PAGES, {
      where: {
        box: {
          label: "ONLY WITH THE PASS",
          heading: "A new country every day",
          button: "Play today’s country",
          steps: [GS_STEP_CONNECT, dpStep("Find today’s country.", " You get six guesses."), dpSeeResult],
          small: GS_NAME.where + " comes only with the After Pixels Pass."
        },
        facts: { often: "New every day" },
        tags: [],
        pitch: { h: "Which country is hidden? Each guess shows how far off you are.", ps: [
          "A different country is hidden every day, and you have six guesses to find it. Name any country in the world, and you’re told how far it lies from the hidden one.",
          "A guess on the far side of the world still helps, because it tells you where the country isn’t. Each distance rules out more of the world, so every guess closes in on where it’s hiding."
        ] },
        who: { ai: "Lists every guess with its distance after each turn, and tells you a little about the country once you’ve found it.", server: "Keeps the country secret, measures every distance and works out which way the hint points." },
        week: { title: "Today’s country", line: "You get six guesses and one hint.", session: "where-today" }
      },
      chain: {
        box: {
          label: "ONLY WITH THE PASS",
          heading: "A new chain every day",
          button: "Play today’s chain",
          steps: [GS_STEP_CONNECT, dpStep("Fill in today’s chain", ", working in from either end."), dpSeeResult],
          small: GS_NAME.chain + " comes only with the After Pixels Pass."
        },
        facts: { often: "New every day" },
        tags: [],
        pitch: { h: "Work out the missing words in a chain where each joins the next.", ps: [
          "A line of words has its two ends showing, and the words between are yours to find. Each one joins the next, either fused into a single word, like rainbow, or as a pair that belong together, like bow tie.",
          "Start with a word next to either end and work inward. Each word you find lets you guess the word beside it."
        ] },
        who: { ai: "Draws the whole line after every guess, with the words you can try next marked, and goes through every link once the chain is solved.", server: "Keeps the chain secret, shows only the letters you’ve earned, and gives a word away once its letters run out." },
        week: { title: "Today’s chain", line: "You get both ends and every first letter.", session: "chain-today" }
      },
      salvage: {
        box: {
          label: "ONLY WITH THE PASS",
          heading: "A new sea every day",
          button: "Play today’s sea",
          steps: [GS_STEP_CONNECT, dpStep("Find today’s five wrecks.", " You get twenty dives."), dpSeeResult],
          small: GS_NAME.salvage + " comes only with the After Pixels Pass."
        },
        facts: { often: "New every day" },
        tags: [],
        pitch: { h: "Five wrecks lie somewhere on the sea bed. Find them in twenty dives.", ps: [
          "Some rows and columns of the sea carry a count in the margin, the number of wreck squares that lie along them. Each dive comes back a miss, a hit or a whole wreck raised, and from the counts and the dives you work out where the other wrecks must lie.",
          "You also get three tools: a sonar sweep counts the wreck squares along a row or column whose margin is blank, a metal detector counts them in and around one square, and a dragnet hauls along a line until it catches on a wreck. Every sea can be solved by reasoning from its counts and these tools."
        ] },
        who: { ai: "Draws the whole sea after every dive, with the counts in the margins, the dives and tools you have left, and the wrecks still to find.", server: "Keeps the wrecks secret, answers every dive and tool, and counts what you have left." },
        week: { title: "Today’s sea", line: "You get twenty dives to find five wrecks.", session: "salvage-today" }
      },
      common: {
        box: {
          label: "ONLY WITH THE PASS",
          heading: "Three new threads every day",
          button: "Play today’s threads",
          steps: [GS_STEP_CONNECT, dpStep("Ask for another item", ", guess, or pass."), dpSeeResult],
          small: GS_NAME.common + " comes only with the After Pixels Pass."
        },
        facts: { often: "New every day" },
        tags: [],
        pitch: { h: "An egg, a tortoise and a peanut share something. Guess it early for more points.", ps: [
          "Each day brings three threads, and a thread is four items that share one hidden connection. The game shows them one at a time, starting with a single item that could point several ways.",
          "The earlier you name the connection, the more it scores, so the skill is knowing when to commit. However a thread ends, the game shows its connection and how every item fits, so even a thread that scores nothing ends with the answer."
        ] },
        who: { ai: "Shows each item as it arrives, with your guesses left and what a right guess scores, and explains how every item fits once a thread closes.", server: "Keeps every unseen item and each connection secret, and marks every guess." },
        week: { title: "Today’s threads", line: "You get three threads of four items.", session: "common-today" }
      }
    });
    Object.assign(GS_CHATS, {
      // Where: the product page's three chats, written for the page from a real play (2026-11-08) and the game spec (where.md §4, §5). The case is not
      // a real edition: Austria, No. 112 (the scheduled editions run to 45 and never name Austria), with distances from the shipped atlas to the nearest 10 km.
      where: [
        { cap: "You get six guesses and one hint.", turns: [
          gscU("Play Where on After Pixels"),
          gscAi("Where", ["Where No. 112 is ready: find today’s country in six guesses. After your first guess, your one hint gives the compass direction from your latest guess. Which country first?"])
        ] },
        { cap: "Each guess comes back as a distance from the country.", turns: [
          gscU("Brazil"),
          gscAi("Where", "Brazil is 7,290 km away.", [{ type: "facts", items: [{ label: "Brazil", value: "7,290 km" }] }]),
          gscU("Give me the hint"),
          gscAi("Where", "From Brazil, today’s country lies northeast.", [{ type: "facts", items: [{ label: "Brazil", value: "7,290 km" }, { label: "Hint", value: "Northeast of Brazil" }] }]),
          gscU("France"),
          gscAi("Where", "France is 140 km away.", [{ type: "facts", items: [{ label: "Brazil", value: "7,290 km" }, { label: "France", value: "140 km" }] }])
        ] },
        { cap: "A guess at 0 km means the answer is one of its neighbours.", turns: [
          gscU("Germany"),
          gscAi("Where", "Germany shares a border with today’s country.", [{ type: "facts", items: [{ label: "Brazil", value: "7,290 km" }, { label: "France", value: "140 km" }, { label: "Germany", value: "0 km, shares a border" }] }]),
          gscU("Austria"),
          gscAi("Where", ["Today’s country is Austria.", "It sits in the Alps, and Vienna is its capital."], [{ type: "result", title: "Where No. 112", status: "Found", stats: [{ label: "Guesses", value: "4 of 6" }, { label: "Hints used", value: 1 }] }]),
          gscU("Share my result"),
          gscAi("Where", null, null, [{ type: "mono", text: "Where No. 112 · found in 4 of 6 · 1 hint\n○ ◐ ● ◉\nhttps://afterpixels.com/discover/where" }])
        ] }
      ],
      // Chain: the product page's four chats, written for the page from a real play (2026-11-08, No. 20) and the game spec (chain.md §2 to §5).
      // The chain is not a real edition: CROSS, WORD, PLAY, BACK, TRACK, "No. 112" (scheduled editions run to 45; none holds this line), every link in the shipped link list.
      // The board is the design system's FactRows, as the deployed script has the AI draw it each turn: every word numbered, hidden words as the letters shown, open words marked.
      chain: [
        { cap: "You get both ends and each word’s first letter. Only a word marked open can be guessed.", turns: [
          gscU("Play Chain on After Pixels"),
          gscAi("Chain", null, null, [chBoard(["CROSS", "W", "P", "B", "TRACK"], [1, 3])])
        ] },
        { cap: "A wrong guess shows the next letter of that word.", turns: [
          gscU("Wire"),
          gscAi("Chain", null, null, [chBoard(["CROSS", "WO", "P", "B", "TRACK"], [1, 3])]),
          gscU("Word"),
          gscAi("Chain", null, null, [chBoard(["CROSS", "WORD", "P", "B", "TRACK"], [2, 3])])
        ] },
        { cap: "Once it is solved, you get every link and a result that names no word.", turns: [
          gscU("Back"),
          gscAi("Chain", null, null, [chBoard(["CROSS", "WORD", "P", "BACK", "TRACK"], [2])]),
          gscU("Play"),
          gscAi("Chain", "The links are crossword, wordplay, playback and backtrack.", null, [chBoard(["CROSS", "WORD", "PLAY", "BACK", "TRACK"], [])]),
          gscU("Share my result"),
          gscAi("Chain", null, null, [{ type: "mono", text: "Chain No. 112 · solved · 1 wrong guess\n●—◐—●—●—●\nhttps://afterpixels.com/discover/chain" }])
        ] }
      ],
      // Salvage: the product page's three chats, written for the page from a real play (2026-11-08, No. 20) and the game spec (salvage.md §1 to §5). The sea is not a real
      // edition (see SV_CHAT_SEA): the real play mirrored left to right, as No. 112. The sea is drawn as the deployed script has the AI draw it each turn (svGrid).
      salvage: [
        { cap: "Five wrecks lie hidden, and the margins count some rows and columns.", turns: [
          gscU("Play Salvage on After Pixels"),
          gscAi("Salvage", "The bell goes down over a grey, quiet sea. The five wrecks lie hidden, none touching.", [svGrid([], [], [])])
        ] },
        { cap: "A dragnet snags the first wreck square on a line.", turns: [
          gscU("Row 1 counts 4, so dragnet along it from the left"),
          gscAi("Salvage", "The dragnet snagged at D1, a hit.", [svGrid([], ["D1"], [])])
        ] },
        { cap: "The last wreck raised wins the day.", turns: [
          gscU("D5 to finish it"),
          gscAi("Salvage", "D5 raised the wreck of 3, covering B5 to D5.", [svGrid(["A4"], [], SV_WRECK_SQUARES, { cols: { A: 3 } }), { type: "result", title: "Salvage No. 112", status: "All 5 wrecks", stats: [{ label: "Dives used", value: "14 of 20" }, { label: "Tools used", value: 3 }] }]),
          gscU("Share my result"),
          gscAi("Salvage", null, null, [{ type: "mono", text: "Salvage No. 112 · all 5 wrecks · 14 of 20 dives\n\n🕸️ ✕ ✕ ■ 🧲 ✕ ■ 📡 ○ ✕\n■ ✕ ✕ ■ ✕ ✕ ■\nhttps://afterpixels.com/discover/salvage" }])
        ] }
      ],
      // Common: the product page's three chats, written for the page from a real play (2026-11-08, No. 35) and the game spec (common.md §2, §4, §5).
      // The day is not a real edition: No. 112 (the scheduled editions run to 63), with threads the link pool holds no copy of. The board is the design
      // system's FactRows (the items showing, as the game gives them) and StatRow, as the deployed script has the AI read each thread.
      common: [
        { cap: "Each thread opens with a single item.", turns: [
          gscU("Play Common on After Pixels"),
          gscAi("Common", null, null, cmBoard(["A RIVER"]))
        ] },
        { cap: "Every extra item you see lowers what a right guess scores.", turns: [
          gscU("Another item"),
          gscAi("Common", null, null, cmBoard(["A RIVER", "A BOTTLE"])),
          gscU("Things that hold water"),
          gscAi("Common", "“Things that hold water” wasn’t it.", null, cmBoard(["A RIVER", "A BOTTLE", "A CAVE"]))
        ] },
        { cap: "When a thread closes, your AI gives the connection and how each item fits.", turns: [
          gscU("Things with a hinge"),
          gscAi(
            "Common",
            "Correct! Thread 3 was Things with a hinge, worth 3 points. A laptop and a door swing on one, a clam’s two shells open on one, and so do the arms of a pair of glasses.",
            null,
            [{ type: "result", title: "Common No. 112", status: "Completed", stats: [{ label: "Score", value: "10 of 15" }, { label: "Connections found", value: "3 of 3" }] }]
          ),
          gscU("Share my result"),
          gscAi("Common", null, null, [{ type: "mono", text: "Common No. 112 · 10/15\n\n🟧🟧🟧⬛  2\n🟦⬛⬛⬛  5\n🟪🟪⬛⬛  3\nhttps://afterpixels.com/discover/common" }])
        ] }
      ]
    });
    DP_SESSION_STATES = ["where", "chain", "salvage"].flatMap((k) => {
      const n = GS_NAME[k];
      const [g, sp] = dpSessAt(k);
      const open = (id, extra) => (c) => {
        c.setView("pass");
        c.setConnected(true);
        if (extra) c.setReview(extra);
        c.go("session", { id: typeof id === "function" ? id() : id });
      };
      return [
        { group: g, id: "session-" + k + "-in-progress", label: sp + n + " in progress", stage: open(k + "-live", { week: "live" }) },
        // Salvage's own failed and earlier plays are fixtures only on today's edition (app/gs-salvage.jsx), so its failed state is today's, picked in Config → This edition.
        k === "salvage" ? { group: g, id: "session-salvage-failed", label: sp + n + " today, failed", stage: open("salvage-today-failed", { ed: "failed" }) } : { group: g, id: "session-" + k + "-failed", label: sp + n + ", an earlier play that failed", stage: open(dpEarlier(k, false)) },
        ...k === "salvage" ? [] : [{ group: g, id: "session-" + k + "-earlier", label: sp + n + ", an earlier play (played once)", stage: open(dpEarlier(k, true)) }]
      ];
    });
    DP_PZ_STATES = DP_IDS.flatMap((k) => {
      const n = GS_NAME[k];
      const g = "Daily puzzles 1213";
      return [
        { group: g, id: k + "-signed-out", label: n + ", signed out", stage: (c) => c.go(k) },
        { group: g, id: k + "-free", label: n + ", free account (Get the Pass)", stage: (c) => {
          c.setView("free");
          c.setConnected(true);
          c.go(k);
        } },
        { group: g, id: k + "-pass", label: n + ", with the Pass (played today)", stage: (c) => {
          c.setView("pass");
          c.setConnected(true);
          c.go(k);
        } },
        { group: g, id: "library-" + k, label: n + " in your library, with the Pass", stage: (c) => {
          c.setView("pass");
          c.setConnected(true);
          c.go(k, { page: "record" });
        } },
        { group: g, id: "library-" + k + "-in-progress", label: n + " in your library, today in progress", stage: (c) => {
          c.setView("pass");
          c.setConnected(true);
          c.setReview({ week: "live" });
          c.go(k, { page: "record" });
        } },
        { group: g, id: "library-" + k + "-free", label: n + " in your library, free account (Needs the Pass)", stage: (c) => {
          c.setView("free");
          c.setConnected(true);
          c.go(k, { page: "record" });
        } },
        { group: g, id: "library-" + k + "-editions", label: n + ": every " + GS_GAMES[k].ed[0] + " (the editions list)", stage: (c) => {
          c.setView("pass");
          c.setConnected(true);
          c.go(k, { page: "record", list: true });
        } },
        ...k === "chain" ? [
          { group: g, id: "library-chain-never-played", label: "Chain in your library, with the Pass, not yet played", stage: (c) => {
            c.setView("pass");
            c.setConnected(true);
            c.setReview({ never: "chain" });
            c.go(k, { page: "record" });
          } },
          { group: g, id: "library-chain-failed", label: "Chain in your library, today failed (a word given away)", stage: (c) => {
            c.setView("pass");
            c.setConnected(true);
            c.setReview({ ed: "failed" });
            c.go(k, { page: "record" });
          } },
          { group: g, id: "library-chain-hard", label: "Chain in your library, a hard day (19 guesses)", stage: (c) => {
            c.setView("pass");
            c.setConnected(true);
            c.setReview({ ed: "hard" });
            c.go(k, { page: "record" });
          } }
        ] : [],
        ...k !== "chain" ? [
          { group: g, id: "library-" + k + "-hard", label: n + " in your library, the hard play", stage: (c) => {
            c.setView("pass");
            c.setConnected(true);
            c.setReview({ ed: "hard" });
            c.go(k, { page: "record" });
          } }
        ] : [],
        ...k === "salvage" ? [
          { group: g, id: "library-salvage-failed", label: "Salvage in your library, today failed (two wrecks not raised)", stage: (c) => {
            c.setView("pass");
            c.setConnected(true);
            c.setReview({ ed: "failed" });
            c.go(k, { page: "record" });
          } }
        ] : [],
        { group: dpSessAt(k)[0], id: "session-" + k, label: k === "chain" ? dpSessAt(k)[1] + n : "Session page: " + n + " today, with Share", stage: (c) => {
          c.setView("pass");
          c.setConnected(true);
          c.go("session", { id: k + "-today" });
        } }
      ];
    });
    DP_STATES = [...DP_PZ_STATES, ...DP_SESSION_STATES];
  }
  const HG_ENDS = ["Home by the fire", "Slept at the springs", "Slept in the cave mouth", "Home with full hands", "Slept out on the plain"];
  const HG_POOL = {
    Slept: ["At the fire, by Aunt", "At the springs", "In the cave mouth", "At the fire, with the band", "Out on the plain"],
    Joined: ["The ibex hunt, and the meeting of the bands", "The walk to the springs", "Digging roots with Aunt", "The reindeer watch", "Painting at the wall"],
    With: ["Aunt and the two hunters", "The gatherers", "Aunt", "The whole band", "The old storyteller"],
    Made: ["A bone needle", "A flint scraper", "A carrying bag", "Nothing", "A shell bead"],
    Saw: ["Ibex and a cave lion", "Horses at the river", "A herd of reindeer", "A woolly rhino, far off", "Cave bears asleep"],
    Weather: ["Hot, then thunder at dusk", "Cold wind all day", "Clear and dry", "Rain until midday", "Mist over the river"]
  };
  const HG_EARNS = { 6: ["fire"], 7: ["dusk", "hunters"], 9: ["aunt"], 10: ["springs"], 11: ["hands"] };
  let HG_DAYS;
  let HG_LATEST;
  const hgSid = (x) => "hunter-" + x.id;
  const hgStatus = (x) => ({ kind: x.restarted ? "none" : "ok", label: GS_RESULT.hunter({ restarted: !!x.restarted }) });
  const hgFact = (p, k) => {
    const f = p.src.facts.find(([n]) => n === k);
    return f ? f[1] : null;
  };
  let HG_ACH;
  let HG_BADGES;
  const HgLatest = ({ day, last }) => {
    const gs = useGs();
    const facts = day.facts.filter(([k]) => ["Slept", "With", "Made"].includes(k));
    return /* @__PURE__ */ React$1.createElement("section", { className: "lb-card" }, /* @__PURE__ */ React$1.createElement("div", { className: "lb-top" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, (last ? "YOUR LAST DAY · " : "YOUR LATEST DAY · ") + day.date.toUpperCase()), /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-sec" }, day.end || hgStatus(day).label)), /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => gs.go("session", { id: hgSid(day) }) }, "See the whole day")), /* @__PURE__ */ React$1.createElement("dl", { className: "lb-facts" }, facts.map(([k, v]) => /* @__PURE__ */ React$1.createElement("div", { key: k }, /* @__PURE__ */ React$1.createElement("dt", null, k), /* @__PURE__ */ React$1.createElement("dd", null, v)))));
  };
  const hgWeeks = (plays) => Array.from({ length: 10 }, (_, i) => {
    const end = new Date(2026, 9, 11 - 7 * i);
    const start = new Date(2026, 9, 5 - 7 * i);
    return { id: "hw" + i, date: lbDate(start), played: plays.some((p) => p.src.d >= start && p.src.d < end) };
  });
  const HgLeft = ({ plays }) => /* @__PURE__ */ React$1.createElement(LbRun, { n: plays.filter((p) => p.status.kind === "ok").length, unit: "weeks", figure: "days played", on: "Played", legend: "Not played", weeks: lbRunOf(hgWeeks(plays)) });
  const HgNone = () => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement("section", { className: "lb-card" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, "YOUR FIRST DAY"), /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-sec" }, "Grey dawn below Chauvet cave")), /* @__PURE__ */ React$1.createElement("p", null, "Start your first day at camp in any chat, and go where you like."), /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: () => gs.play(GS_NAME.hunter) }, "Play")));
  };
  const hgLatest = (gs) => {
    const p = phVisible(gs).find((x) => x.gid === "hunter");
    return p && (gs.view !== "pass" || p.cur) ? p.src : null;
  };
  const HgLibrary = () => {
    const gs = useGs();
    const access = lbAccess(gs, "hunter");
    const pass = access === "all";
    const past = lbPast(gs);
    const k = gs.view + (gs.sub.hadPass ? "u" : "");
    if (!pass && !past) return /* @__PURE__ */ React$1.createElement("main", { key: k, className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id: "hunter" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, /* @__PURE__ */ React$1.createElement(LbNeedsPass, { id: "hunter", ach: HG_ACH, access })));
    const plays = phVisible(gs).filter((p) => p.gid === "hunter");
    const latest = hgLatest(gs);
    const ach = phAch(gs, "hunter", HG_ACH);
    return /* @__PURE__ */ React$1.createElement("main", { key: k, className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id: "hunter" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, !pass && /* @__PURE__ */ React$1.createElement(LbNeedsPass, { id: "hunter", had: true, ach, access }), !latest ? /* @__PURE__ */ React$1.createElement(HgNone, null) : /* @__PURE__ */ React$1.createElement(HgLatest, { day: latest, last: !pass }), pass && /* @__PURE__ */ React$1.createElement(HgLeft, { plays }), /* @__PURE__ */ React$1.createElement(LbAch, { items: ach, badges: HG_BADGES, access }), /* @__PURE__ */ React$1.createElement(LbRecent, { title: "Your days", allLabel: "See in History", empty: "Your days appear here once you have played one." })));
  };
  const HG_EDITIONS = [["The Reindeer Summer", "5 October"], ["The Summer at the Springs", "28 September"], ["The Summer of the Ibex", "21 September"]];
  const registerHunterLibrary = () => {
    GS_LIBRARY.hunter = HgLibrary;
    GS_EDITIONS.hunter = (gs) => edSample(gs, "hunter", HG_EDITIONS);
  };
  function initGsHunterLibrary() {
    HG_DAYS = Array.from({ length: 18 }, (_, i) => {
      const d = new Date(2026, 9, 5 - 3 * i - i % 2);
      const restarted = i % 5 === 3;
      return {
        id: "hg" + i,
        d,
        date: lbDate(d),
        month: lbMonth(d),
        played: true,
        restarted,
        title: "Day " + (18 - i),
        end: restarted ? null : HG_ENDS[i % 5],
        earns: HG_EARNS[i] || [],
        // Where you slept agrees with how the day ended (HG_ENDS and HG_POOL.Slept share an order).
        facts: Object.entries(HG_POOL).map(([k, v], n) => [k, k === "Slept" ? v[i % 5] : v[i * (n + 2) % v.length]])
      };
    });
    HG_LATEST = HG_DAYS[0];
    HG_DAYS.forEach((x) => {
      GS_SESSIONS[hgSid(x)] = {
        kind: "day",
        gid: "hunter",
        noEd: true,
        restarted: x.restarted,
        game: GS_NAME.hunter,
        art: "hunter",
        title: x.title,
        result: hgStatus(x).label,
        date: x.d.toLocaleString("en-GB", { weekday: "long" }) + " " + x.date,
        figures: x.end ? [x.title, x.end] : [x.title],
        share: null,
        lines: x.facts
      };
    });
    GS_SESSIONS.hunter = GS_SESSIONS[hgSid(HG_LATEST)];
    HG_ACH = [
      ["fire", "Fed the Fire"],
      ["aunt", "Dug with Aunt"],
      ["dusk", "One of Us at Dusk"],
      ["hunters", "Walked with the Hunters"],
      ["wall", "A Line on the Wall"],
      ["walk", "The Long Walk"],
      ["springs", "Met at the Springs"],
      ["hands", "Home with Full Hands"],
      ["meat", "Meat Home Whole"]
    ].map(([k, n]) => ({ k, n, how: "Earn it in a day at camp.", by: (p) => p.src.earns.includes(k) })).concat([
      { k: "big", n: "The Big Animals", how: "See every big animal, over many days.", of: 6, count: lbDistinct((p) => hgFact(p, "Saw")) },
      { k: "three", n: "Hunt, Springs and Wall", how: "Join all three set moments, over many days.", of: 3, count: lbDistinct((p) => {
        const j = hgFact(p, "Joined") || "";
        return /hunt/.test(j) ? "hunt" : /springs/.test(j) ? "springs" : /wall/.test(j) ? "wall" : null;
      }) },
      { k: "made", n: "Made Something", how: "Make things in camp, over many days.", of: 5, count: lbDistinct((p) => {
        const m = hgFact(p, "Made");
        return m === "Nothing" ? null : m;
      }) },
      { k: "quarrel", n: "Eased a Quarrel", how: "Ease quarrels in the band, over many days.", of: 3, count: () => [] }
    ]);
    HG_BADGES = lbAutoBadges(HG_ACH);
  }
  const PH_TODAY = new Date(2026, 9, 6);
  const PH_MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const phParse = (s) => {
    const [d, m, y] = s.split(" ");
    return new Date(+(y || 2026), PH_MON.indexOf(m), +d);
  };
  const phAt = (d, h, m, plus = 0) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + plus, h, m);
  const phDay0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const phDayKey = (d) => d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate();
  const phDayLabel = (d) => {
    const n = Math.round((phDay0(d) - PH_TODAY) / 864e5);
    return n === 0 ? "Today" : n === -1 ? "Yesterday" : d.toLocaleString("en-GB", { weekday: "long" }) + " " + lbDate(d);
  };
  const phTime = (d) => String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  const phShort = (d) => lbShort(lbDate(d));
  const edName = (e) => e.title ? e.title : "#" + e.n;
  const edLabel = (e) => GS_GAMES[e.gid].name + (e.title ? " · " + e.title : " #" + e.n);
  let ED_NONE;
  const edList = (gs, gid) => edMore(gs, gid, GS_EDITIONS[gid](gs));
  const edPuzzle = (gs, gid) => {
    const signed = gs.view !== "out";
    const now = signed ? lbNow(gs, gid) : null;
    const c = PZ[gid];
    const fe = (x) => !!phFirstSt(gs, gid) && PH_FIRST[gid] === x.id;
    return c.all.map((x) => {
      const past = signed ? phPast(gs, x.id) : null;
      return {
        key: x.id,
        gid,
        n: c.weekly ? c.all.length - x.i : +c.no(x.i).split("#")[1],
        title: c.weekly ? x.title : null,
        date: x.date,
        month: x.month,
        free: true,
        now: x.i === 0,
        status: !signed ? null : fe(x) ? phFirstRec(gs, gid).status : x.i === 0 ? now ? now.status : ED_NONE : gsFresh(gs) ? ED_NONE : past ? past.status : pzStatus(c, x),
        open: !signed || gsFresh(gs) ? null : past ? past.open : fe(x) ? phFirstRec(gs, gid).open && (() => phFirstRec(gs, gid).open(gs)) : x.i === 0 ? now ? now.open : null : x.sid ? () => gs.go("session", { id: x.sid }) : null
      };
    });
  };
  const edRuns = (gs, gid, src) => {
    const pass = gs.view === "pass";
    const signed = gs.view !== "out";
    const now = signed ? lbNow(gs, gid) : null;
    const all = src.all;
    const first = all[all.length - 1];
    const lapsed = gsLapsed(gs);
    const fresh = gsFresh(gs);
    const mine = (x) => !fresh && x.played && (pass || x === first && !!PH_FIRST[gid] || lapsed && lbOld(x.week || x.date, gs));
    return all.map((x, i) => {
      const curOld = i === 0 && !now && signed && lapsed && mine(x);
      const played = i === 0 ? !!now || curOld : signed && mine(x);
      let st = !signed ? null : i === 0 ? now ? now.status : curOld ? src.doneStatus ? src.doneStatus(gs) : src.status(src.done) : ED_NONE : played ? src.status(x) : ED_NONE;
      const fr = x === first && phFirstSt(gs, gid) ? phFirstRec(gs, gid) : null;
      if (fr && !fresh) {
        st = fr.status;
        return { key: x.id, gid, n: all.length - i, title: x.title, date: x.week || x.date, month: x.month, free: true, now: false, status: st, open: fr.open && (() => fr.open(gs)) };
      }
      return {
        key: x.id,
        gid,
        n: all.length - i,
        title: x.title,
        date: x.week || x.date,
        month: x.month,
        free: x === first && !!PH_FIRST[gid],
        now: i === 0,
        status: st,
        open: !played ? null : i === 0 ? now ? now.open : () => src.openCur(gs, x) : () => src.open(gs, x)
      };
    });
  };
  const edSample = (gs, gid, list) => list.map(([title, date], i) => {
    const n = list.length - i;
    const d = phParse(date);
    return { key: gid + "-" + n, gid, n, title, date, month: PH_MON[d.getMonth()], free: false, now: i === 0, status: gs.view === "out" ? null : ED_NONE, open: null };
  });
  const edNeedsPass = (gs, e) => gs.view !== "pass" && (GS_GAMES[e.gid].free ? !e.now : !e.free);
  const phPast = (gs, key) => {
    const e = PH_PAST[key];
    const m = gs && gs.review && gs.review.pastDay;
    const p = e && m && e[m];
    return p && !gsFresh(gs) && (GS_GAMES[e.gid].free || gs.view === "pass") ? p : null;
  };
  const phNorm = (q) => (q || "").trim().toLowerCase().replace(/^#/, "");
  const phWords = (s) => s.toLowerCase().replace(/(\d),(?=\d)/g, "$1").replace(/[’'‘]/g, "").split(/[^a-z0-9]+/).filter(Boolean);
  const phIsDate = (s) => phWords(s).some((w) => w.length >= 3 && PH_MON.some((m) => m.toLowerCase().startsWith(w)));
  const phMatch = (hay, s) => {
    if (!s) return true;
    hay = hay.toLowerCase();
    if (phIsDate(s)) return new RegExp("(^|[^0-9a-z])" + s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(hay);
    const hw = phWords(hay);
    return phWords(s).every((w) => /^\d+$/.test(w) ? hw.includes(w) : hw.some((h) => h.startsWith(w)));
  };
  let PH_META;
  const phMeta = () => {
    if (!PH_META) {
      PH_META = {};
      GS_GAME_ORDER.forEach((k) => edList({ view: "out", sub: {} }, k).forEach((e) => {
        PH_META[e.key] = e;
      }));
    }
    return PH_META;
  };
  const phHay = (gid, ed, title, d) => {
    const m = phMeta()[ed];
    return [GS_GAMES[gid].name, title || "", m ? m.n + " " + (m.title || "") : "", d ? lbDate(d) + " " + PH_MON[d.getMonth()] : ""].join(" ").toLowerCase();
  };
  let PH_EDS;
  let PH_PLAYS;
  const phEd = (gid, ed, edTitle, edDate, plays, cur) => {
    const e = { gid, ed, edTitle, edDate, plays: plays.map((p, n) => ({ ...p, gid, ed, edTitle, edDate, n, cur: !!cur, pid: ed + "-" + n })) };
    PH_EDS[ed] = e;
    PH_PLAYS.push(...e.plays);
  };
  const phSess = (id) => (gs) => gs.go("session", { id });
  const phLive = (id) => (gs) => gs.go("session", { id: gsLiveSid(id, gs) });
  let PH_LIVE;
  let PH_PAST;
  let PH_LIVE_SID;
  let PH_MORE;
  const phMoreOn = (gs) => !!(gs && gs.review && gs.review.several) && gs.view === "pass";
  let PH_MORE_PLAYS;
  const edMore = (gs, gid, list) => {
    const m = phMoreOn(gs) && PH_MORE[gid];
    if (!m) return list;
    return list.map((e) => ({ ...e, n: e.n + 1 })).concat([{ key: m.id, gid, n: 1, title: m.title, date: lbDate(m.d), month: lbMonth(m.d), free: false, now: false, status: PH_LIVE, open: () => gs.go("session", { id: m.sid }) }]);
  };
  let PH_ALL;
  let PH_BROKEN;
  const phCur = (p, gs) => {
    if (p.pick) return { ...p, ...p.pick(gs) };
    if (!p.cur) return p;
    const sid = p.cur && PZ[p.gid] ? PZ[p.gid].today : gsEdPick(p.gid, gs);
    if (!sid || sid === p.sid) return p;
    return { ...p, sid, status: gsSessStatus(GS_SESSIONS[sid]), open: phSess(sid) };
  };
  const phSeedNew = (gs, gid) => gs.view === "free" && (gid === "word" || gid === "escape") && cprStore.get().freeNew && !(gs.review && gs.review.today === "played");
  const phThisEd = (p, gs) => {
    if (!p.cur && !(gs.view !== "pass" && PH_FIRST[p.gid] === p.ed)) return p;
    if (gs.review && gs.review.today === "none" || p.gid === "word" && phSeedNew(gs, "word")) return null;
    const q = phCur(p, gs);
    return lbWeekDone(gs) || !q.now ? q : { ...q, ...q.now };
  };
  const phLog = (gs) => {
    const l = (gs.review && gs.review.broken ? PH_ALL.filter((p) => p.ed !== "word1").concat(PH_BROKEN) : PH_ALL).map((p) => phThisEd(p, gs)).filter(Boolean);
    const u = l.concat(Object.keys(PH_PAST).map((k) => phPast(gs, k)).filter(Boolean));
    return (phMoreOn(gs) ? u.concat(PH_MORE_PLAYS) : u).slice().sort((a, b) => b.at - a.at);
  };
  const phThis = (gs, gid) => phVisible(gs).find((p) => p.gid === gid && p.cur);
  const phFirstPlay = (gs, gid) => {
    const e = PH_EDS[PH_FIRST[gid]];
    return e ? phThisEd(e.plays[0], gs) : null;
  };
  let PH_FIRST;
  let PH_FIRST_LIVE;
  const phFirstSt = (gs, gid) => PH_FIRST[gid] && GS_GAMES[gid].first && gs && gs.view && gs.view !== "pass" && gs.view !== "out" && cprFirstState ? cprFirstState(gs, gid) : null;
  const phFirstRec = (gs, gid) => {
    const e = PH_EDS[PH_FIRST[gid]];
    if (!e) return null;
    const p = phCur(e.plays[0], gs);
    const st = phFirstSt(gs, gid);
    return { gid, ed: e.ed, st, at: p.at, date: lbDate(p.at), status: st === "live" ? PH_LIVE : st === "none" ? ED_NONE : p.status, open: st === "live" ? PH_FIRST_LIVE[gid] : st === "none" ? null : p.open };
  };
  const phVisible = (gs) => {
    if (gsFresh(gs)) return [];
    const never = gs.review && gs.review.never;
    const bw = !!(cprFirstState && cprFirstState(gs, "barrow") === "done");
    let all = phLog(gs).filter((p) => (p.gid !== "barrow" || bw) && p.gid !== never);
    if (gs.view === "pass") return all;
    all = all.filter((p) => !(PH_FIRST[p.gid] === p.ed && phFirstSt(gs, p.gid) === "none")).map((p) => PH_FIRST[p.gid] === p.ed && phFirstSt(gs, p.gid) === "live" ? { ...p, status: PH_LIVE, open: PH_FIRST_LIVE[p.gid] } : p);
    const lapsed = gsLapsed(gs);
    const end = gsEndedOn(gs);
    return all.filter((p) => {
      const g = GS_GAMES[p.gid];
      if (g.free) return p.cur ? !!(GS_TODAY_PLAYED[gs.view] || {})[p.gid] : true;
      if (PH_FIRST[p.gid] === p.ed) return true;
      return lapsed && p.at < end;
    });
  };
  const phWhen = (d) => phDayKey(d) === phDayKey(PH_TODAY) ? "Today" : phShort(d);
  const phAch = (gs, gid, items, streak) => {
    const plays = phVisible(gs).filter((p) => p.gid === gid && p.status.kind !== "live" && !p.restart).reverse();
    return items.map((a) => {
      let got;
      let have = a.have;
      if (a.by) {
        const p = plays.find(a.by);
        got = p ? lbDate(p.at) : void 0;
      } else if (a.count) {
        const l = a.count(plays);
        have = Math.min(l.length, a.of);
        got = l.length >= a.of ? lbDate(l[a.of - 1].at) : void 0;
      } else if (a.of) {
        have = Math.min(streak || 0, a.of);
        const p = have >= a.of && plays[plays.length - 1];
        got = p ? lbDate(p.at) : void 0;
      }
      return { ...a, have, got };
    });
  };
  const phLib = (gs, id) => gs.go(GS_GAMES[id].route, { page: "record" });
  const PhHead = ({ title }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1" }, title || "History"));
  const PhEmpty = () => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-md", style: { justifyItems: "start" } }, /* @__PURE__ */ React$1.createElement("p", null, "You haven’t played anything yet. Pick one and see what it does when you talk back."), /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: () => gs.go("games") }, "Choose a game"));
  };
  const usePhList = (initial, k0) => {
    const gs = useGs();
    const all = phVisible(gs);
    k0 = k0 || {};
    const [g, setG0] = React$1.useState(initial && (all.some((p) => p.gid === initial) || !!GS_GAMES[initial]) ? initial : "all");
    const [pg, setPg] = React$1.useState(k0.pg || 0);
    const games = GS_GAME_ORDER.filter((k) => all.some((p) => p.gid === k));
    const setG = (v) => {
      setG0(v);
      setPg(0);
    };
    const go = (x) => {
      setPg(x);
      gsScrollTop();
    };
    const [sort, setSort0] = React$1.useState(k0.sort || "new");
    const setSort = (v) => {
      setSort0(v);
      setPg(0);
    };
    const shown = g === "all" ? all : all.filter((p) => p.gid === g);
    return { all, g, setG, pg, go, games, sort, setSort, list: sort === "old" ? [...shown].reverse() : shown };
  };
  const phTone = (s) => s.kind === "ok" || s.kind === "bad" ? s.kind : "none";
  const PhLead = ({ gid }) => /* @__PURE__ */ React$1.createElement(GsArt, { art: GS_GAMES[gid].art, shape: "landscape" });
  const phRow = (v) => /* @__PURE__ */ React$1.createElement(
    DS.ListRow,
    {
      key: v.key,
      sub: !!v.sub,
      lead: v.gid ? /* @__PURE__ */ React$1.createElement(PhLead, { gid: v.gid }) : void 0,
      title: v.title,
      game: v.gid ? v.game : void 0,
      result: gsForms(v.status.label),
      tone: phTone(v.status),
      when: v.when,
      onClick: v.onOpen || void 0
    }
  );
  const phRecent = (gs, gid) => phVisible(gs).filter((p) => p.gid === gid).slice(0, 8).map((p) => ({ key: p.pid, title: phParts(p, true).title, when: [phWhen(p.at) + ", " + phTime(p.at), phWhen(p.at)], status: p.status, onOpen: () => p.open(gs) }));
  const LbRecent = (p) => {
    const gs = useGs();
    const gid = gsGameOfRoute(gs.route.name);
    if (gs.review && gs.review.never === gid) return /* @__PURE__ */ React$1.createElement("section", { className: "lb-card lb-recentcard" }, /* @__PURE__ */ React$1.createElement("div", { className: "lb-sechead" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, p.title)), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, p.empty));
    return /* @__PURE__ */ React$1.createElement(LbRecentList, { ...p });
  };
  const LbRecentList = ({ title, allLabel, empty }) => {
    const gs = useGs();
    const gid = gsGameOfRoute(gs.route.name);
    const card = React$1.useRef(null);
    const list = React$1.useRef(null);
    const probe = React$1.useRef(null);
    const [fit, setFit2] = React$1.useState(null);
    const vs = React$1.useMemo(() => phRecent(gs, gid), [gs, gid]);
    React$1.useLayoutEffect(() => {
      const el = card.current;
      if (!el || !vs.length) return void 0;
      const pair = el.previousElementSibling;
      const lay = el.parentElement;
      const reset = () => {
        el.style.height = "";
        if (pair) pair.style.alignSelf = "";
        setFit2(null);
      };
      const measure = () => {
        const two = getComputedStyle(lay).gridTemplateColumns.split(" ").length > 1;
        if (!two || !pair) return reset();
        pair.style.alignSelf = "start";
        el.style.height = pair.offsetHeight + "px";
        const room = list.current ? el.clientHeight - list.current.offsetTop : 0;
        if (list.current) {
          probe.current.style.right = "auto";
          probe.current.style.width = list.current.offsetWidth + "px";
        }
        const hs = Array.from(probe.current.firstElementChild.children).map((x) => x.offsetHeight);
        let k = 0;
        let sum = 0;
        while (k < hs.length && sum + hs[k] <= room + 1) {
          sum += hs[k];
          k += 1;
        }
        if (k < Math.min(4, hs.length)) return reset();
        setFit2(k);
      };
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(pair);
      ro.observe(lay);
      return () => ro.disconnect();
    }, [vs.length]);
    const shown = fit ? vs.slice(0, fit) : vs.slice(0, 4);
    return /* @__PURE__ */ React$1.createElement("section", { ref: card, className: "lb-card lb-recentcard" + (fit ? " is-fill" : "") }, /* @__PURE__ */ React$1.createElement("div", { className: "lb-sechead" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, title), vs.length > 0 && /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => gs.go("history", { game: gid, from: gid }) }, allLabel)), vs.length ? /* @__PURE__ */ React$1.createElement("div", { ref: list, className: "lb-recent", style: fit ? { "--fit": fit } : null }, /* @__PURE__ */ React$1.createElement(DS.RowList, { label: title }, shown.map(phRow))) : /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, empty), vs.length > 0 && /* @__PURE__ */ React$1.createElement("div", { ref: probe, className: "lb-recent lb-probe", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement(DS.RowList, null, vs.map((v) => phRow({ ...v, onOpen: () => {
    } })))));
  };
  const PhPages = ({ pg, pages, go }) => pages > 1 ? /* @__PURE__ */ React$1.createElement("nav", { className: "lb-pages rp-pg", "aria-label": "Pages" }, pg > 0 ? /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-iconbtn", "aria-label": "Previous page", onClick: () => go(pg - 1) }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "next", style: { transform: "rotate(180deg)" } })) : /* @__PURE__ */ React$1.createElement("span", { className: "gs-iconbtn-space" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-pagenums rp-pg-nums" }, Array.from({ length: pages }, (_, x) => /* @__PURE__ */ React$1.createElement("button", { key: x, type: "button", "aria-current": x === pg ? "page" : void 0, onClick: () => go(x) }, x + 1))), /* @__PURE__ */ React$1.createElement("span", { className: "rp-pg-of gs-strong gs-num-text" }, "Page " + (pg + 1) + " of " + pages), pg < pages - 1 ? /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-iconbtn", "aria-label": "Next page", onClick: () => go(pg + 1) }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "next" })) : /* @__PURE__ */ React$1.createElement("span", { className: "gs-iconbtn-space" })) : null;
  const phTitle = (p, one) => {
    const m = phMeta()[p.ed];
    if (m) return one ? edName(m) : edLabel(m);
    return one || p.edTitle.includes(GS_GAMES[p.gid].name) && p.gid !== "barrow" ? p.edTitle : GS_GAMES[p.gid].name + " · " + p.edTitle;
  };
  const phParts = (p, one) => {
    const m = phMeta()[p.ed];
    const name = GS_GAMES[p.gid].name;
    const t = m ? edName(m) : p.edTitle;
    return { title: t, game: one ? void 0 : p.gid === "barrow" ? name : t.includes(name) ? void 0 : name };
  };
  const GsHistory = () => {
    const gs = useGs();
    const r = gs.route;
    const k0 = r.keep || {};
    const f = usePhList(k0.g || r.game, k0);
    const [rhy, setRhy] = React$1.useState(k0.rhy || r.rhythm || "all");
    const [cat, setCat] = React$1.useState(k0.cat || r.kind || "all");
    const [q, setQ] = React$1.useState(k0.q != null ? k0.q : r.q || "");
    React$1.useEffect(() => {
      gs.keep({ keep: { g: f.g, pg: f.pg, sort: f.sort, rhy, cat, q } });
    }, [f.g, f.pg, f.sort, rhy, cat, q]);
    const wait = useGsPart([f.sort, rhy, cat, f.g, f.pg, q]);
    const one = f.g !== "all";
    const s = phNorm(q);
    const okG = (gid) => (rhy === "all" || gsRhythm(gid) === rhy) && (cat === "all" || GS_GAMES[gid].category === cat);
    const items = f.list.filter((x) => okG(x.gid) && (!s || phMatch(phHay(x.gid, x.ed, x.edTitle, x.at) + " " + phTitle(x, one), s)));
    const size = 24;
    const pages = Math.max(1, Math.ceil(items.length / size));
    const pg = Math.min(f.pg, pages - 1);
    const groups = [];
    items.slice(pg * size, pg * size + size).forEach((p) => {
      const k = phDayKey(p.at);
      const last = groups[groups.length - 1];
      if (last && last[0] === k) last[2].push(p);
      else groups.push([k, phDayLabel(p.at), [p]]);
    });
    const view = (p) => ({ key: p.pid, gid: one ? void 0 : p.gid, ...phParts(p, one), when: phTime(p.at), status: p.status, onOpen: () => p.open(gs) });
    const games = GS_GAME_ORDER.filter((k) => k === f.g || f.games.includes(k));
    const reset = (fn) => (v) => {
      fn(v);
      f.go(0);
    };
    const anySet = one || cat !== "all" || rhy !== "all" || f.sort !== "new" || !!q;
    const clearAll = () => {
      f.setG("all");
      setCat("all");
      setRhy("all");
      f.setSort("new");
      setQ("");
    };
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main" }, r.from && /* @__PURE__ */ React$1.createElement(LbBack, { label: GS_GAMES[r.from].name, onClick: () => phLib(gs, r.from) }), /* @__PURE__ */ React$1.createElement(PhHead, null), !f.all.length ? /* @__PURE__ */ React$1.createElement(PhEmpty, null) : /* @__PURE__ */ React$1.createElement("div", { className: "lb-alllay" }, /* @__PURE__ */ React$1.createElement(LbTools, null, /* @__PURE__ */ React$1.createElement(DS.SearchField, { label: "Search", placeholder: "A number, name or date", value: q, onChange: (e) => reset(setQ)(e.target.value) }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Genre", value: cat, opts: [["all", "All games"], ...gsKinds().map((c) => [c, gsKind(c)])], onPick: reset(setCat) }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Schedule", value: rhy, opts: [["all", "All games"], ...GS_RHYTHMS], onPick: reset(setRhy) }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Game", value: f.g, opts: [["all", "All games"], ...games.map((k) => [k, GS_GAMES[k].name])], onPick: f.setG }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Order", value: f.sort, opts: [["new", "Newest first"], ["old", "Oldest first"]], onPick: f.setSort })), !wait && !groups.length ? /* @__PURE__ */ React$1.createElement("div", { className: "gs-nomatch" }, /* @__PURE__ */ React$1.createElement("p", null, "Nothing matches that."), anySet && /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: clearAll }, "Clear all")) : /* @__PURE__ */ React$1.createElement("div", { className: "lb-box lb-results", style: { maxWidth: 960 } }, wait ? /* @__PURE__ */ React$1.createElement(GsPart, { label: "Loading plays" }) : /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, groups.map(([k, label, ps]) => /* @__PURE__ */ React$1.createElement(React$1.Fragment, { key: k + pg }, /* @__PURE__ */ React$1.createElement("h2", { className: "ph-day" }, label), /* @__PURE__ */ React$1.createElement(DS.RowList, { label }, ps.map((p) => phRow(view(p)))))), /* @__PURE__ */ React$1.createElement(PhPages, { pg, pages, go: f.go }))))));
  };
  function initGsHistory() {
    ED_NONE = { kind: "none", label: "Not played" };
    PH_META = null;
    PH_EDS = {};
    PH_PLAYS = [];
    PH_LIVE = { kind: "live", label: "In progress" };
    PH_PAST = (() => {
      const day = (id) => PZ[id].all.filter((x) => x.i > 0 && !x.played)[0];
      const play = (gid, x, sid, at, status, late2) => ({ gid, ed: x.id, edTitle: x.title, edDate: x.d, n: 0, cur: false, pid: x.id + "-past", at, status, open: phSess(sid), sid, ...late2 ? { late: true } : {} });
      const g = day("common");
      const gAt = phAt(g.d, 21, 40);
      GS_SESSIONS["common-past"] = { kind: "puzzle", gid: "common", game: "Common", art: "common", edKey: g.id, live: true, result: "In progress", date: pzLong(gAt) + ", 21:40", share: null, ...cmPartway(g) };
      const w = day("word");
      const wAt = phAt(w.d, 21, 40);
      const wEnd = phAt(w.d, 8, 15, 1);
      const late = pzSession("word", PZ.word, { ...w, ok: true, line: PZ.word.ok(w.i) });
      GS_SESSIONS["word-past"] = { ...GS_SESSIONS["word-live"], number: GS_SESSIONS[late].number, edKey: w.id, date: pzLong(wAt) + ", 21:40" };
      GS_SESSIONS["word-past-late"] = { ...GS_SESSIONS[late], edKey: w.id, date: pzLong(wEnd) + ", 08:15" };
      delete GS_SESSIONS[late];
      return {
        [g.id]: { gid: "common", live: play("common", g, "common-past", gAt, PH_LIVE) },
        [w.id]: { gid: "word", live: play("word", w, "word-past", wAt, PH_LIVE), late: play("word", w, "word-past-late", wEnd, gsSessStatus(GS_SESSIONS["word-past-late"]), true) }
      };
    })();
    PH_LIVE_SID = { word: "word-live", groups: "groups-live", mystery: "mystery-live", escape: "escape-live", ...Object.fromEntries(DP_IDS.map((k) => [k, k + "-live"])) };
    PH_MORE = {
      escape: { id: "escape-r0", gid: "escape", d: new Date(2026, 8, 28), title: "The Lighthouse Keeper’s Log", sid: "escape-r0-live", at: phAt(new Date(2026, 9, 3), 20, 15) },
      delve: { id: "dv-r0", gid: "delve", d: new Date(2026, 8, 28), title: "The Drowned Chapel under Fenwick Marsh", sid: "delve-r0-live", at: phAt(new Date(2026, 9, 4), 21, 5) }
    };
    GS_SESSIONS["escape-r0-live"] = {
      ...GS_SESSIONS["escape-live"],
      edKey: "escape-r0",
      __dated: true,
      date: pzLong(PH_MORE.escape.at) + ", " + phTime(PH_MORE.escape.at),
      lines: [["Move 1", "Examined the logbook on the desk", "The last entry stops mid-sentence, three nights before the storm."], ["Move 2", "Examined the lamp room hatch", "The hatch is bolted from above."]]
    };
    GS_SESSIONS["delve-r0-live"] = {
      ...GS_SESSIONS["delve-live"],
      edKey: "dv-r0",
      __dated: true,
      date: pzLong(PH_MORE.delve.at) + ", " + phTime(PH_MORE.delve.at),
      figures: ["Threat 0/12", "1 roll", "HP 21/21"],
      threat: 0,
      foeMax: {},
      lightName: void 0,
      light: void 0,
      lightMax: void 0,
      sheet: { used: {}, insp: true },
      setting: "The Drowned Chapel under Fenwick Marsh",
      tracks: { progress: 2, threat: 0, threatMax: 12 },
      endings: null,
      reached: null,
      shareLines: null,
      lines: [["Room", "Entered the flooded nave"], ["Dexterity", "Cross the sunken pews", "Success", "d20 14 + 3 = 17 vs 12"], ["Room", "Entered the bell loft"]]
    };
    PH_MORE_PLAYS = Object.values(PH_MORE).map((m) => ({ gid: m.gid, ed: m.id, edTitle: m.title, edDate: m.d, n: 0, cur: false, pid: m.id + "-0", at: m.at, status: PH_LIVE, sid: m.sid, src: {}, open: phSess(m.sid) }));
    Object.entries(PZ).forEach(([id, c]) => c.all.forEach((x) => {
      if (!x.played) return;
      const cur = x.i === 0;
      const sid = cur ? c.today : x.sid;
      let first;
      if (cur) {
        const s = GS_SESSIONS[c.today];
        first = { at: phAt(PH_TODAY, 8 + c.salt, 5 + c.salt * 11), status: gsSessStatus(s), now: { status: PH_LIVE, open: phLive(PH_LIVE_SID[id]) } };
      } else first = { at: phAt(x.d, 7 + (x.i * 5 + c.salt * 3) % 15, (x.i * 17 + c.salt * 7) % 60, c.weekly ? x.i % 4 : 0), status: { kind: x.ok ? "ok" : "bad", label: x.line } };
      first.open = phSess(sid);
      first.sid = sid;
      first.src = x;
      phEd(id, x.id, x.title, x.d, [first], cur);
    }));
    CB_ALL.forEach((cb, k) => {
      if (!cb.played) return;
      const ed = phParse(cb.week);
      const cur = cb === CB_LIVE;
      const first = cur ? { at: phAt(ed, 20, 10 + k % 40), status: cbStatus(CB_DONE), src: CB_DONE, pick: (gs) => ({ src: cbDone(gs), status: cbStatus(cbDone(gs)) }), open: (gs) => cbGo(gs, cb.id), now: { status: PH_LIVE, open: (gs) => cbGo(gs, cb.id) } } : { at: phAt(ed, 20, 10 + k % 40, k % 3), status: cbStatus(cb), src: cb, open: (gs) => cbGo(gs, cb.id) };
      phEd("casebook", cb.id, cb.title, ed, [first], cur);
    });
    DV_ALL.forEach((s, i) => {
      if (!s.played) return;
      const ed = phParse(s.date);
      const cur = i === 0;
      const first = cur ? { at: phAt(ed, 18, 30), status: DV_END.won, src: DV_DONE, sid: "delve", open: phSess("delve"), now: { status: PH_LIVE, open: phLive("delve-live") } } : { at: phAt(ed, 18, 30, i % 3), status: DV_END[s.end], src: s, sid: dvSid(s), open: phSess(dvSid(s)) };
      phEd("delve", s.id, s.title, ed, [first], cur);
    });
    HG_DAYS.forEach((x, i) => {
      const d = phParse(x.date);
      phEd("hunter", x.id, x.title, d, [{ at: phAt(d, 9 + i % 4, 15), status: hgStatus(x), src: x, sid: hgSid(x), open: phSess(hgSid(x)) }], i === 0);
    });
    phEd("barrow", "bw1", BW_T1, PH_TODAY, [{ at: phAt(PH_TODAY, 19, 45), status: { kind: "ok", label: "Quest complete" }, src: BW_REC1, sid: "gs-pu-barrow-ch1", open: phSess("gs-pu-barrow-ch1") }], true);
    PH_ALL = PH_PLAYS.slice().sort((a, b) => b.at - a.at);
    PH_BROKEN = (() => {
      const e = PH_EDS.word1;
      if (!e) return [];
      const f = e.plays[0];
      const c = PZ.word;
      return [{ ...f, pid: "word1-broken-0", status: { kind: "bad", label: c.bad }, open: phSess("word-broken-first") }];
    })();
    PH_FIRST = { delve: DV_ALL[DV_ALL.length - 1].id, escape: PZ.escape.all[PZ.escape.all.length - 1].id, barrow: "bw1" };
    PH_FIRST_LIVE = { delve: phLive("delve-first-live"), escape: phSess("escape-first-live") };
    PH_PLAYS.concat(PH_BROKEN).forEach((p) => [p, p.now && { ...p, ...p.now }].filter(Boolean).forEach((q) => {
      let id = null;
      try {
        q.open({ go: (n, a) => {
          if (n === "session" && a) id = a.id;
        } });
      } catch (e) {
      }
      const s = id && GS_SESSIONS[id];
      if (!s || s.__dated) return;
      s.__dated = true;
      s.phEd = q.ed;
      s.date = pzLong(q.at) + ", " + phTime(q.at);
    }));
    Object.values(GS_ED_SIDS).forEach((m) => Object.values(m).forEach((sid) => {
      const s = GS_SESSIONS[sid];
      const b = GS_SESSIONS[m.average];
      if (s && b && b.__dated && !s.__dated) {
        s.__dated = true;
        s.phEd = b.phEd;
        s.date = b.date;
      }
    }));
    (() => {
      const dv = GS_SESSIONS.delve;
      GS_SESSIONS["delve-first-live"] = { ...GS_SESSIONS["delve-live"], date: dv.date, __dated: true };
      GS_SESSIONS["delve-first-begun"] = { ...GS_SESSIONS["delve-begun"], date: dv.date, __dated: true };
      const es = GS_SESSIONS["escape-week"];
      GS_SESSIONS["escape-first-live"] = { ...GS_SESSIONS["escape-live"], date: es.date, lines: es.lines.slice(0, 4), __dated: true };
    })();
  }
  let DV_END;
  let DV_RUN1;
  let DV_ALL;
  let DV_LIVE;
  let DV_DONE;
  let DV_NEXT;
  const dvEnded = (ps) => ps.filter((p) => p.status.kind !== "live");
  let DV_ACH;
  let DV_BADGES;
  const dvStatus = (s) => !s.played ? { kind: "none", label: "Not played" } : !s.end ? { kind: "live", label: "In progress" } : DV_END[s.end];
  let DV_FIRST;
  const dvSid = (s) => s === DV_FIRST || s && s.id === DV_FIRST.id ? "delve-first" : "delve-" + s.id;
  const dvRun = (gs) => {
    const by = {};
    phVisible(gs).forEach((p) => {
      if (p.gid === "delve" && p.status.kind !== "live") by[p.ed] = p.status.kind;
    });
    return DV_ALL.map((s) => ({ ...s, played: !!by[s.id], done: by[s.id] === "ok", failed: by[s.id] === "bad" }));
  };
  const DvLibrary = () => {
    const gs = useGs();
    const access = lbAccess(gs, "delve");
    const k = gs.view + (gs.sub.hadPass ? "u" : "") + (lbWeekDone(gs) ? "d" : "");
    const fresh = !lbNow(gs, "delve");
    const ach = phAch(gs, "delve", DV_ACH);
    const list = dvRun(gs);
    return /* @__PURE__ */ React$1.createElement("main", { key: k, className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id: "delve" }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, fresh ? /* @__PURE__ */ React$1.createElement(DlNowEmpty, { title: "Not started", next: "Next run: " + DV_NEXT, onPlay: () => gs.play("Delve") }) : /* @__PURE__ */ React$1.createElement(DlNow, { s: lbWeekDone(gs) ? DV_DONE : DV_LIVE }), /* @__PURE__ */ React$1.createElement(LbRun, { n: lbStreak(list), unit: "weeks", weeks: lbRunOf(list) }), /* @__PURE__ */ React$1.createElement(LbAch, { items: ach, badges: DV_BADGES, access, ed: GS_GAMES.delve.ed }), /* @__PURE__ */ React$1.createElement(LbRecent, { title: "Your runs", allLabel: "See in History", empty: "Your runs appear here once you have played one." })));
  };
  const registerDelveLibrary = () => {
    GS_LIBRARY.delve = DvLibrary;
    GS_EDITIONS.delve = (gs) => edRuns(gs, "delve", { all: DV_ALL, done: DV_DONE, doneStatus: (g) => gsSessStatus(GS_SESSIONS[gsEdPick("delve", g) || "delve"]), status: dvStatus, openCur: (g) => g.go("session", { id: "delve" }), open: (g, x) => g.go("session", { id: dvSid(x) }) });
  };
  function initGsDelveLibrary() {
    DV_END = { won: { kind: "ok", label: GS_RESULT.delve({ end: "won" }) }, ritual: { kind: "bad", label: GS_RESULT.delve({ end: "ritual" }) }, fell: { kind: "bad", label: GS_RESULT.delve({ end: "fell" }) } };
    DV_RUN1 = { id: "dv0", d: new Date(2026, 9, 5), date: "5 October", month: "October", title: "The Goblin Warren", played: true, end: null };
    DV_ALL = [DV_RUN1];
    DV_LIVE = { ...DV_RUN1, hero: "Wren", heroFull: "Wren the Rogue" };
    DV_DONE = { ...DV_RUN1, hero: "Bryn", heroFull: "Bryn the Fighter", end: "won", streak: 3, lines: GS_SESSIONS.delve.lines };
    DV_NEXT = "Monday 12 October";
    DV_ACH = [
      { k: "untouched", n: "Untouched", how: "Win a run without losing a hit point.", first: true, by: (p) => p.src.end === "won" && !!p.src.unhurt },
      { k: "streak", n: "Hot Streak", how: "Land three hits or successes in a row.", first: true, by: (p) => (p.src.streak || 0) >= 3 },
      { k: "enemy", n: "Know Thy Enemy", how: "Bring down a foe by what it fears.", first: true, by: (p) => p.src.end === "won" && (p.src.lines || []).some((l) => l[0] === "Weakness") },
      { k: "regular", n: "Regular", how: "Complete four weeks in a row.", of: 4, count: dvEnded },
      { k: "ten", n: "Ten Runs", how: "Complete ten runs.", of: 10, count: dvEnded }
    ];
    DV_BADGES = lbAutoBadges(DV_ACH);
    DV_FIRST = DV_RUN1;
    GS_SESSIONS["delve-first"] = GS_SESSIONS.delve;
  }
  const GS_APPS = [
    { id: "chatgpt", name: "ChatGPT", listed: true },
    { id: "claude", name: "Claude", listed: true },
    { id: "muse", name: "Muse", listed: true },
    { id: "grok", name: "Grok", noun: "custom connector", look: "Custom", via: "New Connector", subs: ["grokbot", "grok"] },
    { id: "grokbot", name: "Grok Bot", listed: true, sub: true },
    // Gemini's form has no name field, so it skips "name it After Pixels" (checked by the user, 2026-11-11).
    { id: "gemini", name: "Gemini", noun: "custom app", look: "Custom", via: "Connected apps", noName: true },
    { id: "other", name: "Other" }
  ];
  const GS_LISTING_CARD = {
    chatgpt: { href: "#", steps: [/* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Choose ", /* @__PURE__ */ React$1.createElement("b", null, "Install plugin"), " on After Pixels in ChatGPT’s Plugins."), "Sign in with your After Pixels account."] },
    claude: { href: "#", steps: [/* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Choose ", /* @__PURE__ */ React$1.createElement("b", null, "Add"), " on After Pixels in Claude’s Directory."), "Sign in with your After Pixels account."] },
    grokbot: { href: "#", steps: [/* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Choose ", /* @__PURE__ */ React$1.createElement("b", null, "Add to Grok Bot"), " on After Pixels in Grok’s Plugin Marketplace."), "Sign in with your After Pixels account."] },
    muse: { href: "#", noHand: true, steps: [/* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "In Muse, go to ", /* @__PURE__ */ React$1.createElement("b", null, "Settings › Connectors"), " and choose ", /* @__PURE__ */ React$1.createElement("b", null, "After Pixels"), "."), /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Choose ", /* @__PURE__ */ React$1.createElement("b", null, "Connect"), ", then sign in with your After Pixels account.")] }
  };
  const gsApp = (id) => GS_APPS.find((a) => a.id === id);
  const GS_LISTED_TILES = GS_APPS.filter((x) => !x.sub && (x.listed || x.subs)).map((x) => ({ id: x.id, name: x.name }));
  const GS_SUB_LABEL = { grok: "Grok app", grokbot: "Grok Bot" };
  const GS_AI_MARK = {
    chatgpt: /* @__PURE__ */ React$1.createElement("circle", { cx: "20", cy: "20", r: "10" }),
    claude: /* @__PURE__ */ React$1.createElement("path", { d: "M20 8 L32 20 L20 32 L8 20 Z" }),
    gemini: /* @__PURE__ */ React$1.createElement("path", { d: "M8 28 A12 12 0 0 1 32 28 Z" }),
    grok: /* @__PURE__ */ React$1.createElement("rect", { x: "11", y: "11", width: "18", height: "18" }),
    muse: /* @__PURE__ */ React$1.createElement("path", { d: "M10 10 L30 10 A20 20 0 0 1 10 30 Z" })
  };
  const GsAiLogo = ({ ai, size = 20 }) => /* @__PURE__ */ React$1.createElement("svg", { className: "hw-mark", viewBox: "6 6 28 28", width: size, height: size, "aria-hidden": "true", focusable: "false" }, GS_AI_MARK[ai] ? /* @__PURE__ */ React$1.createElement("g", { fill: "currentColor" }, GS_AI_MARK[ai]) : /* @__PURE__ */ React$1.createElement("circle", { cx: "20", cy: "20", r: "10", fill: "none", stroke: "currentColor", strokeWidth: "2.5" }));
  const gsEdPromptName = (e) => e.title ? GS_GAMES[e.gid].name + ", “" + e.title + "”" : GS_GAMES[e.gid].name + " #" + e.n + (e.title ? ", “" + e.title + "”" : "");
  const gsPromptText = (r) => r.kind === "games" ? "Play After Pixels" : "Play " + (r.kind === "edition" ? gsEdPromptName(r.e) : GS_GAMES[r.gid].name) + " on After Pixels";
  const gsPromptTitle = (r) => r.kind === "edition" ? gsEdPromptName(r.e) : GS_GAMES[r.gid].name;
  const gsSessEd = (gs, sid) => {
    const s = GS_SESSIONS[sid];
    const gid = s && s.gid;
    if (gid === "barrow" && bwEds) {
      const l = bwEds(gs);
      return l.find((e) => e.key === (s.edKey || "bw1")) || l[l.length - 1];
    }
    if (!gid || s.noEd) return null;
    const list = edList(gs, gid);
    if (s.edKey) return list.find((e) => e.key === s.edKey) || list[0];
    if (PZ && PZ[gid]) {
      const x = PZ[gid].all.find((y) => y.sid === sid);
      if (x) return list.find((e) => e.key === x.id) || list[0];
    }
    if (gid === "delve" && DV_ALL) {
      const x = DV_ALL.find((y) => dvSid(y) === sid);
      if (x) return list.find((e) => e.key === x.id) || list[0];
    }
    if (s.number != null) {
      const m = list.find((e) => e.n === s.number);
      if (m) return m;
    }
    return list[0];
  };
  const gsPlayReq = (gs, name) => {
    const gid = GS_GAME_ORDER.find((k) => GS_GAMES[k].name === name) || "delve";
    const e = gs.route.name === "session" ? gsSessEd(gs, gs.route.id) : null;
    return e ? { kind: "edition", e } : { kind: "game", gid };
  };
  const GsPrompt = ({ text }) => /* @__PURE__ */ React$1.createElement("div", { className: "lb-share-text hw-prompt" }, text);
  const GsCopyPrompt = ({ text, label, block }) => {
    const [done, setDone] = React$1.useState(false);
    React$1.useEffect(() => {
      if (!done) return void 0;
      const t = setTimeout(() => setDone(false), 2400);
      return () => clearTimeout(t);
    }, [done]);
    return /* @__PURE__ */ React$1.createElement(DS.Button, { block, done, doneLabel: "Copied", onClick: () => {
      Promise.resolve(lbCopy([text])).then((ok) => ok && setDone(true));
    } }, label || "Copy prompt");
  };
  const GsHowLink = ({ label }) => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.playing ? gs.howFromPlay() : gs.go("connect") }, label || "How it works");
  };
  const gsSelectAll = (el) => {
    const r = document.createRange();
    r.selectNodeContents(el);
    const s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
  };
  const gsRefusedLine = (what) => "Copy didn’t work. Select the " + what + " and copy it yourself.";
  const GsCopyBox = ({ text, label, address, what }) => {
    const [done, setDone] = React$1.useState(false);
    const [refused, setRefused] = React$1.useState(false);
    React$1.useEffect(() => setRefused(false), [text]);
    const [more, setMore] = React$1.useState(false);
    const box = React$1.useRef(null);
    React$1.useLayoutEffect(() => {
      const el = box.current;
      if (!el) return void 0;
      const read = () => setMore(el.scrollWidth - el.clientWidth - el.scrollLeft > 2);
      read();
      el.addEventListener("scroll", read, { passive: true });
      const ro = window.ResizeObserver ? new ResizeObserver(read) : null;
      if (ro) ro.observe(el);
      return () => {
        el.removeEventListener("scroll", read);
        if (ro) ro.disconnect();
      };
    }, [text]);
    return /* @__PURE__ */ React$1.createElement("div", { className: "gs-copy" + (address ? " is-address" : "") }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-copy-field" + (more ? " has-more" : "") }, /* @__PURE__ */ React$1.createElement("div", { ref: box, className: "mcp-in gs-num-text gs-copy-addr", role: "textbox", "aria-readonly": "true", tabIndex: 0, "aria-label": label, onFocus: (e) => gsSelectAll(e.currentTarget), onClick: (e) => gsSelectAll(e.currentTarget) }, text)), /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", done, doneLabel: "Copied", onClick: () => {
      Promise.resolve(lbCopy([text])).then((ok) => {
        setRefused(!ok);
        setDone(!!ok);
        if (ok) setTimeout(() => setDone(false), 2400);
        else if (box.current) gsSelectAll(box.current);
      });
    } }, "Copy"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-copy-refused", role: "status" }, refused ? gsRefusedLine(what) : ""));
  };
  const gsReqEd = (gs, r) => r.page ? null : r.e || (r.kind === "game" && gs.view !== "out" ? edList(gs, r.gid)[0] : null);
  const gsReqDone = (gs, r) => {
    const e = gsReqEd(gs, r);
    return !!e && !gsStartsOver(e.gid) && !!e.status && e.status.kind !== "none" && e.status.kind !== "live";
  };
  const GsPlayDialog = () => {
    const gs = useGs();
    const last = React$1.useRef(null);
    if (gs.playing) last.current = gs.playing;
    const r = last.current;
    if (!r) return null;
    if (r.kind !== "games" && gsReqDone(gs, r)) return /* @__PURE__ */ React$1.createElement(DS.Popup, { open: !!gs.playing, onClose: gs.closePlay, title: gsPromptTitle(r) }, /* @__PURE__ */ React$1.createElement("p", null, GS_ONCE_LINE));
    return /* @__PURE__ */ React$1.createElement(DS.Popup, { open: !!gs.playing, onClose: gs.closePlay, title: "Start " + gsPromptTitle(r), actions: /* @__PURE__ */ React$1.createElement(GsCopyPrompt, { text: gsPromptText(r) }) }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement("p", { className: "hw-need gs-small" }, /* @__PURE__ */ React$1.createElement("b", null, "Add After Pixels to your AI app first."), " ", /* @__PURE__ */ React$1.createElement(GsHowLink, { label: "How to set up" })), /* @__PURE__ */ React$1.createElement(GsPrompt, { text: gsPromptText(r) }), gs.view === "out" && /* @__PURE__ */ React$1.createElement("p", { className: "gs-small" }, "You also need a free After Pixels account. ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => {
      gs.closePlay();
      gs.go("signup");
    } }, "Start free"))));
  };
  const GsCopyBubble = ({ children, wrap, edge }) => /* @__PURE__ */ React$1.createElement(DS.SpeechBubble, { wrap, copy: true, edge, onCopy: (t) => lbCopy([t]) }, children);
  const gsPermStep = (a) => "If " + (a.id === "other" ? "your AI" : a.name) + " asks before each move, you may be able to change that in its permissions.";
  const gsAppSteps = (a) => [
    a.id === "other" ? "In your AI app, find where you add a connector, plugin or MCP server." : /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Add a " + a.noun + " in " + a.name + ". Look for ", a.via && /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, a.via), ", then "), /* @__PURE__ */ React$1.createElement("b", null, a.look), "."),
    a.noName ? "Paste the address." : /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Paste the address and name it ", /* @__PURE__ */ React$1.createElement("b", null, "After Pixels"), "."),
    // The step before names it After Pixels, so the name isn't repeated; Gemini's step before has no name, so its step says it (the user, 2026-11-11).
    a.noName ? "Connect, then sign in to your After Pixels account." : "Connect, then sign in to your account.",
    gsPermStep(a)
  ];
  const GsSetup = () => {
    const gs = useGs();
    const asked = gs.route.app && gsApp(gs.route.app) && !gsApp(gs.route.app).sub ? gs.route.app : "chatgpt";
    const [tile, setTile] = React$1.useState(asked);
    const born = React$1.useRef(Date.now());
    const pick = (v) => {
      if (Date.now() - born.current > 500) setTile(v);
    };
    const [sub, setSub] = React$1.useState("grokbot");
    const t = gsApp(tile || "chatgpt");
    const a = gsApp(t.subs ? sub : t.id);
    const listing = a.listed ? GS_LISTING_CARD[a.id] : null;
    const copyLabel = "The address to paste";
    const ask = "Which app do you use?";
    const apps = GS_APPS.filter((x) => !x.sub).map((x) => ({ id: x.id, label: x.name, icon: /* @__PURE__ */ React$1.createElement(GsAiLogo, { ai: x.id, size: 32 }) }));
    return /* @__PURE__ */ React$1.createElement(DS.NotchPicker, { className: "gs-stack-md", label: ask, options: apps, row: { title: "Setup", sub: ask }, value: tile, onChange: pick, closable: true, panelProps: { className: "hw-pick", "aria-live": "polite" } }, /* @__PURE__ */ React$1.createElement(DS.Card, { className: "hw-pick-card" }, /* @__PURE__ */ React$1.createElement("div", { className: "hw-pick-head" }, listing ? /* @__PURE__ */ React$1.createElement("h3", { className: "mcp-t-card" }, "Available in ", a.name) : /* @__PURE__ */ React$1.createElement("h3", { className: "mcp-t-card" }, /* @__PURE__ */ React$1.createElement("span", { className: "hw-soft" }, "Add"), " After Pixels ", /* @__PURE__ */ React$1.createElement("span", { className: "hw-soft" }, "to"), " ", a.id === "other" ? "your AI app" : a.name), t.subs && /* @__PURE__ */ React$1.createElement("div", { className: "hw-seg", role: "group", "aria-label": "Which Grok" }, t.subs.map((id) => /* @__PURE__ */ React$1.createElement(DS.Button, { key: id, "aria-pressed": sub === id, variant: sub === id ? "main" : "secondary", onClick: () => setSub(id) }, GS_SUB_LABEL[id])))), listing ? /* @__PURE__ */ React$1.createElement("div", { className: "hw-pick-body" }, /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement("a", { className: "mcp-btn mcp-btn-main hw-add", href: listing.href, onClick: (e) => e.preventDefault() }, "Add to ", a.name)), /* @__PURE__ */ React$1.createElement(GsSteps, { items: [...listing.steps, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "In any chat, type ", /* @__PURE__ */ React$1.createElement("b", null, gsPromptText({ kind: "games" })), "."), gsPermStep(a)] }), listing.noHand ? /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-muted" }, "Don’t see it? Not every plan or country offers it yet.") : /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-muted" }, "Don’t see it? ", /* @__PURE__ */ React$1.createElement("button", { className: "gs-inlink", onClick: () => setTile("other") }, "Try adding it by hand"), ", if your plan allows.")) : /* @__PURE__ */ React$1.createElement("div", { className: "hw-pick-body" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm hw-pick-copy" }, /* @__PURE__ */ React$1.createElement("p", { className: "gs-label hw-eyebrow" }, copyLabel), /* @__PURE__ */ React$1.createElement(GsCopyBox, { text: GS.link, label: copyLabel, address: true, what: "address" })), /* @__PURE__ */ React$1.createElement(GsSteps, { items: gsAppSteps(a) }), /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-muted" }, "Don’t see ", a.look ? /* @__PURE__ */ React$1.createElement("b", null, a.look) : "this option", "? Not every plan or country offers it yet."))));
  };
  const GS_START_GAMES = ["word", "mystery", "delve", "salvage"];
  const GS_START_DELVE = {
    title: "Delve #40: The Orc Caves under Raven Hill",
    first: "Orcs from the caves under Raven Hill have burned the watchtower above Brackenford. At dawn they march on the village.",
    rest: "",
    heroes: [{ name: "Garrick", line: "Knight" }, { name: "Tamsin", line: "Ranger" }, { name: "Selwyn", line: "Wizard" }],
    more: [
      { from: "user", text: "Garrick" },
      { from: "ai", text: "You are Garrick, a knight, strong and tough and slow to fall." },
      { from: "user", text: "I cross slowly and test every plank" },
      { from: "ai", text: "The fourth plank snaps under your boot. You swing down hard against the rock and haul yourself back. Deep in the hill, the drums beat faster.", after: [{ type: "roll", label: "Dexterity", roll: 6, mod: 1, target: 12, result: "miss", outcome: "Failure · 4 damage" }, { type: "track", items: [{ label: "Garrick’s health", value: 19, max: 23, tone: "health" }] }] },
      { from: "user", text: "I haul myself along the ropes" },
      { from: "ai", text: "You grip the ropes and haul yourself across, hand over hand, to the far side.", after: [{ type: "roll", label: "Strength", roll: 15, mod: 3, target: 12, result: "hit", outcome: "Success" }] }
    ]
  };
  const gsStartTag = (g) => {
    const t = g.tags[0];
    return t === "FREE" ? /* @__PURE__ */ React$1.createElement(DS.Tag, { kind: "free" }, "Free") : /* @__PURE__ */ React$1.createElement(DS.Tag, { kind: "open", go: false }, t === "FIRST" ? "First " + g.ed[0] + " free" : "Pass");
  };
  const gsTyped = (say) => /* @__PURE__ */ React$1.createElement(GsCopyBubble, { wrap: true, edge: true }, say);
  const GsStartChat = ({ title, say, turns, caption, plain }) => /* @__PURE__ */ React$1.createElement("figure", { className: "mcp-chatfig hw-chatfig" }, /* @__PURE__ */ React$1.createElement("h3", { className: "mcp-t-card" }, title), /* @__PURE__ */ React$1.createElement(DS.ChatPicture, { start: "top", turns: [{ from: "user", text: plain ? say : gsTyped(say) }, ...turns], label: title + " " + say }), /* @__PURE__ */ React$1.createElement("figcaption", null, caption));
  const GsStart = () => {
    const gs = useGs();
    const d = GS_START_DELVE;
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement(DS.CardRow, { kind: "chat", title: "Start", className: "hw-start" }, /* @__PURE__ */ React$1.createElement(
      GsStartChat,
      {
        title: "In any chat, type",
        say: gsPromptText({ kind: "games" }),
        caption: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Your AI shows you the games, and you pick one to play. ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go("games") }, "See the games")),
        turns: [{ from: "ai", text: "Here are today’s games. Pick one, or type a game’s name.", after: [{ type: "menu", label: "Today’s games", items: GS_START_GAMES.map((gid) => {
          const g = GS_GAMES[gid];
          return { name: g.name, line: g.blurb, art: GS_ART[g.art].svg, meta: gsStartTag(g) };
        }) }] }]
      }
    ), /* @__PURE__ */ React$1.createElement(
      GsStartChat,
      {
        title: "To go straight to one, type",
        say: gsPromptText({ kind: "game", gid: "delve" }),
        caption: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Name a game, or a past edition, and your AI starts it. ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go(GS_GAMES.delve.route) }, "Go to Delve")),
        turns: [{ from: "ai", text: ["**" + d.title + "**", d.first + d.rest], after: [{ type: "entities", items: d.heroes, className: "hw-heroes" }] }, ...d.more]
      }
    ), /* @__PURE__ */ React$1.createElement(
      GsStartChat,
      {
        plain: true,
        title: "For a reminder or a hint, type",
        say: "Remind me how accusing works in Accuse",
        caption: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Ask your AI how a game works, or for a hint when you’re stuck. ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go(GS_GAMES.mystery.route) }, "Go to Accuse")),
        turns: [
          { from: "ai", text: "Every clue is already given, so you work it out from those. You get one accusation: who, with what and where. I’ll ask you to confirm it before it counts." },
          { from: "user", text: "I’m stuck" },
          { from: "ai", text: "I can ask the game for a hint, which shows on your shared result. Or we can talk it through, and you do the working out. Which would you like?" },
          { from: "user", text: "A hint, please" },
          { from: "ai", blocks: [{ type: "clues", groups: [{ kind: "Hint", facts: [{ text: "Madame Zara was not in the costume tent.", new: true }] }] }], text: "You have 1 hint left." }
        ]
      }
    )), /* @__PURE__ */ React$1.createElement("p", { className: "hw-chg" }, /* @__PURE__ */ React$1.createElement(GsAgainGlyph, null), /* @__PURE__ */ React$1.createElement("span", null, "Change games whenever you like. In a new chat, type ", /* @__PURE__ */ React$1.createElement("b", null, "Play After Pixels"), " again to pick up an unfinished game where you left off.")));
  };
  const GsAgainGlyph = () => /* @__PURE__ */ React$1.createElement("svg", { className: "mcp-ico hw-chg-ic", viewBox: "0 0 24 24", width: "20", height: "20", "aria-hidden": "true", focusable: "false", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "square", strokeLinejoin: "miter" }, /* @__PURE__ */ React$1.createElement("path", { d: "M19 12a7 7 0 1 1-2.1-5" }), /* @__PURE__ */ React$1.createElement("path", { d: "M17.5 3v4.2h-4.2" }));
  const GS_HW_PLAY = [
    ["Pick a game", "Choose from your AI’s list, or ask by name."],
    ["Play in the chat", "Tell your AI your move. The game plays it out."],
    ["Stop any time", "Your game saves as you go. Come back later and carry on."],
    ["Finish & share", "The game keeps your record. Share it, or pick another game."]
  ];
  const GS_TOP_ART = ["word", "escape", "delve", "casebook", "where", "barrow", "derelict", "hunter", "murder"];
  const GsBandCovers = () => /* @__PURE__ */ React$1.createElement("span", { className: "hw-band-covers", "aria-hidden": "true" }, [...GS_TOP_ART, ...GS_TOP_ART].map((a, i) => GS_ART[a] ? /* @__PURE__ */ React$1.createElement("span", { key: i, className: "hw-band-cover", dangerouslySetInnerHTML: { __html: GS_ART[a].svg } }) : null));
  const GsTop = () => /* @__PURE__ */ React$1.createElement("header", { className: "hw-top2" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1" }, "How it works"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-lead" }, "Add ", /* @__PURE__ */ React$1.createElement("b", null, "After Pixels"), " once to ChatGPT, Claude or another AI app. Then, in any chat, type"), /* @__PURE__ */ React$1.createElement("div", { className: "hw-band" }, /* @__PURE__ */ React$1.createElement("span", { className: "hw-band-games" }, /* @__PURE__ */ React$1.createElement(GsBandCovers, null), /* @__PURE__ */ React$1.createElement("span", { className: "hw-band-on" }, /* @__PURE__ */ React$1.createElement(GsCopyBubble, null, gsPromptText({ kind: "games" }))))), /* @__PURE__ */ React$1.createElement("p", { className: "hw-t-after" }, "Pick a game, and your AI plays it with you."));
  const GsConnect = () => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(GsTop, null), /* @__PURE__ */ React$1.createElement("section", { id: "hw-setup", className: "hw-sec" }, /* @__PURE__ */ React$1.createElement(GsSetup, null)), /* @__PURE__ */ React$1.createElement("section", { id: "hw-start", className: "hw-sec gs-stack-md" }, /* @__PURE__ */ React$1.createElement(GsStart, null)), /* @__PURE__ */ React$1.createElement("section", { id: "hw-playing", className: "hw-sec gs-stack-md" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-sec", tabIndex: -1 }, "Playing"), /* @__PURE__ */ React$1.createElement(DS.StepCards, null, GS_HW_PLAY.map(([title, line], i) => /* @__PURE__ */ React$1.createElement(DS.StepCard, { key: title, art: /* @__PURE__ */ React$1.createElement("img", { src: "assets/how-it-works/step-" + (i + 1) + ".svg", alt: "" }), title, line }))), /* @__PURE__ */ React$1.createElement("p", { className: "hw-more" }, "Fresh games daily and weekly, and every past edition is there to play. Some games are free, and others give you their first edition free. Everything else comes with ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go("pass") }, "the Pass"), ".")), /* @__PURE__ */ React$1.createElement("section", { className: "hw-sec gs-stack-md", "aria-labelledby": "hw-who" }, /* @__PURE__ */ React$1.createElement("h2", { id: "hw-who", className: "mcp-t-sec" }, "Who does what"), /* @__PURE__ */ React$1.createElement(DS.Card, { className: "hw-who" }, /* @__PURE__ */ React$1.createElement("div", { className: "hw-who-row" }, /* @__PURE__ */ React$1.createElement("h3", { className: "mcp-t-card" }, "Your AI"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, "Your AI does the talking, and the game relies on it to pass each move on accurately. If your AI app lets you choose a model, a mid-range one does that reliably. The lightest may lose track of the game, and the top ones aren’t needed.")), /* @__PURE__ */ React$1.createElement("div", { className: "hw-who-row" }, /* @__PURE__ */ React$1.createElement("h3", { className: "mcp-t-card" }, "The game engine"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, "The game sets the rules, throws the dice and keeps your record. If your AI ever says otherwise, the game’s record is the one that counts."))), /* @__PURE__ */ React$1.createElement("p", { className: "gs-small" }, "Your AI never asks you to pay. Playing uses your own AI plan and counts towards its usage limits. We never charge for that usage.")), /* @__PURE__ */ React$1.createElement("div", { className: "gs-band" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-grid2" }, /* @__PURE__ */ React$1.createElement("section", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, "Disconnecting"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, "To disconnect, remove ", /* @__PURE__ */ React$1.createElement("b", null, "After Pixels"), " where you added it. Your results and history stay in your account.")), /* @__PURE__ */ React$1.createElement("section", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, "Help"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, "Stuck? Write to ", /* @__PURE__ */ React$1.createElement("a", { href: "mailto:" + GS_SUPPORT }, GS_SUPPORT), " and tell us which app you use.")))));
  };
  const GS_TAKEN = "That username is taken.";
  const gsUsernameRules = (current) => {
    const t = (v) => v.trim();
    return [
      ["name", (v) => t(v).length >= 3 && t(v).length <= 16, "Use 3 to 16 characters."],
      ["name", (v) => /^[A-Za-z0-9_]*$/.test(t(v)), "Use letters, numbers and underscores only."],
      ["name", (v) => /^[A-Za-z]/.test(t(v)), "Start with a letter."],
      ["name", (v) => t(v) === current || t(v).toLowerCase() !== "taken", GS_TAKEN],
      // The current name, unchanged, answered as the email card answers its own case.
      ...current ? [["name", (v) => t(v) !== current, "That’s already your username. Enter a different one."]] : []
    ];
  };
  const gsUsernameNext = (u) => lbDate(gsAddDays(new Date(u.since || GS_DAY0.getTime()), 30));
  const GS_USERNAME_HINT = "Use 3 to 16 letters, numbers or underscores, starting with a letter. You can change it once every 30 days.";
  const GsUsernameField = ({ form, aside, autoFocus, label = "Username", placeholder, hint }) => {
    const b = form.bind("name");
    return aside ? /* @__PURE__ */ React$1.createElement(GsLabelled, { label, aside }, /* @__PURE__ */ React$1.createElement(DS.TextField, { "aria-label": label, placeholder, hint, autoComplete: "username", autoCapitalize: "none", spellCheck: false, autoFocus, ...b })) : /* @__PURE__ */ React$1.createElement(DS.TextField, { label, placeholder, hint, autoComplete: "username", autoCapitalize: "none", spellCheck: false, autoFocus, ...b });
  };
  const GsUsername = () => {
    const gs = useGs();
    const { next, provider, preset } = gs.route;
    const form = useGsForm({ name: preset === "taken" ? "taken" : "" }, gsUsernameRules(null), (f) => gs.accountMade(f.name.trim(), provider || "google", next), { tried: preset === "taken" });
    return /* @__PURE__ */ React$1.createElement(GsAuthFrame, { title: "Your username", onBack: () => gs.go("signup", { next }) }, /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: form.submit, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(GsUsernameField, { form, autoFocus: true, hint: GS_USERNAME_HINT }), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", block: true, loading: form.busy }, "Continue")));
  };
  const GsUsernameForm = ({ current }) => {
    const gs = useGs();
    const form = useGsForm({ name: "" }, gsUsernameRules(current), (f) => {
      const n = f.name.trim();
      if (n !== current) gs.setUser({ username: n, locked: true, since: GS_DAY0.getTime() });
    });
    return /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: form.submit, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(GsUsernameField, { form, label: "New username", placeholder: "Enter a new username" }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-card-acts" }, /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", loading: form.busy }, "Update username")));
  };
  const GsUsernameCard = () => {
    const gs = useGs();
    const u = gs.user;
    return /* @__PURE__ */ React$1.createElement(DS.Card, { style: { gap: 16, justifyItems: "stretch", alignContent: "start" } }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, "Username"), /* @__PURE__ */ React$1.createElement("p", null, /* @__PURE__ */ React$1.createElement("b", null, u.username), " is your username.", u.locked ? "" : " You can change it once every 30 days."), u.locked ? /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, "You can change it again on " + gsUsernameNext(u) + ".") : /* @__PURE__ */ React$1.createElement(GsUsernameForm, { current: u.username }));
  };
  const GS_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const GsAuthFrame = ({ title, subtitle, onBack, children, foot }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-auth" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-auth-bar" }, onBack ? /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-iconbtn", "aria-label": "Back", onClick: onBack }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "back" })) : /* @__PURE__ */ React$1.createElement("span", { className: "gs-iconbtn-space" }), /* @__PURE__ */ React$1.createElement("span", { className: "gs-iconbtn-space" })), /* @__PURE__ */ React$1.createElement("main", { className: "gs-auth-col" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-auth-head" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-auth-h1" }, /* @__PURE__ */ React$1.createElement(GsMark, { size: 28 }), /* @__PURE__ */ React$1.createElement("span", null, title)), subtitle && /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, subtitle)), children, /* @__PURE__ */ React$1.createElement("div", { className: "gs-auth-foot" }, foot || /* @__PURE__ */ React$1.createElement(GsConsent, { lead: "Your use of After Pixels is covered by our" }))));
  const GsConsent = ({ lead }) => {
    const gs = useGs();
    const l = (doc, t) => /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: (e) => {
      e.preventDefault();
      gs.go("legal", { doc });
    } }, t);
    return /* @__PURE__ */ React$1.createElement("p", { className: "gs-small" }, lead, " ", l("terms", "Terms"), ", ", l("privacy", "Privacy"), " and ", l("refunds", "Refund Policy"), ".");
  };
  const GsXLine = ({ children, center }) => /* @__PURE__ */ React$1.createElement("p", { className: "gs-xline" + (center ? " is-center" : ""), role: "alert" }, /* @__PURE__ */ React$1.createElement(GsGlyph, { name: "x", size: 18, style: { color: "var(--error)" } }), /* @__PURE__ */ React$1.createElement("span", null, children));
  const GsProviders = ({ onProvider, onEmail, failed }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", block: true, onClick: () => onProvider("Google") }, /* @__PURE__ */ React$1.createElement(GsGlyph, { name: "google" }), "Continue with Google"), /* @__PURE__ */ React$1.createElement(DS.Button, { id: "gs-apple-btn", variant: "secondary", block: true, className: "gs-btn-apple", onClick: () => onProvider("Apple") }, /* @__PURE__ */ React$1.createElement(GsGlyph, { name: "apple" }), "Continue with Apple"), /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", block: true, className: "gs-btn-email", onClick: onEmail }, /* @__PURE__ */ React$1.createElement(GsGlyph, { name: "mail" }), "Continue with email"), failed && /* @__PURE__ */ React$1.createElement(GsXLine, { center: true }, "Couldn’t continue with ", failed, ". Try again."));
  const gsCheck = (rules, f) => {
    const out = {};
    rules.forEach(([k, ok, msg]) => {
      if (!out[k] && !ok(f[k] || "", f)) out[k] = msg;
    });
    return out;
  };
  const useGsForm = (initial, rules, onValid, opts) => {
    const [f, setF] = React$1.useState(initial);
    const [tried, setTried] = React$1.useState(!!(opts && opts.tried));
    const refs = React$1.useRef({});
    const [busy, run] = useGsBusy();
    const errs = tried ? gsCheck(rules, f) : {};
    const bind = (k) => ({
      value: f[k],
      error: errs[k],
      inputRef: (el) => {
        refs.current[k] = el;
      },
      onChange: (e) => setF((s) => ({ ...s, [k]: e.target.value }))
    });
    const submit = (e) => {
      e && e.preventDefault();
      if (busy) return;
      setTried(true);
      const er = gsCheck(rules, f);
      const bad = rules.map((r) => r[0]).find((k) => er[k]);
      if (bad) {
        setTimeout(() => refs.current[bad] && refs.current[bad].focus(), 0);
        return;
      }
      if (opts && opts.instant) onValid(f);
      else run(() => onValid(f));
    };
    const clear = () => {
      setF(initial);
      setTried(false);
    };
    const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
    const focus = (k) => setTimeout(() => refs.current[k] && refs.current[k].focus(), 0);
    return { f, bind, submit, busy, reset: () => setTried(false), clear, set, focus };
  };
  const useGsStep = () => {
    const [step, setStepState] = React$1.useState(() => window.history.state && window.history.state.gsStep || 1);
    React$1.useEffect(() => {
      const onPop = (e) => setStepState(e.state && e.state.gsStep || 1);
      window.addEventListener("popstate", onPop);
      return () => window.removeEventListener("popstate", onPop);
    }, []);
    const toEmail = () => {
      try {
        window.history.pushState({ ...window.history.state || {}, gsStep: 2 }, "");
      } catch (e) {
      }
      setStepState(2);
    };
    const back = () => {
      if (window.history.state && window.history.state.gsStep === 2) window.history.back();
      else setStepState(1);
    };
    return [step, toEmail, back];
  };
  const gsProviderTrip = (gs, provider, setFailed, onOk) => {
    setFailed(null);
    if (gs.review.providerFail) {
      setFailed(provider);
      return;
    }
    if (gs.review.sheet === "cancelled") return;
    onOk();
  };
  const gsSignupRules = () => [
    ["first", (v) => v.trim().length > 0, "Enter your first name."],
    ["last", (v) => v.trim().length > 0, "Enter your last name."],
    ["email", (v) => GS_EMAIL_RE.test(v.trim()), "Enter a valid email address."],
    ...gsUsernameRules(null),
    ["pw", (v) => v.length >= 8, "Use at least 8 characters."]
  ];
  const GsSignUp = () => {
    const gs = useGs();
    const next = gs.route.next;
    const [step, toEmail, back] = useGsStep();
    const [failed, setFailed] = React$1.useState(null);
    const d = gs.route.draft || {};
    const form = useGsForm({ first: d.first || "", last: d.last || "", email: d.email || "", name: d.name || "", pw: "" }, gsSignupRules(), (f) => {
      gs.setUser({ email: f.email.trim() });
      gs.keep({ draft: { first: f.first.trim(), last: f.last.trim(), email: f.email.trim(), name: f.name.trim() } });
      gs.go("verify", { ctx: "signup", email: f.email.trim(), username: f.name.trim(), first: f.first.trim(), last: f.last.trim(), next });
    });
    const foot = /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement(GsConsent, { lead: "By creating an account you accept our" }), step === 1 && /* @__PURE__ */ React$1.createElement("p", null, "Already have an account? ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go("signin", next === "checkout" ? { next: "subscribe" } : void 0) }, "Sign in"), " or ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go("home") }, "learn more")));
    if (step === 1) return /* @__PURE__ */ React$1.createElement(GsAuthFrame, { title: "Create your account", subtitle: "One account for every game you play.", foot }, /* @__PURE__ */ React$1.createElement(
      GsProviders,
      {
        failed,
        onProvider: (p) => gsProviderTrip(gs, p, setFailed, () => gs.go("returning", { mode: "signup", provider: p.toLowerCase(), next })),
        onEmail: () => {
          setFailed(null);
          toEmail();
        }
      }
    ));
    return /* @__PURE__ */ React$1.createElement(GsAuthFrame, { title: "Create your account", onBack: () => {
      form.reset();
      back();
    }, foot }, /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: form.submit, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "First name", autoComplete: "given-name", autoFocus: true, ...form.bind("first") }), /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "Last name", autoComplete: "family-name", ...form.bind("last") }), /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com", ...form.bind("email") }), /* @__PURE__ */ React$1.createElement(GsUsernameField, { form, hint: GS_USERNAME_HINT }), /* @__PURE__ */ React$1.createElement(GsLabelled, { label: "Password", aside: "At least 8 characters" }, /* @__PURE__ */ React$1.createElement(DS.TextField, { type: "password", autoComplete: "new-password", "aria-label": "Password", ...form.bind("pw") })), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", block: true, loading: form.busy }, "Create account")));
  };
  const GsLabelled = ({ label, aside, children }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-label-row" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-field-label", "aria-hidden": "true" }, label), /* @__PURE__ */ React$1.createElement("span", { className: "gs-small" }, aside)), children);
  const GsCodeField = ({ value, onChange, error, inputRef }) => /* @__PURE__ */ React$1.createElement(
    DS.TextField,
    {
      "aria-label": "6-digit code",
      inputMode: "numeric",
      maxLength: 6,
      placeholder: "000000",
      autoComplete: "one-time-code",
      autoFocus: true,
      className: "gs-code",
      value,
      error,
      inputRef,
      onChange: (e) => onChange(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))
    }
  );
  const GsVerify = () => {
    const gs = useGs();
    const { ctx, provider } = gs.route;
    const device = ctx !== "signup";
    const email = gs.route.email || gs.user.email;
    const preset = gs.route.preset;
    const [code, setCode] = React$1.useState(preset === "expired" ? "000000" : preset === "wrong" ? "111111" : "");
    const [err, setErr] = React$1.useState(preset || null);
    const [resent, setResent] = React$1.useState(false);
    const ref = React$1.useRef(null);
    const [busy, run] = useGsBusy();
    const [sending, runSend] = useGsBusy();
    React$1.useEffect(() => {
      if (!resent) return void 0;
      const t = setTimeout(() => setResent(false), 2600);
      return () => clearTimeout(t);
    }, [resent]);
    const refocus = () => setTimeout(() => ref.current && ref.current.focus(), 0);
    const submit = (e) => {
      e.preventDefault();
      if (busy) return;
      if (code.length < 6) {
        setErr("wrong");
        refocus();
        return;
      }
      run(() => {
        if (code === "000000") setErr("expired");
        else if (code === "111111") setErr("wrong");
        else {
          setErr(null);
          if (ctx === "device") gs.signedIn(provider || "email", gs.route.next);
          else gs.accountMade(gs.route.username, "email", gs.route.next, { first: gs.route.first, last: gs.route.last });
          return;
        }
        refocus();
      });
    };
    const resend = () => runSend(() => {
      setResent(true);
      setErr(null);
      setCode("");
      refocus();
    });
    return /* @__PURE__ */ React$1.createElement(
      GsAuthFrame,
      {
        title: device ? "Verify this device" : "Verify your email",
        subtitle: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Enter the 6-digit code sent to ", /* @__PURE__ */ React$1.createElement("b", null, email), "."),
        onBack: () => ctx === "device" ? gs.go("signin", gs.route.next ? { next: gs.route.next } : void 0) : gs.route.prev && gs.route.prev.name === "signup" ? gs.back() : gs.go("signup", { next: gs.route.next })
      },
      /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: submit, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(
        GsCodeField,
        {
          value: code,
          error: err === "wrong" ? "That code’s not right. Check and re-enter." : null,
          inputRef: (el) => {
            ref.current = el;
          },
          onChange: (v) => {
            setCode(v);
            setErr(null);
          }
        }
      ), err === "expired" && /* @__PURE__ */ React$1.createElement(GsXLine, null, "That code’s expired. Request a fresh one."), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", block: true, loading: busy }, "Verify"), /* @__PURE__ */ React$1.createElement("div", { className: "gs-center gs-link-slot" }, resent ? /* @__PURE__ */ React$1.createElement("span", { className: "gs-ico-row", role: "status" }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "check" }), "A fresh code is on its way.") : /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: resend, "aria-busy": sending || void 0 }, sending && /* @__PURE__ */ React$1.createElement(GsInkSpin, null), "Resend code")))
    );
  };
  const GsReturning = () => {
    const gs = useGs();
    const { mode, next, provider } = gs.route;
    return /* @__PURE__ */ React$1.createElement(
      GsFullLoader,
      {
        label: "Completing sign-in",
        ms: 1500,
        onDone: () => mode === "signup" ? gs.go("username", { next, provider }) : gs.review.device === "new" ? gs.go("verify", { ctx: "device", provider, next }) : gs.signedIn(provider, next)
      }
    );
  };
  const GS_SIGNIN_RULES = [
    ["email", (v) => GS_EMAIL_RE.test(v.trim()), "Enter a valid email address."],
    ["pw", (v) => v.length > 0, "Enter your password."]
  ];
  const GsSignIn = () => {
    const gs = useGs();
    const [step, toEmail, back] = useGsStep();
    const [failed, setFailed] = React$1.useState(null);
    const next = gs.route.next;
    const form = useGsForm({ email: "", pw: "" }, GS_SIGNIN_RULES, (f) => gs.review.device === "new" ? gs.go("verify", { ctx: "device", email: f.email.trim(), next }) : gs.signedIn("email", next));
    const onProvider = (p) => gsProviderTrip(gs, p, setFailed, () => gs.go("returning", { mode: "signin", provider: p.toLowerCase(), next }));
    const consent = /* @__PURE__ */ React$1.createElement(GsConsent, { lead: "Your use of After Pixels is covered by our" });
    const subtitle = "Pick up where you left off.";
    if (step === 1) return /* @__PURE__ */ React$1.createElement(GsAuthFrame, { title: "Sign in", subtitle, foot: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, consent, /* @__PURE__ */ React$1.createElement("p", null, "New here? ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go("signup", next === "subscribe" ? { next: "checkout" } : void 0) }, "Create an account"), " or ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go("home") }, "learn more"))) }, /* @__PURE__ */ React$1.createElement(GsProviders, { failed, onProvider, onEmail: () => {
      setFailed(null);
      toEmail();
    } }));
    return /* @__PURE__ */ React$1.createElement(GsAuthFrame, { title: "Sign in", onBack: () => {
      form.reset();
      back();
    }, foot: consent }, /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: form.submit, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com", autoFocus: true, ...form.bind("email") }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "Password", type: "password", autoComplete: "current-password", placeholder: "••••••••", ...form.bind("pw") }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-act gs-act-end" }, /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => gs.go("recover") }, "Forgot password?"))), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", block: true, loading: form.busy }, "Sign in")));
  };
  const GS_NEWPW_RULES = [
    ["pw", (v) => v.length >= 8, "Use at least 8 characters."],
    ["pw2", (v, f) => v === f.pw, "Passwords don’t match. Re-enter to confirm."]
  ];
  const GsRecover = () => {
    const gs = useGs();
    const [step, setStep] = React$1.useState(gs.route.step || "email");
    const [email, setEmail] = React$1.useState(gs.route.email || "");
    const [code, setCode] = React$1.useState("");
    const [codeErr, setCodeErr] = React$1.useState(false);
    const codeRef = React$1.useRef(null);
    const [codeBusy, runCode] = useGsBusy();
    const [resent, setResent] = React$1.useState(false);
    const [sending, runSend] = useGsBusy();
    React$1.useEffect(() => {
      if (!resent) return void 0;
      const t = setTimeout(() => setResent(false), 2600);
      return () => clearTimeout(t);
    }, [resent]);
    const resend = () => runSend(() => {
      setResent(true);
      setCodeErr(false);
      setCode("");
      setTimeout(() => codeRef.current && codeRef.current.focus(), 0);
    });
    const emailForm = useGsForm({ email: "" }, [["email", (v) => GS_EMAIL_RE.test(v.trim()), "Enter a valid email address."]], (f) => {
      setEmail(f.email.trim());
      setStep("sent");
    });
    const pwForm = useGsForm({ pw: "", pw2: "" }, GS_NEWPW_RULES, () => gs.signedIn("email"));
    if (step === "email") return /* @__PURE__ */ React$1.createElement(GsAuthFrame, { title: "Reset your password", subtitle: "Enter your email and we’ll send a code.", onBack: () => gs.go("signin") }, /* @__PURE__ */ React$1.createElement("form", { noValidate: true, className: "gs-stack-md", onSubmit: emailForm.submit }, /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "Email", type: "email", placeholder: "you@example.com", autoFocus: true, ...emailForm.bind("email") }), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", block: true, loading: emailForm.busy }, "Send code")));
    if (step === "sent") return /* @__PURE__ */ React$1.createElement(GsAuthFrame, { title: "Check your email", subtitle: "If an account exists for that email, a code is on its way.", onBack: () => setStep("email") }, /* @__PURE__ */ React$1.createElement(DS.Button, { block: true, onClick: () => setStep("code") }, "Enter code"), /* @__PURE__ */ React$1.createElement("div", { className: "gs-center" }, /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => setStep("email") }, "Use a different email")));
    if (step === "code") return /* @__PURE__ */ React$1.createElement(GsAuthFrame, { title: "Enter your code", subtitle: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Enter the 6-digit code sent to ", /* @__PURE__ */ React$1.createElement("b", null, email), "."), onBack: () => setStep("sent") }, /* @__PURE__ */ React$1.createElement("form", { noValidate: true, className: "gs-stack-md", onSubmit: (e) => {
      e.preventDefault();
      if (codeBusy) return;
      const wrong = () => {
        setCodeErr(true);
        setTimeout(() => codeRef.current && codeRef.current.focus(), 0);
      };
      if (code.length < 6) {
        wrong();
        return;
      }
      runCode(() => code === "111111" ? wrong() : setStep("new"));
    } }, /* @__PURE__ */ React$1.createElement(
      GsCodeField,
      {
        value: code,
        error: codeErr ? "That code’s not right. Check and re-enter." : null,
        inputRef: (el) => {
          codeRef.current = el;
        },
        onChange: (v) => {
          setCode(v);
          setCodeErr(false);
        }
      }
    ), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", block: true, loading: codeBusy }, "Verify"), /* @__PURE__ */ React$1.createElement("div", { className: "gs-center gs-link-slot" }, resent ? /* @__PURE__ */ React$1.createElement("span", { className: "gs-ico-row", role: "status" }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "check" }), "A fresh code is on its way.") : /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: resend, "aria-busy": sending || void 0 }, sending && /* @__PURE__ */ React$1.createElement(GsInkSpin, null), "Resend code"))));
    return /* @__PURE__ */ React$1.createElement(GsAuthFrame, { title: "Set a new password", subtitle: "Choose a password you haven’t used here before." }, /* @__PURE__ */ React$1.createElement("form", { noValidate: true, className: "gs-stack-md", onSubmit: pwForm.submit }, /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "New password", type: "password", autoComplete: "new-password", placeholder: "At least 8 characters", autoFocus: true, ...pwForm.bind("pw") }), /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "Confirm new password", type: "password", autoComplete: "new-password", placeholder: "Re-enter password", ...pwForm.bind("pw2") }), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", block: true, loading: pwForm.busy }, "Update password")));
  };
  const GS_NB = " ";
  const GS_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const GS_DAY0 = new Date(2026, 9, 6);
  const gsAddDays = (d, n) => {
    const x = new Date(d);
    x.setDate(x.getDate() + n);
    return x;
  };
  const gsAddMonths = (d, n) => {
    const x = new Date(d);
    x.setMonth(x.getMonth() + n);
    return x;
  };
  const gsLong = (d) => [d.getDate(), GS_MONTHS[d.getMonth()], d.getFullYear()].join(GS_NB);
  const gsShort = (d) => d.getDate() + GS_NB + GS_MONTHS[d.getMonth()].slice(0, 3);
  const gsNb = (s) => s.replace(/ /g, GS_NB);
  const GS_CUR = {
    GBP: { name: "£ UK", sym: "£", month: "3", year: "30", yearMonth: "2.50" },
    USD: { name: "$ US", sym: "$", month: "4", year: "40", yearMonth: "3.33" },
    "USD-INTL": { name: "US$ elsewhere", sym: "$", label: "US", month: "4", year: "40", yearMonth: "3.33" }
  };
  const gsCurFromUrl = (new URLSearchParams(window.location.search).get("cur") || "GBP").toUpperCase();
  const GS_CUR_SEED = GS_CUR[gsCurFromUrl] ? gsCurFromUrl : "GBP";
  const gsMoney = (cur, amount, tail = "") => {
    const c = GS_CUR[cur];
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, c.label && /* @__PURE__ */ React$1.createElement("span", { className: "gs-cur-label" }, c.label), c.sym + amount + gsNb(tail));
  };
  const gsPlan = (cur, name, field, months, tail) => ({
    name,
    months,
    price: gsMoney(cur, GS_CUR[cur][field], " a " + tail),
    per: gsMoney(cur, GS_CUR[cur][field], " / " + tail),
    due: gsMoney(cur, GS_CUR[cur][field] + ".00")
  });
  const gsPlans = (cur) => ({ monthly: gsPlan(cur, "Monthly", "month", 1, "month"), yearly: gsPlan(cur, "Yearly", "year", 12, "year") });
  const gsYearMonth = (cur) => gsMoney(cur, GS_CUR[cur].yearMonth, " a month");
  const gsOther = (plan) => plan === "yearly" ? "monthly" : "yearly";
  const gsSubDate = (sub) => {
    if (sub.renew) return new Date(sub.renew);
    return sub.plan === "yearly" ? new Date(2027, 8, 18) : new Date(2026, 9, 18);
  };
  const GS_SUB_HOLDS = ["active", "failed", "ending"];
  const GsRows = ({ rows }) => /* @__PURE__ */ React$1.createElement("dl", { className: "gs-rows-dl" }, rows.map(([k, v], i) => /* @__PURE__ */ React$1.createElement("div", { key: i, className: "gs-row-kv" }, /* @__PURE__ */ React$1.createElement("dt", { className: "gs-muted" }, k), /* @__PURE__ */ React$1.createElement("dd", { className: "gs-num-text" }, v))));
  const GsActs = ({ children }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-acts" }, children);
  const GsPopTitle = ({ children }) => /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, children);
  const GsKeepLock = ({ lead }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("p", null, lead), /* @__PURE__ */ React$1.createElement("p", null, /* @__PURE__ */ React$1.createElement("b", null, "You keep"), " your results, your history and the achievements you earned."), /* @__PURE__ */ React$1.createElement("p", null, /* @__PURE__ */ React$1.createElement("b", null, "What freezes:"), " your streaks, and progress toward achievements you haven’t earned yet."));
  const gsPassFails = (gs) => !!(gs.review && gs.review.passFail);
  const GsPassCard = () => {
    const gs = useGs();
    const plans = gsPlans(gs.review.cur);
    const { sub } = gs;
    const [sheet, setSheet] = React$1.useState(gs.route.sheet || null);
    const [busy, run] = useGsBusy();
    const [failed, setFailed] = React$1.useState(null);
    const want = React$1.useRef(null);
    React$1.useEffect(() => {
      const k = want.current;
      if (!k) return;
      want.current = null;
      const el = document.querySelector('[data-gs-focus="' + k + '"]');
      if (el) el.focus({ preventScroll: true });
    });
    const done = (k, msg) => {
      want.current = k;
      gsAnnounce(msg);
    };
    const date = gsLong(gsSubDate(sub));
    const plan = plans[sub.plan];
    const other = gsOther(sub.plan);
    const card = { gap: 16, justifyItems: "stretch", alignContent: "start" };
    const update = /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: () => gs.go("update-card") }, /* @__PURE__ */ React$1.createElement(GsGlyph, { name: "card" }), "Update payment card");
    if (!GS_SUB_HOLDS.includes(sub.status)) return /* @__PURE__ */ React$1.createElement(DS.Card, { style: card }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, "Pass"), sub.hadPass ? /* @__PURE__ */ React$1.createElement(GsKeepLock, { lead: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Your Pass ended on ", gsLong(gsEndedOn(gs)), ".") }) : /* @__PURE__ */ React$1.createElement("p", null, "You have a free account. Free play needs no card, and your results and history are kept. Everything else comes with the Pass."), /* @__PURE__ */ React$1.createElement("div", { className: "gs-card-acts" }, /* @__PURE__ */ React$1.createElement(DS.Button, { "data-gs-focus": "getpass", variant: "secondary", onClick: () => gs.go("pass") }, sub.hadPass ? "Get the Pass again" : "Get the Pass")));
    const marker = sub.status === "failed" ? /* @__PURE__ */ React$1.createElement("span", { className: "gs-marker is-bad" }, "Payment failed") : sub.status === "ending" ? /* @__PURE__ */ React$1.createElement("span", { className: "gs-marker" }, "Ending") : /* @__PURE__ */ React$1.createElement("span", { className: "gs-marker" }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "check" }), "Active");
    let rows = [["Plan", /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, plan.name, " · ", plan.price)]];
    let body = null;
    if (sub.status === "active") {
      rows.push(["Next renewal", date]);
      if (sub.pending) rows.push(["From " + date, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, plans[sub.pending].name, " · ", plans[sub.pending].price)]);
      body = /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-pair-even" }, update, sub.pending ? /* @__PURE__ */ React$1.createElement(DS.Button, { "data-gs-focus": "keep", variant: "secondary", loading: busy, onClick: () => {
        setFailed(null);
        run(() => {
          if (gsPassFails(gs)) {
            setFailed("keep");
            return;
          }
          done("switch", "Your switch is undone. You stay on " + plan.name.toLowerCase() + ".");
          gs.setSub({ pending: null });
        });
      } }, "Keep ", plan.name.toLowerCase()) : /* @__PURE__ */ React$1.createElement(DS.Button, { "data-gs-focus": "switch", variant: "secondary", onClick: () => setSheet("switch") }, "Switch to ", other)), failed === "keep" && sub.pending && /* @__PURE__ */ React$1.createElement(GsXLine, null, "Your switch to ", sub.pending, " is still set. Try again."));
    } else if (sub.status === "failed") {
      if (sub.pending) rows.push(["From " + date, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, plans[sub.pending].name, " · ", plans[sub.pending].price)]);
      body = /* @__PURE__ */ React$1.createElement("div", { className: "gs-line-act" }, /* @__PURE__ */ React$1.createElement("p", null, "Update the card within 30 days to keep your Pass."), update);
    } else {
      rows.push(["Ends on", date]);
      body = /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(GsKeepLock, { lead: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Your Pass ends on that date. You can resume any time before then.") }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-pair-even" }, update, /* @__PURE__ */ React$1.createElement(DS.Button, { "data-gs-focus": "resume", variant: "secondary", loading: busy, onClick: () => {
        setFailed(null);
        run(() => {
          if (gsPassFails(gs)) {
            setFailed("resume");
            return;
          }
          done("cancel", "Your subscription is resumed.");
          gs.setSub({ status: "active" });
        });
      } }, "Resume subscription")), failed === "resume" && /* @__PURE__ */ React$1.createElement(GsXLine, null, "Your subscription wasn’t resumed. Try again."));
    }
    return /* @__PURE__ */ React$1.createElement(DS.Card, { style: card }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-title-row" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, "Pass"), marker), /* @__PURE__ */ React$1.createElement(GsRows, { rows }), body, /* @__PURE__ */ React$1.createElement("div", { className: "gs-card-foot gs-small" }, /* @__PURE__ */ React$1.createElement("span", null, "Billed to ", gs.user.email), /* @__PURE__ */ React$1.createElement("span", null, "Card ending 4242")), sub.status !== "ending" && /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("div", { className: "gs-rule" }), /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement(DS.TextLink, { "data-gs-focus": "cancel", danger: true, onClick: () => setSheet("cancel") }, "Cancel subscription"))), /* @__PURE__ */ React$1.createElement(GsSwitchSheet, { open: sheet === "switch", onClose: () => setSheet(null), onDone: done }), /* @__PURE__ */ React$1.createElement(GsCancelSheet, { open: sheet === "cancel", onClose: () => setSheet(null), onDone: done }));
  };
  const GsBeforeAfter = ({ now, then }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-ba" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-ba-side" }, now.map((l, i) => /* @__PURE__ */ React$1.createElement("span", { key: i, className: i === 0 ? "gs-small" : i === 1 ? "gs-strong" : "gs-num-text" }, l))), /* @__PURE__ */ React$1.createElement(GsGlyph, { name: "arrow" }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-ba-side is-hi" }, then.map((l, i) => /* @__PURE__ */ React$1.createElement("span", { key: i, className: i === 0 ? "gs-small" : i === 1 ? "gs-strong" : "gs-num-text" }, l))));
  const GsSwitchSheet = ({ open, onClose, onDone }) => {
    const gs = useGs();
    const plans = gsPlans(gs.review.cur);
    const { sub } = gs;
    const to = gsOther(sub.plan);
    const last = React$1.useRef(null);
    if (open) last.current = { from: sub.plan, to, date: gsShort(gsSubDate(sub)), long: gsLong(gsSubDate(sub)) };
    const p = last.current || { from: sub.plan, to, date: "", long: "" };
    const [busy, run, cancel] = useGsBusy();
    const [failed, setFailed] = React$1.useState(false);
    React$1.useEffect(() => {
      if (open) setFailed(false);
    }, [open]);
    const close = () => {
      cancel();
      onClose();
    };
    const go = () => {
      setFailed(false);
      run(() => {
        if (gsPassFails(gs)) {
          setFailed(true);
          return;
        }
        onDone && onDone("keep", "You switch to " + p.to + " from " + p.long + ".");
        gs.setSub({ pending: p.to });
        onClose();
      });
    };
    return /* @__PURE__ */ React$1.createElement(DS.Popup, { open, onClose: close, posture: "window", label: "Switch to " + p.to + "?" }, /* @__PURE__ */ React$1.createElement(GsPopTitle, null, "Switch to ", p.to, "?"), /* @__PURE__ */ React$1.createElement(GsBeforeAfter, { now: ["Now", plans[p.from].name, plans[p.from].price], then: ["From " + p.date, plans[p.to].name, plans[p.to].price] }), /* @__PURE__ */ React$1.createElement("p", null, "Nothing is paid now."), failed && /* @__PURE__ */ React$1.createElement(GsXLine, null, "Your plan wasn’t switched. Try again."), /* @__PURE__ */ React$1.createElement(GsActs, null, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: close }, "Cancel"), /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: go, loading: busy }, "Switch to ", p.to)));
  };
  const GsCancelSheet = ({ open, onClose, onDone }) => {
    const gs = useGs();
    const plans = gsPlans(gs.review.cur);
    const { sub } = gs;
    const last = React$1.useRef(null);
    if (open) last.current = { failed: sub.status === "failed", plan: sub.plan, date: gsShort(gsSubDate(sub)), long: gsLong(gsSubDate(sub)) };
    const p = last.current || { failed: false, plan: sub.plan, date: "" };
    const now = ["Now", plans[p.plan].name, plans[p.plan].price];
    const [busy, run, cancel] = useGsBusy();
    const [failed, setFailed] = React$1.useState(false);
    React$1.useEffect(() => {
      if (open) setFailed(false);
    }, [open]);
    const close = () => {
      cancel();
      onClose();
    };
    const go = () => {
      setFailed(false);
      run(() => {
        if (gsPassFails(gs)) {
          setFailed(true);
          return;
        }
        if (p.failed) {
          onDone && onDone("getpass", "Your subscription is cancelled. Your Pass has ended.");
          gs.setSub({ status: "none", pending: null, hadPass: true, endedOn: GS_DAY0.getTime() });
        } else {
          onDone && onDone("resume", "Your subscription is cancelled. Your Pass ends on " + p.long + ".");
          gs.setSub({ status: "ending", pending: null });
        }
        onClose();
      });
    };
    return /* @__PURE__ */ React$1.createElement(DS.Popup, { open, onClose: close, posture: "window", label: "Cancel your subscription?" }, /* @__PURE__ */ React$1.createElement(GsPopTitle, null, "Cancel your subscription?"), /* @__PURE__ */ React$1.createElement(GsBeforeAfter, { now, then: [p.failed ? "Today" : "From " + p.date, "Ends", "Nothing charged"] }), /* @__PURE__ */ React$1.createElement(GsKeepLock, { lead: p.failed ? "Your Pass ends today." : "You keep the Pass until it ends." }), failed && /* @__PURE__ */ React$1.createElement(GsXLine, null, "Your subscription wasn’t cancelled. Try again."), /* @__PURE__ */ React$1.createElement(GsActs, null, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: close }, "Keep subscription"), /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "danger", onClick: go, loading: busy }, "Cancel subscription")));
  };
  const GsSubscribe = () => {
    const gs = useGs();
    const plans = gsPlans(gs.review.cur);
    const plan = plans[gs.choice];
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement("section", { className: "gs-buy-block", "aria-labelledby": "gs-buy-h" }, /* @__PURE__ */ React$1.createElement("h1", { id: "gs-buy-h", className: "mcp-t-sec gs-buy-head" }, "Start your Pass"), /* @__PURE__ */ React$1.createElement("fieldset", { className: "gs-plans" }, /* @__PURE__ */ React$1.createElement("legend", { className: "gs-vh" }, "Plan"), ["yearly", "monthly"].map((k) => /* @__PURE__ */ React$1.createElement("label", { key: k, className: "gs-plan" + (gs.choice === k ? " is-on" : "") }, /* @__PURE__ */ React$1.createElement("input", { type: "radio", name: "gs-plan", value: k, checked: gs.choice === k, onChange: () => gs.setChoice(k) }), /* @__PURE__ */ React$1.createElement("span", { className: "gs-plan-dot", "aria-hidden": "true" }), /* @__PURE__ */ React$1.createElement("span", { className: "gs-plan-name" }, plans[k].name), k === "yearly" && /* @__PURE__ */ React$1.createElement(DS.Tag, { kind: "success" }, gsYearMonth(gs.review.cur)), /* @__PURE__ */ React$1.createElement("span", { className: "gs-plan-price gs-num-text" }, plans[k].per)))), /* @__PURE__ */ React$1.createElement(GsRows, { rows: [[/* @__PURE__ */ React$1.createElement(React$1.Fragment, null, "Due today ", /* @__PURE__ */ React$1.createElement("span", { className: "gs-row-note" }, "· ", GS.taxShort)), plan.due], ["Renews", gsLong(gsAddMonths(GS_DAY0, plan.months))]] }), /* @__PURE__ */ React$1.createElement(DS.Button, { block: true, onClick: gs.getPass }, "Get the Pass"), gs.view === "out" ? /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-buy-note" }, "Already have an account? ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go("signin", { next: "subscribe" }) }, "Sign in")) : /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-muted gs-buy-note" }, "Signed in as ", gs.user.email)));
  };
  const GsProviderFrame = ({ merchant, children }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-auth" }, /* @__PURE__ */ React$1.createElement("main", { className: "gs-auth-col" }, children, /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-center" }, "This is a simulated provider boundary.")));
  const gsFmt = {
    card: (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim(),
    exp: (v) => {
      const d = v.replace(/\D/g, "").slice(0, 4);
      return d.length > 2 ? d.slice(0, 2) + " / " + d.slice(2) : d;
    },
    cvc: (v) => v.replace(/\D/g, "").slice(0, 4)
  };
  const GsCardInputs = () => {
    const [f, setF] = React$1.useState({ card: "", exp: "", cvc: "" });
    const bind = (k) => ({ value: f[k], onChange: (e) => setF((s) => ({ ...s, [k]: gsFmt[k](e.target.value) })) });
    return /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm", role: "group", "aria-labelledby": "gs-card-info" }, /* @__PURE__ */ React$1.createElement("span", { id: "gs-card-info", className: "gs-field-label" }, "Card information"), /* @__PURE__ */ React$1.createElement("div", { className: "gs-cardin" }, /* @__PURE__ */ React$1.createElement("input", { className: "mcp-in gs-num-text", inputMode: "numeric", placeholder: "1234 1234 1234 1234", autoComplete: "cc-number", "aria-label": "Card number", ...bind("card") }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-cardin-row" }, /* @__PURE__ */ React$1.createElement("input", { className: "mcp-in gs-num-text", inputMode: "numeric", placeholder: "MM / YY", autoComplete: "cc-exp", "aria-label": "Expiry, MM / YY", ...bind("exp") }), /* @__PURE__ */ React$1.createElement("input", { className: "mcp-in gs-num-text", inputMode: "numeric", placeholder: "CVC", autoComplete: "cc-csc", "aria-label": "CVC", ...bind("cvc") }))));
  };
  const GsCheckout = () => {
    const gs = useGs();
    const plans = gsPlans(gs.review.cur);
    const plan = plans[gs.choice];
    const [paying, setPaying] = React$1.useState(false);
    const pay = (e) => {
      e.preventDefault();
      if (paying) return;
      setPaying(true);
      setTimeout(() => gs.paid(), 1400);
    };
    return /* @__PURE__ */ React$1.createElement(GsProviderFrame, { merchant: "After Pixels" }, /* @__PURE__ */ React$1.createElement(DS.Card, { style: { gap: 24, justifyItems: "stretch", padding: 24 } }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-small" }, "After Pixels · ", plan.name, " plan"), /* @__PURE__ */ React$1.createElement("span", { className: "gs-ico-row" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-figure gs-num-text" }, plan.due), /* @__PURE__ */ React$1.createElement("span", { className: "gs-muted" }, "due today")), /* @__PURE__ */ React$1.createElement("p", { className: "gs-small" }, "Then ", plan.price, " from ", gsLong(gsAddMonths(GS_DAY0, plan.months)), ".")), /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: pay, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "Email", value: gs.user.email, readOnly: true }), /* @__PURE__ */ React$1.createElement(GsCardInputs, null), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", block: true, loading: paying, loadingLabel: "Processing…" }, "Pay and subscribe")), /* @__PURE__ */ React$1.createElement("div", { className: "gs-center" }, /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: gs.afterCheckout }, "Cancel and return"))));
  };
  const GsUpdateCard = () => {
    const gs = useGs();
    const [busy, run] = useGsBusy();
    const save = (e) => {
      e.preventDefault();
      run(() => {
        if (gs.sub.status === "failed") gs.setSub({ status: "active" });
        gs.go("account");
      });
    };
    return /* @__PURE__ */ React$1.createElement(GsProviderFrame, { merchant: "After Pixels · Billing" }, /* @__PURE__ */ React$1.createElement(DS.Card, { style: { gap: 24, justifyItems: "stretch", padding: 24 } }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement("h1", { className: "mcp-t-sec" }, "Update your card"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, gs.user.email)), /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: save, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(GsCardInputs, null), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", block: true, loading: busy }, "Save card")), /* @__PURE__ */ React$1.createElement("div", { className: "gs-center" }, /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => gs.go("account") }, "Cancel and return"))));
  };
  const cprTags = (k) => GS_GAMES[k].tags.filter((t) => t !== "FREE" && t !== "FIRST" && t !== "PASS");
  const CprArt = ({ host, id, shape }) => /* @__PURE__ */ React$1.createElement("div", { ref: host }, /* @__PURE__ */ React$1.createElement(GsArt, { art: GS_GAMES[id].art, shape }));
  const cprTitle = (gs, g) => g.soon ? g.name : /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-titlebtn mcp-art-link", onClick: () => gs.go(g.route) }, g.name);
  const GsCard = ({ id, mark }) => {
    const gs = useGs();
    const host = useGsArtHost();
    const g = GS_GAMES[id];
    return /* @__PURE__ */ React$1.createElement(
      DS.GameCard,
      {
        className: g.soon ? "gs-host" : "mcp-art-host gs-host",
        soon: !!g.soon,
        first: cprFirstFree(gs, id),
        art: /* @__PURE__ */ React$1.createElement(CprArt, { host: g.soon ? void 0 : host, id, shape: "wide" }),
        pass: cprLocked(gs, id),
        onPass: () => gs.go("pass"),
        title: cprTitle(gs, g),
        mark: mark && /* @__PURE__ */ React$1.createElement(DS.Tag, { kind: "daily", icon: "check" }, mark),
        blurb: gsKeepLast(g.blurb),
        tags: /* @__PURE__ */ React$1.createElement(GsTagList, { tags: cprTags(id), ed: g.ed })
      }
    );
  };
  const GsGameCard = GsCard;
  const GsPick = ({ id, label }) => {
    const gs = useGs();
    const host = useGsArtHost();
    const g = GS_GAMES[id];
    return /* @__PURE__ */ React$1.createElement(
      DS.GamePick,
      {
        className: g.soon ? "gs-host" : "mcp-art-host gs-host",
        soon: !!g.soon,
        first: cprFirstFree(gs, id),
        art: /* @__PURE__ */ React$1.createElement(CprArt, { host: g.soon ? void 0 : host, id, shape: "wide" }),
        pass: cprLocked(gs, id),
        onPass: () => gs.go("pass"),
        label,
        title: cprTitle(gs, g),
        blurb: gsKeepLast(g.blurb),
        tags: /* @__PURE__ */ React$1.createElement(GsTagList, { tags: cprTags(id), ed: g.ed })
      }
    );
  };
  const CprHomeLine = () => {
    const gs = useGs();
    const c = cprPassLine();
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, c.p1.replace(/ with your account\. $/, " free. ").replace(/(he) start of select games/i, "$1 first edition of select games"), c.p1 ? "Everything else" : "Everything", " comes with ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go("pass") }, "the Pass"), ".");
  };
  const cprMix = (ids) => {
    const ground = (k) => (GS_ART[GS_GAMES[k].art] || {}).ground;
    const out = [];
    const used = ids.map(() => false);
    const ok = (k, i) => !(i % 4 && ground(out[i - 1]) === ground(k) || i >= 4 && ground(out[i - 4]) === ground(k));
    const fill = (i) => {
      if (i === ids.length) return true;
      for (let j = 0; j < ids.length; j++) if (!used[j] && ok(ids[j], i)) {
        used[j] = true;
        out[i] = ids[j];
        if (fill(i + 1)) return true;
        used[j] = false;
      }
      return false;
    };
    return fill(0) ? out.slice() : ids;
  };
  let CPR_MOSAIC;
  const CprPassCard = () => {
    const gs = useGs();
    const plans = gsPlans(gs.review.cur);
    const host = useGsArtHost();
    const go = () => gs.go("pass");
    return /* @__PURE__ */ React$1.createElement(
      DS.GameCard,
      {
        className: "mcp-art-host gs-host cpr-pcard",
        art: /* @__PURE__ */ React$1.createElement("div", { ref: host, className: "cpr-mosaic", "aria-hidden": "true", onClick: go }, CPR_MOSAIC.map((k) => /* @__PURE__ */ React$1.createElement(GsArt, { key: k, art: GS_GAMES[k].art, shape: "square" }))),
        title: /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-titlebtn mcp-art-link", onClick: go }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "lock", size: 18, className: "cpr-lock" }), "The Pass", /* @__PURE__ */ React$1.createElement("span", { className: "cpr-chev", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "down", size: 18, style: { transform: "rotate(-90deg)" } }))),
        blurb: "Every game, every edition.",
        tags: /* @__PURE__ */ React$1.createElement("span", { className: "cpr-price" }, /* @__PURE__ */ React$1.createElement("span", null, plans.monthly.price), " or ", /* @__PURE__ */ React$1.createElement("span", null, plans.yearly.price), /* @__PURE__ */ React$1.createElement("span", { className: "cpr-tax" }, GS.tax))
      }
    );
  };
  const GsHome = () => {
    const gs = useGs();
    const field = React$1.useRef(null);
    React$1.useEffect(() => {
      const f = field.current;
      if (!f) return void 0;
      const on = (e) => {
        if (e.pointerType !== "mouse" && e.target.closest(".gs-hero-name, .gs-hero-delve-art")) f.classList.add("is-on");
      };
      const off = () => f.classList.remove("is-on");
      const ends = ["pointerup", "pointercancel", "pointerleave"];
      f.addEventListener("pointerdown", on);
      ends.forEach((t) => f.addEventListener(t, off));
      return () => {
        f.removeEventListener("pointerdown", on);
        ends.forEach((t) => f.removeEventListener(t, off));
      };
    }, []);
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main gs-home" }, /* @__PURE__ */ React$1.createElement("section", { className: "gs-hero3" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-hero-copy" }, /* @__PURE__ */ React$1.createElement("p", { className: "gs-label" }, "THE AI GAMING PLATFORM"), /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1 gs-h1-home" }, /* @__PURE__ */ React$1.createElement("span", null, "Your AI does the talking."), " ", /* @__PURE__ */ React$1.createElement("span", null, "The game keeps the score.")), /* @__PURE__ */ React$1.createElement("p", { className: "gs-hero-sub" }, "Play daily puzzles and adventures. The game holds the rules, the dice and your record."), /* @__PURE__ */ React$1.createElement("div", { className: "gs-hero-act" }, /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: gs.startFree }, "Start free"), /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: gs.goHow }, "See how it works")), /* @__PURE__ */ React$1.createElement("div", { className: "gs-works" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label gs-works-head" }, "LISTED IN"), /* @__PURE__ */ React$1.createElement("div", { className: "gs-works-tiles" }, GS_LISTED_TILES.map((t) => /* @__PURE__ */ React$1.createElement("button", { key: t.id, type: "button", className: "gs-works-tile", onClick: () => gs.go("connect", { app: t.id }) }, /* @__PURE__ */ React$1.createElement(GsAiLogo, { ai: t.id, size: 24 }), /* @__PURE__ */ React$1.createElement("span", null, t.name)))), /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-muted" }, "Using another AI app? ", /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink gs-nowrap", onClick: () => gs.go("connect", { app: "other" }) }, "See how to add it")))), /* @__PURE__ */ React$1.createElement("div", { className: "gs-hero-field mcp-art-host", ref: field }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-hero-delve-art", "aria-hidden": "true", onClick: () => gs.go(GS_GAMES.delve.route) }, /* @__PURE__ */ React$1.createElement(GsArt, { art: "delve", shape: "banner" })), /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-hero-name", onClick: () => gs.go(GS_GAMES.delve.route) }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, "A NEW RUN EVERY WEEK"), /* @__PURE__ */ React$1.createElement("span", { className: "gs-hero-name-t" }, GS_GAMES.delve.name, " ", /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "down", size: 20, style: { transform: "rotate(-90deg)" } }))), /* @__PURE__ */ React$1.createElement(DS.ChatPlayback, { turns: GS_HERO_CHAT, loop: true, mark: GS_CHAT_MARK, toolBy: GS_CHAT_BY, height: 340, width: 480, label: "A Delve run being played in a chat" }))), /* @__PURE__ */ React$1.createElement("section", { className: "gs-band" }, /* @__PURE__ */ React$1.createElement(DS.CardRow, { title: "Available games", className: "gs-row4" }, [/* @__PURE__ */ React$1.createElement(CprPassCard, { key: "pass" }), ...GS_HOME_GAMES.map((k) => /* @__PURE__ */ React$1.createElement(GsFeature, { key: k, id: k }))]), /* @__PURE__ */ React$1.createElement("div", { className: "gs-home-after" }, /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted gs-pu-wrap" }, /* @__PURE__ */ React$1.createElement(CprHomeLine, null)), /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => gs.go("games") }, "All games")))), /* @__PURE__ */ React$1.createElement(GsHomeBlock, null), /* @__PURE__ */ React$1.createElement(GsWhatsNew, null));
  };
  function initGsPassHome() {
    CPR_MOSAIC = cprMix(CPR_SHOWN.filter((k) => CPR_STAGE[k] === "pass").map((k) => k === "salvage" ? "word" : k).slice(0, 8));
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
  [...Object.keys(LINE), ...Object.keys(UI)];
  function Icon({ name, size = 20, className = "", style, label }) {
    const body = UI[name] || LINE[name];
    if (!body) return null;
    return /* @__PURE__ */ React$1.createElement("svg", { className: ("mcp-ico " + className).trim(), viewBox: "0 0 24 24", width: size, height: size, style: { width: size, height: size, ...style }, role: label ? "img" : void 0, "aria-label": label, "aria-hidden": label ? void 0 : true, focusable: "false", dangerouslySetInnerHTML: { __html: body } });
  }
  const MARK$1 = { h: "hit", n: "near", x: "miss" };
  const SAY = { hit: "right place", near: "in it, wrong place", miss: "not in it", filled: "" };
  function TileGrid({ rows = [], length, count, label, className = "" }) {
    const n = Math.max(1, length || Math.max(0, ...rows.map((r) => (r.letters || "").length)));
    const all = [...rows];
    while (count && all.length < count) all.push({ letters: "" });
    const grid = all.map((r) => Array.from({ length: n }, (_, i) => {
      const c = ((r.letters || "")[i] || " ").trim();
      const s = (r.marks || "")[i] === "_" ? "blank" : c ? MARK$1[(r.marks || "")[i]] || "filled" : "empty";
      return { c, s };
    }));
    const say = label || grid.map((row, i) => "Row " + (i + 1) + (row.every((x) => x.s === "empty" || x.s === "blank") ? " empty" : ": " + row.filter((x) => x.s !== "blank").map((x) => x.c ? x.c + (SAY[x.s] ? " " + SAY[x.s] : "") : "blank").join(", "))).join(". ");
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-tiles " + className).trim(), role: "img", "aria-label": say }, /* @__PURE__ */ React$1.createElement("div", { className: "mcp-cb-tiles-in" + (all.length > 1 ? " mcp-cb-fence" : ""), style: { "--n": n } }, grid.map((row, i) => /* @__PURE__ */ React$1.createElement("div", { key: i, className: "mcp-cb-tiles-row" }, row.map((x, k) => /* @__PURE__ */ React$1.createElement("span", { key: k, className: "mcp-cb-tile is-" + x.s, "aria-hidden": x.s === "blank" || void 0 }, x.s === "blank" ? null : x.c))))));
  }
  function cbPress(on, props, children) {
    if (on) return React$1.createElement("button", { type: "button", onClick: on, ...props }, children);
    const { ["aria-pressed"]: _p, disabled: _d, ...rest } = props;
    return React$1.createElement("span", rest, children);
  }
  function cbRich(t) {
    if (typeof t !== "string") return t;
    return t.split(/\*\*(.+?)\*\*/g).map((s, i) => i % 2 ? React$1.createElement("b", { key: i }, s) : s);
  }
  function cbFold({ title, count, closed, pad }, children) {
    return React$1.createElement(
      "details",
      { className: "mcp-cb-fold", open: !closed },
      React$1.createElement(
        "summary",
        { className: "mcp-cb-fold-s" },
        React$1.createElement("span", { className: "mcp-cb-fold-t" }, title),
        count != null && React$1.createElement("span", { className: "mcp-cb-fold-n" }, React$1.createElement("span", { "aria-hidden": "true" }, "·"), count),
        React$1.createElement(Icon, { name: "down", size: 16 })
      ),
      React$1.createElement("div", { className: "mcp-cb-fold-b" + (pad ? " is-pad" : "") }, children)
    );
  }
  function cbState(i, label, picked, pressed) {
    const is = (v) => v != null && (v === i || v === label);
    if (is(picked)) return " is-picked";
    if (picked != null) return " is-spent";
    return is(pressed) ? " is-pressed" : "";
  }
  const TONES = ["amber", "teal", "orange", "lilac"];
  function WordBoard({ words = [], solved = [], picked = [], cols = 4, onPick, label, className = "" }) {
    const on = new Set(picked.map((w) => String(w).toUpperCase()));
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-board " + className).trim(), style: { "--cols": cols }, role: "group", "aria-label": label || "Word board" }, solved.map((g, i) => /* @__PURE__ */ React$1.createElement("div", { key: "s" + i, className: "mcp-cb-band is-" + (g.tone || TONES[i % 4]) }, /* @__PURE__ */ React$1.createElement("b", null, g.label), /* @__PURE__ */ React$1.createElement("span", null, g.words.join(", ")))), words.length > 0 && /* @__PURE__ */ React$1.createElement("div", { className: "mcp-cb-chips" }, words.map((w) => {
      const p = on.has(w.toUpperCase());
      return cbPress(onPick && (() => onPick(w)), { key: w, className: "mcp-cb-chip" + (p ? " is-picked" : ""), "aria-pressed": p }, w);
    })));
  }
  function ChoiceButtons({ items = [], picked, pressed, onChoose, label, className = "" }) {
    const done = picked != null;
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-choices " + className).trim(), role: "group", "aria-label": label || "Moves" }, items.map((it, i) => {
      const t = typeof it === "string" ? it : it.label;
      const s = cbState(i, t, picked, pressed), p = s === " is-picked";
      return cbPress(onChoose && !done && (() => onChoose(t, i)), { key: i, className: "mcp-cb-choice" + s, "aria-pressed": p }, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, p && /* @__PURE__ */ React$1.createElement(Icon, { name: "check", size: 14 }), t));
    }));
  }
  function FactRows({ items = [], plain = false, label, title, fold, className = "" }) {
    const folded = !!fold;
    const rows = /* @__PURE__ */ React$1.createElement("dl", { className: ("mcp-cb mcp-cb-facts" + (plain || folded ? "" : " mcp-cb-fence") + " " + className).trim(), "aria-label": label || title }, items.map((f, i) => /* @__PURE__ */ React$1.createElement("div", { key: i }, /* @__PURE__ */ React$1.createElement("dt", null, f.label), /* @__PURE__ */ React$1.createElement("dd", null, cbRich(f.value)))));
    if (!folded) return rows;
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb" + (plain ? "" : " mcp-cb-fence") + " " + className).trim() }, cbFold({ title: title || label || "Details", count: items.length, closed: fold === "closed", pad: true }, React$1.cloneElement(rows, { className: "mcp-cb-facts" })));
  }
  function ConfirmCard({ title, question, facts, note, confirm = "Confirm", cancel = "Cancel", answer, pressed, onConfirm, onCancel, className = "" }) {
    const done = answer === "confirm" || answer === "cancel";
    const btn = (k, text, on, main) => {
      const p = answer === k;
      return cbPress(!done && on, { className: "mcp-cb-choice" + (main ? " is-main" : "") + (p ? " is-picked" : done ? " is-spent" : pressed === k ? " is-pressed" : ""), "aria-pressed": p }, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, p && /* @__PURE__ */ React$1.createElement(Icon, { name: "check", size: 14 }), text));
    };
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-card mcp-cb-confirm " + className).trim(), role: "group", "aria-label": title || "Confirm" }, title && /* @__PURE__ */ React$1.createElement("p", { className: "mcp-cb-title" }, title), question && /* @__PURE__ */ React$1.createElement("p", { className: "mcp-cb-q" }, cbRich(question)), facts && facts.length > 0 && /* @__PURE__ */ React$1.createElement(FactRows, { items: facts, plain: true }), note && /* @__PURE__ */ React$1.createElement("p", { className: "mcp-cb-note" }, note), /* @__PURE__ */ React$1.createElement("div", { className: "mcp-cb-pair" }, btn("cancel", cancel, onCancel, false), btn("confirm", confirm, onConfirm, true)));
  }
  function StatRow({ items = [], grid = false, label, className = "" }) {
    return /* @__PURE__ */ React$1.createElement("dl", { className: ("mcp-cb mcp-cb-stats" + (grid ? " is-grid" : "") + " " + className).trim(), "aria-label": label, style: grid ? { "--cols": items.length === 3 ? 3 : Math.min(items.length, 2) } : void 0 }, items.map((s, i) => /* @__PURE__ */ React$1.createElement("div", { key: i, className: "mcp-cb-stat" }, /* @__PURE__ */ React$1.createElement("dt", null, s.label), /* @__PURE__ */ React$1.createElement("dd", null, s.value))));
  }
  function StatusTag({ tone = "live", label, children, className = "" }) {
    return /* @__PURE__ */ React$1.createElement("span", { className: ("mcp-cb mcp-cb-status is-" + tone + " " + className).trim() }, label ?? children);
  }
  function EntityCards({ title, items = [], onPick, fold, className = "" }) {
    const folded = !!fold;
    const list = /* @__PURE__ */ React$1.createElement("ul", { className: "mcp-cb-ents-list" }, items.map((it, i) => {
      const pic = it.pic ? /* @__PURE__ */ React$1.createElement("img", { src: it.pic, alt: "" }) : it.icon ? /* @__PURE__ */ React$1.createElement(Icon, { name: it.icon, size: 16 }) : null;
      return /* @__PURE__ */ React$1.createElement("li", { key: i }, cbPress(onPick && (() => onPick(it, i)), { className: "mcp-cb-ent" + (it.state ? " is-" + it.state : ""), "aria-pressed": it.state === "picked" }, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, pic && /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-ent-pic " + (it.pic ? "is-" + (it.tone || "cream") : "is-icon"), "aria-hidden": "true" }, pic), /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-ent-t" }, /* @__PURE__ */ React$1.createElement("b", null, it.name), it.line && /* @__PURE__ */ React$1.createElement("small", null, it.line)))));
    }));
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-ents" + (folded ? " mcp-cb-fence" : "") + " " + className).trim(), role: "group", "aria-label": title || "In the game" }, folded ? cbFold({ title: title || "In the game", count: items.length, closed: fold === "closed", pad: true }, list) : /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, title && /* @__PURE__ */ React$1.createElement("p", { className: "mcp-cb-kind" }, title), list));
  }
  function ClueCards({ groups = [], newLabel = "New", title, fold, className = "" }) {
    const folded = !!fold, solo = folded && groups.length === 1;
    const sections = groups.map((g, i) => /* @__PURE__ */ React$1.createElement("section", { key: i, className: "mcp-cb-clue", "aria-label": g.kind }, !solo && /* @__PURE__ */ React$1.createElement("p", { className: "mcp-cb-clue-h" }, /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-kind" }, g.kind), /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-clue-n" }, g.facts.length)), /* @__PURE__ */ React$1.createElement("ul", null, g.facts.map((f, k) => {
      const t = typeof f === "string" ? { text: f } : f;
      return /* @__PURE__ */ React$1.createElement("li", { key: k, className: t.new ? "is-new" : void 0 }, /* @__PURE__ */ React$1.createElement("span", null, cbRich(t.text)), t.new && /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-new" }, newLabel));
    }))));
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-clues mcp-cb-fence " + className).trim() }, folded ? cbFold({ title: title || (solo ? groups[0].kind : "Clues"), count: groups.reduce((n, g) => n + g.facts.length, 0), closed: fold === "closed" }, sections) : sections);
  }
  function NavButtons({ items = [], stack = false, picked, pressed, onGo, label, className = "" }) {
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-nav" + (stack ? " is-stack" : "") + " " + className).trim(), role: "group", "aria-label": label || "Go to" }, items.map((it, i) => {
      const s = cbState(i, it.label, picked, pressed);
      const cls = "mcp-cb-go" + (it.out ? " is-out" : "") + s;
      const body = /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, s === " is-picked" ? /* @__PURE__ */ React$1.createElement(Icon, { name: "check", size: 14 }) : (it.icon || it.out) && /* @__PURE__ */ React$1.createElement(Icon, { name: it.icon || "out", size: 16 }), /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-go-t" }, it.label, it.out && /* @__PURE__ */ React$1.createElement("small", null, it.note || "Opens in your browser")));
      if (it.href) return /* @__PURE__ */ React$1.createElement("a", { key: i, className: cls, href: it.href, target: it.out ? "_blank" : void 0, rel: it.out ? "noopener" : void 0 }, body);
      return cbPress(onGo && (() => onGo(it, i)), { key: i, className: cls }, body);
    }));
  }
  function ResultCard({ title, status, line, stats = [], actions = [], picked, pressed, onGo, className = "" }) {
    const st = typeof status === "string" ? { label: status, tone: "won" } : status;
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-card mcp-cb-result " + className).trim(), role: "group", "aria-label": title || "Result" }, /* @__PURE__ */ React$1.createElement("div", { className: "mcp-cb-result-head" }, title && /* @__PURE__ */ React$1.createElement("p", { className: "mcp-cb-title" }, title), st && /* @__PURE__ */ React$1.createElement(StatusTag, { tone: st.tone || "won" }, st.label)), line && /* @__PURE__ */ React$1.createElement("p", { className: "mcp-cb-note" }, line), stats.length > 0 && /* @__PURE__ */ React$1.createElement(StatRow, { items: stats, grid: true }), actions.length > 0 && /* @__PURE__ */ React$1.createElement(NavButtons, { items: actions, picked, pressed, onGo, stack: true }));
  }
  function Track({ items = [], className = "" }) {
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-track " + className).trim() }, items.map((t, i) => {
      const max = t.max || 6;
      const v = Math.max(0, Math.min(max, t.value || 0));
      const steps = t.steps ?? max <= 12;
      return /* @__PURE__ */ React$1.createElement("div", { key: i, className: "mcp-cb-track-row is-" + (t.tone || "progress"), role: "meter", "aria-label": t.label, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": v, "aria-valuetext": v + " of " + max }, /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-track-l" }, t.label), steps ? /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-steps", "aria-hidden": "true" }, Array.from({ length: max }, (_, k) => /* @__PURE__ */ React$1.createElement("i", { key: k, className: k < v ? "is-on" : void 0 }))) : /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-bar", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("i", { style: { width: v / max * 100 + "%" } })), /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-track-n" }, v, " of ", max));
    }));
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
    return /* @__PURE__ */ React$1.createElement("svg", { className: cls, viewBox: "-5 -5 46 50", width: size, height: Math.round(size * 50 / 46), "aria-hidden": "true" }, adv && /* @__PURE__ */ React$1.createElement("polygon", { className: "gh", points: crit ? RIM : grown ? grownHex() : HEX, transform: "translate(" + away.toFixed(3) + " " + away.toFixed(3) + ")" }), grown ? /* @__PURE__ */ React$1.createElement("g", { transform: "translate(18 20) scale(" + GROW + ") translate(-18 -20)" }, /* @__PURE__ */ React$1.createElement("polygon", { className: "hx", points: HEX }), ringed && /* @__PURE__ */ React$1.createElement("polygon", { className: "cut", points: ring.points, style: { strokeWidth: ring.width + "px" } })) : ringed && !crit ? /* @__PURE__ */ React$1.createElement("g", { transform: "translate(18 20) scale(" + GROW + ") translate(-18 -20)" }, /* @__PURE__ */ React$1.createElement("polygon", { className: "hx", points: HEX }), /* @__PURE__ */ React$1.createElement("polygon", { className: "cut", points: ring.points, style: { strokeWidth: ring.width + "px" } })) : /* @__PURE__ */ React$1.createElement("polygon", { className: "hx", points: HEX }), crit && /* @__PURE__ */ React$1.createElement("polygon", { className: "rim", points: RIM, style: { strokeWidth: rimPx(size) + "px" } }), ringed && crit && /* @__PURE__ */ React$1.createElement("polygon", { className: "cut", points: ring.points, style: { strokeWidth: ring.width + "px" } }), mini ? null : kind === "use" ? /* @__PURE__ */ React$1.createElement("path", { className: "gl", d: SPARKLE }) : /* @__PURE__ */ React$1.createElement("text", { className: "nm", x: "18", y: "20.5", style: num ? { fontSize: (num * 46 / size).toFixed(3) + "px" } : void 0 }, value), other != null && big && /* @__PURE__ */ React$1.createElement("g", { className: "tw", transform: "translate(25 28) scale(.42)" }, /* @__PURE__ */ React$1.createElement("polygon", { points: HEX }), /* @__PURE__ */ React$1.createElement("text", { x: "18", y: "21" }, other)), /* @__PURE__ */ React$1.createElement("polygon", { className: "sl", points: RIM }));
  }
  function DelveUseDie({ won = false, behind = false, selected = false, surface = "card", size = 36, className = "" }) {
    return /* @__PURE__ */ React$1.createElement(DelveDie, { kind: "use", won, selected, surface, size, className });
  }
  function DelveFoeDie({ value, other, hit = false, surface = "card", size = 34, className = "" }) {
    const cls = ["mcp-dl-foe", other != null && "has-other", hit && "is-hit", surface === "popup" && "is-popup", className].filter(Boolean).join(" ");
    return /* @__PURE__ */ React$1.createElement("svg", { className: cls, viewBox: "-2 -2 40 44", width: size, height: Math.round(size * 44 / 40), "aria-hidden": "true" }, other != null && /* @__PURE__ */ React$1.createElement("polygon", { className: "gf", points: "18,0 36,20 18,40 0,20", transform: "translate(-3.5 -4.5)" }), /* @__PURE__ */ React$1.createElement("polygon", { className: "fx", points: "18,0 36,20 18,40 0,20" }), /* @__PURE__ */ React$1.createElement("text", { className: "nm", x: "18", y: "20.5" }, value));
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
    const face = use ? /* @__PURE__ */ React$1.createElement(DelveUseDie, { size: DIE }) : foe ? /* @__PURE__ */ React$1.createElement(DelveFoeDie, { value: roll, other, hit: result === "hit", size: FOE, className: nat1 ? "is-nat1" : "" }) : /* @__PURE__ */ React$1.createElement(DelveDie, { kind: KIND[result] || "miss", value: roll, other, behind: other != null, crit: nat20 && result === "hit", fumble: nat1, size: DIE, num: 13 });
    return /* @__PURE__ */ React$1.createElement("p", { className: ("mcp-cb mcp-cb-roll " + (foe ? "is-foe " : "") + className).trim() }, /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-sr" }, say), /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-roll-in", "aria-hidden": "true" }, label && /* @__PURE__ */ React$1.createElement("b", null, label), /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-roll-eq" }, /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-roll-die" }, face), !use && mod !== 0 && /* @__PURE__ */ React$1.createElement("span", null, mod > 0 ? "+ " + mod : "− " + Math.abs(mod)), !use && /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-roll-sum" }, "= ", /* @__PURE__ */ React$1.createElement("b", null, sum)), !use && target != null && /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-roll-vs" }, "vs ", target))), /* @__PURE__ */ React$1.createElement(StatusTag, { tone: (foe ? FOE_TONE[result] : TONE[result]) || "idle", className: "mcp-cb-roll-out" }, text));
  }
  const Art = ({ art, icon }) => typeof art === "string" ? art.trim().startsWith("<svg") ? /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-mart", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: art } }) : /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-mart", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("img", { src: art, alt: "" })) : /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-mart" + (art ? "" : " is-icon"), "aria-hidden": "true" }, art || icon && /* @__PURE__ */ React$1.createElement(Icon, { name: icon, size: 18 }));
  function MenuRows({ items = [], search, picked, pressed, onGo, onSearch, label, className = "" }) {
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-menu " + className).trim(), role: "group", "aria-label": label || "Menu" }, search && /* @__PURE__ */ React$1.createElement("label", { className: "mcp-cb-search" }, /* @__PURE__ */ React$1.createElement(Icon, { name: "search", size: 16 }), /* @__PURE__ */ React$1.createElement("input", { type: "search", placeholder: search, "aria-label": search, readOnly: !onSearch, tabIndex: onSearch ? void 0 : -1, onChange: onSearch ? ((e) => onSearch(e.target.value)) : void 0 })), /* @__PURE__ */ React$1.createElement("ul", null, items.map((it, i) => {
      const act = typeof it.action === "string" ? { label: it.action } : it.action;
      const st = typeof it.status === "string" ? { label: it.status, tone: "idle" } : it.status;
      const s = cbState(i, it.name, picked, pressed);
      return /* @__PURE__ */ React$1.createElement("li", { key: i, className: "mcp-cb-mrow" }, /* @__PURE__ */ React$1.createElement(Art, { art: it.art, icon: it.icon }), /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-mtext" }, /* @__PURE__ */ React$1.createElement("b", null, it.name), it.line && /* @__PURE__ */ React$1.createElement("small", null, it.line), (st || it.meta) && /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-mmeta" }, st && /* @__PURE__ */ React$1.createElement(StatusTag, { tone: st.tone || "idle" }, st.label), it.meta && /* @__PURE__ */ React$1.createElement("span", null, it.meta))), act && cbPress(onGo && (() => onGo(it, i)), { className: "mcp-cb-go" + s }, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, s === " is-picked" ? /* @__PURE__ */ React$1.createElement(Icon, { name: "check", size: 14 }) : act.icon && /* @__PURE__ */ React$1.createElement(Icon, { name: act.icon, size: 16 }), /* @__PURE__ */ React$1.createElement("span", { className: "mcp-cb-go-t" }, act.label))));
    })));
  }
  function Picture({ src, alt, className = "" }) {
    return /* @__PURE__ */ React$1.createElement("img", { className: ("mcp-cb mcp-chat-pic " + className).trim(), src, alt });
  }
  function PlayCard({ kind, stats = [], items = [], actions = [], picked, pressed, onChoose, label, className = "" }) {
    const live = onChoose && picked == null;
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-cb mcp-cb-fence mcp-cb-card mcp-cb-play " + className).trim(), role: "group", "aria-label": label || kind || "Turn" }, kind && /* @__PURE__ */ React$1.createElement("p", { className: "mcp-cb-kind" }, kind), stats.length > 0 && /* @__PURE__ */ React$1.createElement(StatRow, { items: stats }), items.length > 0 && /* @__PURE__ */ React$1.createElement(FactRows, { items, plain: true }), actions.length > 0 && /* @__PURE__ */ React$1.createElement("div", { className: "mcp-cb-play-moves", role: "group", "aria-label": "Moves" }, actions.map((it, i) => {
      const t = it.label, s = cbState(i, t, picked, pressed), p = s === " is-picked";
      return cbPress(live && (() => onChoose(t, i)), { key: i, className: "mcp-cb-choice" + (it.main ? " is-main" : "") + s, "aria-pressed": p }, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, p && /* @__PURE__ */ React$1.createElement(Icon, { name: "check", size: 14 }), t));
    })));
  }
  const PARTS = { tilegrid: TileGrid, wordboard: WordBoard, choices: ChoiceButtons, confirm: ConfirmCard, facts: FactRows, stats: StatRow, status: StatusTag, entities: EntityCards, clues: ClueCards, result: ResultCard, track: Track, roll: RollLine, nav: NavButtons, menu: MenuRows, picture: Picture, playcard: PlayCard };
  const WHO = { x: "not in the word", y: "in the word", g: "right spot" };
  function Tiles({ rows }) {
    const label = rows.map((r) => r.word + ": " + r.marks.split("").map((m, i) => r.word[i] + " " + WHO[m]).join(", ")).join(". ");
    return /* @__PURE__ */ React$1.createElement("div", { className: "mcp-chat-board", role: "img", "aria-label": label }, rows.map((r, i) => /* @__PURE__ */ React$1.createElement("div", { key: i, className: "mcp-chat-row" }, r.word.split("").map((c, k) => /* @__PURE__ */ React$1.createElement("span", { key: k, className: "is-" + r.marks[k] }, c)))));
  }
  function chatPart({ b }) {
    if (b.type === "tiles") return /* @__PURE__ */ React$1.createElement(Tiles, { rows: b.rows });
    if (b.type === "list") return /* @__PURE__ */ React$1.createElement("ul", { className: "mcp-chat-list" }, b.items.map((t, i) => /* @__PURE__ */ React$1.createElement("li", { key: i }, chatRich(t))));
    if (b.type === "mono") return /* @__PURE__ */ React$1.createElement("pre", { className: "mcp-chat-mono" }, b.text.split(/(\/(?!\/))/).map((t, i) => t === "/" ? /* @__PURE__ */ React$1.createElement(React$1.Fragment, { key: i }, "/", /* @__PURE__ */ React$1.createElement("wbr", null)) : t));
    const P = PARTS[b.type];
    if (P) {
      const { type, ...p } = b;
      return /* @__PURE__ */ React$1.createElement(P, { ...p });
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
  const styled = (r, node, key) => {
    let n = node;
    if (r.u) n = /* @__PURE__ */ React$1.createElement("u", null, n);
    if (r.i) n = /* @__PURE__ */ React$1.createElement("em", null, n);
    if (r.b) n = /* @__PURE__ */ React$1.createElement("strong", null, n);
    return React$1.isValidElement(n) && n !== node ? React$1.cloneElement(n, { key }) : /* @__PURE__ */ React$1.createElement(React$1.Fragment, { key }, n);
  };
  function chatRich(text) {
    const runs = chatRuns(text);
    if (runs.every((r) => !r.b && !r.i && !r.u)) return String(text);
    return runs.map((r, k) => styled(r, r.s, k));
  }
  function useChatScroll(body, turns, start) {
    const [up, setUp] = React$1.useState(false);
    React$1.useEffect(() => {
      const b = body.current;
      if (!b) return void 0;
      let moved = false;
      const mark = () => {
        const u = b.scrollTop + b.clientHeight < b.scrollHeight - 4;
        b.dataset.more = u ? "down" : "";
        setUp(u);
      };
      const end = () => {
        if (!moved) b.scrollTop = 0;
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
      if (b) b.scrollTo({ top: b.scrollHeight, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    return [up, toStart];
  }
  function ToolCall({ tool, mark, toolBy, style }) {
    return /* @__PURE__ */ React$1.createElement("span", { className: "mcp-chat-call", style }, mark && /* @__PURE__ */ React$1.createElement("img", { src: mark, alt: "", width: "16", height: "16" }), /* @__PURE__ */ React$1.createElement("span", { className: "mcp-chat-calltxt" }, toolBy && /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("em", null, toolBy, " ·"), " "), "Called ", tool));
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
      if (!fx) return /* @__PURE__ */ React$1.createElement("p", { key: i, className: "mcp-chat-me" }, paras(t.text).map(chatRich));
      const st = fx.piece(i, "u");
      return st && /* @__PURE__ */ React$1.createElement("p", { key: i, className: "mcp-chat-me", style: st }, paras(t.text).map(chatRich));
    }
    const tap = next && next.from === "user" && next.tap || null, tapState = tap && (fx ? fx.tap(i + 1) : "taken");
    const hit = (where, k, b) => tap && (tap.in || "after") === where && (tap.block ?? 0) === k ? chatTapBlock(b, tap, tapState) : b;
    if (!fx) return /* @__PURE__ */ React$1.createElement("div", { key: i, className: "mcp-chat-ai" }, t.tool && /* @__PURE__ */ React$1.createElement(ToolCall, { tool: t.tool, mark, toolBy }), (t.blocks || []).map((b, k) => /* @__PURE__ */ React$1.createElement(Part$1, { key: k, b: hit("blocks", k, b) })), paras(t.text).map((p, k) => /* @__PURE__ */ React$1.createElement("p", { key: k }, chatRich(p))), (t.after || []).map((b, k) => /* @__PURE__ */ React$1.createElement(Part$1, { key: "a" + k, b: hit("after", k, b) })));
    const blk = (list, pre) => (list || []).map((b, k) => {
      const st = fx.piece(i, pre + k);
      return st && /* @__PURE__ */ React$1.createElement("div", { key: pre + k, className: "mcp-chat-fx", style: st }, /* @__PURE__ */ React$1.createElement(Part$1, { b: hit(pre === "b" ? "blocks" : "after", k, b) }));
    });
    const call = t.tool && fx.piece(i, "c");
    const kids = [
      call && /* @__PURE__ */ React$1.createElement(ToolCall, { key: "c", tool: t.tool, mark, toolBy, style: call }),
      ...blk(t.blocks, "b"),
      ...paras(t.text).map((p, k) => {
        const st = fx.piece(i, "p" + k);
        return st && /* @__PURE__ */ React$1.createElement("p", { key: "p" + k, style: st }, fx.words(i, "p" + k, p));
      }),
      ...blk(t.after, "a")
    ].filter(Boolean);
    return kids.length ? /* @__PURE__ */ React$1.createElement("div", { key: i, className: "mcp-chat-ai" }, kids) : null;
  }
  function chatShell({ body, bodyRef, up, toStart, start, title, height, width, fill, label, more, className, comp, control, extraClass }) {
    const name = label || "A game being played in a chat";
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-chat" + (fill ? " is-fill" : "") + " is-top" + (extraClass ? " " + extraClass : "") + " " + className).trim(), style: fill ? void 0 : { width: "min(100%," + width + "px)" }, role: "group", "aria-label": name }, title && /* @__PURE__ */ React$1.createElement("div", { className: "mcp-chat-head" }, title), /* @__PURE__ */ React$1.createElement("div", { ref: bodyRef, className: "mcp-chat-body" + (height === "auto" && !fill ? " is-auto" : ""), style: fill || height === "auto" ? void 0 : { height }, tabIndex: 0, role: "region", "aria-label": name + ", scrolls" }, body), /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "mcp-chat-up" + (comp ? " is-down" : " is-down is-bare"), hidden: !up, onClick: toStart, "aria-label": more }, /* @__PURE__ */ React$1.createElement(Icon, { name: "down", size: 16, style: void 0 })), control, comp);
  }
  function chatReply({ action, placeholder = "Reply" }) {
    return /* @__PURE__ */ React$1.createElement("div", { className: "mcp-chat-comp has-action", role: "group", "aria-label": "Reply" }, /* @__PURE__ */ React$1.createElement("span", null, placeholder), action);
  }
  const Part = chatPart;
  function ChatSide({ label, blocks, name, className = "" }) {
    return /* @__PURE__ */ React$1.createElement("div", { className: ("mcp-chat mcp-chat-side " + className).trim(), role: "group", "aria-label": name || "The game beside the chat" }, label && /* @__PURE__ */ React$1.createElement("p", { className: "mcp-chat-side-ed" }, label), /* @__PURE__ */ React$1.createElement("div", { className: "mcp-chat-side-body" }, blocks.map((b, k) => /* @__PURE__ */ React$1.createElement(Part, { key: k, b }))));
  }
  const Reply = chatReply;
  const GsFeature = ({ id }) => /* @__PURE__ */ React$1.createElement(GsCard, { id });
  const GS_HOME_GAMES = ["word", "mystery", "escape", "delve", "barrow", "hunter"];
  const GS_MORE_GAMES = ["word", "chain", "salvage", "mystery", "common", "where", "delve"];
  const HB_HEADING = "Your AI, cast for each game.";
  const HB_SENTENCE = "Step into a story, crack a puzzle or talk through a mystery.";
  const HB_U = (text) => ({ from: "user", text });
  const HB_A = (tool, text, blocks, after) => ({ from: "ai", tool, text, blocks, after });
  const HB_PICTURE = { type: "picture", src: "assets/home-block-delve.jpg", alt: "A knight in a plumed helm and orange cape on a ridge, looking at a tower burning against a large yellow sun" };
  const HB_TRACK = (advance) => ({ type: "track", items: [{ label: "Garrick’s health", value: 23, max: 23, tone: "health" }, { label: "The drums", value: advance, max: 12, tone: "threat", steps: false }] });
  const HB_ROWS = [{ letters: "COILS", marks: "hhxhx" }, { letters: "CLOUD", marks: "hnnnh" }];
  const HB_BOARD = { type: "tilegrid", length: 5, count: 6, rows: HB_ROWS };
  const HB_PLAYED = (n) => ({ type: "tilegrid", length: 5, count: n, rows: HB_ROWS.slice(0, n) });
  const HB_CLUES = [{ kind: "Clues", facts: ["1. Madame Zara handled the brass bugle.", "2. Whoever handled the brass bugle was not in the costume tent.", "3. Coco was in the cook tent.", "4. Ivan the Mighty was in the generator truck.", "5. The killer was in the big top."] }];
  const HB_GAMES = [
    {
      id: "delve",
      gid: "delve",
      part: "Game Master",
      intro: "It sets each scene, plays everyone you meet and asks what you do next.",
      turns: [
        HB_A("Delve", ["Before dawn on the ridge above Brackenford. The watchtower burns, and orc tracks run up towards the caves under Raven Hill. A watchman lies pinned beneath an overturned cart.", "“Get this off me. Please.”", "You can lift the cart with Strength, or follow the tracks to the caves. What do you do?"], [HB_TRACK(0)]),
        HB_U("I lift the cart."),
        HB_A("Delve", ["You heave the cart up, and he drags his leg free.", "“They went up to the caves. Dozens of them.”", "The tracks climb towards Raven Hill. What do you do?"], [{ type: "roll", label: "Strength", roll: 14, mod: 3, target: 12, result: "hit", outcome: "Success" }, HB_TRACK(0)])
      ]
    },
    {
      id: "guess",
      gid: "word",
      part: "Host",
      intro: "It shows how each guess scored and keeps a hint back until you want it.",
      turns: [
        HB_U("COILS"),
        HB_A("Guess", "Three in place. Five guesses left. Your hint’s here when you want it.", null, [HB_PLAYED(1)]),
        HB_U("CLOUD"),
        HB_A("Guess", "Two in place, three elsewhere. Four guesses left.", null, [HB_PLAYED(2)])
      ]
    },
    {
      id: "accuse",
      gid: "mystery",
      part: "Thinking partner",
      intro: "It helps you think through the clues without solving the case for you.",
      turns: [
        HB_U("I keep mixing up Coco, Zara and the weapons. Can we talk through the ringmaster’s murder?"),
        HB_A("Accuse", "Which clue would you like to start with?", null, [{ type: "clues", groups: HB_CLUES }]),
        HB_U("Clue 2. “Whoever handled the brass bugle was not in the costume tent.” I keep reading it backwards."),
        HB_A(null, "Let’s take that sentence in two parts. What does it tell you about where the person with the bugle was? What does it leave unanswered?")
      ]
    }
  ];
  const hbPlain = (t) => ({ ...t, blocks: t.blocks && t.blocks.filter((b) => b.type !== "tilegrid"), after: t.after && t.after.filter((b) => b.type !== "clues" && b.type !== "tilegrid") });
  const useHbSize = (ref) => {
    const [size, setSize] = React$1.useState("desktop");
    React$1.useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return void 0;
      const read = () => {
        const w = el.getBoundingClientRect().width;
        setSize(w < 400 ? "list" : w < 640 ? "phone" : w < 960 ? "tablet" : "desktop");
      };
      read();
      const ro = new ResizeObserver(read);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    return size;
  };
  const HB_EDITION = { delve: "Delve #40", guess: "Guess #197", accuse: "Accuse #112" };
  const HB_SIDE = { delve: [HB_PICTURE], guess: [HB_BOARD], accuse: [{ type: "clues", groups: HB_CLUES }] };
  const HbSide = ({ game }) => /* @__PURE__ */ React$1.createElement(ChatSide, { label: HB_EDITION[game], blocks: HB_SIDE[game], name: GS_GAMES[HB_GAMES.find((x) => x.id === game).gid].name + " beside the chat" });
  const HB_ACTION = (onSend) => /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: onSend }, "Start free");
  const HbChat = ({ game, size, onSend }) => {
    const body = React$1.useRef(null);
    const phone = size === "list" || size === "phone";
    const g = HB_GAMES.find((x) => x.id === game);
    const turns = phone ? g.turns : g.turns.map(hbPlain);
    const pic = phone && game === "delve";
    const shown = pic ? [{ from: "ai", tool: "Delve", blocks: [HB_PICTURE] }, { ...turns[0], tool: void 0 }, ...turns.slice(1)] : turns;
    const items = shown.map((t, i) => chatTurn(t, i, { mark: GS_CHAT_MARK, toolBy: GS_CHAT_BY }));
    const [more, toEnd] = useChatScroll(body, game + size);
    return chatShell({
      bodyRef: body,
      body: items,
      up: more,
      toStart: toEnd,
      start: "top",
      height: phone ? 300 : void 0,
      width: 2e3,
      fill: !phone,
      label: GS_GAMES[g.gid].name + " being played in a chat",
      more: "On to the latest",
      className: "hb-chat",
      comp: /* @__PURE__ */ React$1.createElement(Reply, { action: HB_ACTION(onSend) })
    });
  };
  const HbIntro = ({ open, go, role }) => /* @__PURE__ */ React$1.createElement("div", { className: "hb-ins" }, HB_GAMES.map((g) => /* @__PURE__ */ React$1.createElement("div", { key: g.id, className: "hb-intro" + (g.id === open ? "" : " is-ghost"), "aria-hidden": g.id === open ? void 0 : true }, role && /* @__PURE__ */ React$1.createElement("b", { className: "hb-role" }, g.part), /* @__PURE__ */ React$1.createElement("p", null, g.intro), /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => go(GS_GAMES[g.gid].route), tabIndex: g.id === open ? 0 : -1 }, "See ", GS_GAMES[g.gid].name, " ", /* @__PURE__ */ React$1.createElement("span", { "aria-hidden": "true" }, "›")))));
  const HbTab = ({ g, on, buttonProps, inTab, go }) => /* @__PURE__ */ React$1.createElement("div", { className: "hb-tab" + (on ? " is-open" : ""), "data-np-tile": "" }, /* @__PURE__ */ React$1.createElement("button", { ...buttonProps, className: "hb-tab-b" }, /* @__PURE__ */ React$1.createElement("small", null, GS_GAMES[g.gid].name), /* @__PURE__ */ React$1.createElement("b", null, g.part)), on && inTab && /* @__PURE__ */ React$1.createElement(HbIntro, { open: g.id, go }));
  const GsHomeBlock = () => {
    const gs = useGs();
    const root = React$1.useRef(null);
    const size = useHbSize(root);
    const [open, setOpen] = React$1.useState("delve");
    const inTab = size !== "list";
    const at = HB_GAMES.findIndex((g) => g.id === open);
    const cols = size === "phone" || size === "tablet" ? { gridTemplateColumns: HB_GAMES.map((_, i) => i === at ? "minmax(0, 2fr)" : "minmax(0, 1fr)").join(" ") } : void 0;
    return /* @__PURE__ */ React$1.createElement("section", { ref: root, className: "gs-band hb is-" + size, "aria-labelledby": "gs-hb-h" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-sec", id: "gs-hb-h" }, HB_HEADING), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted hb-lead" }, HB_SENTENCE), /* @__PURE__ */ React$1.createElement(
      DS.NotchPicker,
      {
        className: "hb-set",
        label: "Games",
        value: open,
        onChange: setOpen,
        options: HB_GAMES.map((g) => ({ id: g.id, label: GS_GAMES[g.gid].name })),
        tilesClassName: "hb-tabs",
        tilesStyle: cols,
        renderTile: (o, { on, buttonProps }) => /* @__PURE__ */ React$1.createElement(HbTab, { g: HB_GAMES.find((g) => g.id === o.id), on, buttonProps, inTab, go: gs.go }),
        aside: size === "list" ? /* @__PURE__ */ React$1.createElement("div", { className: "hb-desc", "data-np-aside": "" }, /* @__PURE__ */ React$1.createElement(HbIntro, { open, go: gs.go, role: true })) : null,
        pointer: size === "desktop" ? "side" : "top",
        target: size === "list" ? "aside" : "tile",
        panelProps: { className: "hb-panel" }
      },
      /* @__PURE__ */ React$1.createElement("div", { className: "hb-stage" }, size !== "list" && size !== "phone" && /* @__PURE__ */ React$1.createElement("div", { className: "hb-side" }, /* @__PURE__ */ React$1.createElement(HbSide, { game: open })), /* @__PURE__ */ React$1.createElement("div", { className: "hb-talk" }, /* @__PURE__ */ React$1.createElement(HbChat, { game: open, size, onSend: gs.startFree })))
    ));
  };
  const GS_WHATSNEW = [
    { v: "1.9", d: "1 October 2026", t: "Copy any result as text", x: "You can copy any finished result as text and paste it anywhere. The full record of rolls, guesses and statements stays on its session page." },
    { v: "1.8", d: "24 September 2026", t: "Streaks carry across devices", x: "Your daily streak and record now follow your account, so they stay intact wherever you connect your AI." },
    { v: "1.7", d: "10 September 2026", t: "Connect in under two minutes", x: "A single link now connects Claude, ChatGPT and other AI apps. No settings to copy between apps." },
    { v: "1.6", d: "27 August 2026", t: "Every play, in History", x: "History lists every play under the day you played it. Find one by its name, number or date." },
    { v: "1.5", d: "13 August 2026", t: "Faster results after each play", x: "The result and record appear as soon as the last turn is made." },
    { v: "1.4", d: "30 July 2026", t: "Account page", x: "Manage your username, email, password, card and Pass from one place." },
    { v: "1.3", d: "16 July 2026", t: "History view", x: "Look back over every play, grouped by day and by game." },
    { v: "1.2", d: "2 July 2026", t: "Search and filters in the library", x: "Find a game by name, genre or how often it releases." },
    { v: "1.1", d: "18 June 2026", t: "Free daily puzzles", x: "Today’s Daily Puzzles are free with an account." }
  ];
  const GsWhatsNew = () => {
    const row = (e, i) => /* @__PURE__ */ React$1.createElement("li", { key: e.v, className: "wn-e" + (i === 0 ? " is-latest" : "") }, /* @__PURE__ */ React$1.createElement("div", { className: "wn-body" }, /* @__PURE__ */ React$1.createElement("h3", { className: "wn-t" }, e.t), /* @__PURE__ */ React$1.createElement("p", { className: "wn-d" }, e.x)), /* @__PURE__ */ React$1.createElement("div", { className: "wn-meta" }, /* @__PURE__ */ React$1.createElement("time", null, e.d)));
    const now = GS_WHATSNEW.slice(0, 3), earlier = GS_WHATSNEW.slice(3);
    return /* @__PURE__ */ React$1.createElement("section", { className: "gs-band", "aria-labelledby": "gs-wn-h" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-sec", id: "gs-wn-h" }, "What’s new"), /* @__PURE__ */ React$1.createElement("div", { className: "wn-panel" }, /* @__PURE__ */ React$1.createElement("ul", { className: "wn-list has-fold" }, now.map(row), /* @__PURE__ */ React$1.createElement("li", { className: "wn-e wn-foldrow" }, /* @__PURE__ */ React$1.createElement("details", null, /* @__PURE__ */ React$1.createElement("summary", { className: "wn-sum" }, /* @__PURE__ */ React$1.createElement("span", { className: "wn-caret" }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "down", size: 16, style: { transform: "rotate(-90deg)" } })), "earlier updates"), /* @__PURE__ */ React$1.createElement("div", { className: "wn-wrap", tabIndex: 0, role: "region", "aria-label": "Earlier updates" }, /* @__PURE__ */ React$1.createElement("ul", { className: "wn-nest" }, earlier.map((e) => row(e, -1)))))))));
  };
  const GsPlayBox = ({ id }) => {
    const gs = useGs();
    const g = GS_GAMES[id];
    const b = GS_PAGES[id].box;
    const paying = gs.view === "pass";
    const mine = !paying ? cprBoxCopy(id) : null;
    const passOnly = CPR_STAGE[id] === "pass" && !paying;
    const firstFree = g.first && !paying;
    const label = firstFree ? b.button : "Play";
    const small = paying || passOnly ? null : mine ? mine[1] : b.small;
    return /* @__PURE__ */ React$1.createElement(DS.Card, { className: "gs-pu-box", style: { gap: 16, justifyItems: "stretch", alignContent: "start" } }, !paying && /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, mine ? mine[0] : b.label), /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, b.heading), /* @__PURE__ */ React$1.createElement(GsSteps, { items: [/* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Connect your AI app"), " first. ", /* @__PURE__ */ React$1.createElement(GsHowLink, { label: "How to connect" })), ...b.steps.slice(1).map((s, i) => gsOr(i === 0 && firstFree && b.firstStep ? b.firstStep : s))] }), passOnly ? /* @__PURE__ */ React$1.createElement(DS.Button, { block: true, onClick: () => gs.go("pass") }, "Get the Pass") : /* @__PURE__ */ React$1.createElement(DS.Button, { block: true, onClick: () => gs.playReq({ ...gsPlayReq(gs, g.name), page: true }) }, label), small && (/ (comes with|needs) the Pass\.$/.test(small) ? /* @__PURE__ */ React$1.createElement(CprPassEnd, { className: "gs-small gs-pu-wrap", text: small }) : /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-pu-wrap" }, small)), /* @__PURE__ */ React$1.createElement("div", { className: "gs-rule" }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, "WORKS WITH"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-small" }, GS.works)));
  };
  const GsGap = () => /* @__PURE__ */ React$1.createElement("span", { className: "gs-gap", title: "Not decided yet" }, "—");
  const gsOr = (v) => v == null ? /* @__PURE__ */ React$1.createElement(GsGap, null) : v;
  const gsFreeSmall = (edition) => edition + ", your streak and your achievements are free with an account.";
  const GS_STEP_CONNECT = /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Connect your AI"), " in about two minutes. ChatGPT, Claude, OpenClaw and others.");
  let GS_PAGES;
  const gsGameTime = (id) => GS_GAMES[id].size ? DS.TIME_CHIPS[GS_GAMES[id].size] : GS_PAGES[id].facts.long;
  let GS_FACT_LABELS;
  const GsFacts = ({ id }) => {
    const p = GS_PAGES[id];
    return /* @__PURE__ */ React$1.createElement("section", { className: "gs-factband", "aria-label": "Facts" }, /* @__PURE__ */ React$1.createElement("dl", { className: "gs-facts" }, GS_FACT_LABELS.map(([k, l]) => /* @__PURE__ */ React$1.createElement("div", { key: k, className: "gs-fact" }, /* @__PURE__ */ React$1.createElement("dt", { className: "gs-label" }, l.toUpperCase()), /* @__PURE__ */ React$1.createElement("dd", null, gsOr(k === "long" ? gsGameTime(id) : p.facts[k]))))), p.tags.length > 0 && /* @__PURE__ */ React$1.createElement("div", { className: "gs-tags gs-fact-tags" }, p.tags.map((t) => /* @__PURE__ */ React$1.createElement(DS.Tag, { key: t, kind: "daily" }, t))));
  };
  const GsGamePage = ({ id, top }) => {
    const gs = useGs();
    const g = GS_GAMES[id];
    const p = GS_PAGES[id];
    const others = GS_MORE_GAMES.filter((k) => k !== id);
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-head-group" }, top, /* @__PURE__ */ React$1.createElement("section", { className: "gs-head-split" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-hero-cover" }, /* @__PURE__ */ React$1.createElement(GsCover, { art: g.art, fit: true }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-cover-over" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, g.category), /* @__PURE__ */ React$1.createElement("h1", { className: "gs-cover-title" }, g.name))), /* @__PURE__ */ React$1.createElement(GsPlayBox, { id }))), /* @__PURE__ */ React$1.createElement(GsFacts, { id }), /* @__PURE__ */ React$1.createElement("section", { className: "gs-pitch" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-sec" }, p.pitch.h), p.pitch.ps.map((t, i) => /* @__PURE__ */ React$1.createElement("p", { key: i }, t))), /* @__PURE__ */ React$1.createElement(DS.Card, { style: { gap: 16, justifyItems: "stretch", alignContent: "start", alignSelf: "center" } }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, "HOW IT PLAYS"), /* @__PURE__ */ React$1.createElement(GsWhoCols, { ai: p.who.ai, server: p.who.server }))), /* @__PURE__ */ React$1.createElement("section", { className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(GsChatRow, { id }), id === "barrow" && /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-muted gs-credit", style: { overflowWrap: "anywhere", maxWidth: "72ch" } }, GS_BARROW_CREDIT)), /* @__PURE__ */ React$1.createElement("section", { className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(DS.CardRow, { title: "More games", className: "gs-row4" }, others.map((k) => /* @__PURE__ */ React$1.createElement(GsGameCard, { key: k, id: k }))), /* @__PURE__ */ React$1.createElement("div", { className: "gs-grid2" }, GS_SOON.map((s) => /* @__PURE__ */ React$1.createElement(GsSoonCard, { key: s.name, g: s }))), /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => gs.go("games") }, "All games"))));
  };
  function initGsGame() {
    GS_PAGES = {
      word: {
        box: {
          label: "FREE WITH AN ACCOUNT",
          small: gsFreeSmall("Today’s word"),
          heading: "Play it in your own AI chat",
          button: "Play today’s word",
          steps: [GS_STEP_CONNECT, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Play today’s word."), " You get six guesses."), /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "See your result"), " on your session page.")]
        },
        facts: { often: "New every day" },
        tags: [],
        pitch: { h: "One hidden word a day: find it in six guesses.", ps: [
          "The word is five letters long, and you have one hint, which shows you where a letter goes. It can be over on your first guess or come down to your last.",
          "The first word you try is a shot in the dark. Each row after it shrinks the alphabet in your head, until the gaps start to look like words. Then comes the squeeze: four letters sit in place, and light, might, night, sight and tight all fit, with too few guesses left to try them all. Your hint would settle it, unless you spent it earlier."
        ] },
        who: { ai: "Draws the whole board after every guess, so you can watch the word take shape.", server: "Keeps the word secret, marks every letter of every guess, counts your guesses and picks the letter a hint gives you." },
        week: { title: "Today’s word", line: "Five letters. Six guesses.", session: "word-today" }
      },
      groups: {
        box: {
          label: "ONLY WITH THE PASS",
          small: gsFreeSmall("Today’s groups"),
          heading: "New groups every day",
          button: "Play today’s groups",
          steps: [GS_STEP_CONNECT, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Find today’s four groups."), " You can make four mistakes."), /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "See your result"), " on your session page.")]
        },
        facts: { long: "10 min", often: "New every day" },
        tags: [],
        pitch: { h: "Sixteen words hide four groups of four.", ps: [
          "Pick four words you think belong together. You can make four mistakes, and the game tells you when you’re one word away.",
          "Your AI passes on your picks and explains the groups afterwards. The game engine checks every one. Find the first group."
        ] },
        who: { ai: "Passes on your picks and explains the groups once you finish.", server: "Holds the groups, checks every pick and counts your mistakes." },
        week: { title: "Today’s groups", line: "Four groups. Four mistakes to spare.", session: "groups-today" }
      },
      mystery: {
        box: {
          label: "FREE WITH AN ACCOUNT",
          small: gsFreeSmall("Today’s case"),
          heading: "Play it in your own AI chat",
          button: "Play today’s case",
          steps: [GS_STEP_CONNECT, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Work it out from the clues"), ", then make one accusation."), /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "See your result"), " on your session page.")]
        },
        facts: { often: "New every day" },
        tags: [],
        pitch: { h: "Four suspects, four weapons, four places. Who do you accuse?", ps: [
          "A body turns up somewhere different from one day to the next: a country house cut off by a storm, an ocean liner on its last night out, a night train stopped in a dark forest. Four suspects, four weapons and four places are in play, and every clue you need is in front of you from the start.",
          "At first the clues are loose facts, and none of them settles the case on its own. Then two fit together, and a suspect who looked guilty turns out to have been somewhere else. Each name you clear leaves the rest less room, until only one person, one weapon and one place still fit. You name them once, and the right killer with the wrong weapon still leaves the case cold."
        ] },
        who: { ai: "Sets the scene and introduces the suspects, then tells you how it really happened once your accusation is in.", server: "Keeps the answer secret, works out each hint from the clues alone and marks the suspect, weapon and place you accuse each right or wrong." },
        week: { title: "Today’s case", line: "Four suspects, four weapons, four places. One accusation.", session: "mystery-today" }
      },
      escape: {
        box: {
          label: "FIRST ROOM FREE",
          small: "The first room is free with an account. Every room after it needs the Pass.",
          heading: "A new room every week",
          button: "Play the first room",
          steps: [GS_STEP_CONNECT, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Play the first room."), " Every lock has three hints if you need them."), /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "See your result"), " on your session page.")]
        },
        facts: { often: "New every week" },
        tags: [],
        pitch: { h: "The door’s locked and you’re on the wrong side of it.", ps: [
          "Examine what’s in the room and find its locks. Each one opens to an answer you work out from clues around you. Carry what you find, set what moves and choose your way on. The room changes as it opens, and a lock may open onto a second room.",
          "No clock runs while you play, and every room can be finished. Your time against par shows once you’re out. Say what you examine first."
        ] },
        who: { ai: "Describes the room and everything you find in it.", server: "Decides what each move does and keeps secret what the room hasn’t shown. It records wrong tries, hints and your time." },
        week: { title: "This week’s room", line: "Find the way out.", session: "escape-week" }
      },
      casebook: {
        box: {
          label: "ONLY WITH THE PASS",
          heading: "Sixteen turns. One accusation.",
          session: "casebook",
          steps: [GS_STEP_CONNECT, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Play one full case"), ", start to ending."), /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Keep your result."), " It stays in your history.")],
          small: GS_NAME.casebook + " comes only with the After Pixels Pass."
        },
        facts: { long: "25–40 min", often: "One case, ready when you are" },
        tags: ["Mystery", "One case, sixteen turns, one accusation"],
        pitch: { h: "Ask the question they haven’t prepared for.", ps: [
          "The suspects have had time to get their stories straight. Your AI plays every one of them, and each has a secret to keep.",
          "Sixteen turns to search, question and confront them. Then one accusation."
        ] },
        who: { ai: "Voices every suspect and narrates what you find.", server: "Holds every statement and every piece of evidence, counts your turns and keeps the record." },
        week: { label: "A CASE", title: "Sixteen turns, then one accusation", line: "Ask the question they haven’t prepared for.", session: "casebook" }
      },
      delve: {
        box: {
          label: "FIRST RUN FREE",
          heading: "A new run every week",
          session: "delve",
          button: "Play the first run",
          steps: [GS_STEP_CONNECT, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Play this week’s run"), ", from the first room to its ending."), /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Keep your result."), " It stays in your history.")],
          firstStep: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Play the first run"), ", from the first room to its ending."),
          small: "The first run is free with an account. Every run after it needs the Pass."
        },
        facts: { often: "New every week" },
        tags: [],
        pitch: { h: "A new world every week: fight room by room to the villain at its heart.", ps: [
          "One week it’s a goblin warren, the next a ship adrift in space, then a neon tower or a maze out of Greek myth. Each is a handful of rooms and one villain, won or lost in about half an hour. Pick a hero who can take a blow, slip out of reach, or deal big damage before going down.",
          "Fight whatever stands in your way, and every miss brings the danger a step closer. Say what you try; the die decides. Once a room is clear, the choice is yours: a search might turn up healing or a clue to the villain’s weak spot, but it can cost you. Search a little longer, or push on while you still can."
        ] },
        who: { ai: "Tells the story as your Game Master, voices everyone you meet, and asks what you do next.", server: "Rolls every die, yours and your enemies’, and keeps each room hidden until you walk in." },
        week: { title: "This week’s run", line: "Get Elsie out of the warren beneath Ashford Mill before the ritual is complete.", session: "delve" }
      },
      barrow: {
        box: {
          label: "FIRST CHAPTER FREE",
          heading: "A campaign in two chapters",
          button: "Play Chapter 1",
          steps: [GS_STEP_CONNECT, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Choose a hero"), ", then play at your own pace."), /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Keep your hero."), " They carry on into the next chapter.")],
          small: "The first chapter is free with an account. Every chapter after it needs the Pass."
        },
        facts: { long: "Several sessions", often: "Two chapters, played at your own pace over several sessions" },
        tags: ["Adventure", "Mist, old stone and honest dice"],
        pitch: { h: "Bring the bell home. Keep the hero.", ps: [
          "Mist lies on the marsh, and the village of Hollowmere has lost its bell to the barrow. Go as a fighter, a rogue or a wizard, through the churchyard and Whisperwood to the old stone and the older things beneath it.",
          "Explore a world that stays put, fight with dice nobody can fudge, and stop whenever you like. Finish the quest and your hero carries on, levelled up, into the second chapter, out across the mere to the drowned abbey. Choose your hero."
        ] },
        who: { ai: "Plays the Game Master: narrates the world and turns what you say into moves.", server: "Holds the map, the hero’s sheet and every enemy, rolls every die and keeps the journal." },
        week: { label: "A QUEST", title: "The bell is in the barrow", line: "Bring the Bell of Hollowmere home from the barrow, and stop whenever you like." },
        // Chapter 2's card, for a player past Chapter 1 (label as deployed).
        week2: { label: "A QUEST", title: "The chalice is in the abbey", line: "Bring the Chalice of St. Ebba home from the drowned abbey, and stop whenever you like." }
      },
      hunter: {
        box: {
          label: "ONLY WITH THE PASS",
          heading: "A different day every time",
          session: "hunter",
          steps: [GS_STEP_CONNECT, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Play the day"), ", from grey dawn to firelight."), /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Keep your day."), " It stays in your history.")],
          small: "36,000 Summers Ago comes only with the After Pixels Pass."
        },
        facts: { long: "2 hours", often: "A different day every time you start" },
        tags: [],
        pitch: { h: "The day goes on whether you join it or not.", ps: [
          "It’s grey dawn, 36,000 years ago, and your band is already moving. Hunters head for the cliffs. Gatherers set out for the plateau.",
          "Join them, or go your own way. Whatever you skip, the day carries on without you. You’ll hear what you missed at the fire. Say what you do first."
        ] },
        who: { ai: "Tells the day, speaks for everyone in it and answers whatever you try.", server: "Keeps the time, rolls the dice, tracks where everyone is and records what you do." },
        week: { title: "The day", line: "One day, dawn to firelight. Start it over and it goes differently.", session: "hunter", unmarked: true }
      }
    };
    GS_FACT_LABELS = [["long", "How long"], ["often", "How often"]];
  }
  const GsNeedsPass = ({ gid, text }) => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm", style: { justifyItems: "start" } }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-muted" }, text || "This " + GS_GAMES[gid].ed[0] + " comes with the Pass."), /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: () => gs.go("pass") }, "Get the Pass"));
  };
  const gsWordRow = (guess, answer) => {
    const g = guess.split("");
    const res = g.map(() => "⬛");
    const left = {};
    answer.split("").forEach((ch, i) => {
      if (g[i] === ch) res[i] = "🟩";
      else left[ch] = (left[ch] || 0) + 1;
    });
    g.forEach((ch, i) => {
      if (res[i] !== "🟩" && left[ch]) {
        res[i] = "🟨";
        left[ch] -= 1;
      }
    });
    return res.join("");
  };
  const gsShortDay = (d) => typeof d === "string" ? d.replace(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*day\b/, "$1") : d;
  const gsShareText = (s) => {
    if (s.share == null) return null;
    const link = gsLink(s.gid);
    if (s.shareLines) return [...s.shareLines, link];
    if (s.gid === "word" && s.number) {
      const guesses = s.lines.filter((l) => /^Guess/.test(l[0])).map((l) => l[1]);
      const answer = s.answer || guesses[guesses.length - 1];
      const h = s.hints || 0;
      const head = "Guess No. " + s.number + " · " + (s.loss ? "X" : guesses.length) + "/6" + (h ? " · " + h + (h === 1 ? " hint " : " hints ") + "💡".repeat(h) : "");
      return [head, "", ...guesses.map((g) => gsWordRow(g, answer)), link];
    }
    if (s.shareHead) return [s.shareHead, ...s.rows || [], link];
    if (s.kind === "delve") return ["Delve 🎲 " + s.result + ", " + s.reached.toLowerCase(), "🎲 " + s.lines.length + " rolls  ⏳ threat " + s.tracks.threat + "/" + s.tracks.threatMax, link];
    if (s.kind === "case") return [s.game + " 🔎 " + s.result, s.figures.join(" · "), link];
    return [s.game + " · " + s.share, link];
  };
  const GsShareText = ({ lines }) => {
    const shown = [];
    (lines || []).forEach((l) => {
      if (l === "" && shown.length) shown[shown.length - 1] += "\n";
      else shown.push(l);
    });
    return /* @__PURE__ */ React$1.createElement(DS.Card, { style: { gap: 4, justifyItems: "start" } }, lines ? shown.map((l, i) => /* @__PURE__ */ React$1.createElement("span", { key: i, className: "gs-num-text", style: { overflowWrap: "anywhere", whiteSpace: "pre-line" } }, /\n$/.test(l) ? l + "​" : l)) : /* @__PURE__ */ React$1.createElement(GsGap, null));
  };
  const GsSharePopup = ({ open, onClose, lines, linkOnly }) => {
    const [copied, setCopied] = React$1.useState(false);
    React$1.useEffect(() => {
      if (!open) setCopied(false);
    }, [open]);
    const copy = () => {
      Promise.resolve(lbCopy(lines)).then((ok) => ok && setCopied(true));
    };
    return /* @__PURE__ */ React$1.createElement(
      DS.Popup,
      {
        open,
        onClose,
        kind: "panel",
        title: linkOnly ? "Share this game" : "Share this result",
        actions: lines && /* @__PURE__ */ React$1.createElement(DS.Button, { done: copied, doneLabel: "Copied", onClick: copy }, "Copy")
      },
      /* @__PURE__ */ React$1.createElement(GsShareText, { lines })
    );
  };
  const gsHeadGame = (s) => s.gid && GS_GAMES[s.gid] ? GS_GAMES[s.gid].name : s.game;
  const gsHeadDay = (d) => typeof d === "string" ? gsShortDay(d.split(",")[0]).replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*/, "$1") : d;
  const gsHeadTitle = (s, ed) => ed ? ed.title || "No. " + ed.n : s.title || (s.number != null ? "No. " + s.number : null);
  const GsSessHead = ({ art, label, title, actions, replay }) => /* @__PURE__ */ React$1.createElement("section", { className: "gs-sess-head" }, /* @__PURE__ */ React$1.createElement(GsCover, { art, fill: true }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-sess-text" }, replay ? /* @__PURE__ */ React$1.createElement("div", { className: "gs-sess-labelrow" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-sess-label" }, label), /* @__PURE__ */ React$1.createElement(DS.Tag, { kind: "daily" }, "Replay")) : /* @__PURE__ */ React$1.createElement("span", { className: "gs-sess-label" }, label), /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1 gs-sess-title" }, title), actions && /* @__PURE__ */ React$1.createElement("div", { className: "gs-sess-acts" }, actions)));
  const gsEdMine = (gid) => {
    const c = PZ[gid];
    const ids = (GS_ED_SIDS || {})[gid] || {};
    const live = c ? c.liveSid.replace(/-begun$/, "-live") : ids.live;
    return [c && (c.todayBase || c.today), live, live && gsBegunId(live), ...Object.values(ids), ...gid === "escape" && typeof ES_SIDS !== "undefined" ? Object.values(ES_SIDS) : []].filter(Boolean);
  };
  const gsNoPlay = (gs, gid) => {
    if (gsFresh(gs) || gs.review && gs.review.never === gid) return true;
    if (gs.view === "free" && (gid === "escape" || gid === "delve")) return cprFirstState(gs, gid) === "none";
    if (gs.view === "pass") return !!(PZ[gid] || GS_ED_SIDS[gid]) && !phThis(gs, gid);
    return !!PZ[gid] && gs.view !== "out" && GS_GAMES[gid].free && !phThis(gs, gid);
  };
  const gsThisEdOf = (gs, gid) => {
    const c = PZ[gid];
    const ids = (GS_ED_SIDS || {})[gid] || {};
    const live = gs.review && gs.review.week === "live";
    if (gsNoPlay(gs, gid)) return null;
    if (live) return c ? c.liveSid : ids.live ? gsLiveSid(ids.live, gs) : null;
    return c ? c.today : gsEdPick(gid, gs) || ids.average;
  };
  const gsThisEdSid = (gs, sid) => {
    const s = GS_SESSIONS[sid];
    const gid = s && s.gid;
    if (!gid) return sid;
    if (!gsEdMine(gid).some((m) => GS_SESSIONS[m] === s)) return sid;
    const to = gsThisEdOf(gs, gid);
    return to === null ? null : GS_SESSIONS[to] ? to : sid;
  };
  const gsEdFollow = (gs) => {
    const r = gs.route;
    const s = r.name === "session" && GS_SESSIONS[r.id];
    const gid = s && s.gid;
    if (!gid || !gsEdMine(gid).length || gsEdMine(gid).some((m) => GS_SESSIONS[m] === s)) return;
    const to = gsThisEdOf(gs, gid);
    if (to) gs.go("session", { id: to });
    else gs.go(GS_GAMES[gid].route, { page: "record" });
  };
  const GsSessionRecord = () => {
    const gs = useGs();
    const sid = gsThisEdSid(gs, gs.route.id);
    const s = GS_SESSIONS[sid];
    const [share, setShare] = React$1.useState(false);
    const linkOnly = s.share == null && s.kind === "day" && !s.live;
    const text = linkOnly ? ["https://afterpixels.com/" + GS_GAMES[s.gid].route] : gsShareText(s);
    const closeShare = () => setShare(false);
    const ed = gsSessEd ? gsSessEd(gs, sid) : null;
    const over = !!s.gid && gsStartsOver(s.gid);
    const canPlay = !s.gid || gs.view === "pass" || GS_GAMES[s.gid].free || !!PH_FIRST && PH_FIRST[s.gid] === (s.phEd || s.edKey);
    const kept = !canPlay && (s.live || over && s.restarted);
    const again = over && canPlay ? /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: () => gs.play(s.game, sid) }, "Play again") : null;
    const back = s.gid && /* @__PURE__ */ React$1.createElement("div", { className: "gs-wrap gs-backbar", style: { paddingTop: 24 } }, /* @__PURE__ */ React$1.createElement(LbBackTo, { gid: s.gid }));
    const list = s.lines.length > 0 ? /* @__PURE__ */ React$1.createElement(DS.SessionMoves, { s }) : null;
    const Body = GS_SESSION_BODY && GS_SESSION_BODY[s.gid];
    const body = Body ? /* @__PURE__ */ React$1.createElement(Body, { s, sid }) : list;
    const title = gsHeadTitle(s, ed);
    const label = gsHeadGame(s) + " · " + gsHeadDay(gsSessDate(s));
    const art = s.art;
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, back, /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(GsSessHead, { art, label, title, replay: !!s.replay, actions: kept ? /* @__PURE__ */ React$1.createElement(GsNeedsPass, { gid: s.gid, text: "This session is kept. Carrying it on comes with the Pass." }) : s.live ? /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: () => gs.play(s.game, sid) }, "Play") : /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, again, text && /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: () => setShare(true) }, "Share")) }), !Body && /* @__PURE__ */ React$1.createElement(DS.SessionResult, { s, title }), body, s.credit && /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-muted", style: { overflowWrap: "anywhere", maxWidth: "72ch" } }, GS_BARROW_CREDIT), /* @__PURE__ */ React$1.createElement(GsSharePopup, { open: share, onClose: closeShare, lines: text, linkOnly })));
  };
  const GsSessionGone = ({ gid }) => {
    const gs = useGs();
    React$1.useEffect(() => {
      gs.go(GS_GAMES[gid].route, { page: "record", replace: true });
    }, []);
    return null;
  };
  const GsSession = () => {
    const gs = useGs();
    const r = gs.route;
    if (!GS_SESSIONS[r.id]) return /* @__PURE__ */ React$1.createElement(GsNotFound, null);
    return gsThisEdSid(gs, r.id) === null ? /* @__PURE__ */ React$1.createElement(GsSessionGone, { gid: GS_SESSIONS[r.id].gid }) : /* @__PURE__ */ React$1.createElement(GsSessionRecord, null);
  };
  const pgeW = (gid, n = 0) => GS_GAMES[gid].ed[n];
  const pgeNoNum = (gid) => !GS_GAMES[gid].daily && gsRhythm(gid) !== "daily";
  const pgeRowTitle = (gid, e) => pgeNoNum(gid) ? pgeW(gid).charAt(0).toUpperCase() + pgeW(gid).slice(1) + " " + e.n + " · " + e.title : e.title ? "#" + e.n + " · " + e.name : e.name;
  const pgeInfo = (e) => ({ len: gsGameTime(e.gid), who: null });
  const pgeDated = (gid) => !!gsRhythm(gid);
  const pgePlayed = (e) => !!e.status && e.status.kind !== "none" && e.status.kind !== "live";
  const pgeEds = (gs, gid) => edList(gs, gid).map((e) => ({
    ...e,
    name: edName(e),
    when: pgeDated(gid) && e.date ? lbShort(e.date) : void 0,
    played: pgePlayed(e),
    live: !!e.status && e.status.kind === "live",
    held: edNeedsPass(gs, e),
    info: pgeInfo(e),
    hay: phHay(gid, e.key, e.title, pgeDated(gid) && e.date ? phParse(e.date) : null) + " " + pgeRowTitle(gid, { ...e, name: edName(e) }).toLowerCase()
  }));
  const pgePlayedText = (e) => e.live ? "You’re partway through this " + pgeW(e.gid) + "." : "You’ve played this " + pgeW(e.gid) + "." + (gsStartsOver(e.gid) && !e.held ? " To start it over, paste this into your AI." : "");
  let pgeOnceText;
  const pgeScroll = (el) => {
    for (let n = el && el.parentElement; n; n = n.parentElement) {
      const o = getComputedStyle(n).overflowY;
      if ((o === "auto" || o === "scroll") && n.scrollHeight > n.clientHeight) {
        n.scrollTop = 0;
        return;
      }
    }
    gsScrollTop();
  };
  const usePgeList = (gid) => {
    const gs = useGs();
    const k0 = gs.route.pgeList && gs.route.pgeList.gid === gid && gs.route.pgeList || {};
    const [st, setSt] = React$1.useState({ q: k0.q || "", show: k0.show || "all", sort: k0.sort || "new", pg: k0.pg || 0, open: k0.open || gs.route.pgeOpen || null });
    React$1.useEffect(() => {
      gs.keep({ pgeList: { gid, ...st } });
    }, [st]);
    const wait = useGsPart([st.q, st.show, st.sort, st.pg]);
    const box = React$1.useRef(null);
    const set = (k, v) => setSt((p) => ({ ...p, [k]: v, pg: k === "pg" ? v : k === "open" ? p.pg : 0 }));
    const clear = () => setSt((p) => ({ ...p, q: "", show: "all", pg: 0 }));
    const s = phNorm(st.q);
    const all = pgeEds(gs, gid);
    let items = all.filter((x) => (st.show === "all" || st.show === "played" && x.played || st.show === "none" && !x.played || st.show === "can" && !x.held) && phMatch(x.hay, s));
    if (st.sort === "old") items = items.reverse();
    const size = 24;
    const pages = Math.max(1, Math.ceil(items.length / size));
    let pg = Math.min(st.pg, pages - 1);
    if (!k0.pg && st.open && st.pg === 0) {
      const i = items.findIndex((x) => x.key === st.open);
      if (i >= size) pg = Math.floor(i / size);
    }
    return { ...st, s, wait, box, set, clear, pages, pg, rows: items.slice(pg * size, pg * size + size), go: (x) => {
      set("pg", x);
      pgeScroll(box.current);
    } };
  };
  const PgeEmpty = ({ f }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-nomatch" }, /* @__PURE__ */ React$1.createElement("p", null, "Nothing matches that."), /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: f.clear }, "Clear all"));
  const pgeList = (gs, gid, extra) => gs.go(GS_GAMES[gid].route, { page: "record", list: true, ...extra || {} });
  const pgeHistory = (gs, gid, e) => gs.go("history", e ? { game: gid, q: pgeNoNum(gid) ? e.title : "#" + e.n, from: gid } : { game: gid, from: gid });
  const PgeListPage = ({ gid }) => {
    const gs = useGs();
    const g = GS_GAMES[gid];
    const f = usePgeList(gid);
    const fromLib = !!gs.route.fromLib;
    const title = g.edAll || "Every " + pgeW(gid);
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbBack, { label: g.name, onClick: () => fromLib ? gs.back() : gs.go(g.route, { page: "record" }) }), /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1" }, title), /* @__PURE__ */ React$1.createElement("div", { className: "lb-alllay" }, /* @__PURE__ */ React$1.createElement(LbTools, null, /* @__PURE__ */ React$1.createElement(DS.SearchField, { label: "Search", placeholder: !pgeDated(gid) ? "A name" : pgeNoNum(gid) ? "A name or date" : "A number, name or date", value: f.q, onChange: (e) => f.set("q", e.target.value) }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Show", value: f.show, opts: [["all", title], ["none", "Not played"]], onPick: (v) => f.set("show", v) }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Order", value: f.sort, opts: [["new", "Newest first"], ["old", "Oldest first"]], onPick: (v) => f.set("sort", v) })), !f.wait && !f.rows.length ? /* @__PURE__ */ React$1.createElement(PgeEmpty, { f }) : /* @__PURE__ */ React$1.createElement("div", { ref: f.box, className: "lb-box lb-results ed-results", style: { maxWidth: 960, minWidth: 0 } }, f.wait ? /* @__PURE__ */ React$1.createElement(GsPart, { label: "Loading" }) : /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement(DS.RowList, { label: title }, f.rows.map((e) => /* @__PURE__ */ React$1.createElement(DS.ListRow, { key: e.key, title: pgeRowTitle(gid, e), when: e.when, result: e.played ? "Played" : void 0, onClick: () => f.set("open", e.key) }))), /* @__PURE__ */ React$1.createElement(PhPages, { pg: f.pg, pages: f.pages, go: f.go })))), /* @__PURE__ */ React$1.createElement(PgeEdPanel, { gid, k: f.open, onClose: () => f.set("open", null) }));
  };
  const PgeEdPanel = ({ gid, k, onClose }) => {
    const gs = useGs();
    const g = GS_GAMES[gid];
    const last = React$1.useRef(null);
    const e0 = k ? pgeEds(gs, gid).find((x) => x.key === k) : null;
    if (e0) last.current = e0;
    const e = last.current;
    if (!e) return null;
    const text = gsPromptText({ kind: "edition", e });
    const done = e.played && !gsStartsOver(gid);
    const prompt = !done && !e.held;
    const when = !pgeDated(gid) ? null : gsRhythm(gid) === "weekly" ? "week of " + e.date : e.date;
    const hist = e.played && /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", block: true, onClick: () => pgeHistory(gs, gid, e) }, "See in History");
    const acts = prompt && e.played ? /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm", style: { display: "grid", width: "100%" } }, /* @__PURE__ */ React$1.createElement(GsCopyPrompt, { text, block: true }), hist) : prompt ? /* @__PURE__ */ React$1.createElement(GsCopyPrompt, { text, block: true }) : void 0;
    return /* @__PURE__ */ React$1.createElement(DS.Popup, { kind: "panel", open: !!e0, onClose, title: e.title || edLabel(e), actions: acts }, /* @__PURE__ */ React$1.createElement("div", { className: "pge-panel" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, [e.title && (pgeNoNum(gid) ? g.name : g.name + " #" + e.n), when, e.info.len].filter(Boolean).join(" · ").toUpperCase()), e.info.who && /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted", style: { margin: 0 } }, e.info.who), done ? /* @__PURE__ */ React$1.createElement("div", { className: "pge-done" }, /* @__PURE__ */ React$1.createElement(LbResult, { s: e.status }), /* @__PURE__ */ React$1.createElement("p", { style: { margin: 0 } }, pgeOnceText), hist) : e.played && /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted", style: { margin: 0 } }, pgePlayedText(e)), done ? null : e.held ? /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-md", style: { marginTop: e.played ? 0 : -8 } }, /* @__PURE__ */ React$1.createElement(GsNeedsPass, { gid }), hist) : prompt && /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("p", { className: "hw-need gs-small", style: { margin: 0 } }, /* @__PURE__ */ React$1.createElement("b", null, "Connect your AI app first."), " ", /* @__PURE__ */ React$1.createElement(GsHowLink, { label: "How to connect" })), /* @__PURE__ */ React$1.createElement(GsPrompt, { text }))));
  };
  function initGsEditions() {
    pgeOnceText = GS_ONCE_LINE;
  }
  const lbAccess = (gs, id) => gs.view === "pass" || GS_GAMES[id].free ? "all" : GS_GAMES[id].first ? "first" : "none";
  const lbPast = (gs) => gs.view === "pass" || gsLapsed(gs);
  const lbOld = (s, gs) => new Date(/\d{4}$/.test(s) ? s : s + " 2026") < gsEndedOn(gs);
  const lbAchView = (items, access, gs) => {
    const past = lbPast(gs);
    const out = [];
    items.forEach((a) => {
      const earn = access === "all" || access === "first" && a.first;
      const got = a.got;
      if (earn) out.push({ ...a, got, state: got ? "earned" : "todo" });
      else if (got && past) out.push({ ...a, got, state: "kept" });
    });
    return out;
  };
  const lbShort = (d) => {
    const p = d.split(" ");
    return p[0] + " " + p[1].slice(0, 3) + (p[2] ? " " + p[2] : "");
  };
  const LbChev = () => /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "back", size: 16, className: "lb-chev", style: { transform: "rotate(180deg)" } });
  const LbBack = ({ label, onClick }) => /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "lb-back", onClick }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "back", size: 20 }), label));
  const LbBackTo = ({ gid }) => {
    const gs = useGs();
    const p = gs.route.prev;
    const g = GS_GAMES[gid];
    if (p && p.name === "history") return /* @__PURE__ */ React$1.createElement(LbBack, { label: "History", onClick: gs.back });
    const fromLib = p && p.name === g.route && p.page === "record";
    return /* @__PURE__ */ React$1.createElement(LbBack, { label: g.name, onClick: () => fromLib ? gs.back() : gs.go(g.route, { page: "record" }) });
  };
  const LbHead = ({ id, name, more }) => {
    const gs = useGs();
    const g = GS_GAMES[id];
    const a = GS_ART[g.art] || {};
    const eds = !more && gs.view !== "out";
    return /* @__PURE__ */ React$1.createElement("section", { className: "mcp-cover-head lb-head" }, /* @__PURE__ */ React$1.createElement(DS.Cover, { fill: true, ground: a.ground, extend: a.extend }, /* @__PURE__ */ React$1.createElement("span", { dangerouslySetInnerHTML: { __html: a.svg || "" } })), /* @__PURE__ */ React$1.createElement("div", { className: "mcp-cover-head-text" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1" }, name || g.name), /* @__PURE__ */ React$1.createElement("div", { className: "mcp-cover-head-links" }, /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => gs.go(g.route) }, "About this game"), more, eds && /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => pgeList(gs, id, { fromLib: true }) }, g.edLink || "Every " + g.ed[0]))));
  };
  const lbIcon = (k) => k === "ok" ? "check" : k === "bad" ? "error" : null;
  const LbResult = ({ s }) => /* @__PURE__ */ React$1.createElement("span", { className: "lb-v is-" + s.kind }, lbIcon(s.kind) && /* @__PURE__ */ React$1.createElement(DS.Icon, { name: lbIcon(s.kind), size: 20 }), s.label);
  const LbRun = ({ n, unit, weeks: given, locked, figure, pass, on = "Completed", legend }) => {
    useGs();
    const weeks = Array.from({ length: Math.max(0, 10 - given.length) }, (_, i) => ({ id: "empty" + i, day: "", mon: "", month: "", played: false, empty: true })).concat(given);
    const cut = weeks.length - 6;
    const streak = on === "Completed";
    const off = legend || (streak ? "Not played" : "Not completed");
    const word = (w) => (w.frozen ? "frozen" : w.played ? on : streak && w.failed ? "Failed" : off).toLowerCase();
    return /* @__PURE__ */ React$1.createElement("section", { className: "lb-card lb-runcard" + (pass ? " is-pass" : "") }, pass ? /* @__PURE__ */ React$1.createElement("div", { className: "lb-sechead" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, c13CapLb(unit) + " in a row")) : /* @__PURE__ */ React$1.createElement("div", { className: "lb-streakhead" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-figure" }, n), /* @__PURE__ */ React$1.createElement("span", { className: "gs-strong" }, figure || (n === 1 ? unit.replace(/s$/, "") : unit) + " in a row"), weeks.some((w) => w.frozen) && /* @__PURE__ */ React$1.createElement("span", { className: "gs-muted gs-strong" }, "· Frozen")), /* @__PURE__ */ React$1.createElement("div", { className: "lb-runbody" }, /* @__PURE__ */ React$1.createElement(
      "div",
      {
        className: "lb-run",
        style: { gridTemplateColumns: "repeat(" + weeks.length + ", minmax(0, 1fr))" },
        role: "img",
        "aria-label": pass ? "The last " + weeks.length + " " + unit + ", oldest first: " + weeks.filter((w) => !w.empty).map((w) => w.day + " " + w.month).join(", ") : "The last " + weeks.length + " " + unit + ", oldest first: " + weeks.map((w) => w.empty ? "before you started" : w.day + " " + w.month + " " + word(w)).join(", ")
      },
      weeks.map((w, i) => {
        const join = i > 0 && !w.empty && (w.played || w.frozen) && (weeks[i - 1].played || weeks[i - 1].frozen && w.frozen);
        const newMon = !w.empty && (i === 0 || weeks[i - 1].empty || weeks[i - 1].mon !== w.mon);
        const fail = streak && !w.played && !w.frozen && !!w.failed;
        const cls = "lb-wk" + (w.played ? " is-on" : "") + (w.frozen ? " is-fz" : "") + (fail ? " is-fail" : "") + (join ? " is-join" : "") + (w.empty ? " is-empty" : "") + (w.now ? " is-now" : "") + (i < cut ? " is-early" : "") + (i === cut ? " is-cut" : "");
        const body = /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("em", null, /* @__PURE__ */ React$1.createElement("b", { className: "lb-mw" }, newMon ? w.mon : ""), /* @__PURE__ */ React$1.createElement("b", { className: "lb-mn" }, newMon || i === cut && !w.empty ? w.mon : "")), /* @__PURE__ */ React$1.createElement("i", null, fail && /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "close", size: 14 })), /* @__PURE__ */ React$1.createElement("span", null, w.empty ? " " : w.day));
        return /* @__PURE__ */ React$1.createElement("span", { key: w.id, className: cls }, body);
      })
    ), !pass && /* @__PURE__ */ React$1.createElement("ul", { className: "lb-legend" }, /* @__PURE__ */ React$1.createElement("li", null, /* @__PURE__ */ React$1.createElement("i", { className: "is-on" }), on), streak && /* @__PURE__ */ React$1.createElement("li", null, /* @__PURE__ */ React$1.createElement("i", { className: "is-fail" }, /* @__PURE__ */ React$1.createElement("svg", { viewBox: "0 0 12 12", width: "12", height: "12", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("path", { d: "M0 0L12 12M12 0L0 12", stroke: "currentColor", strokeWidth: "1.5", fill: "none" }))), "Failed"), /* @__PURE__ */ React$1.createElement("li", null, /* @__PURE__ */ React$1.createElement("i", null), off), weeks.some((w) => w.frozen) && /* @__PURE__ */ React$1.createElement("li", null, /* @__PURE__ */ React$1.createElement("i", { className: "is-fz" }), "Frozen"))));
  };
  const LbRunPass = ({ unit, weeks }) => /* @__PURE__ */ React$1.createElement(LbRun, { unit, weeks: weeks.map((w) => ({ ...w, played: false, frozen: true, now: false })), pass: true });
  const lbBadgeSvg = ([bg, shapes], got) => '<svg viewBox="0 0 48 48" aria-hidden="true">' + (got ? '<rect width="48" height="48" fill="' + bg + '"/>' : "") + shapes.map(([t, a, c]) => "<" + t + " " + a + (got ? ' fill="' + c + '"' : ' fill="none" stroke="#918B80" stroke-width="1.5"') + "/>").join("") + "</svg>";
  const LbBadge = ({ art, got }) => /* @__PURE__ */ React$1.createElement("span", { className: "lb-badge" + (got ? "" : " is-todo") }, /* @__PURE__ */ React$1.createElement("span", { className: "lb-badge-art", dangerouslySetInnerHTML: { __html: lbBadgeSvg(art, got) } }));
  const c13CapLb = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const LB_GROUNDS = ["#1D1B3A", "#421A28", "#163328"];
  const LB_SHAPES = [
    (c) => [["rect", 'x="10" y="10" width="20" height="20"', c], ["circle", 'cx="34" cy="34" r="7"', "#F2EBE0"]],
    (c) => [["path", 'd="M8 40L24 10L40 40Z"', c]],
    (c) => [["circle", 'cx="24" cy="24" r="13"', c], ["rect", 'x="8" y="38" width="32" height="4"', "#F2EBE0"]],
    (c) => [8, 18, 28, 38].map((x) => ["rect", 'x="' + (x - 3) + '" y="14" width="6" height="20"', c])
  ];
  const LB_INKS = ["#E5A63B", "#328A88", "#D66847", "#A390B2", "#4CC38A"];
  const lbAutoBadges = (items) => Object.fromEntries(items.map((a, i) => [a.k, [LB_GROUNDS[i % 3], LB_SHAPES[i % 4](LB_INKS[i % 5])]]));
  const lbAchLine = (a) => a.got ? "Earned " + a.got : a.of ? a.have + " of " + a.of : "Not earned yet";
  const lbDistinct = (f) => (plays) => {
    const seen = /* @__PURE__ */ new Set();
    return plays.filter((p) => {
      const v = f(p);
      if (!v || seen.has(v)) return false;
      seen.add(v);
      return true;
    });
  };
  const lbAchEarned = (list) => list.filter((a) => a.got).length;
  const LbAch = ({ items, badges, access, ended, ed }) => {
    const gs = useGs();
    const [open, setOpen] = React$1.useState(null);
    const list = lbAchView(items, access, gs);
    const kept = list.some((a) => a.state === "kept");
    const of = kept ? items.length : list.length;
    return /* @__PURE__ */ React$1.createElement("section", { className: "lb-card" }, /* @__PURE__ */ React$1.createElement("div", { className: "lb-sechead" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, "Achievements"), list.length > 0 && /* @__PURE__ */ React$1.createElement("span", { className: "gs-muted" }, lbAchEarned(list) + " of " + of + " earned")), access === "first" && /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, "These are the achievements the first " + (ed || ["edition"])[0] + " can earn. Every " + (ed || ["edition"])[0] + " after it needs the Pass."), kept && /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, "You can’t earn the rest until the Pass returns."), /* @__PURE__ */ React$1.createElement("ul", { className: "lb-ach" }, list.map((a) => /* @__PURE__ */ React$1.createElement("li", { key: a.k }, /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "lb-achbtn", onClick: () => setOpen(a) }, /* @__PURE__ */ React$1.createElement(LbBadge, { art: badges[a.k], got: !!a.got }), /* @__PURE__ */ React$1.createElement("span", { className: "lb-achtx" }, /* @__PURE__ */ React$1.createElement("span", { className: "lb-ach-n" }, a.n), /* @__PURE__ */ React$1.createElement("span", { className: "lb-ach-sub" }, a.how), !a.got && /* @__PURE__ */ React$1.createElement("span", { className: "lb-ach-st" }, lbAchLine(a))))))), /* @__PURE__ */ React$1.createElement(DS.Popup, { open: !!open, onClose: () => setOpen(null), title: open ? open.n : "", actions: /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: () => setOpen(null) }, "Close") }, open && /* @__PURE__ */ React$1.createElement("div", { className: "lb-achpop" }, /* @__PURE__ */ React$1.createElement(LbBadge, { art: badges[open.k], got: !!open.got }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement("p", null, open.how), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, lbAchLine(open))))));
  };
  const lbDate = (d) => d.getDate() + " " + d.toLocaleString("en-GB", { month: "long" }) + (d.getFullYear() !== 2026 ? " " + d.getFullYear() : "");
  const lbMonth = (d) => d.toLocaleString("en-GB", { month: "long" }) + (d.getFullYear() !== 2026 ? " " + d.getFullYear() : "");
  const lbRunOf = (list) => list.slice(0, 10).reverse().map((x, i, a) => {
    const p = x.date.split(" ");
    return { id: x.id, day: p[0], mon: p[1].slice(0, 3), month: p[1], played: x.done != null ? x.done : x.played, failed: !!x.failed, now: i === a.length - 1 };
  });
  const lbFrozen = (weeks, list, get) => ({ weeks: weeks.map((w) => {
    const frozen = !lbOld(w.day + " " + w.month + " 2026");
    return { ...w, frozen, now: frozen ? false : w.now };
  }), n: lbStreak(list.filter((x) => lbOld(get(x)))) });
  const lbStreak = (list) => {
    let n = 0;
    const l = list[0] && !list[0].done ? list.slice(1) : list;
    for (const x of l) {
      if (!x.done) break;
      n += 1;
    }
    return n;
  };
  const LbChoice = ({ label, value, opts, onPick }) => /* @__PURE__ */ React$1.createElement("div", { className: "lb-choicegrp", role: "group", "aria-label": label }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-field-label" }, label), /* @__PURE__ */ React$1.createElement("div", { className: "lb-choice" }, opts.map(([v, l]) => /* @__PURE__ */ React$1.createElement("button", { key: v, type: "button", "aria-pressed": value === v, onClick: () => onPick(v) }, l))));
  const lbfParts = (children) => {
    let search = null;
    const choices = [];
    React$1.Children.toArray(children).forEach((k) => {
      if (!React$1.isValidElement(k)) return;
      if (k.type === LbChoice) choices.push(k.props);
      else if (k.type === DS.SearchField) search = k;
    });
    return { search, choices };
  };
  const lbfLabel = (c) => (c.opts.find(([v]) => v === c.value) || c.opts[0])[1];
  const lbfOn = (c) => c.value !== c.opts[0][0];
  const lbfGames = (g, choices) => {
    const pick = (l) => {
      const c = choices.find((x) => x.label === l);
      return c ? c.value : "all";
    };
    const cat = pick("Genre");
    const rhy = pick("Schedule");
    return g.opts.slice(1).filter(([v]) => v === g.value || (cat === "all" || GS_GAMES[v].category === cat) && (rhy === "all" || gsRhythm(v) === rhy));
  };
  const LbGamePick = ({ g, list, onBack }) => {
    const [q, setQ] = React$1.useState("");
    const s = gsNorm(q);
    const rows = [["all", "All games"]].concat(list).filter(([, l], i) => i === 0 || !s || gsNorm(l).includes(s));
    return /* @__PURE__ */ React$1.createElement("div", { className: "lbf-pick" }, /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "lbf-back", onClick: onBack }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "back", size: 16 }), "Filters"), /* @__PURE__ */ React$1.createElement(DS.SearchField, { label: "Find a game", placeholder: "Name", value: q, onChange: (e) => setQ(e.target.value) }), /* @__PURE__ */ React$1.createElement("ul", { className: "lbf-plist", role: "list" }, rows.map(([v, l]) => /* @__PURE__ */ React$1.createElement("li", { key: v }, /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "lbf-prow", "aria-pressed": v === g.value, onClick: () => {
      g.onPick(v);
      onBack();
    } }, /* @__PURE__ */ React$1.createElement("span", null, l), v === g.value ? /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "check", size: 16 }) : /* @__PURE__ */ React$1.createElement("span", { className: "lbf-pgap" })))), rows.length === 1 && s && /* @__PURE__ */ React$1.createElement("li", { className: "lbf-pnone" }, "No game called that.")));
  };
  const LbFilters = ({ children }) => {
    const { search, choices } = lbfParts(children);
    const [open, setOpen] = React$1.useState(false);
    const [deep, setDeep] = React$1.useState(false);
    const on = choices.filter(lbfOn);
    const g = choices.find((c) => c.label === "Game");
    const close = () => {
      setOpen(false);
      setDeep(false);
    };
    const clear = () => {
      on.forEach((c) => c.onPick(c.opts[0][0]));
      setDeep(false);
    };
    const done = /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: close }, "Done");
    return /* @__PURE__ */ React$1.createElement("div", { className: "lbf-top" }, /* @__PURE__ */ React$1.createElement("div", { className: "lbf-bar" }, /* @__PURE__ */ React$1.createElement("div", { className: "lbf-search" }, search), /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: () => setOpen(true) }, on.length ? "Filters · " + on.length : "Filters")), /* @__PURE__ */ React$1.createElement(DS.Popup, { kind: "panel", open, onClose: close, title: "Filters", actions: on.length ? /* @__PURE__ */ React$1.createElement(DS.ButtonPair, null, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: clear }, "Clear"), done) : done }, deep && g ? /* @__PURE__ */ React$1.createElement(LbGamePick, { g, list: lbfGames(g, choices), onBack: () => setDeep(false) }) : /* @__PURE__ */ React$1.createElement("div", { className: "lbf-groups" }, choices.map((c) => c === g ? /* @__PURE__ */ React$1.createElement("div", { key: c.label, className: "lbf-grow" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-field-label" }, "Game"), /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "lbf-prow is-open", onClick: () => setDeep(true) }, /* @__PURE__ */ React$1.createElement("span", null, lbfLabel(c)), /* @__PURE__ */ React$1.createElement(LbChev, null))) : /* @__PURE__ */ React$1.createElement(LbChoice, { key: c.label, ...c })))));
  };
  const LbTools = LbFilters;
  const lbCopy = (lines) => {
    const was = document.activeElement;
    const t = lines.join("\n");
    const ta = document.createElement("textarea");
    ta.value = t;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, t.length);
    const forced = /[?&]copy=fail(&|$)/.test(window.location.search);
    let ok = false;
    try {
      ok = !forced && document.execCommand("copy");
    } catch (e) {
    }
    document.body.removeChild(ta);
    if (was && was !== document.body && was.focus) was.focus({ preventScroll: true });
    if (ok) return true;
    if (forced || !navigator.clipboard) return false;
    return navigator.clipboard.writeText(t).then(() => true, () => false);
  };
  const LbShare = ({ lines }) => {
    const [open, setOpen] = React$1.useState(false);
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "main", onClick: () => setOpen(true) }, "Share"), /* @__PURE__ */ React$1.createElement(GsSharePopup, { open, onClose: () => setOpen(false), lines }));
  };
  const LbActions = ({ label = "Go to session", onClick, slot, bare }) => /* @__PURE__ */ React$1.createElement("div", { className: "lb-foot" }, !bare && /* @__PURE__ */ React$1.createElement(DS.Button, { onClick }, label), slot && /* @__PURE__ */ React$1.createElement("div", { className: "lb-slot gs-muted" }, slot));
  const CprPassEnd = ({ text, className, nostop }) => {
    const gs = useGs();
    const head = text.slice(0, -"the Pass.".length);
    return /* @__PURE__ */ React$1.createElement("p", { className }, head, /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-inlink", onClick: () => gs.go("pass") }, "the Pass"), !nostop && ".");
  };
  const lbNowLabel = (gid) => {
    const r = gsRhythm(gid);
    return r === "daily" ? "TODAY" : r === "weekly" ? "THIS WEEK" : "A " + GS_GAMES[gid].ed[0].toUpperCase();
  };
  const LbNowResult = ({ s, tag }) => s.kind === "live" || tag ? /* @__PURE__ */ React$1.createElement("span", { className: "lb-big" }, /* @__PURE__ */ React$1.createElement(LbResult, { s })) : /* @__PURE__ */ React$1.createElement("p", { className: "gs-vd is-" + (s.kind === "ok" ? "ok" : "over") }, s.label);
  const LbNowCard = ({ gid, label, title, result, tag, play, open, next, pass, passText = "Keep playing with the Pass.", bare, span, className, children }) => /* @__PURE__ */ React$1.createElement("section", { className: "lb-card" + (className ? " " + className : ""), style: span ? { gridColumn: "1 / -1" } : void 0 }, /* @__PURE__ */ React$1.createElement("div", { className: "lb-now-in" }, /* @__PURE__ */ React$1.createElement("div", { className: "lb-top" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, label || lbNowLabel(gid)), /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-sec" }, title)), result && /* @__PURE__ */ React$1.createElement(LbNowResult, { s: result, tag })), children), /* @__PURE__ */ React$1.createElement(LbActions, { label: play ? "Play" : void 0, onClick: play || open, bare, slot: pass ? /* @__PURE__ */ React$1.createElement(CprPassEnd, { className: "gs-pu-wrap", text: passText, nostop: pass === "nostop" }) : next }));
  const LbFreshNow = ({ gid, title, line, next, onPlay, span }) => /* @__PURE__ */ React$1.createElement(LbNowCard, { gid, title, play: onPlay, next, span }, /* @__PURE__ */ React$1.createElement("p", null, line));
  const lbWeekDone = (gs) => (gs.review && gs.review.week) !== "live";
  const lbNow = (gs, id) => {
    const p = (PZ[id] || id === "casebook" || id === "delve") && (gs.view === "pass" || !PH_FIRST[id]) ? phThis(gs, id) : null;
    return p ? { status: p.status, open: () => p.open(gs) } : null;
  };
  const GsCover = ({ art, fit, fill }) => {
    const a = GS_ART[art] || {};
    let svg = a.svg || "";
    if (fill) return /* @__PURE__ */ React$1.createElement(DS.Cover, { fill: true, ground: a.ground || "indigo", extend: a.extend || "centre" }, /* @__PURE__ */ React$1.createElement("span", { style: { display: "block" }, dangerouslySetInnerHTML: { __html: svg } }));
    if (fit) svg = svg.replace("xMidYMid slice", a.extend === "bottom" ? "xMidYMax meet" : "xMidYMid meet");
    return /* @__PURE__ */ React$1.createElement(DS.Cover, { className: fit ? "gs-cover-fit is-" + (a.ground || "indigo") : "" }, /* @__PURE__ */ React$1.createElement("span", { style: { display: "contents" }, dangerouslySetInnerHTML: { __html: svg } }));
  };
  const GS_ART_MOTION = ["groups", "casebook", "hunter"];
  const I = (c) => /* @__PURE__ */ React$1.createElement("i", { className: c });
  const GS_ART_LOCAL = {
    murder: { bg: "is-wine", body: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, I("ga-m-ring"), I("ga-m-bar"), I("ga-m-cap")) },
    escape: { bg: "", body: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, I("ga-e-door"), I("ga-e-knob"), I("ga-e-win")) },
    delve: { bg: "is-wine", body: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, I("ga-d-out"), I("ga-d-in"), I("ga-d-st"), I("ga-d-st2"), I("ga-d-st3"), I("ga-d-post l"), I("ga-d-post r"), I("ga-d-fl l"), I("ga-d-fl r")) }
  };
  const GS_RATIO = { banner: "mcp-art-2", square: "mcp-art-1", landscape: "mcp-art-43", wide: "mcp-art-3" };
  const GsArt = ({ art, shape }) => {
    if (GS_ART_MOTION.includes(art)) return /* @__PURE__ */ React$1.createElement(DS.GameArt, { art, shape });
    const p = GS_ART_LOCAL[art];
    if (!p) {
      const a = GS_ART[art] || {};
      if (!shape || !GS_RATIO[shape]) return /* @__PURE__ */ React$1.createElement(GsCover, { art });
      const svg = (a.svg || "").replace("xMidYMid slice", a.extend === "bottom" ? "xMidYMax meet" : "xMidYMid meet");
      return /* @__PURE__ */ React$1.createElement("div", { className: "mcp-art " + GS_RATIO[shape] + (a.ground && a.ground !== "indigo" ? " is-" + a.ground : ""), style: { position: "relative" }, "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("span", { style: { position: "absolute", inset: 0, display: "grid" }, dangerouslySetInnerHTML: { __html: svg.replace("<svg ", '<svg style="width:100%;height:100%;display:block" ') } }));
    }
    return /* @__PURE__ */ React$1.createElement("div", { className: "mcp-art " + GS_RATIO[shape] + " " + p.bg, "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-st" }, p.body));
  };
  const useGsArtHost = () => {
    const ref = React$1.useRef(null);
    React$1.useEffect(() => {
      const host = ref.current && ref.current.closest(".gs-host");
      if (!host) return void 0;
      const on = (e) => {
        if (e.pointerType !== "mouse" && !e.target.closest(":is(a, button):not(.mcp-art-link)")) host.classList.add("is-on");
      };
      const off = () => host.classList.remove("is-on");
      host.addEventListener("pointerdown", on);
      ["pointerup", "pointercancel", "pointerleave"].forEach((t) => host.addEventListener(t, off));
      return () => {
        host.removeEventListener("pointerdown", on);
        ["pointerup", "pointercancel", "pointerleave"].forEach((t) => host.removeEventListener(t, off));
      };
    }, []);
    return ref;
  };
  const GsPassTag = () => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-tagbtn", "aria-label": "Pass. See the Pass", onClick: () => gs.go("pass") }, /* @__PURE__ */ React$1.createElement(DS.Tag, { kind: "locked" }, "Pass"));
  };
  const GsTagList = ({ tags, ed }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-tags" }, tags.map((t, i) => t === "FREE" ? /* @__PURE__ */ React$1.createElement(DS.Tag, { key: i, kind: "free" }, "Free") : t === "FIRST" ? /* @__PURE__ */ React$1.createElement(DS.Tag, { key: i, kind: "free" }, "First " + (ed ? ed[0] : "edition") + " free") : t === "PASS" ? /* @__PURE__ */ React$1.createElement(GsPassTag, { key: i }) : /* @__PURE__ */ React$1.createElement(DS.Tag, { key: i, kind: "daily" }, t)));
  const GsSteps = ({ items, row }) => /* @__PURE__ */ React$1.createElement("ol", { className: "gs-steps" + (row ? " is-row" : "") }, items.map((it, i) => /* @__PURE__ */ React$1.createElement("li", { key: i, className: "gs-step" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-num" }, i + 1), /* @__PURE__ */ React$1.createElement("div", null, it))));
  const GsWhoCols = ({ ai, server }) => /* @__PURE__ */ React$1.createElement("div", { className: "gs-cols2" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm", style: { alignContent: "start" } }, /* @__PURE__ */ React$1.createElement("h3", { className: "mcp-t-card" }, "Your AI"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, ai)), /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm", style: { alignContent: "start" } }, /* @__PURE__ */ React$1.createElement("h3", { className: "mcp-t-card" }, "The game engine"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, server)));
  const GS_COMPARE = [
    { name: "Play earlier editions", free: false },
    { name: "The full game catalogue", free: false },
    { name: "New releases", free: false },
    { name: "Free games", free: true },
    { name: "The start of select games", free: true },
    { name: "Streaks and achievements in every game you can play", free: true },
    { name: "Your results and history", free: true },
    { name: "Sharing a result", free: true }
  ];
  const GsCmpMark = ({ on }) => on ? /* @__PURE__ */ React$1.createElement("span", { className: "gs-cmp-cell" }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "check" }), /* @__PURE__ */ React$1.createElement("span", { className: "gs-vh" }, "Included")) : /* @__PURE__ */ React$1.createElement("span", { className: "gs-cmp-cell gs-muted" }, /* @__PURE__ */ React$1.createElement("span", { "aria-hidden": "true" }, "–"), /* @__PURE__ */ React$1.createElement("span", { className: "gs-vh" }, "Not included"));
  const GsCompare = ({ foot }) => /* @__PURE__ */ React$1.createElement("section", { className: "gs-cmp", "aria-labelledby": "gs-cmp-h" }, /* @__PURE__ */ React$1.createElement("h2", { id: "gs-cmp-h", className: "mcp-t-sec gs-cmp-h" }, "What you get"), /* @__PURE__ */ React$1.createElement("div", { role: "table", "aria-labelledby": "gs-cmp-h", className: "gs-cmp-t" }, /* @__PURE__ */ React$1.createElement("div", { role: "row", className: "gs-cmp-tr is-head" }, /* @__PURE__ */ React$1.createElement("span", { role: "columnheader" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-vh" }, "What you get")), /* @__PURE__ */ React$1.createElement("span", { role: "columnheader", className: "gs-cmp-cell mcp-t-card" }, "Free"), /* @__PURE__ */ React$1.createElement("span", { role: "columnheader", className: "gs-cmp-cell gs-cmp-band mcp-t-card" }, "Pass")), GS_COMPARE.map((r) => /* @__PURE__ */ React$1.createElement("div", { role: "row", key: r.name, className: "gs-cmp-tr" }, /* @__PURE__ */ React$1.createElement("span", { role: "rowheader", className: "gs-cmp-label" }, /* @__PURE__ */ React$1.createElement("b", null, r.name), r.sub && /* @__PURE__ */ React$1.createElement("span", { className: "gs-muted" }, r.sub)), /* @__PURE__ */ React$1.createElement("span", { role: "cell" }, /* @__PURE__ */ React$1.createElement(GsCmpMark, { on: r.free })), /* @__PURE__ */ React$1.createElement("span", { role: "cell", className: "gs-cmp-band" }, /* @__PURE__ */ React$1.createElement(GsCmpMark, { on: true })))), /* @__PURE__ */ React$1.createElement("div", { className: "gs-cmp-tr is-foot", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("span", null), /* @__PURE__ */ React$1.createElement("span", null), /* @__PURE__ */ React$1.createElement("span", { className: "gs-cmp-band" }))), foot);
  const GsSoonCard = ({ g }) => {
    const gs = useGs();
    const a = GS_ART[g.art] || {};
    return /* @__PURE__ */ React$1.createElement(
      DS.SoonCard,
      {
        art: /* @__PURE__ */ React$1.createElement(DS.Cover, { fill: true, ground: a.ground, extend: a.extend }, /* @__PURE__ */ React$1.createElement("span", { style: { display: "block" }, dangerouslySetInnerHTML: { __html: a.svg || "" } })),
        label: g.label,
        title: g.name,
        line: g.line,
        play: g.play,
        onPlay: g.play ? () => gs.go(g.route) : void 0
      }
    );
  };
  const gsKeepLast = (s) => {
    const i = s.lastIndexOf(" ");
    const j = i > 0 ? s.lastIndexOf(" ", i - 1) : -1;
    return j < 0 ? s : /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, s.slice(0, j + 1), /* @__PURE__ */ React$1.createElement("span", { style: { whiteSpace: "nowrap" } }, s.slice(j + 1)));
  };
  const GsTile = ({ id, pass, first, page }) => {
    const gs = useGs();
    const g = GS_GAMES[id];
    const host = useGsArtHost();
    const soon = !page && !!g.soon;
    return /* @__PURE__ */ React$1.createElement(
      DS.GameTile,
      {
        className: soon ? "gs-host" : "mcp-art-host gs-host",
        soon,
        first: !page && !!first,
        art: /* @__PURE__ */ React$1.createElement("div", { ref: soon ? void 0 : host }, /* @__PURE__ */ React$1.createElement(GsArt, { art: g.art, shape: "square" })),
        pass: !!pass,
        onPass: () => gs.go("pass"),
        title: soon ? g.name : /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "mcp-gtile-open mcp-art-link", onClick: () => gs.go(g.route, page ? { page } : void 0) }, g.name),
        kind: gsKind(g.category)
      }
    );
  };
  const GsAvatar = ({ big, btn }) => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement("span", { className: "gs-avatar" + (big ? " is-big" : "") + (btn ? " is-btn" : ""), "aria-hidden": "true" }, gsName(gs.user)[0].toUpperCase());
  };
  const gsName = (u) => u.username || u.email || "?";
  const GsIdentityHead = () => {
    const gs = useGs();
    return /* @__PURE__ */ React$1.createElement("div", { className: "gs-idhead" }, /* @__PURE__ */ React$1.createElement(GsAvatar, { big: true }), /* @__PURE__ */ React$1.createElement("span", { className: "gs-stack-xs gs-id-text" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-strong" }, gsName(gs.user)), /* @__PURE__ */ React$1.createElement("span", { className: "gs-small" }, gs.user.email)));
  };
  const GsUserItems = ({ pick, role }) => {
    const gs = useGs();
    const [busy, run] = useGsBusy();
    const item = (key, icon, label, fn, work) => /* @__PURE__ */ React$1.createElement(
      "button",
      {
        key,
        type: "button",
        role,
        className: "gs-menu-item gs-menu-ico",
        "aria-busy": work && busy || void 0,
        onClick: () => work ? run(() => pick(fn)) : pick(fn)
      },
      work && busy ? /* @__PURE__ */ React$1.createElement("span", { className: "gs-ico-slot" }, /* @__PURE__ */ React$1.createElement(GsInkSpin, null)) : icon ? icon === "logout" || icon === "pass" ? /* @__PURE__ */ React$1.createElement(GsGlyph, { name: icon }) : /* @__PURE__ */ React$1.createElement(DS.Icon, { name: icon }) : /* @__PURE__ */ React$1.createElement("span", { className: "gs-ico-space" }),
      label
    );
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, item("acct", "settings", "Manage account", () => gs.go("account", { from: gs.route })), item("pass", "pass", "Pass", () => gs.go("pass")), item("ai", "play", "How it works", () => gs.go("connect")), /* @__PURE__ */ React$1.createElement("div", { className: "gs-menu-div", role: "separator" }), item("out", "logout", "Sign out", gs.signOut, true));
  };
  const gsUseMenuDismiss = (open, setOpen, wrap) => React$1.useEffect(() => {
    if (!open) return void 0;
    const back = () => {
      const b = wrap.current && wrap.current.querySelector("button");
      b && b.focus();
    };
    const onDoc = (e) => {
      if (wrap.current && !wrap.current.contains(e.target)) {
        setOpen(false);
        back();
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        back();
      }
    };
    document.addEventListener("pointerdown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const GsUserMenu = ({ compact }) => {
    const gs = useGs();
    const [open, setOpen] = React$1.useState(false);
    const wrap = React$1.useRef(null);
    gsUseMenuDismiss(open, setOpen, wrap);
    return /* @__PURE__ */ React$1.createElement("div", { className: "gs-acct", ref: wrap }, compact ? /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", className: "gs-acct-ico", "aria-label": "Your account, " + gsName(gs.user), "aria-expanded": open, "aria-haspopup": "menu", onClick: () => setOpen((o) => !o) }, /* @__PURE__ */ React$1.createElement(GsGlyph, { name: "account", size: 24 })) : /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-acct-btn", "aria-expanded": open, "aria-haspopup": "menu", onClick: () => setOpen((o) => !o) }, /* @__PURE__ */ React$1.createElement(GsAvatar, null), /* @__PURE__ */ React$1.createElement("span", { className: "gs-acct-who" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-strong" }, gsName(gs.user)), /* @__PURE__ */ React$1.createElement("span", { className: "gs-small" }, gs.user.email)), /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "down" })), open && /* @__PURE__ */ React$1.createElement("div", { className: "gs-pop", role: "menu", "aria-label": "Your account" }, /* @__PURE__ */ React$1.createElement(GsIdentityHead, null), /* @__PURE__ */ React$1.createElement(GsUserItems, { role: "menuitem", pick: (fn) => {
      setOpen(false);
      fn();
    } })));
  };
  const GsTopBar = () => {
    const gs = useGs();
    const [menu, setMenu] = React$1.useState(false);
    const mwrap = React$1.useRef(null);
    gsUseMenuDismiss(menu, setMenu, mwrap);
    const out = gs.view === "out";
    const r = gs.route;
    const cur = !out && (r.name === "library" || r.page === "record") ? "library" : r.name === "games" || GS_GAME_ORDER.some((k) => GS_GAMES[k].route === r.name) ? "games" : r.name;
    const links = out ? [["games", "Discover", () => gs.go("games")], ["how", "How it works", gs.goHow], ["pass", "Plans", () => gs.go("pass")]] : [["games", "Discover", () => gs.go("games")], ["library", "Library", () => gs.go("library")], ["history", "History", () => gs.go("history")]];
    const pick = (fn) => {
      setMenu(false);
      fn();
    };
    return /* @__PURE__ */ React$1.createElement("header", { className: "gs-top" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-wrap gs-top-in" }, /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-brand", "aria-label": "After Pixels, home", onClick: () => gs.go(out ? "home" : "games") }, /* @__PURE__ */ React$1.createElement(GsMark, null), /* @__PURE__ */ React$1.createElement("span", null, "After Pixels")), /* @__PURE__ */ React$1.createElement("nav", { className: "gs-nav", "aria-label": "Main" }, links.map(([id, l, fn]) => /* @__PURE__ */ React$1.createElement("button", { key: id, type: "button", className: "gs-navlink", "aria-current": cur === id ? "page" : void 0, onClick: fn }, l))), /* @__PURE__ */ React$1.createElement("div", { className: "gs-top-end mcp-menu-wrap" }, out ? /* @__PURE__ */ React$1.createElement("div", { className: "gs-wide-only" }, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: () => gs.go("signin") }, "Sign in"), /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: gs.startFree }, "Start free")) : /* @__PURE__ */ React$1.createElement("div", { className: "gs-wide-only" }, /* @__PURE__ */ React$1.createElement(GsUserMenu, null)), /* @__PURE__ */ React$1.createElement("div", { className: "gs-narrow-only gs-menu-anchor", ref: mwrap }, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", "aria-expanded": menu, "aria-haspopup": "menu", onClick: () => setMenu((m) => !m) }, "Menu"), menu && /* @__PURE__ */ React$1.createElement("div", { className: "gs-pop", role: "menu", "aria-label": "Menu", style: out ? void 0 : { minWidth: 200 } }, links.map(([id, l, fn]) => /* @__PURE__ */ React$1.createElement("button", { key: id, type: "button", role: "menuitem", className: "gs-menu-item", "aria-current": cur === id ? "page" : void 0, onClick: () => pick(fn) }, l)), out && /* @__PURE__ */ React$1.createElement("div", { className: "gs-menu-div", role: "separator" }), out && /* @__PURE__ */ React$1.createElement("div", { className: "gs-pop-cta" }, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", block: true, role: "menuitem", onClick: () => pick(() => gs.go("signin")) }, "Sign in"), /* @__PURE__ */ React$1.createElement(DS.Button, { block: true, role: "menuitem", onClick: () => pick(gs.startFree) }, "Start free")))), !out && /* @__PURE__ */ React$1.createElement("div", { className: "gs-narrow-only" }, /* @__PURE__ */ React$1.createElement(GsUserMenu, { compact: true })))));
  };
  const gsDailyRoute = (gs) => {
    const k = gsGameOfRoute(gs.route.name);
    return !!(k && GS_GAMES[k].daily);
  };
  const gsWeekSwitch = (gs) => {
    const r = gs.route;
    if (r.name === "history") return gs.view !== "out";
    const k = gsGameOfRoute(r.name);
    if (!k || !lbNow || r.page === "record" && r.sid) return false;
    return !!lbNow(gs, k);
  };
  const GsDemoBar = () => {
    const gs = useGs();
    const opts = [["out", "signed out"], ["free", "free"], ["pass", "Pass"]];
    const sw = gsWeekSwitch(gs);
    const daily = gsDailyRoute(gs);
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("div", { className: "gs-demo-space" + (sw ? " is-two" : ""), "aria-hidden": "true" }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-demo", role: "group", "aria-label": "Demo view, not part of the product" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-demo-in" + (sw ? " is-two" : "") }, /* @__PURE__ */ React$1.createElement("span", null, "Demo view:"), opts.map(([v, l], i) => /* @__PURE__ */ React$1.createElement(React$1.Fragment, { key: v }, i > 0 && /* @__PURE__ */ React$1.createElement("span", { "aria-hidden": "true" }, "/"), /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-demo-opt", "aria-pressed": gs.view === v, onClick: () => gs.setDemoView(v) }, l))), sw && /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("span", { "aria-hidden": "true", className: "gs-demo-sep" }), /* @__PURE__ */ React$1.createElement("span", null, gs.route.name === "history" ? "Today and this week:" : daily ? "Today:" : "This week:"), [["live", "in progress"], ["done", daily ? "day complete" : "finished"]].map(([v, l], i) => /* @__PURE__ */ React$1.createElement(React$1.Fragment, { key: v }, i > 0 && /* @__PURE__ */ React$1.createElement("span", { "aria-hidden": "true" }, "/"), /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "gs-demo-opt", "aria-pressed": (gs.review.week === "live" ? "live" : "done") === v, onClick: () => gs.setReview({ week: v, begun: false }) }, l)))))));
  };
  const GsPlayPopup = () => /* @__PURE__ */ React$1.createElement(GsPlayDialog, null);
  const DL_PHONE = 768;
  const DL_ICON = "assets/app-store-icon-1024.png";
  const dlIconImg = (size, radius) => /* @__PURE__ */ React$1.createElement("img", { src: DL_ICON, alt: "", width: size, height: size, style: { display: "block", width: size, height: size, borderRadius: radius } });
  (function dlHead() {
    if (document.getElementById("dl-head")) return;
    const l = document.createElement("link");
    l.id = "dl-head";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,400&display=swap";
    document.head.appendChild(l);
    const s = document.createElement("style");
    s.textContent = ".dl-page :focus-visible{outline:2px solid #0B0B0B;outline-offset:2px}.dl-page button{font:inherit;color:inherit}.dl-page a:hover{text-decoration-thickness:2px}.dl-scroll{scrollbar-width:none}.dl-scroll::-webkit-scrollbar{display:none}";
    document.head.appendChild(s);
  })();
  const dlSvg = (d, size = 20, sw = 1.6) => /* @__PURE__ */ React$1.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, d);
  const DL_I = {
    back: /* @__PURE__ */ React$1.createElement("path", { d: "M19 12H5M11 6l-6 6 6 6" }),
    link: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("path", { d: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" }), /* @__PURE__ */ React$1.createElement("path", { d: "M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" })),
    info: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("circle", { cx: "12", cy: "12", r: "9" }), /* @__PURE__ */ React$1.createElement("path", { d: "M12 11v5M12 8h.01" })),
    out: /* @__PURE__ */ React$1.createElement("path", { d: "M7 17 17 7M8 7h9v9" }),
    prev: /* @__PURE__ */ React$1.createElement("path", { d: "M15 6l-6 6 6 6" }),
    next: /* @__PURE__ */ React$1.createElement("path", { d: "M9 6l6 6-6 6" }),
    ext: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("path", { d: "M14 4h6v6M20 4l-9 9" }), /* @__PURE__ */ React$1.createElement("path", { d: "M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" })),
    search: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("circle", { cx: "11", cy: "11", r: "7" }), /* @__PURE__ */ React$1.createElement("path", { d: "m20 20-4-4" })),
    panel: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("rect", { x: "3", y: "4", width: "18", height: "16", rx: "3" }), /* @__PURE__ */ React$1.createElement("path", { d: "M9 4v16" })),
    pen: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("path", { d: "M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" }), /* @__PURE__ */ React$1.createElement("path", { d: "M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z" })),
    images: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("rect", { x: "3", y: "7", width: "13", height: "13", rx: "2" }), /* @__PURE__ */ React$1.createElement("path", { d: "M8 4h11a2 2 0 0 1 2 2v11" }), /* @__PURE__ */ React$1.createElement("path", { d: "m3 17 4-4 5 5" })),
    plugin: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("circle", { cx: "12", cy: "12", r: "9" }), /* @__PURE__ */ React$1.createElement("circle", { cx: "12", cy: "12", r: "3.5" }), /* @__PURE__ */ React$1.createElement("path", { d: "M15.5 12v1.5a2 2 0 0 0 4 0V12" })),
    scope: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("path", { d: "m4 15 9-6 2 3-9 6z" }), /* @__PURE__ */ React$1.createElement("path", { d: "m13 9 3-2 3 4-3 2" }), /* @__PURE__ */ React$1.createElement("path", { d: "M9 18l-2 3M11 17l2 4" })),
    plans: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("path", { d: "M12 3 20 7.5v9L12 21l-8-4.5v-9z" }), /* @__PURE__ */ React$1.createElement("path", { d: "M12 9v6M9 12h6" })),
    gear: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("circle", { cx: "12", cy: "12", r: "3" }), /* @__PURE__ */ React$1.createElement("path", { d: "M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" })),
    help: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("circle", { cx: "12", cy: "12", r: "9" }), /* @__PURE__ */ React$1.createElement("circle", { cx: "12", cy: "12", r: "4" }), /* @__PURE__ */ React$1.createElement("path", { d: "m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6" })),
    arrow: /* @__PURE__ */ React$1.createElement("path", { d: "M5 12h14M13 6l6 6-6 6" })
  };
  const dlIcon = (n, size, sw) => dlSvg(DL_I[n], size, sw);
  const useDlPhone = () => {
    const gs = useGs();
    return gs.width < DL_PHONE;
  };
  const dlText = (text, heads) => text.split("\n").map((l, i) => /* @__PURE__ */ React$1.createElement(React$1.Fragment, { key: i }, i > 0 ? "\n" : null, heads.includes(l) ? /* @__PURE__ */ React$1.createElement("strong", { style: { fontWeight: 600 } }, l) : l));
  const DL_HEADS = ["What you can play", "How it works"];
  const dlDesc = (host) => `Your AI does the talking. The game keeps the score.

Daily puzzles and weekly adventures, played in ${host}.

What you can play
• A new puzzle every day, from a hidden word to a murder: Guess, Where, Salvage, Chain, Common and Accuse.
• A new dungeon crawl every week, with ${host} as Game Master and you as the hero: Delve.

How it works
• Add After Pixels once, then sign in or make an account.
• Type "Play After Pixels" to see today's games, or name one: "Play Delve on After Pixels".
• Tell ${host} your move in your own words. The game plays it out.
• Games save as you go, so you can carry on in a new chat.`;
  const DL_SITE = "https://www.afterpixels.com";
  const DL_SERVER = "https://play.afterpixels.com";
  const DLC = {
    page: "#F9F9F7",
    head: "#FCFCFB",
    ink: "#0B0B0B",
    grey: "#52514E",
    label: "#898781",
    line: "#E1E1DF",
    link: "#184F95",
    chip: "#EDEDEB",
    clay: "#D97757",
    sans: '"Instrument Sans", ui-sans-serif, system-ui, sans-serif',
    serif: '"Source Serif 4", Georgia, serif',
    mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
  };
  const DLC_ONELINER = "Daily puzzles and weekly adventures, played in Claude.";
  const DLC_TOOLS = ["games_abandon", "games_editions", "games_hint", "games_library", "games_look", "games_manual", "games_move", "games_read", "games_share", "games_start", "games_stop"];
  const dlcS = {
    page: { minHeight: "100%", flex: 1, background: DLC.page, color: DLC.ink, font: "400 16px/1.5 " + DLC.sans, WebkitFontSmoothing: "antialiased" },
    head: { background: DLC.head, height: 52, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px" },
    headPhone: { background: DLC.head, padding: "8px 16px 0" },
    brand: { display: "flex", alignItems: "center", gap: 6, fontFamily: DLC.serif, fontSize: 22, letterSpacing: "-0.01em", color: DLC.ink },
    headRight: { display: "flex", alignItems: "center", gap: 24 },
    copy: { display: "flex", alignItems: "center", gap: 8, background: "none", border: 0, padding: 0, fontSize: 15, cursor: "pointer" },
    signIn: { height: 30, padding: "0 10px", background: "#fff", border: "1px solid " + DLC.line, borderRadius: 6, fontSize: 14, cursor: "pointer" },
    col: { maxWidth: 960, margin: "0 auto", padding: "0 24px" },
    colPhone: { padding: "0 16px" },
    back: { display: "inline-flex", alignItems: "center", gap: 8, fontSize: 15, color: DLC.ink, textDecoration: "none", marginTop: 28 },
    titleGrid: { display: "grid", gridTemplateColumns: "minmax(0,1fr) 288px", columnGap: 32, alignItems: "center", marginTop: 16, paddingBottom: 28, borderBottom: "1px solid " + DLC.line },
    titleLeft: { display: "flex", gap: 20, alignItems: "center", minWidth: 0 },
    tile: { width: 80, height: 80, flex: "none", borderRadius: 8, overflow: "hidden" },
    nameRow: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" },
    name: { margin: 0, fontFamily: DLC.serif, fontWeight: 400, fontSize: 44, lineHeight: 1.1, letterSpacing: "-0.01em" },
    namePhone: { margin: 0, fontFamily: DLC.serif, fontWeight: 400, fontSize: 24, lineHeight: 1.2 },
    tag: { background: DLC.chip, borderRadius: 6, fontSize: 14, lineHeight: "20px", padding: "4px 12px", color: DLC.grey },
    tagPhone: { background: DLC.chip, borderRadius: 6, fontSize: 12, lineHeight: "16px", padding: "2px 8px", color: DLC.grey },
    oneLiner: { margin: "4px 0 0", color: DLC.grey, fontSize: 16, lineHeight: "24px", textWrap: "pretty" },
    add: { height: 40, padding: "0 16px", background: DLC.ink, color: "#fff", border: 0, borderRadius: 8, fontSize: 16, fontWeight: 500, cursor: "pointer", justifySelf: "start" },
    notice: { display: "flex", gap: 12, alignItems: "flex-start", marginTop: 28, background: DLC.head, border: "1px solid " + DLC.line, borderRadius: 12, padding: "16px 20px", fontSize: 15, lineHeight: "20px" },
    noticeIcon: { flex: "none", marginTop: 0, color: DLC.grey, display: "flex" },
    a: { color: DLC.link, textDecoration: "underline", textUnderlineOffset: 3 },
    body: { display: "grid", gridTemplateColumns: "minmax(0,1fr) 288px", columnGap: 32, marginTop: 36 },
    desc: { margin: 0, whiteSpace: "pre-wrap", fontSize: 16, lineHeight: "26px", textWrap: "pretty" },
    toolsH: { margin: "64px 0 20px", fontSize: 22, fontWeight: 400, lineHeight: "28px" },
    tools: { display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "repeat(6, auto)", gridAutoFlow: "column", gap: "8px 16px", justifyItems: "start" },
    toolsPhone: { display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gridTemplateRows: "repeat(6, auto)", gridAutoFlow: "column", gap: "8px 16px", justifyItems: "start" },
    tool: { background: DLC.chip, borderRadius: 6, padding: "4px 12px", fontSize: 14, lineHeight: "20px", color: DLC.grey, maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
    facts: { display: "flex", flexDirection: "column", gap: 24 },
    label: { fontSize: 13, lineHeight: "16px", letterSpacing: "0.04em", textTransform: "uppercase", color: DLC.label, marginBottom: 6 },
    value: { fontSize: 15, lineHeight: "22px" },
    chips: { display: "flex", flexWrap: "wrap", gap: 8 },
    chip: { background: "#fff", border: "1px solid " + DLC.line, borderRadius: 6, padding: "2px 8px", fontSize: 14, lineHeight: "20px" },
    url: { fontFamily: DLC.mono, fontSize: 14, lineHeight: "20px", overflowWrap: "anywhere" },
    more: { display: "flex", flexDirection: "column", gap: 4 },
    outLink: { color: DLC.link, textDecoration: "underline", textUnderlineOffset: 3, display: "inline-flex", alignItems: "center", gap: 4, fontSize: 15, width: "fit-content" },
    rule: { border: 0, borderTop: "1px solid " + DLC.line, margin: "56px 0 40px" },
    factsPhone: { display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 16 },
    foot: { textAlign: "center", color: DLC.grey, fontSize: 14, lineHeight: "18px", padding: "80px 16px 48px", textWrap: "pretty" },
    footA: { color: DLC.grey, textDecoration: "underline", textUnderlineOffset: 3 }
  };
  const dlNoGo = (e) => e.preventDefault();
  const DlClaudeMark = () => /* @__PURE__ */ React$1.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", "aria-hidden": "true", stroke: DLC.clay, strokeWidth: "2.4", strokeLinecap: "round" }, [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a, i) => /* @__PURE__ */ React$1.createElement("line", { key: a, x1: "12", y1: "12", x2: "12", y2: i % 2 ? 3.5 : 1.5, transform: "rotate(" + (a + i % 3 * 4) + " 12 12)" })));
  const DlcFact = ({ label, children }) => /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement("div", { style: dlcS.label }, label), children);
  const DlcOut = ({ title, children }) => /* @__PURE__ */ React$1.createElement("a", { href: "#", title, onClick: dlNoGo, style: dlcS.outLink }, children, dlIcon("out", 16, 1.8));
  const DlcFacts = ({ phone }) => {
    const made = /* @__PURE__ */ React$1.createElement(DlcFact, { label: "Made by" }, /* @__PURE__ */ React$1.createElement(DlcOut, null, "Harness Intent Ltd"));
    const cats = /* @__PURE__ */ React$1.createElement(DlcFact, { label: "Categories" }, /* @__PURE__ */ React$1.createElement("div", { style: dlcS.chips }, /* @__PURE__ */ React$1.createElement("span", { style: dlcS.chip }, "Games"), /* @__PURE__ */ React$1.createElement("span", { style: dlcS.chip }, "Problems & puzzles")));
    const sign = /* @__PURE__ */ React$1.createElement(DlcFact, { label: "Sign-in" }, /* @__PURE__ */ React$1.createElement("div", { style: dlcS.value }, "Required"));
    const added = /* @__PURE__ */ React$1.createElement(DlcFact, { label: "Date added" }, /* @__PURE__ */ React$1.createElement("div", { style: { ...dlcS.value, color: DLC.grey } }, "Set when published"));
    const url = /* @__PURE__ */ React$1.createElement(DlcFact, { label: "Connector URL" }, /* @__PURE__ */ React$1.createElement("div", { style: dlcS.url }, DL_SERVER));
    const more = /* @__PURE__ */ React$1.createElement(DlcFact, { label: "More info" }, /* @__PURE__ */ React$1.createElement("div", { style: dlcS.more }, /* @__PURE__ */ React$1.createElement(DlcOut, { title: DL_SITE + "/how-it-works" }, "Documentation"), /* @__PURE__ */ React$1.createElement(DlcOut, { title: "support@afterpixels.com" }, "Support"), /* @__PURE__ */ React$1.createElement(DlcOut, { title: DL_SITE + "/privacy" }, "Privacy Policy")));
    if (phone) return /* @__PURE__ */ React$1.createElement("div", { style: dlcS.factsPhone }, /* @__PURE__ */ React$1.createElement("div", { style: dlcS.facts }, made, cats, sign), /* @__PURE__ */ React$1.createElement("div", { style: dlcS.facts }, added, url, more));
    return /* @__PURE__ */ React$1.createElement("div", { style: dlcS.facts }, made, cats, sign, added, url, more);
  };
  const DlcTools = ({ phone }) => /* @__PURE__ */ React$1.createElement("section", null, /* @__PURE__ */ React$1.createElement("h2", { style: phone ? { ...dlcS.toolsH, marginTop: 48 } : dlcS.toolsH }, "Tools"), /* @__PURE__ */ React$1.createElement("div", { style: phone ? dlcS.toolsPhone : dlcS.tools }, DLC_TOOLS.map((t) => /* @__PURE__ */ React$1.createElement("span", { key: t, style: dlcS.tool }, t))));
  const DlClaudeListing = () => {
    const phone = useDlPhone();
    const notice = /* @__PURE__ */ React$1.createElement("div", { style: phone ? { ...dlcS.notice, marginTop: 28, padding: "16px 16px" } : dlcS.notice }, /* @__PURE__ */ React$1.createElement("span", { style: dlcS.noticeIcon }, dlIcon("info", 16)), /* @__PURE__ */ React$1.createElement("p", { style: { margin: 0 } }, "Community connectors have undergone automated reviews but aren’t verified by Anthropic. We don’t control the tools they make available and can’t guarantee they’ll work as intended or won’t change, so only connect developers you trust. ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlcS.a }, "Learn more"), "."));
    const desc = /* @__PURE__ */ React$1.createElement("p", { style: dlcS.desc }, dlText(dlDesc("Claude"), DL_HEADS));
    return /* @__PURE__ */ React$1.createElement("main", { className: "dl-page", style: dlcS.page, "aria-label": "Directory listing mock: Claude connector" }, phone ? /* @__PURE__ */ React$1.createElement("header", { style: dlcS.headPhone }, /* @__PURE__ */ React$1.createElement("div", { style: { display: "flex", alignItems: "center", gap: 24 } }, /* @__PURE__ */ React$1.createElement("span", { style: dlcS.brand }, /* @__PURE__ */ React$1.createElement(DlClaudeMark, null), "Claude"), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlcS.signIn }, "Sign in")), /* @__PURE__ */ React$1.createElement("div", { style: { display: "flex", justifyContent: "flex-end", padding: "8px 22px 8px 0" } }, /* @__PURE__ */ React$1.createElement("button", { type: "button", "aria-label": "Copy link", style: dlcS.copy }, dlIcon("link", 20)))) : /* @__PURE__ */ React$1.createElement("header", { style: dlcS.head }, /* @__PURE__ */ React$1.createElement("span", { style: dlcS.brand }, /* @__PURE__ */ React$1.createElement(DlClaudeMark, null), "Claude"), /* @__PURE__ */ React$1.createElement("div", { style: dlcS.headRight }, /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlcS.copy }, dlIcon("link", 18), "Copy link"), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlcS.signIn }, "Sign in"))), /* @__PURE__ */ React$1.createElement("div", { style: phone ? dlcS.colPhone : dlcS.col }, /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: phone ? { ...dlcS.back, marginTop: 20 } : dlcS.back }, dlIcon("back", 16, 1.8), "Directory"), phone ? /* @__PURE__ */ React$1.createElement("div", { style: { marginTop: 16, paddingBottom: 28, borderBottom: "1px solid " + DLC.line } }, /* @__PURE__ */ React$1.createElement("div", { style: dlcS.tile }, dlIconImg(80, 8)), /* @__PURE__ */ React$1.createElement("div", { style: { ...dlcS.nameRow, marginTop: 16 } }, /* @__PURE__ */ React$1.createElement("h1", { style: dlcS.namePhone }, "After Pixels"), /* @__PURE__ */ React$1.createElement("span", { style: dlcS.tagPhone }, "Community")), /* @__PURE__ */ React$1.createElement("p", { style: dlcS.oneLiner }, DLC_ONELINER), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: { ...dlcS.add, marginTop: 16 } }, "Sign in to add")) : /* @__PURE__ */ React$1.createElement("div", { style: dlcS.titleGrid }, /* @__PURE__ */ React$1.createElement("div", { style: dlcS.titleLeft }, /* @__PURE__ */ React$1.createElement("div", { style: dlcS.tile }, dlIconImg(80, 8)), /* @__PURE__ */ React$1.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React$1.createElement("div", { style: dlcS.nameRow }, /* @__PURE__ */ React$1.createElement("h1", { style: dlcS.name }, "After Pixels"), /* @__PURE__ */ React$1.createElement("span", { style: dlcS.tag }, "Community")), /* @__PURE__ */ React$1.createElement("p", { style: dlcS.oneLiner }, DLC_ONELINER))), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlcS.add }, "Sign in to add")), notice, phone ? /* @__PURE__ */ React$1.createElement("div", { style: { marginTop: 36 } }, desc, /* @__PURE__ */ React$1.createElement(DlcTools, { phone: true }), /* @__PURE__ */ React$1.createElement("hr", { style: dlcS.rule }), /* @__PURE__ */ React$1.createElement(DlcFacts, { phone: true })) : /* @__PURE__ */ React$1.createElement("div", { style: dlcS.body }, /* @__PURE__ */ React$1.createElement("div", { style: { minWidth: 0 } }, desc, /* @__PURE__ */ React$1.createElement(DlcTools, null)), /* @__PURE__ */ React$1.createElement("aside", null, /* @__PURE__ */ React$1.createElement(DlcFacts, null)))), /* @__PURE__ */ React$1.createElement("p", { style: dlcS.foot }, "Submission to the Directory is governed by the ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlcS.footA }, "Software Directory Terms"), "; use of Connectors is governed by your ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlcS.footA }, "relevant terms"), "."));
  };
  const DLG = {
    ink: "#0D0D0D",
    grey: "#5D5D5D",
    line: "#E5E5E5",
    sel: "#ECECEC",
    blue: "#1F43B1",
    sans: '-apple-system, BlinkMacSystemFont, Inter, "Segoe UI", Helvetica, Arial, sans-serif'
  };
  const DLG_PROMPTS = ["Play After Pixels and show me today's games", "Play Accuse on After Pixels", "Play Delve on After Pixels"];
  const DLG_INFO = [["Developer", "Harness Intent Ltd"], ["Category", "Entertainment"], ["Website", null, DL_SITE], ["Version", "0.1.0"], ["Privacy Policy", null, DL_SITE + "/privacy"], ["Terms of Service", null, DL_SITE + "/terms"]];
  const dlgS = {
    page: { flex: 1, minHeight: "100%", display: "flex", background: "#fff", color: DLG.ink, font: "400 15px/1.4 " + DLG.sans, WebkitFontSmoothing: "antialiased" },
    side: { width: 260, flex: "none", borderRight: "1px solid " + DLG.line, position: "sticky", top: 0, height: "100vh", display: "flex", flexDirection: "column", padding: "20px 12px 20px" },
    sideTop: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4px 0 8px", marginBottom: 16 },
    sideIcons: { display: "flex", gap: 16 },
    iconBtn: { width: 24, height: 24, display: "grid", placeItems: "center", background: "none", border: 0, padding: 0, cursor: "pointer" },
    nav: { display: "flex", flexDirection: "column", gap: 4 },
    item: { display: "flex", alignItems: "center", gap: 10, height: 44, padding: "0 10px", borderRadius: 8, fontSize: 15, background: "none", border: 0, textAlign: "left", cursor: "pointer", width: "100%" },
    itemSel: { background: DLG.sel },
    sideFoot: { marginTop: "auto", display: "flex", flexDirection: "column" },
    tailor: { borderTop: "1px solid " + DLG.line, marginTop: 12, padding: "16px 8px 0" },
    tailorH: { fontSize: 14, fontWeight: 600, margin: 0 },
    tailorP: { fontSize: 13, lineHeight: "20px", color: DLG.grey, margin: "8px 0 12px" },
    outPill: { width: "100%", height: 40, borderRadius: 999, border: "1px solid " + DLG.line, background: "#fff", fontSize: 15, cursor: "pointer" },
    main: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" },
    top: { display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, padding: "0 20px" },
    topPhone: { display: "flex", alignItems: "center", justifyContent: "space-between", height: 56, padding: "0 20px 0 16px" },
    crumb: { display: "flex", alignItems: "center", gap: 6, fontSize: 15, background: "none", border: 0, padding: 0, cursor: "pointer" },
    blackPill: { height: 40, padding: "0 18px", borderRadius: 999, background: DLG.ink, color: "#fff", border: 0, fontSize: 15, fontWeight: 500, cursor: "pointer", flex: "none" },
    col: { width: "100%", maxWidth: 776, margin: "0 auto", padding: "36px 18px 96px" },
    colPhone: { padding: "4px 16px 64px" },
    tile: { width: 56, height: 56, borderRadius: 12, overflow: "hidden" },
    nameRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, marginTop: 40 },
    name: { margin: 0, fontSize: 28, fontWeight: 600, lineHeight: "34px", letterSpacing: "-0.01em" },
    sub: { margin: "4px 0 0", fontSize: 15, color: DLG.grey },
    chips: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 24 },
    chip: { display: "inline-flex", alignItems: "center", gap: 6, minHeight: 36, padding: "6px 14px 6px 10px", borderRadius: 999, border: "1px solid " + DLG.line, background: "#fff", fontSize: 14, lineHeight: "20px", cursor: "pointer", textAlign: "left", maxWidth: "100%" },
    chipMark: { flex: "none", display: "block" },
    chipName: { color: DLG.blue, fontWeight: 500 },
    desc: { margin: "28px 0 0", whiteSpace: "pre-wrap", fontSize: 14, lineHeight: "18px", color: DLG.grey, textWrap: "pretty" },
    h2: { margin: "48px 0 16px", fontSize: 15, fontWeight: 600 },
    app: { display: "flex", alignItems: "center", gap: 12, fontSize: 14 },
    appIcon: { width: 40, height: 40, flex: "none", borderRadius: 999, overflow: "hidden" },
    table: { borderTop: "1px solid " + DLG.line, margin: 0 },
    row: { display: "grid", gridTemplateColumns: "160px minmax(0,1fr)", alignItems: "center", minHeight: 45, borderBottom: "1px solid " + DLG.line, fontSize: 14 },
    dt: { color: DLG.grey },
    dd: { margin: 0, display: "flex" },
    ext: { color: DLG.ink, display: "inline-flex" },
    notice: { margin: "48px 0 0", fontSize: 14, lineHeight: "20px", color: DLG.grey, textWrap: "pretty" },
    u: { color: DLG.grey, textDecoration: "underline", textUnderlineOffset: 2 }
  };
  const DlGptMark = () => /* @__PURE__ */ React$1.createElement("svg", { width: "26", height: "26", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true" }, [0, 60, 120, 180, 240, 300].map((a) => /* @__PURE__ */ React$1.createElement("ellipse", { key: a, cx: "12", cy: "7.2", rx: "3.4", ry: "5", transform: "rotate(" + a + " 12 12)" })));
  const DlgItem = ({ icon, sel, children }) => /* @__PURE__ */ React$1.createElement("button", { type: "button", style: sel ? { ...dlgS.item, ...dlgS.itemSel } : dlgS.item, "aria-current": sel ? "page" : void 0 }, dlIcon(icon, 20, 1.6), children);
  const DlgSidebar = () => /* @__PURE__ */ React$1.createElement("nav", { style: dlgS.side, "aria-label": "ChatGPT sidebar (mock)" }, /* @__PURE__ */ React$1.createElement("div", { style: dlgS.sideTop }, /* @__PURE__ */ React$1.createElement(DlGptMark, null), /* @__PURE__ */ React$1.createElement("div", { style: dlgS.sideIcons }, /* @__PURE__ */ React$1.createElement("button", { type: "button", "aria-label": "Search", style: dlgS.iconBtn }, dlIcon("search", 20)), /* @__PURE__ */ React$1.createElement("button", { type: "button", "aria-label": "Close sidebar", style: dlgS.iconBtn }, dlIcon("panel", 20)))), /* @__PURE__ */ React$1.createElement("div", { style: dlgS.nav }, /* @__PURE__ */ React$1.createElement(DlgItem, { icon: "pen" }, "New chat"), /* @__PURE__ */ React$1.createElement(DlgItem, { icon: "images" }, "Images"), /* @__PURE__ */ React$1.createElement(DlgItem, { icon: "plugin", sel: true }, "Plugins"), /* @__PURE__ */ React$1.createElement(DlgItem, { icon: "scope" }, "Deep research")), /* @__PURE__ */ React$1.createElement("div", { style: dlgS.sideFoot }, /* @__PURE__ */ React$1.createElement(DlgItem, { icon: "plans" }, "See plans and pricing"), /* @__PURE__ */ React$1.createElement(DlgItem, { icon: "gear" }, "Settings"), /* @__PURE__ */ React$1.createElement(DlgItem, { icon: "help" }, "Help"), /* @__PURE__ */ React$1.createElement("div", { style: dlgS.tailor }, /* @__PURE__ */ React$1.createElement("p", { style: dlgS.tailorH }, "Get responses tailored to you"), /* @__PURE__ */ React$1.createElement("p", { style: dlgS.tailorP }, "Log in to get answers based on saved chats, plus create images and upload files."), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlgS.outPill }, "Log in"))));
  const DlgChip = ({ text }) => /* @__PURE__ */ React$1.createElement("button", { type: "button", "aria-label": "Try: After Pixels " + text, style: dlgS.chip }, /* @__PURE__ */ React$1.createElement("span", { style: dlgS.chipMark }, dlIconImg(18, 4)), /* @__PURE__ */ React$1.createElement("span", null, /* @__PURE__ */ React$1.createElement("span", { style: dlgS.chipName }, "After Pixels"), " ", text));
  const DlChatGptListing = () => {
    const phone = useDlPhone();
    return /* @__PURE__ */ React$1.createElement("div", { className: "dl-page", style: dlgS.page }, !phone && /* @__PURE__ */ React$1.createElement(DlgSidebar, null), /* @__PURE__ */ React$1.createElement("main", { style: dlgS.main, "aria-label": "Plugin listing mock: ChatGPT" }, /* @__PURE__ */ React$1.createElement("div", { style: phone ? dlgS.topPhone : dlgS.top }, /* @__PURE__ */ React$1.createElement("div", { style: { display: "flex", alignItems: "center", gap: 16 } }, phone && /* @__PURE__ */ React$1.createElement("button", { type: "button", "aria-label": "Open sidebar", style: dlgS.iconBtn }, dlIcon("panel", 20)), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlgS.crumb }, dlIcon("prev", 14, 2), "Plugins")), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: phone ? { ...dlgS.blackPill, height: 32, padding: "0 12px", fontSize: 14 } : dlgS.blackPill }, "Log in")), /* @__PURE__ */ React$1.createElement("div", { style: phone ? dlgS.colPhone : dlgS.col }, /* @__PURE__ */ React$1.createElement("div", { style: dlgS.tile }, dlIconImg(56, 12)), /* @__PURE__ */ React$1.createElement("div", { style: phone ? { ...dlgS.nameRow, marginTop: 36 } : dlgS.nameRow }, /* @__PURE__ */ React$1.createElement("h1", { style: dlgS.name }, "After Pixels"), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlgS.blackPill }, "Install plugin")), /* @__PURE__ */ React$1.createElement("p", { style: dlgS.sub }, "By Harness Intent Ltd • Games you play in your AI chat"), /* @__PURE__ */ React$1.createElement("div", { style: dlgS.chips }, DLG_PROMPTS.map((p) => /* @__PURE__ */ React$1.createElement(DlgChip, { key: p, text: p }))), /* @__PURE__ */ React$1.createElement("p", { style: dlgS.desc }, dlText(dlDesc("ChatGPT"), DL_HEADS)), /* @__PURE__ */ React$1.createElement("h2", { style: dlgS.h2 }, "App"), /* @__PURE__ */ React$1.createElement("div", { style: dlgS.app }, /* @__PURE__ */ React$1.createElement("span", { style: dlgS.appIcon }, dlIconImg(40, 999)), "After Pixels"), /* @__PURE__ */ React$1.createElement("h2", { style: dlgS.h2 }, "Information"), /* @__PURE__ */ React$1.createElement("dl", { style: dlgS.table }, DLG_INFO.map(([k, v, t]) => /* @__PURE__ */ React$1.createElement("div", { key: k, style: phone ? { ...dlgS.row, gridTemplateColumns: "162px minmax(0,1fr)" } : dlgS.row }, /* @__PURE__ */ React$1.createElement("dt", { style: dlgS.dt }, k), /* @__PURE__ */ React$1.createElement("dd", { style: dlgS.dd }, v || /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, title: t, "aria-label": k + " (" + t + ")", style: dlgS.ext }, dlIcon("ext", 18, 1.7)))))), /* @__PURE__ */ React$1.createElement("p", { style: dlgS.notice }, "When connected to After Pixels, ChatGPT may share relevant chats and memories with this app to help provide context for your requests. After Pixels's use of this data is subject to their ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlgS.u }, "terms"), " and ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlgS.u }, "privacy policy"), ". If you have ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlgS.u }, "Memory"), " enabled, data from the app may be used to proactively provide helpful information or suggestions. ChatGPT always respects your training data preferences, including for data from connected apps. Use of apps may come with ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlgS.u }, "elevated risk"), ". You can manage your preferences or disconnect from apps anytime in your settings. ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlgS.u }, "Learn more")))));
  };
  const DLX = {
    page: "#0A0A0A",
    panel: "#141414",
    ink: "#F5F5F5",
    grey: "#A3A3A3",
    line: "#262626",
    sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif'
  };
  const DLX_TAGLINE = `Daily puzzles and weekly adventures, played in Grok. Type "Play After Pixels" to see today's games.`;
  const dlxS = {
    page: { flex: 1, minHeight: "100%", background: DLX.page, color: DLX.ink, font: "400 15px/1.5 " + DLX.sans, WebkitFontSmoothing: "antialiased" },
    top: { display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, padding: "0 24px", borderBottom: "1px solid " + DLX.line },
    brand: { fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em" },
    topBtn: { height: 36, padding: "0 16px", borderRadius: 999, background: DLX.ink, color: DLX.page, border: 0, fontSize: 14, fontWeight: 500, cursor: "pointer" },
    col: { maxWidth: 880, margin: "0 auto", padding: "32px 24px 96px" },
    colPhone: { padding: "24px 16px 64px" },
    crumb: { display: "inline-flex", alignItems: "center", gap: 6, color: DLX.grey, fontSize: 14, textDecoration: "none" },
    head: { display: "flex", gap: 20, alignItems: "flex-start", marginTop: 28 },
    tile: { width: 72, height: 72, flex: "none", borderRadius: 16, overflow: "hidden" },
    name: { margin: 0, fontSize: 32, fontWeight: 600, lineHeight: "40px", letterSpacing: "-0.01em" },
    namePhone: { margin: "16px 0 0", fontSize: 26, fontWeight: 600, lineHeight: "32px" },
    what: { margin: "8px 0 0", color: DLX.grey, fontSize: 15, lineHeight: "24px", maxWidth: "68ch", textWrap: "pretty" },
    act: { display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginTop: 24 },
    add: { height: 40, padding: "0 18px", borderRadius: 999, background: DLX.ink, color: DLX.page, border: 0, fontSize: 15, fontWeight: 500, cursor: "pointer" },
    copy: { display: "inline-flex", alignItems: "center", gap: 6, background: "none", border: 0, padding: 0, color: DLX.grey, fontSize: 14, cursor: "pointer" },
    help: { margin: "12px 0 0", color: DLX.grey, fontSize: 13, lineHeight: "20px" },
    link: { color: DLX.ink, textDecoration: "underline" },
    h2: { margin: "40px 0 0", fontSize: 16, fontWeight: 600, lineHeight: "24px" },
    server: { marginTop: 12, padding: "14px 16px", border: "1px solid " + DLX.line, borderRadius: 12, background: DLX.panel, fontSize: 14 },
    facts: { margin: "40px 0 0", borderTop: "1px solid " + DLX.line },
    row: { display: "grid", gridTemplateColumns: "180px minmax(0,1fr)", gap: 16, alignItems: "baseline", padding: "14px 0", borderBottom: "1px solid " + DLX.line, fontSize: 14 },
    rowPhone: { display: "grid", gridTemplateColumns: "minmax(0,1fr)", gap: 4, padding: "14px 0", borderBottom: "1px solid " + DLX.line, fontSize: 14 },
    dt: { color: DLX.grey },
    dd: { margin: 0, minWidth: 0 }
  };
  const DlGrokListing = () => {
    const phone = useDlPhone();
    const rows = [
      ["Developer", "Harness Intent Ltd"],
      ["Category", "Set by Grok"],
      ["Includes", "1 MCP server"]
    ];
    return /* @__PURE__ */ React$1.createElement("main", { className: "dl-page", style: dlxS.page, "aria-label": "Marketplace listing mock: Grok Bot" }, /* @__PURE__ */ React$1.createElement("div", { style: dlxS.top }, /* @__PURE__ */ React$1.createElement("span", { style: dlxS.brand }, "Grok"), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlxS.topBtn }, "Try Grok")), /* @__PURE__ */ React$1.createElement("div", { style: phone ? dlxS.colPhone : dlxS.col }, /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlxS.crumb }, dlIcon("back", 14, 1.8), "Plugin Marketplace"), phone ? /* @__PURE__ */ React$1.createElement("div", { style: { marginTop: 24 } }, /* @__PURE__ */ React$1.createElement("div", { style: dlxS.tile }, dlIconImg(72, 16)), /* @__PURE__ */ React$1.createElement("h1", { style: dlxS.namePhone }, "After Pixels"), /* @__PURE__ */ React$1.createElement("p", { style: dlxS.what }, DLX_TAGLINE)) : /* @__PURE__ */ React$1.createElement("div", { style: dlxS.head }, /* @__PURE__ */ React$1.createElement("div", { style: dlxS.tile }, dlIconImg(72, 16)), /* @__PURE__ */ React$1.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ React$1.createElement("h1", { style: dlxS.name }, "After Pixels"), /* @__PURE__ */ React$1.createElement("p", { style: dlxS.what }, DLX_TAGLINE))), /* @__PURE__ */ React$1.createElement("div", { style: dlxS.act }, /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlxS.add }, "Add to Grok Bot"), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlxS.copy }, dlIcon("link", 16), "Copy link")), /* @__PURE__ */ React$1.createElement("p", { style: dlxS.help }, "Opens in Grok Bot on your desktop. Don’t have it? ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlxS.link }, "Download")), /* @__PURE__ */ React$1.createElement("dl", { style: dlxS.facts }, rows.map(([k, v]) => /* @__PURE__ */ React$1.createElement("div", { key: k, style: phone ? dlxS.rowPhone : dlxS.row }, /* @__PURE__ */ React$1.createElement("dt", { style: dlxS.dt }, k), /* @__PURE__ */ React$1.createElement("dd", { style: dlxS.dd }, v)))), /* @__PURE__ */ React$1.createElement("h2", { style: dlxS.h2 }, "MCP servers"), /* @__PURE__ */ React$1.createElement("div", { style: dlxS.server }, "After Pixels")));
  };
  const DLM = {
    scrim: "rgba(0,0,0,0.4)",
    card: "#FFFFFF",
    ink: "#1C1E21",
    grey: "#65676B",
    blue: "#0866FF",
    sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif'
  };
  const DLM_TAGLINE = "Daily puzzles and weekly adventures, played in Muse.";
  const DLM_BLOCKS = [
    ["plugin", "Play with After Pixels", `A new puzzle every day, from a hidden word to a murder, and a new dungeon crawl every week. Say "Play After Pixels" to see today's games, then tell Muse your move in your own words.`],
    ["link", "Sign in to play", "Connect, then sign in or make an account. You must be 18 or over to have an account. It's free to play, and some games need the Pass, a paid plan."],
    ["info", "Keep an eye on things", "Muse may take unexpected actions. Monitor it carefully."]
  ];
  const dlmS = {
    page: { flex: 1, minHeight: "100%", display: "grid", placeItems: "center", background: DLM.scrim, padding: 24, font: "400 15px/1.45 " + DLM.sans, color: DLM.ink, WebkitFontSmoothing: "antialiased" },
    pagePhone: { padding: 12 },
    card: { position: "relative", width: "100%", maxWidth: 440, background: DLM.card, borderRadius: 16, padding: "32px 24px 24px", boxShadow: "0 12px 28px rgba(0,0,0,0.2)" },
    close: { position: "absolute", top: 12, right: 12, width: 32, height: 32, display: "grid", placeItems: "center", borderRadius: 999, border: 0, background: "#F0F2F5", color: DLM.ink, fontSize: 18, lineHeight: 1, cursor: "pointer" },
    head: { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" },
    name: { margin: "12px 0 0", fontSize: 20, fontWeight: 700, lineHeight: "24px" },
    tag: { margin: "4px 0 0", color: DLM.grey, fontSize: 15, lineHeight: "20px", textWrap: "pretty" },
    blocks: { display: "flex", flexDirection: "column", gap: 16, marginTop: 24 },
    block: { display: "grid", gridTemplateColumns: "24px minmax(0,1fr)", gap: 12, alignItems: "start" },
    bIcon: { color: DLM.ink, display: "flex", marginTop: 1 },
    bH: { margin: 0, fontSize: 15, fontWeight: 700, lineHeight: "20px" },
    bP: { margin: "2px 0 0", color: DLM.grey, fontSize: 14, lineHeight: "19px", textWrap: "pretty" },
    small: { margin: "20px 0 0", color: DLM.grey, fontSize: 12, lineHeight: "16px", textWrap: "pretty" },
    a: { color: DLM.blue, textDecoration: "none" },
    connect: { width: "100%", height: 44, marginTop: 16, border: 0, borderRadius: 8, background: DLM.blue, color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer" }
  };
  const DlMuseListing = () => {
    const phone = useDlPhone();
    return /* @__PURE__ */ React$1.createElement("main", { className: "dl-page", style: phone ? { ...dlmS.page, ...dlmS.pagePhone } : dlmS.page, "aria-label": "Marketplace listing mock: Muse" }, /* @__PURE__ */ React$1.createElement("div", { role: "dialog", "aria-label": "After Pixels", style: dlmS.card }, /* @__PURE__ */ React$1.createElement("button", { type: "button", "aria-label": "Close", style: dlmS.close }, "×"), /* @__PURE__ */ React$1.createElement("div", { style: dlmS.head }, dlIconImg(64, 14), /* @__PURE__ */ React$1.createElement("h1", { style: dlmS.name }, "After Pixels"), /* @__PURE__ */ React$1.createElement("p", { style: dlmS.tag }, DLM_TAGLINE)), /* @__PURE__ */ React$1.createElement("div", { style: dlmS.blocks }, DLM_BLOCKS.map(([icon, h, p]) => /* @__PURE__ */ React$1.createElement("div", { key: h, style: dlmS.block }, /* @__PURE__ */ React$1.createElement("span", { style: dlmS.bIcon }, dlIcon(icon, 22, 1.8)), /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement("h2", { style: dlmS.bH }, h), /* @__PURE__ */ React$1.createElement("p", { style: dlmS.bP }, p))))), /* @__PURE__ */ React$1.createElement("p", { style: dlmS.small }, "The info used for your tasks is part of your interactions with Muse, which we may use to improve AI at Meta. You can manage this in Settings. ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlmS.a }, "Learn more")), /* @__PURE__ */ React$1.createElement("p", { style: { ...dlmS.small, marginTop: 8 } }, "Muse will exchange info with After Pixels. To learn more, view their ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlmS.a }, "terms"), " and ", /* @__PURE__ */ React$1.createElement("a", { href: "#", onClick: dlNoGo, style: dlmS.a }, "privacy policy"), "."), /* @__PURE__ */ React$1.createElement("button", { type: "button", style: dlmS.connect }, "Connect")));
  };
  const DL_STATES = [
    { group: "Store listing", id: "directory-listing-claude", label: "Directory listing: Claude connector", stage: (c) => c.go("directory-claude") },
    { group: "Store listing", id: "directory-listing-chatgpt", label: "Directory listing: ChatGPT plugin", stage: (c) => c.go("directory-chatgpt") },
    { group: "Store listing", id: "directory-listing-grok", label: "Directory listing: Grok Bot", stage: (c) => c.go("directory-grok") },
    { group: "Store listing", id: "directory-listing-muse", label: "Directory listing: Muse connector", stage: (c) => c.go("directory-muse") }
  ];
  const GpMini = ({ art, sm }) => /* @__PURE__ */ React$1.createElement("span", { className: "pg-mini" + (sm ? " is-sm" : ""), "aria-hidden": "true", dangerouslySetInnerHTML: { __html: (GS_ART[art] || {}).svg } });
  let GP_CFG;
  let GP_LINE;
  const gpToRecord = (gs, id) => gs.go(GS_GAMES[id].route, { page: "record" });
  const GpCard = ({ id }) => {
    const gs = useGs();
    const g = GS_GAMES[id];
    return /* @__PURE__ */ React$1.createElement("section", { className: "pg-band", "aria-label": "In your library" }, /* @__PURE__ */ React$1.createElement(GpMini, { art: g.art }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-label" }, "IN YOUR LIBRARY"), /* @__PURE__ */ React$1.createElement("span", { className: "gs-small" }, GP_LINE[id] || "See every " + GP_CFG[id].units.replace(/s$/, "") + " you’ve played and how each one ended.")), /* @__PURE__ */ React$1.createElement("div", { className: "pg-band-link" }, /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => gpToRecord(gs, id) }, "Go to your " + g.name.replace(/^The /, ""))));
  };
  const gpGame = (id) => () => {
    const gs = useGs();
    if (gs.view !== "out" && gs.route.page === "record") {
      const L = GS_LIBRARY[id];
      return gs.route.list && !gs.route.sid ? /* @__PURE__ */ React$1.createElement(PgeListPage, { key: id, gid: id }) : /* @__PURE__ */ React$1.createElement(L, null);
    }
    const canPlay = gs.view === "pass" || !!(GS_GAMES[id].free || GS_GAMES[id].first);
    return /* @__PURE__ */ React$1.createElement(GsGamePage, { id, top: gs.view !== "out" && canPlay ? /* @__PURE__ */ React$1.createElement(GpCard, { id }) : null });
  };
  let GsDelve;
  let GsWord;
  let GsGroups;
  let GsMystery;
  let GsWhere;
  let GsChain;
  let GsCommon;
  let GsSalvage;
  let GsEscape;
  let GsCasebook;
  let GsHunter;
  let GsBarrow;
  function initGsPlayer() {
    GP_CFG = {
      delve: { units: "runs" },
      word: { units: "words" },
      groups: { units: "groups" },
      mystery: { units: "cases" },
      where: { units: "countries" },
      chain: { units: "chains" },
      salvage: { units: "seas" },
      common: { units: "days" },
      escape: { units: "rooms" },
      casebook: { units: "cases" },
      hunter: { units: "days" }
    };
    GP_LINE = {
      word: "See every day’s word and how many guesses it took you.",
      groups: "See every day’s groups and how many mistakes you made.",
      mystery: "See every case you closed and every one that got away.",
      where: "See every day’s country and how many guesses it took you.",
      chain: "See every day’s chain and how many wrong guesses you made.",
      salvage: "See every day’s sea and how many dives it took you.",
      common: "See every day you’ve played and how early you named each connection.",
      escape: "See every room you got out of, with your time against par, hints and wrong tries.",
      casebook: "See every case you’ve worked and the lies you caught.",
      hunter: "See every day you’ve explored, what you learned and who you met.",
      delve: "See every week’s run you’ve played and how each one ended.",
      barrow: "See every chapter you’ve played and how each one ended."
    };
    GsDelve = gpGame("delve");
    GsWord = gpGame("word");
    GsGroups = gpGame("groups");
    GsMystery = gpGame("mystery");
    GsWhere = gpGame("where");
    GsChain = gpGame("chain");
    GsSalvage = gpGame("salvage");
    GsCommon = gpGame("common");
    GsEscape = gpGame("escape");
    GsCasebook = gpGame("casebook");
    GsHunter = gpGame("hunter");
    GsBarrow = gpGame("barrow");
  }
  const useGsDone = (ms) => {
    const [on, setOn] = React$1.useState(false);
    React$1.useEffect(() => {
      if (!on) return void 0;
      const t = setTimeout(() => setOn(false), ms);
      return () => clearTimeout(t);
    }, [on]);
    return [on, () => setOn(true)];
  };
  const GsDone = ({ children }) => /* @__PURE__ */ React$1.createElement("span", { className: "gs-ico-row gs-done", role: "status" }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "check" }), children);
  const GsIdentity = ({ open, provider, onCancel, onOk }) => {
    const gs = useGs();
    const [pw, setPw] = React$1.useState("");
    const [tried, setTried] = React$1.useState(false);
    const [codeErr, setCodeErr] = React$1.useState(false);
    const [resent, setResent] = React$1.useState(false);
    const ref = React$1.useRef(null);
    const [busy, run, cancel] = useGsBusy();
    const [sending, runSend] = useGsBusy();
    React$1.useEffect(() => {
      if (open) {
        setPw("");
        setTried(false);
        setCodeErr(false);
        setResent(false);
      }
    }, [open]);
    React$1.useEffect(() => {
      if (!resent) return void 0;
      const t = setTimeout(() => setResent(false), 2600);
      return () => clearTimeout(t);
    }, [resent]);
    const err = tried && !pw ? "Enter your password." : null;
    const refocus = () => setTimeout(() => ref.current && ref.current.focus(), 0);
    const go = (e) => {
      e && e.preventDefault();
      if (busy) return;
      setTried(true);
      if (provider) {
        if (pw.length < 6) {
          setCodeErr(true);
          refocus();
          return;
        }
        run(() => {
          if (pw === "111111") {
            setCodeErr(true);
            refocus();
            return;
          }
          onOk();
        });
        return;
      }
      if (!pw) {
        refocus();
        return;
      }
      run(onOk);
    };
    const close = () => {
      cancel();
      onCancel();
    };
    return /* @__PURE__ */ React$1.createElement(DS.Popup, { open, onClose: close, posture: "window", label: "Confirm it’s you" }, /* @__PURE__ */ React$1.createElement(GsPopTitle, null, "Confirm it’s you"), provider ? /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: go, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement("p", null, "Enter the code sent to ", /* @__PURE__ */ React$1.createElement("b", null, gs.user.email), "."), /* @__PURE__ */ React$1.createElement(
      DS.TextField,
      {
        label: "Verification code",
        inputMode: "numeric",
        maxLength: 6,
        placeholder: "000000",
        autoComplete: "one-time-code",
        className: "gs-code gs-code-sm",
        value: pw,
        error: codeErr ? "That code’s not right. Check and re-enter." : null,
        inputRef: (el) => {
          ref.current = el;
        },
        onChange: (e) => {
          setPw(e.target.value.replace(/[^0-9]/g, "").slice(0, 6));
          setCodeErr(false);
        }
      }
    ), /* @__PURE__ */ React$1.createElement("div", { className: "gs-link-slot" }, resent ? /* @__PURE__ */ React$1.createElement("span", { className: "gs-ico-row", role: "status" }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "check" }), "A fresh code is on its way.") : /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => runSend(() => {
      setResent(true);
      setPw("");
      setCodeErr(false);
      refocus();
    }), "aria-busy": sending || void 0 }, sending && /* @__PURE__ */ React$1.createElement(GsInkSpin, null), "Send a new code")), /* @__PURE__ */ React$1.createElement(GsActs, null, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: close }, "Cancel"), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", loading: busy }, "Confirm"))) : /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: go, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement("p", null, "Enter your password to continue."), /* @__PURE__ */ React$1.createElement(
      DS.TextField,
      {
        label: "Password",
        type: "password",
        autoComplete: "current-password",
        placeholder: "••••••••",
        value: pw,
        error: err,
        inputRef: (el) => {
          ref.current = el;
        },
        onChange: (e) => setPw(e.target.value)
      }
    ), /* @__PURE__ */ React$1.createElement(GsActs, null, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: close }, "Cancel"), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", loading: busy }, "Continue"))));
  };
  const GS_ACCT_CARD = { gap: 16, justifyItems: "stretch", alignContent: "start" };
  const GsChangeEmail = () => {
    const gs = useGs();
    const staged = gs.route.stage === "email-code";
    const [phase, setPhase] = React$1.useState(staged ? "code" : "form");
    const [pending, setPending] = React$1.useState(staged ? "new@example.com" : "");
    const [confirm, setConfirm] = React$1.useState(false);
    const [code, setCode] = React$1.useState("");
    const [codeErr, setCodeErr] = React$1.useState(false);
    const codeRef = React$1.useRef(null);
    const [busy, run, cancel] = useGsBusy();
    const [done, showDone] = useGsDone(3600);
    const form = useGsForm({ email: "" }, [
      ["email", (v) => GS_EMAIL_RE.test(v.trim()), "Enter a valid email address."],
      ["email", (v) => v.trim().toLowerCase() !== gs.user.email.toLowerCase(), "That’s already your email. Enter a different one."]
    ], (f) => {
      setPending(f.email.trim());
      setConfirm(true);
    }, { instant: true });
    const cancelCode = () => {
      cancel();
      setPhase("form");
      setCode("");
      setCodeErr(false);
    };
    const confirmCode = (e) => {
      e.preventDefault();
      if (busy) return;
      const wrong = () => {
        setCodeErr(true);
        setTimeout(() => codeRef.current && codeRef.current.focus(), 0);
      };
      if (code.length < 6) {
        wrong();
        return;
      }
      run(() => {
        if (code === "111111") {
          wrong();
          return;
        }
        gs.setUser({ email: pending });
        form.clear();
        cancelCode();
        showDone();
      });
    };
    return /* @__PURE__ */ React$1.createElement(DS.Card, { style: GS_ACCT_CARD }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, "Change email"), phase === "form" ? /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: form.submit, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "New email", type: "email", autoComplete: "email", placeholder: "new@example.com", ...form.bind("email") }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-card-acts" }, done && /* @__PURE__ */ React$1.createElement(GsDone, null, "Email updated."), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit" }, "Update email"))) : /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: confirmCode, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement("p", null, "Enter the code sent to ", /* @__PURE__ */ React$1.createElement("b", null, pending), ". Your email switches once it’s confirmed."), /* @__PURE__ */ React$1.createElement(
      DS.TextField,
      {
        label: "Verification code",
        inputMode: "numeric",
        maxLength: 6,
        placeholder: "000000",
        autoComplete: "one-time-code",
        className: "gs-code gs-code-sm",
        value: code,
        error: codeErr ? "That code’s not right. Check and re-enter." : null,
        inputRef: (el) => {
          codeRef.current = el;
        },
        onChange: (e) => {
          setCode(e.target.value.replace(/[^0-9]/g, "").slice(0, 6));
          setCodeErr(false);
        }
      }
    ), /* @__PURE__ */ React$1.createElement("div", { className: "gs-card-acts gs-card-acts-pair" }, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: cancelCode }, "Cancel"), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", loading: busy }, "Confirm"))), /* @__PURE__ */ React$1.createElement(GsIdentity, { open: confirm, onCancel: () => setConfirm(false), onOk: () => {
      setConfirm(false);
      setPhase("code");
    } }));
  };
  const GsChangePassword = () => {
    const [done, showDone] = useGsDone(3200);
    const form = useGsForm({ cur: "", pw: "", pw2: "" }, [
      ["cur", (v) => v.length > 0, "Enter your current password."],
      ["pw", (v) => v.length >= 8, "Use at least 8 characters."],
      ["pw2", (v, f) => v === f.pw, "Passwords don’t match. Re-enter to confirm."]
    ], () => {
      form.clear();
      showDone();
    });
    return /* @__PURE__ */ React$1.createElement(DS.Card, { style: GS_ACCT_CARD }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, "Change password"), /* @__PURE__ */ React$1.createElement("form", { noValidate: true, onSubmit: form.submit, className: "gs-stack-md" }, /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "Current password", type: "password", autoComplete: "current-password", placeholder: "••••••••", ...form.bind("cur") }), /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "New password", type: "password", autoComplete: "new-password", placeholder: "At least 8 characters", ...form.bind("pw") }), /* @__PURE__ */ React$1.createElement(DS.TextField, { label: "Confirm new password", type: "password", autoComplete: "new-password", placeholder: "Re-enter new password", ...form.bind("pw2") }), /* @__PURE__ */ React$1.createElement("div", { className: "gs-card-acts" }, done && /* @__PURE__ */ React$1.createElement(GsDone, null, "Password updated."), /* @__PURE__ */ React$1.createElement(DS.Button, { type: "submit", loading: form.busy }, "Update password"))));
  };
  const GsDeleteAccount = () => {
    const gs = useGs();
    const [step, setStep] = React$1.useState(gs.route.stage === "delete" ? "alert" : gs.route.stage === "delete-code" ? "identity" : null);
    const provider = gs.provider === "email" ? null : gs.provider;
    const holds = GS_SUB_HOLDS.includes(gs.sub.status);
    const st = gs.sub.status;
    const passLine = !holds ? null : st === "failed" ? "Your Pass ends straight away." : "Your Pass is cancelled and no more payments are taken. You lose any time left on it. Deleting doesn't refund anything by itself. You can still ask for a refund within 30 days of a payment.";
    return /* @__PURE__ */ React$1.createElement(DS.Card, { style: GS_ACCT_CARD }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, "Delete account"), /* @__PURE__ */ React$1.createElement("p", null, "Your account goes, and so does your play history."), /* @__PURE__ */ React$1.createElement("div", { className: "gs-card-acts" }, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", className: "gs-btn-danger-outline", onClick: () => setStep("alert") }, "Delete your account")), /* @__PURE__ */ React$1.createElement(DS.Popup, { open: step === "alert", onClose: () => setStep(null), posture: "window", label: "Delete your account?" }, /* @__PURE__ */ React$1.createElement(GsPopTitle, null, "Delete your account?"), /* @__PURE__ */ React$1.createElement("p", null, "This deletes your name, username, email, results, history, streaks and achievements. It can’t be undone."), passLine && /* @__PURE__ */ React$1.createElement("p", null, passLine), /* @__PURE__ */ React$1.createElement(GsActs, null, /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "secondary", onClick: () => setStep(null) }, "Cancel"), /* @__PURE__ */ React$1.createElement(DS.Button, { variant: "danger", onClick: () => setStep("identity") }, "Delete account"))), /* @__PURE__ */ React$1.createElement(GsIdentity, { open: step === "identity", provider, onCancel: () => setStep(null), onOk: () => {
      setStep(null);
      gs.deleteAccount();
    } }));
  };
  const GsAccount = () => {
    const gs = useGs();
    const providerAcct = gs.provider !== "email";
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main gs-acct-page" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-xs" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1" }, "Account"), /* @__PURE__ */ React$1.createElement("p", { className: "gs-muted" }, gs.user.email)), /* @__PURE__ */ React$1.createElement("div", { className: "gs-acct-cards" }, /* @__PURE__ */ React$1.createElement(GsPassCard, null), /* @__PURE__ */ React$1.createElement(GsUsernameCard, null), providerAcct ? /* @__PURE__ */ React$1.createElement(DS.Card, { style: GS_ACCT_CARD }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-card" }, "Change email & password"), /* @__PURE__ */ React$1.createElement("p", null, "Your email and password are managed by your sign-in provider and can be changed there.")) : /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement(GsChangeEmail, null), /* @__PURE__ */ React$1.createElement(GsChangePassword, null)), /* @__PURE__ */ React$1.createElement(GsDeleteAccount, null)), /* @__PURE__ */ React$1.createElement("p", null, /* @__PURE__ */ React$1.createElement("a", { className: "gs-support", href: "mailto:" + GS_SUPPORT }, GS_SUPPORT))));
  };
  function kitStateContext(api) {
    const reseed = () => api.reset();
    const reset = () => reseed();
    return { ...api, reseed, reset };
  }
  const gsPassSet = (p) => GsPassStage && GsPassStage.set(p);
  let KIT_STATE_REGISTER;
  let KIT_STATE_GROUP_NOTES;
  let KIT_STATE_INDEX_NAMES;
  let KIT_STATE_ID_RULE;
  const kitRefuseState = (id, why) => console.error("[kit states] refused state id " + JSON.stringify(id) + ": " + why + ". Fix it in KIT_STATE_REGISTER (app/states.jsx).");
  const kitIdsOf = (s) => [s.id, ...s.aliases || []];
  let KIT_STATES_ACCEPTED;
  function buildStatesBase(api) {
    const ctx = kitStateContext(api);
    const states = KIT_STATES_ACCEPTED.map((s) => ({
      id: s.id,
      aliases: s.aliases || [],
      label: s.label,
      group: s.group,
      go: () => {
        if (s.platform && api.setPlatform) api.setPlatform(s.platform);
        const c = kitStateContext(api);
        c.reseed();
        s.stage(c);
      }
    }));
    const byId = {};
    const groups = [];
    states.forEach((s) => {
      byId[s.id] = s;
      s.aliases.forEach((a) => {
        byId[a] = s;
      });
      let g = groups.find((x) => x.title === s.group);
      if (!g) {
        g = { title: s.group, notes: KIT_STATE_GROUP_NOTES[s.group] || null, items: [] };
        groups.push(g);
      }
      g.items.push(s);
    });
    const kitSortKey = (t) => t.replace(/^App:\s*/i, "");
    const kitCompare = (a, b) => kitSortKey(a).localeCompare(kitSortKey(b), void 0, { sensitivity: "base", numeric: true });
    groups.sort((a, b) => kitCompare(a.title, b.title));
    groups.forEach((g) => g.items.sort((a, b) => kitCompare(a.label, b.label)));
    return { states, byId, groups, reset: ctx.reset };
  }
  function kitResolveState() {
    let raw = null;
    try {
      raw = new URLSearchParams(window.location.search).get("state");
    } catch (e) {
      return null;
    }
    const name = (raw || "").trim().toLowerCase();
    if (!name) return null;
    if (KIT_STATE_INDEX_NAMES.includes(name)) return { kind: "index", name };
    if (KIT_STATES_ACCEPTED.some((s) => kitIdsOf(s).includes(name))) return { kind: "state", id: name };
    return { kind: "unresolved", name };
  }
  function kitStateLink(id) {
    const q = "?state=" + encodeURIComponent(id);
    const own = window.location.origin + window.location.pathname + q;
    if (window.parent === window) return own;
    try {
      const p = window.parent.location;
      const route = p.hash.replace(/^#/, "").split("?")[0];
      if (route) return p.origin + p.pathname + "#" + route + q;
    } catch (e) {
    }
    try {
      const m = window.location.pathname.match(/\/app\/([^/]+)\/([^/]+)\/[^/]*$/);
      if (m && document.referrer) {
        const u = new URL(document.referrer);
        return u.origin + u.pathname + "#" + m[1] + "/" + m[2] + q;
      }
    } catch (e) {
    }
    return own;
  }
  function initStates() {
    KIT_STATE_REGISTER = [
      { group: "Screens", id: "home", label: "1. Home, signed out", stage: (c) => c.go("home") },
      { group: "Screens", id: "sign-up", label: "2. Sign up", stage: (c) => c.go("signup") },
      { group: "Screens", id: "sign-in", label: "2. Sign in", stage: (c) => c.go("signin") },
      { group: "Screens", id: "verify-email", label: "2. Sign up: verify your email", stage: (c) => c.go("verify", { ctx: "signup", email: "you@example.com" }) },
      { group: "Screens", id: "reset-password", label: "2. Sign in: reset your password", stage: (c) => c.go("recover") },
      { group: "Sign in", id: "reset-password-code", label: "Reset your password: enter your code", stage: (c) => c.go("recover", { step: "code", email: "you@example.com" }) },
      { group: "Screens", id: "connect", label: "3. How it works", stage: (c) => {
        c.setView("free");
        c.go("connect");
      } },
      { group: "Screens", id: "delve-free", label: "4. Delve, not paying", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("delve");
      } },
      { group: "Screens", id: "delve-pass", label: "4. Delve, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("delve");
      } },
      { group: "Screens", id: "word-free", label: "5. Guess, free account (played today)", stage: (c) => {
        gsPassSet({ freeNew: false });
        c.setView("free");
        c.setConnected(true);
        c.go("word");
      } },
      { group: "Screens", id: "word-signed-out", label: "5. Guess, signed out", stage: (c) => c.go("word") },
      { group: "Screens", id: "groups-free", label: "5. Daily Groups, free account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("groups");
      } },
      { group: "Screens", id: "groups-pass", label: "5. Daily Groups, with the Pass (played)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("groups");
      } },
      { group: "Screens", id: "mystery-pass", label: "5. Accuse, with the Pass (today not solved)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("mystery");
      } },
      { group: "Screens", id: "escape-free", label: "5. Escape, free account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("escape");
      } },
      { group: "Screens", id: "escape-pass", label: "5. Escape, with the Pass (played this week)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("escape");
      } },
      { group: "Screens", id: "casebook-free", aliases: ["fp-product-casebook-free"], label: "5. Casebook, not paying", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("casebook");
      } },
      { group: "Screens", id: "casebook-pass", label: "5. Casebook, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("casebook");
      } },
      { group: "Screens", id: "hunter-free", aliases: ["fp-product-hunter-free"], label: "5. 36,000 Summers Ago, not paying", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("hunter");
      } },
      { group: "Screens", id: "hunter-pass", label: "5. 36,000 Summers Ago, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("hunter");
      } },
      { group: "Screens", id: "barrow-free", label: "5. The Barrow of Hollowmere, not paying", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("barrow");
      } },
      { group: "Screens", id: "barrow-pass", label: "5. The Barrow of Hollowmere, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("barrow");
      } },
      { group: "Library", id: "library-barrow", label: "The Barrow of Hollowmere in your library, with the Pass, chapter 1 finished", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("barrow", { page: "record" });
        gsPassSet({ bwDone: true });
      } },
      { group: "Library", id: "library-barrow-not-played", label: "The Barrow of Hollowmere in your library, with the Pass, not played", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("barrow", { page: "record" });
      } },
      { group: "Library", id: "barrow-all-chapters", label: "The Barrow of Hollowmere, All chapters", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("barrow", { page: "record", list: true });
      } },
      { group: "Library", id: "library-barrow-free", label: "The Barrow of Hollowmere in your library, free account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("barrow", { page: "record" });
      } },
      { group: "Screens", id: "games", aliases: ["pass-holder"], label: "6. Discover, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("games");
      } },
      { group: "Screens", id: "games-free", label: "6. Discover, free account (played today)", stage: (c) => {
        gsPassSet({ freeNew: false });
        c.setView("free");
        c.setConnected(true);
        c.go("games");
      } },
      { group: "Screens", id: "games-signed-out", label: "6. Discover, signed out", stage: (c) => c.go("games") },
      { group: "Screens", id: "library", aliases: ["pur-pass-holder"], label: "6. Library, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("library");
      } },
      { group: "Screens", id: "library-free", label: "6. Library, free account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("library");
      } },
      { group: "Screens", id: "library-pass-ended", label: "6. Library, Pass ended", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("library");
      } },
      { group: "Screens", id: "session-delve", aliases: ["session-delve-past"], label: "7. Session page: Delve", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve" });
      } },
      { group: "Screens", id: "session-groups", label: "7. Session page: Daily Groups", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "groups-today" });
      } },
      { group: "Screens", id: "session-escape", label: "7. Session page: Escape", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "escape-week" });
      } },
      { group: "Screens", id: "session-escape-on-par", label: "7. Session page: Escape, out on par", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ escape: "par" });
        c.go("session", { id: "escape-par" });
      } },
      { group: "Screens", id: "session-escape-over", label: "7. Session page: Escape, over par", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ escape: "over" });
        c.go("session", { id: "escape-over" });
      } },
      { group: "Screens", id: "session-escape-hard", label: "7. Session page: Escape, the hard play (six locks, 18 tries on one)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "hard" });
        c.go("session", { id: "escape-hard" });
      } },
      { group: "Screens", id: "session-escape-in-progress", label: "7. Session page: Escape in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("session", { id: "escape-live" });
      } },
      { group: "Screens", id: "session-delve-replay", label: "7. Session page: Delve, a replay of the won run (Replay tag)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-replay" });
      } },
      { group: "Screens", id: "session-delve-fallen", label: "7. Session page: Delve, a run that fell", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "failed" });
        c.go("session", { id: "delve-fallen" });
      } },
      { group: "Screens", id: "session-delve-hard", label: "7. Session page: Delve, the hard play (overrun, going back seven times, 20 stops)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "hard" });
        c.go("session", { id: "delve-hard" });
      } },
      { group: "Screens", id: "session-delve-won-by-use", label: "7. Session page: Delve, won by an ability (the last turn is a use)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "won-by-use" });
        c.go("session", { id: "delve-won-by-use" });
      } },
      { group: "Screens", id: "session-delve-no-roll-live", label: "Delve, two stops and no rolls", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-no-roll-live" });
      } },
      { group: "Screens", id: "session-delve-one-roll", label: "Delve, one room and one roll", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-one-roll" });
      } },
      { group: "Screens", id: "session-delve-no-roll-lost", label: "Delve, lost after two stops and no rolls", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-no-roll-lost" });
      } },
      { group: "Screens", id: "session-delve-story-fall", label: "7. Session page: Delve, a run lost to a story turn (ends on the loss cross)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-story-fall" });
      } },
      { group: "Screens", id: "session-delve-overrun-back", label: "7. Session page: Delve, a run lost to the threat filling on going back (ends on the loss cross)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-overrun-back" });
      } },
      { group: "Screens", id: "session-delve-hazard", label: "7. Session page: Delve, the Briar Keep (a hazard room, the thorn stair)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-hazard" });
      } },
      { group: "Screens", id: "session-delve-route-20-live", label: "Delve, 20 stops in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "long-live" });
        c.go("session", { id: "delve-route-20-live" });
      } },
      { group: "Screens", id: "session-delve-route-20", label: "7. Session page: Delve, a 20-stop route (12 rooms, going back 8 times, the longest room names)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-route-20" });
      } },
      { group: "Screens", id: "session-delve-key-moments", label: "7. Session page: Delve, all five key moments (one roll is Best roll and Biggest hit)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-key-moments" });
      } },
      { group: "Screens", id: "session-delve-advantage", label: "7. Session page: Delve, an advantage roll held (two d20s, the lower dropped, on the hero's attack and the foe's roll back)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-advantage" });
      } },
      { group: "Screens", id: "session-delve-fight-details", label: "Delve, critical hit, dark and light cost", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-fight-details" });
      } },
      { group: "Screens", id: "session-delve-gear-strike", label: "Delve, gear strike", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-gear-strike" });
      } },
      { group: "Screens", id: "session-delve-gear-light", label: "Delve, gear restores light", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-gear-light" });
      } },
      { group: "Screens", id: "session-delve-fallen-use", label: "Delve, fallen on a use", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-fallen-use" });
      } },
      { group: "Screens", id: "session-delve-fight-live", label: "7. Session page: Delve, a fight in progress (Advantage shows the streak at 1)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-fight-live" });
      } },
      { group: "Screens", id: "session-delve-fight-fallen", label: "7. Session page: Delve, a run that fell mid-fight in Snaggle’s den (the run ended mid-fight: streak at 1, longest streak kept)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve-fight-fallen" });
      } },
      { group: "Screens", id: "session-delve-begun", label: "7. Session page: Delve begun, nothing rolled yet (one room)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live", begun: true });
        c.go("session", { id: "delve-begun" });
      } },
      { group: "Screens", id: "session-delve-in-progress", label: "7. Session page: Delve in progress (Wren)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("session", { id: "delve-live" });
      } },
      { group: "Screens", id: "session-puzzle", label: "7. Session page: Guess", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "word-today" });
      } },
      { group: "Screens", id: "session-word-hard", label: "7. Session page: Guess, the hard play (six guesses and the hint)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "word-hard" });
      } },
      { group: "Screens", id: "session-word-failed", label: "7. Session page: Guess, failed (six guesses)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "word-failed" });
      } },
      { group: "Screens", id: "session-barrow", label: "7. Session page: The Barrow, chapter 1 finished (Play again)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "gs-pu-barrow-ch1" });
        gsPassSet({ bwDone: true });
      } },
      { group: "Screens", id: "session-delve-kept-pass-ended", label: "Delve, session kept after the Pass ended", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("session", { id: "delve-r0-live" });
      } },
      { group: "Screens", id: "session-kept-pass-ended", label: "7. Session page: Pass ended, a Common day in progress (kept, no Play)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.setReview({ pastDay: "live" });
        c.go("session", { id: "common-past" });
      } },
      { group: "Screens", id: "session-kept-pass-ended-hunter", label: "7. Session page: Pass ended, a restarted 36,000 Summers Ago day (kept, no Play)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("session", { id: "hunter-hg8" });
      } },
      { group: "Screens", id: "session-casebook", aliases: ["library-casebook-case"], label: "7. Session page: Casebook", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("casebook", { page: "record", sid: CB_ID });
      } },
      { group: "Screens", id: "session-hunter", label: "7. Session page: 36,000 Summers Ago", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "hunter-hg0" });
      } },
      { group: "Screens", id: "session-word-in-progress", label: "7. Session page: Guess in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("session", { id: "word-live" });
      } },
      { group: "Screens", id: "session-mystery", label: "7. Session page: Accuse", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "mystery-today" });
      } },
      { group: "Screens", id: "session-mystery-in-progress", label: "7. Session page: Accuse in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("session", { id: "mystery-live" });
      } },
      { group: "Screens", id: "session-mystery-solved", label: "7. Session page: Accuse, solved with no hints", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "average" });
        c.go("session", { id: "mystery-today-avg" });
      } },
      { group: "Screens", id: "session-mystery-hard", label: "7. Session page: Accuse, the hard play (two hints, a three-line name on a phone)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "hard" });
        c.go("session", { id: "mystery-today-hard" });
      } },
      { group: "Screens", id: "history", label: "8. History, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("history");
      } },
      { group: "Screens", id: "pass-free", aliases: ["pass-page-never-subscribed"], label: "9. Pass, with a free account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("pass");
      } },
      { group: "Screens", id: "pass-holder-page", label: "9. Pass, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("pass");
      } },
      { group: "Screens", id: "pass-just-paid", label: "9. Pass, just paid", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("pass", { justPaid: true });
      } },
      { group: "Library", id: "library-casebook", label: "Casebook in your library, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("casebook", { page: "record" });
      } },
      { group: "Library", id: "library-casebook-in-progress", label: "Casebook in your library, the case in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("casebook", { page: "record" });
      } },
      { group: "Library", id: "library-casebook-hard", label: "Casebook in your library, the hard play (every turn, every lie)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "hard" });
        c.go("casebook", { page: "record" });
      } },
      { group: "Library", id: "library-delve", label: "Delve in your library, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-in-progress", label: "Delve in your library, this week in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-hard", label: "Delve in your library, the hard play (overrun, going back seven times, 20 stops)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "hard" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-won-by-use", label: "Delve in your library, won by an ability (the last turn is a use)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "won-by-use" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-five-moments", label: "Delve Now card, five key moments on five rolls", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "five-moments" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-20-stops-live", label: "Delve Now card, 20 stops in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "long-live" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-25-stops", label: "Delve in your library, a 25-stop run (the Now card at its hardest)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "long-run" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-failed", label: "Delve in your library, this week’s run fell", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "failed" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-word", label: "Guess in your library, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("word", { page: "record" });
      } },
      { group: "Library", id: "library-word-in-progress", label: "Guess in your library, today in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("word", { page: "record" });
      } },
      { group: "Library", id: "library-word-hard", label: "Guess in your library, the hard play (six of six guesses, with the hint)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "hard" });
        c.go("word", { page: "record" });
      } },
      { group: "Library", id: "library-word-streak-broken", label: "Guess in your library, streak broken (yesterday failed)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ broken: true });
        c.go("word", { page: "record" });
      } },
      { group: "Library", id: "library-mystery-never-played", label: "Accuse in your library, free account, never played", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ never: "mystery", today: "none" });
        c.go("mystery", { page: "record" });
      } },
      { group: "Library", id: "library-delve-free-in-progress", aliases: ["pur-first-in-progress"], label: "Delve in your library, free account, first run in progress", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-free-not-started", label: "Delve in your library, free account, first run not started", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ today: "none" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-free-nothing-played", label: "Delve in your library, free account, first run in progress, nothing played yet", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ week: "live", begun: true });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-free-lost-no-roll", label: "Delve in your library, free account, first run lost with no roll or use (the loss cross in its room)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ ed: "lost-no-roll" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-free-fallen", label: "Delve in your library, free account, first run lost on a roll (fell in the warren)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ ed: "failed" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-free-won-by-use", label: "Delve in your library, free account, first run won by an ability (the last turn is a use)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ ed: "won-by-use" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-free-done-new-week", label: 'Delve in your library, free account, first run finished and a later week is current (this week’s run, no Play, "Play it with the Pass")', stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ later: true });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-pass-ended-first-in-progress", label: "Delve in your library, Pass ended, first run still in progress", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.setReview({ week: "live" });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-list-free-in-progress", label: "Library list, free account, Delve’s first run in progress", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("library");
      } },
      { group: "Library", id: "library-word-free", aliases: ["fp-word-library-free"], label: "Guess in your library, free account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("word", { page: "record" });
      } },
      { group: "Library", id: "library-groups", label: "Daily Groups in your library, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("groups", { page: "record" });
      } },
      { group: "Library", id: "library-groups-in-progress", label: "Daily Groups in your library, today in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("groups", { page: "record" });
      } },
      { group: "Library", id: "library-groups-hard", label: "Daily Groups in your library, the hard play (three mistakes)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "hard" });
        c.go("groups", { page: "record" });
      } },
      // Every game's Now card, not started: Config → This edition: Not played, in the Pass view (the one view that reaches the Pass-only games). Where is not here.
      ...[
        ["word", "Guess"],
        ["mystery", "Accuse"],
        ["groups", "Daily Groups"],
        ["escape", "Escape"],
        ["casebook", "Casebook"],
        ["delve", "Delve"],
        ["barrow", "The Barrow of Hollowmere"],
        ["hunter", "36,000 Summers Ago"],
        ["chain", "Chain"],
        ["salvage", "Salvage"],
        ["common", "Common"],
        ["cipher", "Daily Cipher"],
        ["nighttrain", "The Night Train"],
        ["saltmarsh", "Saltmarsh"],
        ["heist", "Heist"],
        ["winter", "The Long Winter"],
        ["farside", "Far Side"],
        ["ashcourt", "The Court of Ash"],
        ["tidepool", "Low Tide"],
        ["clockwork", "Clockwork"]
      ].map(([k, name]) => ({
        group: "Library",
        id: "library-" + k + "-not-started",
        label: name + " in your library, with the Pass, not started",
        stage: (c) => {
          c.setView("pass");
          c.setConnected(true);
          c.setReview({ today: "none" });
          c.go(k, { page: "record" });
        }
      })),
      // In progress, nothing played yet: Config → This edition. A game has it where it has an in-progress play (`<game>-begun`, gs-data.jsx); the nine added games have no in-progress play, and the Barrow and 36,000 Summers Ago have none by design.
      ...[["word", "Guess"], ["groups", "Daily Groups"], ["mystery", "Accuse"], ["escape", "Escape"], ["delve", "Delve"], ["where", "Where"], ["chain", "Chain"], ["salvage", "Salvage"], ["common", "Common"]].map(([k, name]) => ({
        group: "Screens",
        id: "session-" + k + "-nothing-played",
        label: "7. Session page: " + name + " in progress, nothing played yet",
        stage: (c) => {
          c.setView("pass");
          c.setConnected(true);
          c.setReview({ week: "live", begun: true });
          c.go("session", { id: k + "-begun" });
        }
      })),
      { group: "Screens", id: "session-casebook-nothing-played", label: "7. Session page: Casebook in progress, nothing played yet", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live", begun: true });
        c.go("casebook", { page: "record", sid: CB_ID });
      } },
      ...[["word", "Guess"], ["groups", "Daily Groups"], ["mystery", "Accuse"], ["escape", "Escape"], ["casebook", "Casebook"], ["delve", "Delve"], ["where", "Where"], ["chain", "Chain"], ["salvage", "Salvage"], ["common", "Common"]].map(([k, name]) => ({
        group: "Library",
        id: "library-" + k + "-nothing-played",
        label: name + " in your library, with the Pass, in progress, nothing played yet",
        stage: (c) => {
          c.setView("pass");
          c.setConnected(true);
          c.setReview({ week: "live", begun: true });
          c.go(k, { page: "record" });
        }
      })),
      // The Pass upsell. Its review store (app/gs-pass-store.jsx) resets before every state.
      { group: "Pass upsell", id: "pur-new-account", label: "1. Library, free account, nothing played", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setUser({ fresh: true });
        c.go("library");
      } },
      { group: "Pass upsell", id: "pur-new-for-you", label: "2. Library, New for you full", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("library");
        gsPassSet({ newEds: "most" });
      } },
      { group: "Pass upsell", id: "pur-first-done", label: "4. Delve, free first run done", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-casebook-free", aliases: ["library-casebook-no-pass", "fp-casebook-library-free"], label: "Casebook in your library, free account (Pass only)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("casebook", { page: "record" });
      } },
      { group: "Pass upsell", id: "pur-barrow-done", label: "5. The Barrow, free chapter 1 done", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("barrow", { page: "record" });
        gsPassSet({ bwDone: true });
      } },
      { group: "Pass upsell", id: "pur-word-done", label: "6. Guess, today’s word done", stage: (c) => {
        gsPassSet({ freeNew: false });
        c.setView("free");
        c.setConnected(true);
        c.go("word", { page: "record" });
      } },
      { group: "Pass upsell", id: "pur-pass-ended", aliases: ["library-casebook-pass-ended", "fp-casebook-library-lapsed"], label: "7. Casebook, Pass ended", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("casebook", { page: "record" });
      } },
      { group: "Pass upsell", id: "pur-discover-free", aliases: ["free-plan"], label: "9. Discover, free account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("games");
      } },
      { group: "Pass upsell", id: "pur-pass-ended-every", label: "Pass ended: every case", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("library");
        gsPassSet({ lapsed: "every" });
      } },
      { group: "Library", id: "library-groups-free", label: "Daily Groups in your library, free account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("groups", { page: "record" });
      } },
      { group: "Library", id: "library-mystery", label: "Accuse in your library, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("mystery", { page: "record" });
      } },
      { group: "Library", id: "library-mystery-in-progress", label: "Accuse in your library, today in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("mystery", { page: "record" });
      } },
      { group: "Library", id: "library-mystery-hard", label: "Accuse in your library, the hard play (two hints, the longest names)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "hard" });
        c.go("mystery", { page: "record" });
      } },
      { group: "Library", id: "library-mystery-solved", label: "Accuse in your library, today solved with no hints", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "average" });
        c.go("mystery", { page: "record" });
      } },
      { group: "Library", id: "library-mystery-free", label: "Accuse in your library, free account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("mystery", { page: "record" });
      } },
      { group: "Library", id: "library-escape", label: "Escape in your library, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("escape", { page: "record" });
      } },
      { group: "Library", id: "library-escape-in-progress", label: "Escape in your library, this week in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("escape", { page: "record" });
      } },
      { group: "Library", id: "library-escape-on-par", label: "Escape in your library, out on par", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ escape: "par" });
        c.go("escape", { page: "record" });
      } },
      { group: "Library", id: "library-escape-over", label: "Escape in your library, over par", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ escape: "over" });
        c.go("escape", { page: "record" });
      } },
      { group: "Library", id: "library-escape-hard", label: "Escape in your library, the hard play", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "hard" });
        c.go("escape", { page: "record" });
      } },
      { group: "Library", id: "library-escape-free", aliases: ["fp-escape-library-free"], label: "Escape in your library, free account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("escape", { page: "record" });
      } },
      { group: "Library", id: "library-hunter", label: "36,000 Summers Ago in your library, with the Pass", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("hunter", { page: "record" });
      } },
      { group: "Library", id: "library-casebook-editions", label: "Casebook: every case (the editions list)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("casebook", { page: "record", list: true });
      } },
      { group: "Library", id: "library-delve-no-pass", aliases: ["fp-delve-library-free"], label: "Delve in your library, no Pass", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-delve-pass-ended", aliases: ["fp-delve-library-lapsed"], label: "Delve in your library, Pass ended", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "library-hunter-pass-ended", aliases: ["fp-hunter-library-lapsed"], label: "36,000 Summers Ago in your library, Pass ended", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("hunter", { page: "record" });
      } },
      { group: "Library", id: "history-delve-fallen", label: "History, with a Delve run that fell", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ ed: "failed" });
        c.go("history");
      } },
      { group: "Library", id: "history-in-progress", label: "History, today and this week in progress", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("history");
      } },
      { group: "Plans", id: "free-not-played-today", label: "Free account, nothing played today or this week", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ today: "none" });
        c.go("word", { page: "record" });
      } },
      { group: "Plans", id: "not-connected", label: "Signed in, AI not connected (Play opens the play pop-up, with How to connect)", stage: (c) => {
        c.setView("free");
        c.go("groups");
      } },
      { group: "Plans", id: "free-puzzle-result", label: "Free account: a puzzle result", stage: (c) => {
        gsPassSet({ freeNew: false });
        c.setView("free");
        c.setConnected(true);
        c.go("session", { id: "word-today" });
      } },
      { group: "Plans", id: "free-history", label: "Free account: History, free games only", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("history");
      } },
      { group: "Plans", id: "lapsed-history", label: "Pass ended: History keeps the Pass-game plays", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("history");
      } },
      { group: "Sign in", id: "provider-sign-in-fails", label: "Google or Apple sign-in fails", stage: (c) => {
        c.setReview({ providerFail: true });
        c.go("signin");
      } },
      { group: "Sign in", id: "sign-in-new-device", label: "Sign in: verify this device", stage: (c) => c.go("verify", { ctx: "device", email: "you@example.com" }) },
      { group: "Sign in", id: "sign-in-new-device-provider", label: "Sign in with Google on a new device: verify this device", stage: (c) => {
        c.setReview({ device: "new" });
        c.go("verify", { ctx: "device", provider: "google", email: "you@example.com" });
      } },
      { group: "Sign in", id: "code-expired", label: "One-time code: expired", stage: (c) => c.go("verify", { ctx: "device", email: "you@example.com", preset: "expired" }) },
      { group: "Sign in", id: "code-wrong", label: "One-time code: wrong", stage: (c) => c.go("verify", { ctx: "device", email: "you@example.com", preset: "wrong" }) },
      { group: "Account", id: "account-email", aliases: ["pass-card-none"], label: "Account, email account", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("account");
      } },
      { group: "Account", id: "account-provider", label: "Account, provider account (Google)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setProvider("google");
        c.go("account");
      } },
      { group: "Account", id: "delete-account-confirm", label: "Delete account: confirm", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("account", { stage: "delete" });
      } },
      { group: "Account", id: "delete-account-code-provider", label: "Delete account, Google account: the code step", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setProvider("google");
        c.go("account", { stage: "delete-code" });
      } },
      { group: "Account", id: "change-email-code", label: "Change email: code step", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("account", { stage: "email-code" });
      } },
      { group: "Username", id: "username-new-account", label: "Your username, after a Google sign-up (no account yet)", stage: (c) => c.go("username", { next: "connect", provider: "google" }) },
      { group: "Username", id: "username-taken", label: "Your username, taken", stage: (c) => c.go("username", { next: "connect", provider: "google", preset: "taken" }) },
      { group: "Username", id: "account-username-wait", label: "Account, username in the 30-day wait", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setUser({ locked: true });
        c.go("account");
      } },
      { group: "Pass card", id: "pass-card-monthly", label: "Active, monthly", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("account");
      } },
      { group: "Pass card", id: "pass-card-yearly", label: "Active, yearly", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setSub({ plan: "yearly" });
        c.go("account");
      } },
      { group: "Pass card", id: "pass-card-pending-switch", label: "Pending switch to yearly", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setSub({ pending: "yearly" });
        c.go("account");
      } },
      { group: "Pass card", id: "pass-card-failed-pending-switch", label: "Payment failed, with a switch to yearly pending", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setSub({ status: "failed", pending: "yearly" });
        c.go("account");
      } },
      { group: "Pass card", id: "pass-card-payment-failed", label: "Payment failed", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setSub({ status: "failed" });
        c.go("account");
      } },
      { group: "Pass card", id: "pass-card-ending", label: "Ending", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setSub({ status: "ending" });
        c.go("account");
      } },
      { group: "Pass card", id: "pass-card-lapsed", label: "Lapsed", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("account");
      } },
      { group: "Billing", id: "pass-page-subscribed-before", label: "Pass page, had the Pass before", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("pass");
      } },
      { group: "Billing", id: "subscribe-signed-out", label: "Subscribe page, signed out", stage: (c) => {
        c.setView("out");
        c.setConnected(true);
        c.go("subscribe");
      } },
      { group: "Billing", id: "subscribe", label: "Subscribe page", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.go("subscribe");
      } },
      { group: "Billing", id: "checkout", label: "Payment provider checkout", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("checkout");
      } },
      { group: "Billing", id: "update-card", label: "Update-card page", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setSub({ status: "failed" });
        c.go("update-card");
      } },
      { group: "Billing", id: "switch-sheet-yearly", label: "Switch sheet: to yearly", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("account", { sheet: "switch" });
      } },
      { group: "Billing", id: "switch-sheet-monthly", label: "Switch sheet: to monthly", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setSub({ plan: "yearly" });
        c.go("account", { sheet: "switch" });
      } },
      { group: "Billing", id: "cancel-sheet", label: "Cancel sheet", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("account", { sheet: "cancel" });
      } },
      { group: "Billing", id: "pass-cancel-sheet-payment-failed", label: "Cancel sheet: payment failed (ends today)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setSub({ status: "failed" });
        c.go("account", { sheet: "cancel" });
      } },
      { group: "Billing", id: "pass-cancel-fails", label: "Cancel sheet, the cancel fails", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ passFail: true });
        c.go("account", { sheet: "cancel" });
      } },
      { group: "Billing", id: "pass-resume-fails", label: "Ending card, Resume fails", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setSub({ status: "ending" });
        c.setReview({ passFail: true });
        c.go("account");
      } },
      { group: "Billing", id: "pass-switch-fails", label: "Switch sheet, the switch fails", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ passFail: true });
        c.go("account", { sheet: "switch" });
      } },
      { group: "Billing", id: "pass-keep-fails", label: "Pending switch, Keep monthly fails", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setSub({ pending: "yearly" });
        c.setReview({ passFail: true });
        c.go("account");
      } },
      { group: "Free and Pass", id: "fp-pass-page-signed-out", label: "Pass page, signed out", stage: (c) => {
        c.setView("out");
        c.setConnected(true);
        c.go("pass");
      } },
      { group: "Site", id: "not-found", label: "Not found", stage: (c) => c.go("nowhere") },
      { group: "Site", id: "not-found-signed-in", label: "Not found, signed in (Go home opens Discover)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("nowhere");
      } },
      { group: "Site", id: "loading-full", label: "Loading, full screen (held)", stage: (c) => c.go("loading") },
      { group: "Site", id: "loading-in-place", label: "Loading, in place on Discover (held)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("games", { load: "hold" });
      } },
      { group: "Site", id: "load-failed", label: "Load failed, in place on Discover", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("games", { load: "failed" });
      } },
      { group: "Site", id: "loading-page-discover", label: "Loading, page: Discover (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("games", { hold: "page" });
      } },
      { group: "Site", id: "loading-page-library", label: "Loading, page: Library (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("library", { hold: "page" });
      } },
      { group: "Site", id: "loading-page-history", label: "Loading, page: History (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("history", { hold: "page" });
      } },
      { group: "Site", id: "loading-page-history-game", label: "Loading, page: History filtered to a game (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("history", { game: "casebook", from: "casebook", hold: "page" });
      } },
      { group: "Site", id: "loading-page-product", label: "Loading, page: a product page (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("casebook", { hold: "page" });
      } },
      { group: "Site", id: "loading-page-product-signed-out", label: "Loading, page: a product page, signed out (held)", stage: (c) => {
        c.go("word", { hold: "page" });
      } },
      { group: "Site", id: "loading-page-library-game", label: "Loading, page: a library game page (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("casebook", { page: "record", hold: "page" });
      } },
      { group: "Site", id: "loading-page-library-case", label: "Loading, page: a case inside a library game (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("casebook", { page: "record", sid: CB_ID, hold: "page" });
      } },
      { group: "Site", id: "loading-page-session", label: "Loading, page: a session (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "delve", hold: "page" });
      } },
      { group: "Site", id: "loading-page-pass", label: "Loading, page: the Pass (held)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("pass", { hold: "page" });
      } },
      { group: "Site", id: "loading-page-account", label: "Loading, page: Account (held)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("account", { hold: "page" });
      } },
      { group: "Site", id: "loading-part-discover-games", label: "Loading, part: Discover, All games (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("games", { hold: "part" });
      } },
      { group: "Site", id: "loading-part-library-list", label: "Loading, part: Library list (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("library", { hold: "part" });
      } },
      { group: "Site", id: "loading-part-history-results", label: "Loading, part: History results (held)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("history", { hold: "part" });
      } },
      { group: "Daily and weekly filters", id: "filter-empty-discover", label: "Discover, All games: Adventure and Daily, nothing matches", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("games", { kind: "ADVENTURE", rhythm: "daily" });
      } },
      { group: "Daily and weekly filters", id: "filter-empty-library", label: "Library: Genre Adventure, Schedule Daily, nothing matches", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("library", { kind: "ADVENTURE", rhythm: "daily" });
      } },
      { group: "Daily and weekly filters", id: "filter-empty-history", label: "History: Show 36,000 Summers Ago, Schedule Daily, nothing matches", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("history", { game: "hunter", rhythm: "daily" });
      } },
      { group: "Site", id: "cant-connect", label: "Can’t connect, full screen", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("offline");
      } },
      // Every edition can be played; a finished one of a game played once says so.
      { group: "Library", id: "library-word-editions", label: "Guess: every word (the editions list)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("word", { page: "record", list: true });
      } },
      { group: "Library", id: "edition-word-earlier", label: "Guess: an earlier word not played, its prompt", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("word", { page: "record", list: true, pgeOpen: PZ.word.all.find((x) => x.i > 0 && !x.played).id });
      } },
      { group: "Library", id: "edition-word-done", label: "Guess: an earlier word played (played once, no prompt)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("word", { page: "record", list: true, pgeOpen: PZ.word.all[2].id });
      } },
      { group: "Library", id: "library-mystery-editions", label: "Accuse: every case (the editions list)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("mystery", { page: "record", list: true });
      } },
      { group: "Library", id: "edition-mystery-earlier", label: "Accuse: an earlier case not played, its prompt", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("mystery", { page: "record", list: true, pgeOpen: PZ.mystery.all.find((x) => x.i > 0 && !x.played).id });
      } },
      { group: "Library", id: "edition-mystery-done", label: "Accuse: an earlier case played (played once, no prompt)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("mystery", { page: "record", list: true, pgeOpen: PZ.mystery.all[2].id });
      } },
      { group: "Library", id: "edition-casebook-done", label: "Casebook: Case 1 played (played once, no prompt)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("casebook", { page: "record", list: true, pgeOpen: CB_ALL[0].id });
      } },
      { group: "Library", id: "edition-barrow-done", label: "The Barrow: chapter 1 finished, its panel (start over, Copy, See in History)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        gsPassSet({ bwDone: true });
        c.go("barrow", { page: "record", list: true, pgeOpen: "bw1" });
      } },
      { group: "Library", id: "edition-barrow-done-free", label: "The Barrow, free account: chapter 1 finished, its panel; chapter 2 needs the Pass", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        gsPassSet({ bwDone: true });
        c.go("barrow", { page: "record", list: true, pgeOpen: "bw1" });
      } },
      { group: "Library", id: "edition-delve-in-progress", label: "Delve: run 1 in progress, its panel", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live" });
        c.go("delve", { page: "record", list: true, pgeOpen: DV_ALL[0].id });
      } },
      { group: "Library", id: "library-escape-two-in-progress", label: "Escape in your library: two rooms in progress (this week’s and an earlier one)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live", several: true });
        c.go("escape", { page: "record" });
      } },
      { group: "Library", id: "editions-escape-two-in-progress", label: "Escape: every room, two in progress, no warning", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live", several: true });
        c.go("escape", { page: "record", list: true });
      } },
      { group: "Library", id: "library-delve-two-in-progress", label: "Delve in your library: two runs in progress (this week’s and an earlier one)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live", several: true });
        c.go("delve", { page: "record" });
      } },
      { group: "Library", id: "editions-delve-two-in-progress", label: "Delve: every run, two in progress, no warning", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ week: "live", several: true });
        c.go("delve", { page: "record", list: true });
      } },
      { group: "Library", id: "editions-word-free", label: "Guess, free account: every word (the editions list)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("word", { page: "record", list: true });
      } },
      // A game added with sample editions (app/gs-more-games.jsx) and 36,000 Summers Ago: the library game page and the editions list every game has.
      { group: "Library", id: "library-cipher", label: "Daily Cipher in your library (sample editions)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("cipher", { page: "record" });
      } },
      { group: "Library", id: "library-cipher-free", label: "Daily Cipher in your library, free account: needs the Pass", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.go("cipher", { page: "record" });
      } },
      { group: "Library", id: "editions-cipher", label: "Daily Cipher: every cipher (sample editions, numbered)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("cipher", { page: "record", list: true });
      } },
      { group: "Library", id: "editions-winter", label: "The Long Winter: every chapter (sample editions, named, no dates)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("winter", { page: "record", list: true });
      } },
      { group: "Library", id: "editions-hunter", label: "36,000 Summers Ago: every summer (sample editions)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("hunter", { page: "record", list: true });
      } },
      { group: "History", id: "session-word-earlier", label: "Session page, an earlier Guess played (played once)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: PZ.word.all[2].sid });
      } },
      { group: "History", id: "session-mystery-earlier", label: "Session page, an earlier Accuse played (played once)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: PZ.mystery.all[2].sid });
      } },
      { group: "History", id: "history-hunter", label: "History, 36,000 Summers Ago (its days)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("history", { game: "hunter", from: "hunter" });
      } },
      { group: "History", id: "history-search-empty", label: "History, a search that matches nothing", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("history", { q: "#9999" });
      } },
      { group: "Pass ended today", id: "pass-ended-today", label: "Account, the Pass ended today", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true, endedOn: GS_DAY0.getTime() });
        c.go("account");
      } },
      { group: "Pass ended today", id: "library-hunter-pass-ended-today", label: "36,000 Summers Ago in your library, the Pass ended today", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true, endedOn: GS_DAY0.getTime() });
        c.go("hunter", { page: "record" });
      } },
      { group: "Pass ended today", id: "history-pass-ended-today", label: "History, the Pass ended today (keeps every play)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true, endedOn: GS_DAY0.getTime() });
        c.go("history");
      } },
      { group: "New account", id: "new-account-library", label: "Library, a new account (nothing played)", stage: (c) => {
        c.setView("free");
        c.setUser({ username: "NewPlayer", fresh: true, locked: true, since: GS_DAY0.getTime() });
        c.go("library");
      } },
      { group: "New account", id: "new-account-history", label: "History, a new account (empty)", stage: (c) => {
        c.setView("free");
        c.setUser({ username: "NewPlayer", fresh: true, locked: true, since: GS_DAY0.getTime() });
        c.go("history");
      } },
      { group: "New account", id: "new-account-casebook-pass", label: "Casebook in your library, a new account with the Pass", stage: (c) => {
        c.setView("pass");
        c.setUser({ username: "NewPlayer", fresh: true, locked: true, since: GS_DAY0.getTime() });
        c.go("casebook", { page: "record" });
      } },
      { group: "Past day", id: "past-day-common-session", label: "3a. Session page, Common, a past day, in progress (Pass)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ pastDay: "live" });
        c.go("session", { id: "common-past" });
      } },
      { group: "Past day", id: "past-day-common-history", label: "3a. History, Common, a past day, in progress (Pass)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ pastDay: "live" });
        c.go("history", { game: "common" });
      } },
      { group: "Past day", id: "past-day-common-editions", label: "3a. Every Common day, Common, a past day, in progress (Pass)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ pastDay: "live" });
        c.go("common", { page: "record", list: true });
      } },
      { group: "Past day", id: "past-day-common-library", label: "3a. Common in your library, Common, a past day, in progress (Pass): streak strip and Now card", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.setReview({ pastDay: "live" });
        c.go("common", { page: "record" });
      } },
      { group: "Past day", id: "past-day-word-session", label: "3b. Session page, Guess, a past day, in progress (free account)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ pastDay: "live" });
        c.go("session", { id: "word-past" });
      } },
      { group: "Past day", id: "past-day-word-history", label: "3b. History, Guess, a past day, in progress (free account)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ pastDay: "live" });
        c.go("history", { game: "word" });
      } },
      { group: "Past day", id: "past-day-word-editions", label: "3b. Every word, Guess, a past day, in progress (free account)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ pastDay: "live" });
        c.go("word", { page: "record", list: true });
      } },
      { group: "Past day", id: "past-day-word-library", label: "3b. Guess in your library, Guess, a past day, in progress (free account): streak strip and Now card", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ pastDay: "live" });
        c.go("word", { page: "record" });
      } },
      { group: "Past day", id: "past-day-word-late-session", label: "3c. Session page, Guess, a past day, finished late (free account)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ pastDay: "late" });
        c.go("session", { id: "word-past-late" });
      } },
      { group: "Past day", id: "past-day-word-late-history", label: "3c. History, Guess, a past day, finished late (free account)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ pastDay: "late" });
        c.go("history", { game: "word" });
      } },
      { group: "Past day", id: "past-day-word-late-editions", label: "3c. Every word, Guess, a past day, finished late (free account)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ pastDay: "late" });
        c.go("word", { page: "record", list: true });
      } },
      { group: "Past day", id: "past-day-word-late-library", label: '3c. Guess in your library, Guess, a past day, finished late (free account): streak strip "Not played"', stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setReview({ pastDay: "late" });
        c.go("word", { page: "record" });
      } },
      { group: "Past day", id: "past-day-common-kept", label: "3a. Session page, Common, a past day in progress, Pass ended (kept, no Play)", stage: (c) => {
        c.setView("free");
        c.setConnected(true);
        c.setSub({ hadPass: true });
        c.setReview({ pastDay: "live" });
        c.go("session", { id: "common-past" });
      } },
      { group: "Site", id: "sign-in-return-library", label: "Signed out, opened the Library: Sign in, then the Library", stage: (c) => c.go("signin", { next: { name: "library" } }) },
      { group: "Site", id: "session-unknown", label: "A session address that doesn’t exist (not found)", stage: (c) => {
        c.setView("pass");
        c.setConnected(true);
        c.go("session", { id: "nowhere" });
      } },
      // Where, Chain, Salvage and Common: held in app/gs-where-chain-salvage.jsx.
      ...DP_STATES || [],
      // Directory listing mocks: held in app/directory-listings.jsx (droppable); absent ⇒ none.
      ...DL_STATES || []
    ];
    KIT_STATE_GROUP_NOTES = {
      "Past day": [
        "Or set Config “Past day”: In progress adds a Common day (Pass) and a Guess day from before today, each started on its day; Finished late adds a Guess day finished the morning after. Each is the first unplayed earlier day of its game."
      ],
      "Username": [
        "Account, username change open: it is the Account page itself, the Username card shows its field whenever there is no wait. Change it to start the wait.",
        'Taken: in the demo only "taken", in any capitals, is taken. Your own current name never is.'
      ],
      "Sign in": [
        "Provider sign-in fails: tap Continue with Google or Continue with Apple. The line under the buttons clears on the next try.",
        'Google or Apple on a new device: set Config "Device, for Google and Apple sign-in" to New, then sign in with either. A Google or Apple sign-up never meets a code: it goes straight to Your username.',
        "One-time code: 000000 is expired; 111111, or fewer than six digits, is wrong; any other six digits pass.",
        "Provider sheet cancelled (Config): tapping Google or Apple leaves you on step 1 with nothing shown."
      ],
      "Pass card": [
        "Every card state is on the Account page. The Pass page shows a Pass holder “You have the Pass” with Manage in account and the table, and no card, whatever the card’s state. On the visit just after paying, “Ask your AI for any game.” stands in place of Manage in account."
      ],
      "Billing": [
        "Checkout: the card inputs only format; any input pays. The plan comes from the Pass page (Yearly by default)."
      ]
    };
    window.KIT_STATE_NOTES = KIT_STATE_GROUP_NOTES;
    KIT_STATE_INDEX_NAMES = ["index", "states"];
    KIT_STATE_ID_RULE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
    KIT_STATES_ACCEPTED = KIT_STATE_REGISTER.filter((s, i) => {
      for (const id of kitIdsOf(s)) {
        if (typeof id !== "string" || !KIT_STATE_ID_RULE.test(id)) {
          kitRefuseState(id, "an id is lowercase letters, digits and single hyphens");
          return false;
        }
        if (KIT_STATE_INDEX_NAMES.includes(id)) {
          kitRefuseState(id, "that name opens the states index");
          return false;
        }
        if (KIT_STATE_REGISTER.slice(0, i).some((x) => kitIdsOf(x).includes(id)) || (s.aliases || []).includes(s.id)) {
          kitRefuseState(id, "an earlier entry already has it");
          return false;
        }
      }
      return true;
    });
    window.KIT_STATES = KIT_STATES_ACCEPTED.map(({ id, aliases, label, group }) => ({ id, aliases: aliases || [], label, group }));
  }
  const { useState: useStState, useEffect: useStEffect, useMemo: useStMemo, useRef: useStRef } = React$1;
  const StatesRow = ({ state, onGo }) => {
    const [copied, setCopied] = useStState(null);
    const copy = async () => {
      const url = kitStateLink(state.id);
      const ok = await kitCopy(url);
      setCopied({ ok, url });
    };
    return /* @__PURE__ */ React$1.createElement("div", { className: "kit-states-item" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-states-row" }, /* @__PURE__ */ React$1.createElement("button", { className: "kit-states-jump", onClick: () => onGo(state.id) }, /* @__PURE__ */ React$1.createElement("span", { className: "kit-states-label" }, state.label), /* @__PURE__ */ React$1.createElement("span", { className: "kit-states-id" }, "?state=", state.id, state.aliases && state.aliases.length ? " · also " + state.aliases.join(", ") : "")), /* @__PURE__ */ React$1.createElement(
      "button",
      {
        className: "kit-states-copy",
        onClick: copy,
        title: "Copy link to this state",
        "aria-label": "Copy link to " + state.label
      },
      /* @__PURE__ */ React$1.createElement(Icon$1, { name: copied && copied.ok ? "check" : "link", size: 15 })
    )), copied && /* @__PURE__ */ React$1.createElement("div", { className: "kit-states-copied" }, /* @__PURE__ */ React$1.createElement("span", null, copied.ok ? "Copied" : "Copy by hand"), /* @__PURE__ */ React$1.createElement("input", { readOnly: true, value: copied.url, onFocus: (e) => e.target.select() })));
  };
  const StatesGroups = ({ groups, onGo, forceOpen = false }) => {
    const [open, setOpen] = useStState({});
    return /* @__PURE__ */ React$1.createElement("div", { className: "kit-states-groups" }, groups.map((g) => {
      const isOpen = forceOpen || !!open[g.title];
      const bodyId = "kit-states-g-" + g.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return /* @__PURE__ */ React$1.createElement("div", { className: "kit-states-group", key: g.title }, /* @__PURE__ */ React$1.createElement(
        "button",
        {
          type: "button",
          className: "kit-states-group-head",
          "aria-expanded": isOpen,
          "aria-controls": bodyId,
          onClick: () => setOpen((p) => ({ ...p, [g.title]: !isOpen })),
          disabled: forceOpen
        },
        /* @__PURE__ */ React$1.createElement("span", { className: "kit-config-group-title" }, g.title),
        /* @__PURE__ */ React$1.createElement("span", { className: "kit-states-group-count" }, g.items.length),
        /* @__PURE__ */ React$1.createElement("span", { className: "kit-states-group-chev", "aria-hidden": "true", style: { transform: isOpen ? "rotate(180deg)" : "none" } }, /* @__PURE__ */ React$1.createElement(Icon$1, { name: "chevron-down", size: 16 }))
      ), isOpen && /* @__PURE__ */ React$1.createElement("div", { id: bodyId }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-states-group-body" }, g.items.map((s) => /* @__PURE__ */ React$1.createElement(StatesRow, { key: s.id, state: s, onGo }))), g.notes && g.notes.length > 0 && /* @__PURE__ */ React$1.createElement("div", { className: "kit-states-notes" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-states-notes-title" }, "Notes"), /* @__PURE__ */ React$1.createElement("ul", null, g.notes.map((n, i) => /* @__PURE__ */ React$1.createElement("li", { key: i }, n))))));
    }));
  };
  const kitFilterGroups = (groups, q) => {
    const t = q.trim().toLowerCase();
    if (!t) return groups;
    return groups.map((g) => ({ title: g.title, notes: g.notes, items: g.items.filter((s) => (s.label + " " + s.id + " " + (s.aliases || []).join(" ") + " " + g.title).toLowerCase().includes(t)) })).filter((g) => g.items.length > 0);
  };
  const StatesPalette = ({ groups, onGo, onOpenIndex, onClose }) => {
    const [q, setQ] = useStState("");
    const [shown, setShown] = useStState(false);
    const fieldRef = useStRef(null);
    const filtered = useStMemo(() => kitFilterGroups(groups, q), [groups, q]);
    useStEffect(() => {
      let r2;
      const r1 = requestAnimationFrame(() => {
        r2 = requestAnimationFrame(() => setShown(true));
      });
      return () => {
        cancelAnimationFrame(r1);
        cancelAnimationFrame(r2);
      };
    }, []);
    useStEffect(() => {
      if (fieldRef.current) fieldRef.current.focus();
    }, []);
    useStEffect(() => {
      const onKey = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);
    useStEffect(kitLockScroll, []);
    return /* @__PURE__ */ React$1.createElement(
      "div",
      {
        className: "kit-config-scrim",
        style: { opacity: shown ? 1 : 0 },
        onClick: (e) => {
          if (e.target === e.currentTarget) onClose();
        }
      },
      /* @__PURE__ */ React$1.createElement(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "States",
          className: "kit-config-modal",
          "data-shown": shown ? "1" : void 0,
          style: { opacity: shown ? 1 : 0, transform: shown ? "scale(1)" : "scale(0.97)" }
        },
        /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-head" }, /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-title" }, "States"), /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-subtitle" }, "Every staged state of the app. Jump to one, or copy its link.")), /* @__PURE__ */ React$1.createElement("button", { onClick: onClose, "aria-label": "Close", className: "kit-config-close" }, /* @__PURE__ */ React$1.createElement(Icon$1, { name: "x", size: 18 }))),
        /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-body" }, /* @__PURE__ */ React$1.createElement(
          "input",
          {
            ref: fieldRef,
            className: "kit-states-search",
            type: "search",
            value: q,
            onChange: (e) => setQ(e.target.value),
            placeholder: "Search states",
            "aria-label": "Search states"
          }
        ), filtered.length === 0 ? /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-hint", style: { margin: "14px 0 0" } }, "Nothing matches “", q, "”.") : /* @__PURE__ */ React$1.createElement(StatesGroups, { groups: filtered, onGo, forceOpen: !!q.trim() }), /* @__PURE__ */ React$1.createElement("div", { className: "kit-states-foot" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-hint", style: { margin: 0 } }, "A link opens the app at that state. The names live in the register (app/states.jsx); a name that is not in it lands on the index."), /* @__PURE__ */ React$1.createElement("button", { className: "kit-config-btn-secondary", onClick: onOpenIndex }, "Open the states index")))
      )
    );
  };
  const StatesIndex = ({ reason, groups, onGo, onDismiss }) => {
    const [q, setQ] = useStState("");
    const filtered = useStMemo(() => kitFilterGroups(groups, q), [groups, q]);
    const unresolved = reason && reason.kind === "unresolved" ? reason.name : null;
    return /* @__PURE__ */ React$1.createElement("div", { className: "kit-index" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-index-inner" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-index-eyebrow" }, "Prototype"), /* @__PURE__ */ React$1.createElement("h1", { className: "kit-index-title" }, "States"), /* @__PURE__ */ React$1.createElement("p", { className: "kit-index-lede" }, "Every state this prototype can be opened at. Each one has an address, so a ticket can point straight at it: add ", /* @__PURE__ */ React$1.createElement("code", null, "?state=<name>"), " to this page."), unresolved && /* @__PURE__ */ React$1.createElement("p", { className: "kit-index-note" }, "Nothing is registered under ", /* @__PURE__ */ React$1.createElement("code", null, unresolved), ". It has been renamed or removed since that link was written — the current names are below."), /* @__PURE__ */ React$1.createElement("div", { className: "kit-index-bar" }, /* @__PURE__ */ React$1.createElement(
      "input",
      {
        className: "kit-states-search",
        type: "search",
        value: q,
        onChange: (e) => setQ(e.target.value),
        placeholder: "Search states",
        "aria-label": "Search states"
      }
    ), /* @__PURE__ */ React$1.createElement("button", { className: "kit-config-btn-secondary", onClick: onDismiss }, "Continue to the app")), filtered.length === 0 ? /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-hint" }, "Nothing matches “", q, "”.") : /* @__PURE__ */ React$1.createElement(StatesGroups, { groups: filtered, onGo, forceOpen: !!q.trim() })));
  };
  const KIT_QA = [
    {
      key: "loading-on-action",
      title: "Loading on action",
      note: "On each, press the action: its control shows the spinner for about a second and ignores a second press (and Enter). Sign out is in the account menu. Check at phone and desktop width.",
      steps: ["sign-up", "sign-in", "verify-email", "sign-in-new-device", "reset-password", "username-new-account", "account-email", "change-email-code", "delete-account-confirm", "pass-card-pending-switch", "pass-card-ending", "switch-sheet-yearly", "cancel-sheet", "checkout", "update-card"]
    },
    {
      key: "username-1",
      title: "Usernames",
      note: "By hand: sign up by email (first and last name and username on the form), verify, then Connect your AI. By Google or Apple: no code, straight to Your username, then Connect your AI; from Get the Pass, checkout comes after the username. On Account, rename and watch the menu, avatar and a share card. Config has the Username row.",
      steps: ["sign-up", "username-new-account", "username-taken", "account-email", "account-provider", "account-username-wait", "session-delve"]
    },
    {
      key: "circlists-match-1",
      title: "Circlists match 1: sign-in, menu, Account",
      note: "Also check by hand: Google, black Apple, email order; email sign-in lands on Verify this device; the user menu (signed in, wide).",
      steps: ["sign-in", "sign-up", "sign-in-new-device", "code-expired", "code-wrong", "reset-password", "provider-sign-in-fails", "account-email", "account-provider", "change-email-code", "delete-account-confirm"]
    },
    {
      key: "free-tier-1",
      title: "Free tier 1: everything you play is yours",
      note: "On each session page, press Share: the text as pasted, one Copy button. Check at 390 and 320px.",
      steps: ["free-puzzle-result", "free-history", "lapsed-history", "word-free", "pass-card-none", "pass-card-lapsed", "cancel-sheet", "pass-free", "delve-free", "session-puzzle", "session-delve", "session-casebook"]
    },
    {
      key: "circlists-match-2",
      title: "Circlists match 2: the Pass",
      steps: ["pass-page-never-subscribed", "pass-page-subscribed-before", "checkout", "update-card", "pass-card-none", "pass-card-monthly", "pass-card-yearly", "pass-card-pending-switch", "pass-card-payment-failed", "pass-card-ending", "pass-card-lapsed", "switch-sheet-yearly", "switch-sheet-monthly", "cancel-sheet"]
    },
    {
      key: "circlists-match-3",
      title: "Circlists match 3: footer, legal, not-found, loading",
      note: "Footer and legal pages: open Home, then Terms, Privacy and Refunds from the footer. Check the footer at 720, 420 and 300px.",
      steps: ["home", "not-found", "loading-full", "loading-in-place", "load-failed", "cant-connect"]
    },
    {
      key: "first-release-games",
      title: "First-release games",
      note: 'Each page: facts band, More games. Every "—" is a gap in the record.',
      steps: ["groups-pass", "groups-free", "casebook-pass", "casebook-free", "delve-pass", "hunter-pass", "hunter-free", "session-casebook", "session-hunter", "history", "free-history", "games", "games-free", "games-signed-out"]
    }
  ];
  KIT_QA.unshift({
    key: "common-game",
    title: "Common",
    note: "Common is a Pass-only daily puzzle. Product page signed out, free (Get the Pass) and with the Pass; library page done, in progress and free (Needs the Pass); the editions list; a session. Point at, Tab to and press its card and tile: the four shapes each turn once and go gold; with reduced motion they stay still.",
    steps: ["common-signed-out", "common-free", "common-pass", "library-common", "library-common-in-progress", "library-common-free", "library-common-editions", "session-common", "games", "games-free", "library", "history"]
  });
  KIT_QA.unshift({
    key: "daily-puzzles-1213",
    title: "Where, Chain and Salvage (1213)",
    note: "Each game, at phone and desktop width: product page signed out, free (Get the Pass) and with the Pass; library page done, in progress and free (Needs the Pass); the editions list; a session and its Share text (no country, word or square named). Point at, Tab to and press each card, tile and Library or History row: the art moves and holds; with reduced motion it stays still. Daily Pin appears nowhere.",
    steps: [
      "where-signed-out",
      "where-free",
      "where-pass",
      "library-where",
      "library-where-in-progress",
      "library-where-free",
      "library-where-editions",
      "session-where",
      "chain-signed-out",
      "chain-free",
      "chain-pass",
      "library-chain",
      "library-chain-in-progress",
      "library-chain-free",
      "library-chain-editions",
      "session-chain",
      "salvage-signed-out",
      "salvage-free",
      "salvage-pass",
      "library-salvage",
      "library-salvage-in-progress",
      "library-salvage-free",
      "library-salvage-editions",
      "session-salvage",
      "games",
      "games-free",
      "library",
      "history"
    ]
  });
  KIT_QA.unshift({
    key: "iffy-decisions",
    title: "Decisions, 11 October",
    note: 'Delve product page: signed out and free read "Play the first run", Pass reads "Play"; signed in drops "The first run is free with an account." Casebook is Pass-only: its page reads Get the Pass, as Daily Groups’. A played session page names its edition above the result. Sign up by Google or Apple: no code, straight to Your username (Config Device = New still gives Verify this device on sign-in). Share from a session page and a library game page: the same pop-up, a bottom sheet on a phone.',
    steps: ["sign-up", "username-new-account", "verify-email", "sign-in-new-device-provider", "reset-password-code", "session-delve", "history", "library-casebook", "library-delve"]
  });
  KIT_QA.unshift({
    key: "fixes",
    title: "Fixes, 10 October",
    note: "From History, open a row and press its back link: it returns to History, as left. Pass card: cancel, resume, switch and undo each move focus to the control that undoes them and are announced. Tab stays inside every open pop-up.",
    steps: ["history", "session-delve-past", "library-delve", "library-casebook", "library-mystery-never-played", "sign-up", "verify-email", "not-found", "pass-card-monthly", "pass-card-failed-pending-switch", "switch-sheet-yearly", "delete-account-confirm", "cancel-sheet", "session-hunter", "library-delve-no-pass", "library", "games-free", "home", "load-failed"]
  });
  KIT_QA.unshift({
    key: "free-and-pass",
    title: "Free and the Pass (proposed, not ratified)",
    note: "Walk each step. Free player: the dailies and Escape in full; Delve one first edition, no streak; Casebook and 36,000 Summers Ago closed. Pass ended: earned achievements shown as earned; the streak and the rest frozen. The Pass page’s “What you get” table shows what free and the Pass each give.",
    steps: [
      "fp-word-library-free",
      "fp-escape-library-free",
      "fp-casebook-library-free",
      "fp-delve-library-free",
      "fp-casebook-library-lapsed",
      "fp-delve-library-lapsed",
      "fp-hunter-library-lapsed",
      "fp-product-casebook-free",
      "fp-product-hunter-free",
      "games-free",
      "free-history",
      "lapsed-history",
      "pass-card-none",
      "pass-card-lapsed",
      "pass-page-never-subscribed",
      "pass-page-subscribed-before",
      "fp-pass-page-signed-out",
      "checkout",
      "cancel-sheet",
      "pass-card-ending"
    ]
  });
  KIT_QA.unshift({
    key: "loading-pages-and-parts",
    title: "Loading on pages and parts",
    note: "Held states show the wait while it holds; the top bar and footer stay. By hand: click between Discover, Library, History, a game, a session, the Pass, Account (each loads about 1.2 s, Back does not repeat it). Change search, a chip, Genre, Order, Plays, Show or a page number: only that part loads. On Load failed, Try again shows the spinner on the button and ignores a second press. On a library game page, All… opens History loading, then filtered.",
    steps: ["loading-page-discover", "loading-page-library", "loading-page-history", "loading-page-history-game", "loading-page-product", "loading-page-product-signed-out", "loading-page-library-game", "loading-page-library-case", "loading-page-session", "loading-page-pass", "loading-page-account", "loading-part-discover-games", "loading-part-library-list", "loading-part-history-results", "loading-in-place", "load-failed"]
  });
  KIT_QA.unshift({
    key: "discover-and-library",
    title: "Discover and Library",
    note: "Discover: picks, Free to play, Pass band (gone with the Pass), All games with search and chips, Free last, no Free tag on tiles. Library: rows with covers, Genre and Order. Top bar: Discover, Library, History. Check hover and 320px.",
    steps: ["games-signed-out", "games-free", "games", "library-free", "library", "loading-in-place"]
  });
  KIT_QA.unshift({
    key: "split-daily-puzzles",
    title: "Daily Puzzles split into separate games",
    note: 'No "Daily Puzzles" anywhere a player sees. Each daily and Escape: product page, library game page, a session, Share. Home, Games, Library menu and History at 320px.',
    steps: [
      "home",
      "games-signed-out",
      "games-free",
      "games",
      "word-free",
      "word-signed-out",
      "groups-pass",
      "mystery-pass",
      "escape-free",
      "escape-pass",
      "library-word",
      "library-groups-in-progress",
      "library-mystery-in-progress",
      "library-escape",
      "library-escape-in-progress",
      "library-groups-free",
      "session-puzzle",
      "session-groups",
      "session-escape",
      "history",
      "free-history",
      "pass-free",
      "not-connected"
    ]
  });
  KIT_QA.unshift({
    key: "rhythm-filters",
    title: "Daily and weekly filters (not ratified)",
    note: "Each held state shows its surface’s empty list. By hand: Daily shows only Guess, Groups and Accuse (or their plays); Weekly only Escape and Delve; Casebook, the Barrow and 36,000 Summers Ago only under All games. Combine with search, genre, Free, Order, Plays, Show; only the list part loads. Check at 320px.",
    steps: ["games", "filter-empty-discover", "library", "filter-empty-library", "history", "filter-empty-history"]
  });
  KIT_QA.unshift({
    key: "walk-sweep",
    title: "Walk sweep 2026-10-10 (not ratified)",
    note: "Walk each new state. By hand: sign up by email (username on the form); sign up with Google (code, then Your username, then Connect your AI); from the Pass page, the username comes before checkout and Cancel and return keeps the plan. Sign out, then Back: no Library, History or Account. After signing in, Back never reopens sign-up. A Pass holder pressing Get the Pass lands on Account. From a play dialog on a phone, How to connect then Back reopens the dialog. Config: Pass changes Fail; Device New.",
    steps: [
      "sign-up",
      "username-new-account",
      "username-taken",
      "sign-in-new-device-provider",
      "account-provider",
      "delete-account-code-provider",
      "delete-account-confirm",
      "pass-card-none",
      "pass-page-never-subscribed",
      "checkout",
      "pass-cancel-sheet-payment-failed",
      "pass-cancel-fails",
      "pass-resume-fails",
      "pass-switch-fails",
      "pass-keep-fails",
      "word-free",
      "escape-free",
      "hunter-free",
      "groups-pass",
      "library-word",
      "library-word-in-progress",
      "library-word-streak-broken",
      "library-mystery-never-played",
      "library-casebook-free",
      "library-delve-free-in-progress",
      "library-list-free-in-progress",
      "games-free",
      "library-casebook-pass-ended",
      "library-delve-pass-ended",
      "library-hunter-pass-ended",
      "free-puzzle-result",
      "session-delve-past",
      "session-hunter",
      "session-casebook",
      "history",
      "home",
      "not-found",
      "not-found-signed-in"
    ]
  });
  KIT_QA.unshift({
    key: "every-edition-playable",
    title: "Every edition can be played",
    note: 'Each daily puzzle has "Every …" beside its name and the same list. An earlier word not played shows its prompt. A played word or case shows its result, says it was played once, and has no prompt or Copy. Check at 390 and 1280px.',
    steps: ["library-word-editions", "edition-word-earlier", "edition-word-done", "edition-casebook-done", "session-word-earlier", "session-casebook", "history"]
  });
  KIT_QA.unshift({
    key: "failed-on-strip",
    title: "Failed on the streak strip",
    note: "A failed day: the Not played outline with a cross; legend Completed / Failed / Not played. 36,000 Summers Ago keeps Played / Not played.",
    steps: ["library-word", "library-word-streak-broken", "library-word-in-progress", "library-mystery-never-played", "library-casebook", "library-delve", "library-casebook-pass-ended", "library-delve-pass-ended"]
  });
  KIT_QA.unshift({
    key: "phone-snags-second-pass",
    title: "Phone snags, second pass",
    note: "On a phone: product pages have no edition card and show the cover small beside the title; a session page shows its buttons without scrolling; More games cards move on press and their art is 2:1; press and hold the home hero, a card, a button: nothing selects. The phone top bar shows Menu and a person icon. Account: Pass, Notifications, then Username. Check at 320, 390 and 1280px.",
    steps: ["home", "word-signed-out", "word-free", "casebook-pass", "session-puzzle", "session-delve", "account-email"]
  });
  KIT_QA.unshift({
    key: "final-audit-snags",
    title: "Final audit snags",
    note: "By hand: from Cancel sheet: payment failed, press Cancel subscription, then Library, 36,000 Summers Ago, then History: the Account card, the library page and History all say 6 October, the last day is 5 October, and History keeps every Pass-game play. Sign up by email (first and last name asked) as a new account: Library never played, History empty, Username changeable on 5 November. On Account, type the current username and press Update: it answers. Signed out (demo bar) on Library, History, Account or a session: Sign in, then that page. Notifications on: Games has Done; off: no count. Type a 70-letter word in each search; type 36000. Check at 390 and 1280px.",
    steps: [
      "pass-cancel-sheet-payment-failed",
      "pass-ended-today",
      "library-hunter-pass-ended-today",
      "history-pass-ended-today",
      "library-hunter-pass-ended",
      "new-account-library",
      "new-account-history",
      "new-account-casebook-pass",
      "sign-up",
      "account-email",
      "account-username-wait",
      "past-day-common-session",
      "past-day-word-session",
      "past-day-word-late-session",
      "sign-in-return-library",
      "session-unknown",
      "library",
      "home",
      "word-signed-out",
      "pass-page-never-subscribed",
      "pass-page-subscribed-before"
    ]
  });
  KIT_QA.unshift({
    key: "directory-listings",
    title: "Directory listings",
    note: "The copy on every page awaits the owner’s review. Muse is a slot only, not written yet. Check each page at desktop and phone width (Config, Viewport).",
    steps: ["directory-listing-claude", "directory-listing-chatgpt", "directory-listing-grok", "directory-listing-muse"]
  });
  KIT_QA.unshift({
    key: "pass-ended-every-case",
    title: "Pass ended: every case",
    note: "Library as a player whose Pass ended. Escape: free first-room card with Play. Casebook: the never-had Needs the Pass card (its one case is after the Pass ended). The Barrow: “You stopped here.”, CHAPTER 2. Delve: free first-run card, done. Daily Groups: “You stopped here.”, no Play. No Library row for Escape, the Barrow or Delve reads “Pass only”.",
    steps: ["pur-pass-ended-every"]
  });
  KIT_QA.unshift({
    key: "elegance-fixes",
    title: "Elegance fixes, 17 October (not signed off)",
    note: "Check each at phone and desktop width. Free first edition in progress: head card, Your runs, Every run, the session page and the Library row all say In progress with the play date; Config This week finished ends it everywhere. Pass-ended and never-had Game pages show the Needs the Pass card in the now card’s place. Empty filters: “Nothing matches that.” and Clear all, no box. Under 640px every button is full width.",
    steps: [
      "pur-first-in-progress",
      "library-casebook-free",
      "library-delve-free-in-progress",
      "library-list-free-in-progress",
      "pur-first-done",
      "edition-word-done",
      "edition-mystery-done",
      "edition-casebook-done",
      "library-hunter-pass-ended",
      "library-hunter-pass-ended-today",
      "fp-hunter-library-lapsed",
      "library-casebook-pass-ended",
      "library-delve-pass-ended",
      "pur-pass-ended",
      "pur-pass-ended-every",
      "library-groups-free",
      "pass-card-lapsed",
      "filter-empty-discover",
      "filter-empty-library",
      "filter-empty-history",
      "history-search-empty",
      "casebook-pass",
      "casebook-free",
      "session-groups",
      "library-word",
      "library-word-free",
      "pur-new-account"
    ]
  });
  KIT_QA.unshift({
    key: "canon-delta-walk",
    title: "Walk rulings, 18 October",
    note: "Pass ended: earned achievements read “Earned {date}”, full-colour badge, and one line, “You can’t earn the rest until the Pass returns.” Account (lapsed, ending, cancel): the one What freezes sentence. Guess product page, played today: Play opens the prompt. Connect at phone width: Copy keeps its width beside the address, which scrolls sideways. Escape and Delve free: the Playing earlier line under the page. Two in progress (Escape, Delve): Your rooms or Your runs lists both, each In progress; the list shows both unmarked; an earlier one’s panel shows its prompt and Copy, with no warning; this week’s card still continues this week’s.",
    steps: ["library-escape-two-in-progress", "editions-escape-two-in-progress", "library-delve-two-in-progress", "editions-delve-two-in-progress", "library-delve-pass-ended", "library-pass-ended", "pass-card-lapsed", "pass-card-ending", "word-free", "groups-pass", "session-puzzle", "connect", "library-escape-free", "library-delve-no-pass"]
  });
  KIT_QA.unshift({
    key: "audit-fixes",
    title: "Audit fixes, 18 October: one play record",
    note: "Every play, date, count and earned achievement comes from the play log. Check that the head card, the list of plays, History, the Library row, the editions list and achievements agree, that no date falls after Tue 6 Oct, and that a Pass-ended player has no Pass-only play or earned date after 18 Sep (later days are frozen). Groups, free: the never-had card alone. Summers Ago: a day with no ending reads Not finished; the head matches day 18. Library: Escape reads Today. Also: Account has no Your data or Notifications card; the play box reads #34; the Barrow panel ends on See in History; an empty editions search reads Nothing matches that. with Clear all (search zzzz).",
    steps: ["library-groups-free", "pur-pass-ended-every", "library-pass-ended", "library-casebook-pass-ended", "library-delve-pass-ended", "library-hunter-pass-ended", "pur-first-done", "library-word", "history", "lapsed-history", "session-barrow", "library-barrow", "edition-barrow-done", "edition-barrow-done-free", "library-hunter", "session-hunter", "history-hunter", "library", "session-kept-pass-ended", "word-free", "library-casebook-editions", "editions-word-free", "edition-delve-in-progress", "escape-free", "account-email"]
  });
  const kitQaShown = () => KIT_QA.filter((w) => !w.only || !!window[w.only]);
  const { useState: useQaState, useEffect: useQaEffect } = React$1;
  const QaPalette = ({ statesGroups, onGo, onClose }) => {
    const [shown, setShown] = useQaState(false);
    const labels = {};
    (statesGroups || []).forEach((g) => g.items.forEach((s) => {
      [s.id, ...s.aliases || []].forEach((id) => {
        labels[id] = s.label;
      });
    }));
    useQaEffect(() => {
      let r2;
      const r1 = requestAnimationFrame(() => {
        r2 = requestAnimationFrame(() => setShown(true));
      });
      return () => {
        cancelAnimationFrame(r1);
        cancelAnimationFrame(r2);
      };
    }, []);
    useQaEffect(() => {
      const onKey = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);
    useQaEffect(kitLockScroll, []);
    return /* @__PURE__ */ React$1.createElement(
      "div",
      {
        className: "kit-config-scrim",
        style: { opacity: shown ? 1 : 0 },
        onClick: (e) => {
          if (e.target === e.currentTarget) onClose();
        }
      },
      /* @__PURE__ */ React$1.createElement(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "QA",
          className: "kit-config-modal",
          "data-shown": shown ? "1" : void 0,
          style: { opacity: shown ? 1 : 0, transform: shown ? "scale(1)" : "scale(0.97)" }
        },
        /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-head" }, /* @__PURE__ */ React$1.createElement("div", null, /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-title" }, "QA"), /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-subtitle" }, "Work in progress. The states to check for work in flight, in order.")), /* @__PURE__ */ React$1.createElement("button", { onClick: onClose, "aria-label": "Close", className: "kit-config-close" }, /* @__PURE__ */ React$1.createElement(Icon$1, { name: "x", size: 18 }))),
        /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-body" }, kitQaShown().length === 0 && /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-hint", style: { margin: 0 } }, "Nothing to check right now."), kitQaShown().map((w) => /* @__PURE__ */ React$1.createElement("div", { key: w.key, className: "kit-qa-work" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-group-title" }, w.title), w.note && /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-hint", style: { margin: "4px 0 8px" } }, w.note), /* @__PURE__ */ React$1.createElement("ol", { className: "kit-qa-steps" }, w.steps.map((id, i) => {
          const label = labels[id];
          return /* @__PURE__ */ React$1.createElement("li", { key: id }, label ? /* @__PURE__ */ React$1.createElement("button", { className: "kit-states-jump", onClick: () => onGo(id) }, /* @__PURE__ */ React$1.createElement("span", { className: "kit-states-label" }, i + 1 + ". " + label), /* @__PURE__ */ React$1.createElement("span", { className: "kit-states-id" }, "?state=", id)) : /* @__PURE__ */ React$1.createElement("div", { className: "kit-qa-stale" }, /* @__PURE__ */ React$1.createElement("span", { className: "kit-states-label" }, i + 1 + ". Not in the register"), /* @__PURE__ */ React$1.createElement("span", { className: "kit-states-id" }, "?state=", id)));
        })))), /* @__PURE__ */ React$1.createElement("div", { className: "kit-states-foot" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-hint", style: { margin: 0 } }, "This list is temporary. Each entry lives in app/qa.jsx and is deleted once its work is signed off; the states stay.")))
      )
    );
  };
  KIT_QA.unshift({
    key: "delve-free-card",
    title: "Delve: the free player’s now card (LM-1602, not signed off)",
    note: "Each at phone and desktop width, in the free account: no Pass button or line before or during the run; finished, “Keep playing with the Pass” with only the Pass linked.",
    steps: ["library-delve-free-not-started", "library-delve-free-nothing-played", "library-delve-free-in-progress", "pur-first-done", "library-delve-free-lost-no-roll", "library-delve-free-fallen", "library-delve-free-won-by-use", "library-delve-pass-ended-first-in-progress", "library-delve-free-done-new-week"]
  });
  KIT_QA.unshift({
    key: "delve-1236",
    title: "Delve: session page and now card (1236, not signed off)",
    note: "Each at desktop and phone width. The sheet in one row on desktop (3B); on a phone folded to the hero and meters, the whole hero row opens it. The run card: the ending word, a hairline, its line; the route; the held roll. Every move collapsed. Now card: the ending word top right, the route at card size; a die opens the session page on that roll.",
    steps: ["library-delve", "library-delve-in-progress", "session-delve", "session-delve-fallen", "session-delve-hard", "session-delve-in-progress"]
  });
  KIT_QA.unshift({
    key: "escape-1236",
    title: "Escape: session page and now card (1236, not signed off)",
    note: "Each at desktop and phone width. Session page: the door and Escaped with the verdict, the line, one lane per lock (two a row on desktop, the picked one alone on a phone), Every move collapsed. Now card: Escaped and the verdict at the head’s right, the line; press a door: the session page opens on that lock’s lane. Hard: the cabinet lane wraps to two rows; doors stay 32px apart.",
    steps: [
      "library-escape",
      "library-escape-on-par",
      "library-escape-over",
      "library-escape-hard",
      "library-escape-in-progress",
      "library-escape-free",
      "session-escape",
      "session-escape-on-par",
      "session-escape-over",
      "session-escape-hard",
      "session-escape-in-progress"
    ]
  });
  KIT_QA.unshift({
    key: "word-1236",
    title: "Guess: session page (1236, not signed off)",
    note: 'Each at desktop and phone width; Hard at 1440 x 900 and 1280 x 800 must show the whole board without scrolling. The board on its grey ground, centred, the ground wrapping every tile; the hint a slim row, its letter in its place with "Hint" beside it; no dashed edges; in progress, an underline for each guess left. The cover: the grey square small and thin at rest, full and filled on hover, focus or tap. Every guess collapsed below.',
    steps: ["session-puzzle", "session-word-hard", "session-word-failed", "session-word-in-progress"]
  });
  KIT_QA.unshift({
    key: "this-edition-picks",
    title: "Config: This edition (Average, Hard, Failed)",
    note: "Config → Every game → This edition. Pick Hard, then Failed, then Average: Guess, Daily Groups and Accuse change on the now card, Your plays, History and the session page together; Escape changes on Hard only. Guess’s History also holds #210 (hard) and #208 (failed). Escape keeps its par pick in its own section.",
    steps: ["history", "library-word", "library-escape"]
  });
  const ConfigExtraBase = () => {
    const api = window.gsApi || {};
    const r = api.review || {};
    const sub = api.sub || {};
    const [, bump] = React$1.useState(0);
    const set = (fn) => {
      fn();
      setTimeout(() => bump((n) => n + 1), 0);
    };
    const Group = ConfigGroup;
    const Row = ConfigRow;
    const o = (pairs) => pairs.map(([value, label]) => ({ value, label }));
    const route = api.route || {};
    const gid = gsGameOfRoute(route.name) || (route.name === "session" && GS_SESSIONS[route.id] ? GS_SESSIONS[route.id].gid : null);
    const g = gid ? GS_GAMES[gid] : null;
    const notStarted = () => {
      if (api.view === "out" || g && cprLocked(api, gid)) return false;
      if (gsFresh(api) || gid && r.never === gid) return true;
      if (!g) return false;
      if (gid === "hunter") return !hgLatest(api);
      if (gid === "barrow") return ["none", "pass"].includes(cprFirstState(api, "barrow"));
      if (api.view !== "pass" && CPR_STAGE[gid] === "first") return cprFirstState(api, gid) === "none";
      return !lbNow(api, gid);
    };
    const edVal = api.view === "out" || g && cprLocked(api, gid) ? null : notStarted() ? "none" : r.week === "live" ? r.begun ? "begun" : "live" : ["average", "hard", "failed"].includes(r.ed) ? r.ed : null;
    const needsPass = !!g && !g.free && !g.first;
    const [forced, setForced] = React$1.useState(null);
    const edAt = (v) => [v, route.name, route.id, route.page].join("|");
    const edLabel2 = { hard: "Hard", failed: "Failed" };
    const edWhy = (v) => {
      if (!g || !v || v === "none") return null;
      const ids = GS_ED_SIDS[gid];
      if (!ids) return { text: g.name + " has no result for an edition, so this doesn’t change it." };
      if (api.view === "free" && needsPass) return { view: "pass", text: g.name + " needs the Pass, so the view is now Pass." };
      if (edLabel2[v] && !ids[v]) return { text: g.name + " has no " + edLabel2[v] + " play, so it shows its normal play." };
      return null;
    };
    const edForce = (v) => {
      const w = edWhy(v);
      return w && w.view ? w : null;
    };
    const edNote = (forced && forced.at === edAt(edVal) ? forced.text : null) || (() => {
      const w = edWhy(edVal);
      return w && !w.view ? w.text : null;
    })();
    const setEd = (v) => set(() => {
      const forced2 = edForce(v);
      if (forced2) api.setDemoView(forced2.view);
      setForced(forced2 ? { text: forced2.text, at: edAt(v) } : null);
      api.setReview({ today: v === "none" ? "none" : "played", week: v === "live" || v === "begun" ? "live" : "done", begun: v === "begun", ed: ["average", "hard", "failed"].includes(v) ? v : null });
      setTimeout(() => gsEdFollow(window.gsApi), 0);
    });
    const keys = Object.keys(GS_GAMES);
    const names = (ks) => ks.map((k) => GS_GAMES[k].name);
    const list = (n) => n.length > 1 ? n.slice(0, -1).join(", ") + " and " + n[n.length - 1] : n[0];
    const withEd = keys.filter((k) => GS_ED_SIDS[k]);
    const lostHard = names(withEd.filter((k) => GS_ED_SIDS[k].hard && GS_SESSIONS[GS_ED_SIDS[k].hard].loss));
    const noFailed = names(withEd.filter((k) => !GS_ED_SIDS[k].failed));
    const noResult = [...names(keys.filter((k) => !GS_ED_SIDS[k] && !GS_GAMES[k].added)), ...keys.some((k) => !GS_ED_SIDS[k] && GS_GAMES[k].added) ? ["the added games"] : []];
    const edHint = "This edition's play on every screen that shows it: the day for each daily game, the week for Escape and Delve, the case for Casebook. Hard: a win that took most of the tries or hints." + (lostHard.length ? " " + list(lostHard) + (lostHard.length > 1 ? " end" : " ends") + " in a loss." : "") + (noFailed.length ? " " + list(noFailed) + (noFailed.length > 1 ? " have" : " has") + " no Failed." : "") + (noResult.length ? " " + list(noResult) + (noResult.length > 1 ? " have" : " has") + " no result for an edition." : "") + " Not played shows the not-started card on every game, in the view you are in. Nothing picked: as seeded.";
    const setSub = (patch) => set(() => {
      if (api.view === "out") api.setView("free");
      api.setSub(patch);
    });
    const R = (label, value, onChange, options, hint) => /* @__PURE__ */ React$1.createElement(Row, { label, value, onChange, options, hint });
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement(Group, { title: "After Pixels", scope: "global" }, R("Your AI", api.connected ? "yes" : "no", (v) => set(() => api.setConnected(v === "yes")), o([["yes", "Connected"], ["no", "Not connected"]])), R(
      "Account",
      api.user && api.user.fresh ? "new" : "played",
      (v) => set(() => {
        if (api.view === "out") api.setView("free");
        api.setUser({ fresh: v === "new" });
      }),
      o([["played", "Has played"], ["new", "New, nothing played"]]),
      "New: the Library shows every game never played and History is empty, as for an account made here."
    )), /* @__PURE__ */ React$1.createElement(Group, { title: "Subscription", scope: "global" }, R(
      "Subscription",
      sub.status || "none",
      (v) => setSub({ status: v, pending: null, ...v === "none" ? {} : { hadPass: true } }),
      o([["none", "None"], ["active", "Active"], ["failed", "Payment failed"], ["ending", "Ending"]]),
      "The demo bar at the foot of every screen agrees: Free is None, Pass is Active."
    ), R(
      "Had the Pass before",
      sub.hadPass ? "yes" : "no",
      (v) => setSub({ hadPass: v === "yes" }),
      o([["no", "No"], ["yes", "Yes"]]),
      "Subscription None with this set to Yes is the lapsed card."
    ), R("Plan", sub.plan || "monthly", (v) => setSub({ plan: v, pending: null }), o([["monthly", "Monthly"], ["yearly", "Yearly"]]))), /* @__PURE__ */ React$1.createElement(Group, { title: "Sign-in and account" }, R("Signed in with", api.provider || "email", (v) => set(() => api.setProvider(v)), o([["email", "Email"], ["google", "Google"], ["apple", "Apple"]])), R("Provider sheet", r.sheet || "completes", (v) => set(() => api.setReview({ sheet: v })), o([["completes", "Completes"], ["cancelled", "Cancelled"]])), R("Google and Apple sign-in", r.providerFail ? "fail" : "ok", (v) => set(() => api.setReview({ providerFail: v === "fail" })), o([["ok", "Works"], ["fail", "Fails"]])), R(
      "Device",
      r.device === "new" ? "new" : "known",
      (v) => set(() => api.setReview({ device: v })),
      o([["known", "Known"], ["new", "New"]]),
      "Applies to email, Google and Apple sign-in."
    ), R("Username", api.user && api.user.locked ? "recent" : "free", (v) => set(() => api.setUser({ locked: v === "recent", since: v === "recent" ? GS_DAY0.getTime() : null })), o([["free", "Free to change"], ["recent", "Changed recently"]]))), /* @__PURE__ */ React$1.createElement(Group, { title: "Editions" }, R(
      "This edition",
      edVal,
      setEd,
      o([["none", "Not played"], ["live", "In progress"], ["begun", "In progress, nothing played yet"], ["average", "Average"], ["hard", "Hard"], ["failed", "Failed"]]),
      edHint
    ), edNote ? /* @__PURE__ */ React$1.createElement("p", { className: "kit-config-edwarn", role: "status" }, edNote) : null, R(
      "Delve’s free first run",
      r.later ? "later" : "own",
      (v) => set(() => api.setReview({ later: v === "later" })),
      o([["own", "In its own week"], ["later", "A later week is current"]]),
      "For a free account that has finished the first run: a later week’s Delve card, with no Play."
    ), R(
      "Past day",
      r.pastDay || "none",
      (v) => set(() => api.setReview({ pastDay: v })),
      o([["none", "None"], ["live", "In progress"], ["late", "Finished late"]]),
      "Adds a Common day (Pass) and a Guess day from before today, each started on its day."
    )), /* @__PURE__ */ React$1.createElement(Group, { title: "Escape" }, R(
      "This week’s room, finished",
      r.escape === "par" || r.escape === "over" ? r.escape : "under",
      (v) => set(() => api.setReview({ escape: v })),
      o([["under", "Under par"], ["par", "On par"], ["over", "Over par"]]),
      "The finished play when This edition is Average or nothing is picked."
    )), GsBarrowConfigRow ? /* @__PURE__ */ React$1.createElement(Group, { title: "The Barrow of Hollowmere" }, /* @__PURE__ */ React$1.createElement(GsBarrowConfigRow, null)) : null, /* @__PURE__ */ React$1.createElement(Group, { title: "Pass changes" }, R(
      "Pass changes",
      r.passFail ? "fail" : "work",
      (v) => set(() => api.setReview({ passFail: v === "fail" })),
      o([["work", "Work"], ["fail", "Fail"]]),
      "Covers cancel, resume, switch and keeping the current plan."
    ), R(
      "Pass ended",
      sub.endedOn ? "today" : "earlier",
      (v) => setSub({ endedOn: v === "today" ? GS_DAY0.getTime() : null }),
      o([["earlier", "18 September"], ["today", "Today"]]),
      "The one date every page prints for an ended Pass (Subscription None, Had the Pass before Yes)."
    )), /* @__PURE__ */ React$1.createElement(Group, { title: "Pricing" }, R(
      "Currency",
      r.cur,
      (v) => set(() => api.setReview({ cur: v })),
      Object.entries(GS_CUR).map(([value, c]) => ({ value, label: c.name })),
      "The Pass prices on every screen. £ is the UK and the default; $ is a visitor in the US; US$ is a dollar visitor anywhere else. ?cur=GBP, USD or USD-INTL opens with it set, and Reset returns to that."
    )));
  };
  const GsPassConfigRows = () => {
    const v = useCpr();
    const Group = ConfigGroup;
    const Row = ConfigRow;
    return /* @__PURE__ */ React$1.createElement(Group, { title: "Pass upsell" }, /* @__PURE__ */ React$1.createElement(
      Row,
      {
        label: "New editions",
        value: v.newEds,
        onChange: (x) => GsPassStage.set({ newEds: x }),
        options: [{ value: "seed", label: "As seeded" }, { value: "most", label: "Most not played" }],
        hint: "Most not played treats every daily but Guess as unplayed today. New for you still holds only what the player can play now."
      }
    ), /* @__PURE__ */ React$1.createElement(
      Row,
      {
        label: "Free: Word and Escape",
        value: v.freeNew ? "new" : "played",
        onChange: (x) => {
          GsPassStage.set({ freeNew: x === "new" });
          const gs = window.gsApi;
          if (gs && gs.review.today === "played") gs.setReview({ today: null });
        },
        options: [{ value: "new", label: "Not played" }, { value: "played", label: "Played" }],
        hint: "A free account's today's Guess and Escape's first room. Not played puts both in New for you."
      }
    ));
  };
  const GsBarrowConfigRow = () => {
    const v = useCpr();
    const Row = ConfigRow;
    return /* @__PURE__ */ React$1.createElement(
      Row,
      {
        label: "Chapter 1",
        value: v.bwDone ? "done" : "none",
        onChange: (x) => GsPassStage.set({ bwDone: x === "done" }),
        options: [{ value: "none", label: "Not played" }, { value: "done", label: "Finished" }]
      }
    );
  };
  const ConfigExtra = () => /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement(ConfigExtraBase, null), /* @__PURE__ */ React$1.createElement(GsPassConfigRows, null));
  const buildStates = (api) => {
    const r = buildStatesBase(api);
    r.states.forEach((s) => {
      const go = s.go;
      s.go = () => {
        GsPassStage.set({ ...CPR_DEFAULTS });
        go();
      };
    });
    return r;
  };
  const fitQuery = () => new URLSearchParams(window.location.search);
  const isFitted = () => fitQuery().get("fit") === "1";
  const isFramed = () => fitQuery().get("pgframe") === "1";
  const isDemoHidden = () => fitQuery().has("nodemo");
  const fitSubs = /* @__PURE__ */ new Set();
  const useFit = () => {
    const [, bump] = React$1.useState(0);
    React$1.useEffect(() => {
      const f = () => bump((n) => n + 1);
      fitSubs.add(f);
      return () => fitSubs.delete(f);
    }, []);
    return isFitted();
  };
  const fitFrameUrl = () => {
    const u = new URL(window.location.href);
    u.searchParams.delete("fit");
    u.searchParams.set("pgframe", "1");
    return u.toString();
  };
  let fitScrollY = 0;
  const setFit = (on) => {
    const url = new URL(window.location.href);
    if (on) {
      fitScrollY = window.scrollY;
      url.searchParams.set("fit", "1");
    } else url.searchParams.delete("fit");
    window.history.replaceState(null, "", url);
    fitSubs.forEach((f) => f());
    if (!on) requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, fitScrollY)));
  };
  const fitForward = (key, v) => {
    const fr = document.querySelector(".fit-frame");
    if (!fr) return;
    const w = fr.contentWindow;
    if (w && w.pgSetFromParent) w.pgSetFromParent(key, v);
    else fr.src = fitFrameUrl();
  };
  const FIT_WIDTH = 1280;
  const FitView = () => {
    const box = React$1.useRef(null);
    const [size, setSize] = React$1.useState({ w: 0, h: 0 });
    const [src] = React$1.useState(fitFrameUrl);
    React$1.useEffect(() => {
      const el = box.current;
      const read = () => setSize({ w: el.clientWidth, h: el.clientHeight });
      read();
      const ro = new ResizeObserver(read);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    const sc = size.w ? Math.min(1, size.w / FIT_WIDTH) : 1;
    return /* @__PURE__ */ React$1.createElement("div", { className: "fit", ref: box }, /* @__PURE__ */ React$1.createElement(
      "iframe",
      {
        className: "fit-frame",
        title: "Desktop view",
        src,
        style: { width: FIT_WIDTH, height: Math.round(size.h / sc), transform: "scale(" + sc + ")" }
      }
    ));
  };
  const {
    useState: useCState,
    useRef: useCRef,
    useEffect: useCEffect,
    useLayoutEffect: useCLayoutEffect,
    useContext: useCContext
  } = React$1;
  const CONFIG_GLOBAL = "Global";
  const CONFIG_PHONE = "(max-width: 639px)";
  const ConfigCtx = React$1.createContext(null);
  const ConfigLauncher = ({
    statesGroups,
    onGoState,
    onOpenStatesIndex,
    onReset,
    layout,
    onLayoutChange,
    platform,
    onPlatformChange
  }) => {
    const fitted = useFit();
    const [open, setOpen] = useCState(false);
    const [statesOpen, setStatesOpen] = useCState(false);
    const [qaOpen, setQaOpen] = useCState(false);
    const [linkCopied, setLinkCopied] = useCState(false);
    const linkTimer = useCRef(null);
    useCEffect(() => () => clearTimeout(linkTimer.current), []);
    const copyLink = async () => {
      if (!await kitCopy(location.href)) return;
      setLinkCopied(true);
      clearTimeout(linkTimer.current);
      linkTimer.current = setTimeout(() => setLinkCopied(false), 1500);
    };
    const [btnPos, setBtnPos] = useCState(() => {
      try {
        const v = JSON.parse(localStorage.getItem("kit_launcher_pos") || "null");
        return v && Number.isFinite(v.x) && Number.isFinite(v.y) ? v : null;
      } catch (e) {
        return null;
      }
    });
    const dragRef = useCRef({ dragging: false, moved: false, dx: 0, dy: 0, last: null });
    const wrapRef = useCRef(null);
    const invokerRef = useCRef(null);
    const onPointerDown = (e) => {
      if (e.button != null && e.button !== 0) return;
      const wrap = e.currentTarget.closest(".kit-config-wrap");
      const rect = wrap.getBoundingClientRect();
      const st = dragRef.current;
      st.dragging = true;
      st.moved = false;
      st.dx = e.clientX - rect.left;
      st.dy = e.clientY - rect.top;
      st.w = rect.width;
      st.h = rect.height;
      st.ox = e.clientX;
      st.oy = e.clientY;
      const move = (ev) => {
        if (!st.dragging) return;
        if (Math.hypot(ev.clientX - st.ox, ev.clientY - st.oy) > 4) st.moved = true;
        const pad = 8;
        const x = Math.max(pad, Math.min(ev.clientX - st.dx, window.innerWidth - st.w - pad));
        const y = Math.max(pad, Math.min(ev.clientY - st.dy, window.innerHeight - st.h - pad));
        st.last = { x, y };
        setBtnPos(st.last);
      };
      const up = () => {
        st.dragging = false;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        if (st.moved && st.last) {
          try {
            localStorage.setItem("kit_launcher_pos", JSON.stringify(st.last));
          } catch (e2) {
          }
        }
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    };
    useCEffect(() => {
      const clamp = () => setBtnPos((p) => {
        if (!p) return p;
        const el = wrapRef.current;
        const w = el ? el.offsetWidth : 140, h = el ? el.offsetHeight : 40, pad = 8;
        const x = Math.max(pad, Math.min(p.x, window.innerWidth - w - pad));
        const y = Math.max(pad, Math.min(p.y, window.innerHeight - h - pad));
        return x === p.x && y === p.y ? p : { x, y };
      });
      clamp();
      window.addEventListener("resize", clamp);
      return () => window.removeEventListener("resize", clamp);
    }, []);
    const wrapStyle = btnPos ? { left: btnPos.x, top: btnPos.y, right: "auto", bottom: "auto" } : void 0;
    const openAt = (setter) => {
      invokerRef.current = document.activeElement;
      setter(true);
    };
    const closeAt = (setter) => {
      setter(false);
      if (invokerRef.current && invokerRef.current.focus) invokerRef.current.focus();
    };
    const tapped = (fn) => {
      if (dragRef.current.moved) {
        dragRef.current.moved = false;
        return;
      }
      fn();
    };
    const hasStates = !!StatesPalette && !!statesGroups && statesGroups.length > 0;
    const hasQa = hasStates && !!QaPalette;
    return /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-wrap", ref: wrapRef, style: wrapStyle }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-launcher", style: { cursor: "grab", touchAction: "none" } }, /* @__PURE__ */ React$1.createElement(
      "button",
      {
        className: "kit-launcher-half",
        onPointerDown,
        onClick: () => tapped(() => openAt(setOpen)),
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "data-open": open ? "1" : void 0,
        "aria-label": "Config",
        title: "Config — drag to move"
      },
      /* @__PURE__ */ React$1.createElement(Icon$1, { name: "settings", size: 20 })
    ), !fitted && hasStates && /* @__PURE__ */ React$1.createElement(
      "button",
      {
        className: "kit-launcher-half",
        onPointerDown,
        onClick: () => tapped(() => openAt(setStatesOpen)),
        "aria-haspopup": "dialog",
        "aria-expanded": statesOpen,
        "data-open": statesOpen ? "1" : void 0,
        "aria-label": "States",
        title: "States — drag to move"
      },
      /* @__PURE__ */ React$1.createElement(Icon$1, { name: "list", size: 20 })
    ), !fitted && hasQa && /* @__PURE__ */ React$1.createElement(
      "button",
      {
        className: "kit-launcher-half",
        onPointerDown,
        onClick: () => tapped(() => openAt(setQaOpen)),
        "aria-haspopup": "dialog",
        "aria-expanded": qaOpen,
        "data-open": qaOpen ? "1" : void 0,
        "aria-label": "QA",
        title: "QA — drag to move"
      },
      /* @__PURE__ */ React$1.createElement(Icon$1, { name: "check", size: 20 })
    ), /* @__PURE__ */ React$1.createElement(
      "button",
      {
        className: "kit-launcher-half",
        onPointerDown,
        onClick: () => tapped(copyLink),
        "aria-label": "Copy link to this view",
        title: "Copy link to this view — drag to move"
      },
      /* @__PURE__ */ React$1.createElement(Icon$1, { name: linkCopied ? "check" : "link", size: 20 })
    )), !fitted && hasQa && qaOpen && /* @__PURE__ */ React$1.createElement(
      QaPalette,
      {
        statesGroups,
        onGo: (id) => {
          onGoState(id);
          closeAt(setQaOpen);
        },
        onClose: () => closeAt(setQaOpen)
      }
    ), !fitted && hasStates && statesOpen && /* @__PURE__ */ React$1.createElement(
      StatesPalette,
      {
        groups: statesGroups,
        onGo: (id) => {
          onGoState(id);
          closeAt(setStatesOpen);
        },
        onOpenIndex: () => {
          closeAt(setStatesOpen);
          onOpenStatesIndex();
        },
        onClose: () => closeAt(setStatesOpen)
      }
    ), open && /* @__PURE__ */ React$1.createElement(
      ConfigModal,
      {
        onReset,
        layout,
        onLayoutChange,
        platform,
        onPlatformChange,
        fitted,
        onClose: () => closeAt(setOpen)
      }
    ));
  };
  const CONFIG_GLYPHS = {
    info: /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("circle", { cx: "12", cy: "12", r: "9" }), /* @__PURE__ */ React$1.createElement("line", { x1: "12", y1: "11", x2: "12", y2: "16.5" }), /* @__PURE__ */ React$1.createElement("line", { x1: "12", y1: "7.5", x2: "12", y2: "7.6" })),
    next: /* @__PURE__ */ React$1.createElement("polyline", { points: "9 6 15 12 9 18" }),
    back: /* @__PURE__ */ React$1.createElement("polyline", { points: "15 6 9 12 15 18" }),
    fire: /* @__PURE__ */ React$1.createElement("polygon", { points: "7 5 18 12 7 19 7 5" })
  };
  const ConfigGlyph = ({ name, size = 16 }) => /* @__PURE__ */ React$1.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    },
    CONFIG_GLYPHS[name]
  );
  const configSectionOf = (title, scope) => scope === "global" ? CONFIG_GLOBAL : title;
  const configFlatten = (children, prefix = "") => React$1.Children.toArray(children).flatMap((c) => c && c.type === React$1.Fragment ? configFlatten(c.props.children, prefix + c.key) : [React$1.isValidElement(c) ? React$1.cloneElement(c, { key: prefix + c.key }) : c]);
  const useConfigPhone = () => {
    const [phone, setPhone] = useCState(() => window.matchMedia(CONFIG_PHONE).matches);
    useCEffect(() => {
      const mq = window.matchMedia(CONFIG_PHONE);
      const on = () => setPhone(mq.matches);
      mq.addEventListener("change", on);
      return () => mq.removeEventListener("change", on);
    }, []);
    return phone;
  };
  const ConfigInfo = ({ open, onToggle, label }) => /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "kit-config-info", "aria-expanded": open, "aria-label": label, onClick: onToggle }, /* @__PURE__ */ React$1.createElement(ConfigGlyph, { name: "info", size: 16 }));
  const ConfigRow = ({ label, value, onChange, options, hint }) => {
    const [hintOpen, setHintOpen] = useCState(false);
    return /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-row" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-row-head" }, /* @__PURE__ */ React$1.createElement("span", { className: "kit-config-row-label" }, label), hint && /* @__PURE__ */ React$1.createElement(ConfigInfo, { open: hintOpen, onToggle: () => setHintOpen((v) => !v), label: "About " + label })), /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-seg", role: "radiogroup", "aria-label": label }, options.map((o) => /* @__PURE__ */ React$1.createElement(
      "button",
      {
        key: o.value,
        type: "button",
        role: "radio",
        "aria-checked": o.value === value,
        className: "kit-config-seg-btn",
        "data-active": o.value === value ? "1" : void 0,
        onClick: () => onChange(o.value)
      },
      o.label
    ))), hint && hintOpen && /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-tip" }, hint));
  };
  const ConfigAction = ({ label, onClick }) => /* @__PURE__ */ React$1.createElement(
    "button",
    {
      type: "button",
      className: "kit-config-action",
      onClick: () => {
        if (typeof onClick === "function") onClick();
      }
    },
    /* @__PURE__ */ React$1.createElement(ConfigGlyph, { name: "fire", size: 12 }),
    label
  );
  const ConfigNote = ({ children }) => /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-note" }, children);
  const ConfigGroup = ({ title, scope, children }) => {
    const ctx = useCContext(ConfigCtx);
    const id = React$1.useId();
    const section = configSectionOf(title, scope);
    useCLayoutEffect(() => {
      if (!ctx) return void 0;
      ctx.register(id, section);
      return () => ctx.unregister(id);
    }, [section]);
    if (ctx && ctx.active !== section) return null;
    const items = configFlatten(children);
    const actions = items.filter((c) => c.type === ConfigAction);
    const rest = items.filter((c) => c.type !== ConfigAction);
    return /* @__PURE__ */ React$1.createElement("section", { className: "kit-config-group" }, section === CONFIG_GLOBAL && /* @__PURE__ */ React$1.createElement("h3", { className: "kit-config-group-heading" }, title), rest.length > 0 && /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-rows" }, rest), actions.length > 0 && /* @__PURE__ */ React$1.createElement(ConfigEvents, { actions }));
  };
  const ConfigEvents = ({ actions }) => {
    const [hintOpen, setHintOpen] = useCState(false);
    const hints = actions.filter((a) => a.props.hint);
    return /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-events" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-events-head" }, /* @__PURE__ */ React$1.createElement("span", { className: "kit-config-events-title" }, "Events"), /* @__PURE__ */ React$1.createElement("span", { className: "kit-config-events-sub" }, "Fires once, then closes Config"), hints.length > 0 && /* @__PURE__ */ React$1.createElement(ConfigInfo, { open: hintOpen, onToggle: () => setHintOpen((v) => !v), label: "About these events" })), hintOpen && hints.map((a) => /* @__PURE__ */ React$1.createElement("div", { key: a.key, className: "kit-config-tip" }, /* @__PURE__ */ React$1.createElement("b", null, a.props.label, ":"), " ", a.props.hint)), /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-events-list" }, actions));
  };
  let configLastSection = null;
  const ConfigModal = ({ onReset, layout, onLayoutChange, platform, onPlatformChange, fitted, onClose }) => {
    const isApp = platform === "app";
    const phone = useConfigPhone();
    const [shown, setShown] = useCState(false);
    const [active, setActive] = useCState(configLastSection || CONFIG_GLOBAL);
    const [drilled, setDrilled] = useCState(!!configLastSection);
    const [sections, setSections] = useCState([]);
    const regRef = useCRef(/* @__PURE__ */ new Map());
    const dialogRef = useCRef(null);
    const syncSections = () => {
      const seen = [];
      regRef.current.forEach((s) => {
        if (!seen.includes(s)) seen.push(s);
      });
      const ordered = [CONFIG_GLOBAL, ...seen.filter((s) => s !== CONFIG_GLOBAL)];
      setSections((prev) => prev.join("|") === ordered.join("|") ? prev : ordered);
    };
    const ctx = {
      active,
      register: (id, section) => {
        regRef.current.set(id, section);
        syncSections();
      },
      unregister: (id) => {
        regRef.current.delete(id);
        syncSections();
      }
    };
    const choose = (s) => {
      setActive(s);
      setDrilled(true);
      configLastSection = s;
    };
    useCEffect(() => {
      if (sections.length && !sections.includes(active)) setActive(CONFIG_GLOBAL);
    }, [sections]);
    useCEffect(() => {
      const el = dialogRef.current;
      if (!el) return;
      const target = el.querySelector(phone && drilled ? ".kit-config-back" : phone ? ".kit-config-rail-btn" : '.kit-config-rail-btn[aria-current="true"]');
      if (target) target.focus({ preventScroll: true });
    }, [phone, drilled, sections.length > 1]);
    useCEffect(() => {
      let r2;
      const r1 = requestAnimationFrame(() => {
        r2 = requestAnimationFrame(() => setShown(true));
      });
      return () => {
        cancelAnimationFrame(r1);
        cancelAnimationFrame(r2);
      };
    }, []);
    useCEffect(() => {
      const onKey = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);
    useCEffect(kitLockScroll, []);
    const onPaneClickCapture = (e) => {
      const btn = e.target.closest && e.target.closest(".kit-config-action");
      if (!btn || btn.dataset.replay === "1") return;
      e.preventDefault();
      e.stopPropagation();
      setShown(false);
      setTimeout(() => {
        btn.dataset.replay = "1";
        btn.click();
        onClose();
      }, 190);
    };
    const inSection = phone && drilled;
    const features = sections.filter((s) => s !== CONFIG_GLOBAL);
    const railBtn = (s, sub) => /* @__PURE__ */ React$1.createElement(
      "button",
      {
        key: s,
        type: "button",
        className: "kit-config-rail-btn",
        "aria-current": !phone && s === active ? "true" : void 0,
        onClick: () => choose(s)
      },
      /* @__PURE__ */ React$1.createElement("span", { className: "kit-config-rail-text" }, /* @__PURE__ */ React$1.createElement("span", { className: "kit-config-rail-name" }, s), sub && /* @__PURE__ */ React$1.createElement("span", { className: "kit-config-rail-sub" }, sub)),
      /* @__PURE__ */ React$1.createElement("span", { className: "kit-config-rail-chev" }, /* @__PURE__ */ React$1.createElement(ConfigGlyph, { name: "next", size: 18 }))
    );
    const Extra = ConfigExtra;
    return /* @__PURE__ */ React$1.createElement(
      "div",
      {
        className: "kit-config-dialog-scrim",
        style: { opacity: shown ? 1 : 0 },
        onClick: (e) => {
          if (e.target === e.currentTarget) onClose();
        }
      },
      /* @__PURE__ */ React$1.createElement(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "Config",
          ref: dialogRef,
          className: "kit-config-dialog",
          "data-shown": shown ? "1" : void 0,
          "data-view": inSection ? "section" : "list"
        },
        /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-dialog-head" }, inSection ? /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "kit-config-back", onClick: () => setDrilled(false) }, /* @__PURE__ */ React$1.createElement(ConfigGlyph, { name: "back", size: 20 }), /* @__PURE__ */ React$1.createElement("span", null, "Config")) : /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-dialog-head-text" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-dialog-title" }, "Config"), /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-dialog-subtitle" }, "Prototype controls, not part of the product.")), /* @__PURE__ */ React$1.createElement("button", { type: "button", onClick: onClose, "aria-label": "Close", className: "kit-config-dialog-close" }, /* @__PURE__ */ React$1.createElement(Icon$1, { name: "x", size: 18 }))),
        /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-main" }, /* @__PURE__ */ React$1.createElement("nav", { className: "kit-config-rail", "aria-label": "Config sections" }, railBtn(CONFIG_GLOBAL, "Whole prototype"), features.length > 0 && /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-rail-label" }, "Features"), features.map((s) => railBtn(s))), /* @__PURE__ */ React$1.createElement("div", { className: "kit-config-pane", "aria-label": active, onClickCapture: onPaneClickCapture }, /* @__PURE__ */ React$1.createElement("h2", { className: "kit-config-pane-title" }, active), /* @__PURE__ */ React$1.createElement(ConfigCtx.Provider, { value: ctx }, /* @__PURE__ */ React$1.createElement(ConfigGroup, { title: "Review", scope: "global" }, !fitted && /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, onPlatformChange && /* @__PURE__ */ React$1.createElement(
          ConfigRow,
          {
            label: "Platform",
            value: platform || "web",
            onChange: onPlatformChange,
            options: [{ value: "web", label: "Web" }, { value: "app", label: "Mobile" }],
            hint: "Mobile renders the product as a native app, in a phone with its status bar and home indicator."
          }
        ), isApp ? /* @__PURE__ */ React$1.createElement(ConfigNote, null, "Viewport is for Web only: the mobile app always uses the phone.") : /* @__PURE__ */ React$1.createElement(
          ConfigRow,
          {
            label: "Viewport",
            value: layout,
            onChange: onLayoutChange,
            options: [{ value: "auto", label: "Auto" }, { value: "desktop", label: "Desktop" }, { value: "mobile", label: "Mobile" }],
            hint: "Mobile frames every screen in a phone bezel, with no status bar."
          }
        )), (phone || fitted) && /* @__PURE__ */ React$1.createElement(
          ConfigRow,
          {
            label: "Fit",
            value: fitted ? "on" : "off",
            onChange: (v) => setFit(v === "on"),
            options: [{ value: "off", label: "Off" }, { value: "on", label: "On" }],
            hint: "Shows this page laid out as a desktop, scaled to the phone's width."
          }
        ), !fitted && onReset && /* @__PURE__ */ React$1.createElement(ConfigAction, { label: "Reset to seeded data", onClick: onReset })), !fitted && Extra && /* @__PURE__ */ React$1.createElement(Extra, { onClose }))))
      )
    );
  };
  const cprStep = (b, rest) => /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, b), rest);
  const GS_MORE = [
    {
      k: "cipher",
      name: "Daily Cipher",
      category: "PUZZLE",
      when: "Daily",
      ed: ["cipher", "ciphers"],
      long: "10 min",
      units: "ciphers",
      editions: [[null, "6 October"], [null, "5 October"], [null, "4 October"]],
      once: true,
      blurb: "One line in code. Crack it before midnight.",
      ready: "Today’s cipher is ready",
      art: ["indigo", "centre", '<rect width="160" height="120" fill="#1D1B3A"/><circle cx="80" cy="60" r="38" fill="none" stroke="#A390B2" stroke-width="12"/><circle cx="80" cy="60" r="16" fill="#E5A63B"/><rect x="74" y="10" width="12" height="12" fill="#F2EBE0"/>'],
      page: {
        heading: "A new cipher every day",
        step: cprStep("Crack today’s cipher.", " Ask for a letter if you’re stuck."),
        often: "New every day",
        h: "One line in code. Crack it before midnight.",
        ps: ["Every letter stands for another. Guess a few, test them on the line, and watch the words come through.", "Your AI takes your guesses and reads back the line as it stands. The game engine holds the key. Name your first letter."],
        ai: "Takes your letter swaps and reads the line back to you.",
        server: "Holds the key, checks every swap and counts your hints."
      },
      chat: ["Swap a letter and the whole line changes.", "Play Daily Cipher on After Pixels", ["Daily Cipher No. 41. One line, every letter swapped for another.", "QEB NRFZH YOLTK CLU. Which letter first?"]]
    },
    {
      k: "nighttrain",
      name: "The Night Train",
      category: "MYSTERY",
      when: "Weekly",
      ed: ["case", "cases"],
      long: "25–40 min",
      units: "cases",
      editions: [["The Sleeper to Inverness", "5 October"], ["A Death in Carriage Four", "28 September"], ["The Last Stop at Crewe", "21 September"]],
      once: true,
      blurb: "Someone left the sleeper car and never reached the next one.",
      ready: "This week’s case is ready",
      art: ["indigo", "bottom", '<rect width="160" height="120" fill="#1D1B3A"/><rect x="22" y="62" width="116" height="36" fill="#D66847"/><rect x="30" y="70" width="16" height="12" fill="#F2EBE0"/><rect x="58" y="70" width="16" height="12" fill="#F2EBE0"/><rect x="86" y="70" width="16" height="12" fill="#1D1B3A"/><rect x="114" y="70" width="16" height="12" fill="#F2EBE0"/><rect x="0" y="106" width="160" height="6" fill="#E5A63B"/><circle cx="128" cy="28" r="10" fill="#A390B2"/>'],
      page: {
        heading: "A new case every week",
        step: cprStep("Work one full case", ", from the first stop to the last."),
        often: "New every week",
        h: "Someone left the sleeper car and never reached the next one.",
        ps: ["Eight passengers, one corridor and a train that doesn’t stop until dawn. Everyone saw something. Nobody saw all of it.", "Your AI plays every passenger. The game engine keeps what each one said and where they were. Knock on the first door."],
        ai: "Plays every passenger and the guard, and narrates the train.",
        server: "Holds every statement and timetable, counts your stops and checks your accusation."
      },
      chat: ["Eight passengers, one corridor, no stops until dawn.", "Knock on compartment 4", ["A tired voice: “I was asleep by eleven. I heard nothing.”", "Her shoes are wet. It hasn’t rained since the last station."]]
    },
    {
      k: "saltmarsh",
      name: "Saltmarsh",
      category: "ADVENTURE",
      when: "Weekly",
      ed: ["voyage", "voyages"],
      long: "30–45 min",
      units: "voyages",
      editions: [["Fog off Blakeney Point", "5 October"], ["The Oyster Beds", "28 September"], ["Crossing the Wash", "21 September"]],
      blurb: "Run the cargo through the marsh before the tide turns.",
      ready: "This week’s voyage is ready",
      art: ["forest", "bottom", '<rect width="160" height="120" fill="#163328"/><path d="M76 24L76 84L40 84Z" fill="#F2EBE0"/><rect x="34" y="88" width="72" height="12" fill="#D66847"/><rect x="0" y="104" width="160" height="16" fill="#328A88"/><circle cx="126" cy="34" r="14" fill="#E5A63B"/>'],
      page: {
        heading: "A new voyage every week",
        step: cprStep("Sail one voyage", ", from the quay to the drop."),
        often: "New every week",
        h: "Run the cargo through the marsh before the tide turns.",
        ps: ["The channels shift every week, the excise cutter knows half of them, and the tide waits for nobody. Pick your route, read the water, and keep the hold dry.", "Your AI tells the crossing and voices the crew. The game engine rolls every die and keeps the tide clock. Cast off."],
        ai: "Tells the crossing, voices your crew and the excise men.",
        server: "Rolls every die, keeps the tide clock and the cargo, and records your voyage."
      },
      chat: ["Every channel is a roll against the tide.", "Take the north channel", ["You slip past the reed bank. The cutter’s lamp swings your way, then on.", "Tide: 3 of 6. Two channels to the drop."]]
    },
    {
      k: "heist",
      name: "Heist",
      category: "PUZZLE",
      when: "Weekly",
      ed: ["job", "jobs"],
      long: "20 min",
      units: "jobs",
      editions: [["The Diamond Exchange", "5 October"], ["The Night Mail", "28 September"], ["The Opera House Safe", "21 September"]],
      blurb: "Plan the job. Then make it work when it goes wrong.",
      ready: "This week’s job is ready",
      art: ["wine", "centre", '<rect width="160" height="120" fill="#421A28"/><rect x="44" y="24" width="72" height="72" fill="#A390B2"/><circle cx="80" cy="60" r="20" fill="#F2EBE0"/><rect x="76" y="44" width="8" height="32" fill="#E5A63B"/>'],
      page: {
        heading: "A new job every week",
        step: cprStep("Plan this week’s job", ", then pull it off."),
        often: "New every week",
        h: "Plan the job. Then make it work when it goes wrong.",
        ps: ["You get the floor plan, the guard rota and a crew of three. Decide who goes where and when. Something will slip, and you’ll have one move to fix it.", "Your AI briefs you and plays the crew. The game engine runs the guards to the second. Pick your way in."],
        ai: "Briefs you on the job and plays your crew.",
        server: "Runs the guards and the clock, and decides what each move does."
      },
      chat: ["One floor plan, three crew, one way out.", "Send Ines to the loading bay at 2.10", ["Ines is in. The guard is early: he’s back at 2.14, not 2.20.", "You have one move before he turns the corner."]]
    },
    {
      k: "winter",
      name: "The Long Winter",
      category: "ADVENTURE",
      ed: ["chapter", "chapters"],
      long: "45–60 min",
      units: "chapters",
      editions: [["Wolves at the Gate", "5 October"], ["The Frozen Mill", "28 September"], ["First Snow", "21 September"]],
      blurb: "Keep the settlement fed until the thaw.",
      ready: "Chapter 1 is ready",
      art: ["indigo", "bottom", '<rect width="160" height="120" fill="#1D1B3A"/><rect x="0" y="92" width="160" height="28" fill="#F2EBE0"/><rect x="58" y="60" width="44" height="32" fill="#D66847"/><path d="M52 62L80 38L108 62Z" fill="#E5A63B"/><circle cx="30" cy="30" r="4" fill="#A390B2"/><circle cx="130" cy="22" r="4" fill="#A390B2"/><circle cx="118" cy="48" r="4" fill="#A390B2"/>'],
      page: {
        heading: "A winter told in chapters",
        step: cprStep("Play chapter 1", ", from first snow to the frozen river."),
        often: "At your own pace",
        h: "Keep the settlement fed until the thaw.",
        ps: ["Twelve families, one store of grain and a winter that came a month early. Each chapter is a stretch of weeks: who hunts, who mends, who goes without.", "Your AI speaks for the settlement. The game engine keeps the stores, the weather and everyone’s strength. Open the grain store."],
        ai: "Speaks for the settlement and tells you how each week went.",
        server: "Keeps the stores, the weather and everyone’s strength, and carries them between chapters."
      },
      chat: ["What you ration now decides who sees the thaw.", "Send the two eldest sons to hunt", ["They come back on the third day with a deer and frostbitten hands.", "Grain: 41 days. Firewood: 18 days."]]
    },
    {
      k: "farside",
      name: "Far Side",
      category: "LEARNING",
      ed: ["mission", "missions"],
      long: "30 min",
      units: "missions",
      editions: [["Landing at Shackleton", "5 October"], ["Around the Far Side", "28 September"], ["Leaving Earth Orbit", "21 September"]],
      blurb: "Bring the crew home from behind the Moon.",
      ready: "Mission 1 is ready",
      art: ["indigo", "centre", '<rect width="160" height="120" fill="#1D1B3A"/><circle cx="62" cy="66" r="38" fill="#F2EBE0"/><circle cx="128" cy="28" r="12" fill="#328A88"/><rect x="108" y="74" width="12" height="12" fill="#E5A63B"/>'],
      page: {
        heading: "A flight told in missions",
        step: cprStep("Fly mission 1", ", from launch to splashdown."),
        often: "At your own pace",
        h: "Bring the crew home from behind the Moon.",
        ps: ["Burn too long and you miss the window. Burn too short and you never leave orbit. Each mission teaches one piece of the flight, and the next one leans on it.", "Your AI is mission control and explains each decision. The game engine flies the spacecraft. Call your first burn."],
        ai: "Plays mission control and explains the why behind each burn.",
        server: "Flies the spacecraft, keeps the fuel and the clock, and records your mission."
      },
      chat: ["Every burn is worked out by the engine.", "Burn for 40 seconds", ["Good burn. You’re on the way out of Earth orbit.", "Fuel: 72%. Next window in 3 hours."]]
    },
    {
      k: "ashcourt",
      name: "The Court of Ash",
      category: "MYSTERY",
      ed: ["night", "nights"],
      long: "90 min",
      units: "plays",
      editions: [["The Night of the Bells", "5 October"], ["The Winter Feast", "28 September"], ["The Eve of the Crowning", "21 September"]],
      blurb: "The king is dead, and the whole court had a reason.",
      ready: "The court is ready",
      art: ["wine", "bottom", '<rect width="160" height="120" fill="#421A28"/><rect x="56" y="30" width="48" height="90" fill="#A390B2"/><path d="M50 56L50 34L64 46L80 28L96 46L110 34L110 56Z" fill="#E5A63B"/><rect x="72" y="70" width="16" height="16" fill="#F2EBE0"/>'],
      page: {
        heading: "A different court every time",
        step: cprStep("Play the night", ", from the bell to the dawn."),
        often: "A different culprit every time you start",
        h: "The king is dead, and the whole court had a reason.",
        ps: ["The queen, the chancellor, the bishop and the king’s brother were all in the castle. By dawn the court picks a culprit, with your help or without it.", "Your AI plays the court. The game engine decides who did it and keeps every word. Ask your first question."],
        ai: "Plays the whole court and narrates the castle.",
        server: "Picks the culprit, keeps every statement and checks your verdict."
      },
      chat: ["Everyone at court has something to hide.", "Ask the chancellor where he was at midnight", ["“In the chapel, praying for His Majesty.”", "The bishop says the chapel was locked at eleven."]]
    },
    {
      k: "tidepool",
      name: "Low Tide",
      category: "LEARNING",
      ed: ["tide", "tides"],
      long: "1 hour",
      units: "tides",
      editions: [["Low Water at Kimmeridge", "5 October"], ["Spring Tide at Wembury", "28 September"], ["The Pools at Robin Hood’s Bay", "21 September"]],
      blurb: "One low tide on a rocky shore. Turn over every stone.",
      ready: "Low tide is ready",
      art: ["forest", "bottom", '<rect width="160" height="120" fill="#163328"/><rect x="0" y="84" width="160" height="36" fill="#328A88"/><rect x="24" y="66" width="40" height="22" fill="#A390B2"/><circle cx="104" cy="96" r="12" fill="#D66847"/><circle cx="124" cy="24" r="14" fill="#E5A63B"/>'],
      page: {
        heading: "A different shore every time",
        step: cprStep("Explore the shore", " until the water comes back."),
        often: "A different shore every time you start",
        h: "One low tide on a rocky shore.",
        ps: ["You have an hour before the sea returns. Lift stones, wade the pools and see what lives where the water just was.", "Your AI describes everything you find and answers what you ask about it. The game engine keeps the tide and what each pool holds. Lift the first stone."],
        ai: "Describes what you find and answers your questions about it.",
        server: "Keeps the tide, decides what each pool holds and records what you found."
      },
      chat: ["Every pool holds something different.", "Lift the flat stone by the big pool", ["Two shore crabs scatter sideways. Under them, a cluster of tiny white eggs.", "Tide: 40 minutes until it turns."]]
    },
    {
      k: "clockwork",
      name: "Clockwork",
      category: "PUZZLE",
      ed: ["vault", "vaults"],
      long: "45 min",
      units: "machines",
      editions: [["The Cathedral Clock", "5 October"], ["The Banker’s Strongroom", "28 September"], ["The Lighthouse Lock", "21 September"]],
      blurb: "Build the machine that opens the vault.",
      ready: "The workshop is ready",
      art: ["indigo", "centre", '<rect width="160" height="120" fill="#1D1B3A"/><circle cx="64" cy="64" r="28" fill="none" stroke="#E5A63B" stroke-width="10"/><circle cx="110" cy="44" r="16" fill="none" stroke="#328A88" stroke-width="8"/><circle cx="64" cy="64" r="6" fill="#F2EBE0"/><circle cx="110" cy="44" r="4" fill="#F2EBE0"/>'],
      page: {
        heading: "A different vault every time",
        step: cprStep("Build the machine", ", one part at a time."),
        often: "A different vault every time you start",
        h: "Build the machine that opens the vault.",
        ps: ["Gears, springs, levers and a lock that wants turning eleven times. Fit the parts, set it going and see how far it gets.", "Your AI describes the workbench and what the machine does. The game engine runs every turn of every gear. Pick your first part."],
        ai: "Describes the workbench and what your machine does when it runs.",
        server: "Runs every gear and spring, and decides whether the vault opens."
      },
      chat: ["Fit a part, set it going, see what moves.", "Put the large gear on the left spindle and wind it", ["The large gear turns the small one three times. The lock moves one notch.", "Ten notches to go."]]
    }
  ];
  const GS_MORE_IDS = GS_MORE.map((d) => d.k);
  const MgLibrary = ({ id }) => {
    const gs = useGs();
    const g = GS_GAMES[id];
    const e = edList(gs, id)[0];
    return /* @__PURE__ */ React$1.createElement("main", { key: gs.view, className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement(LbHead, { id }), /* @__PURE__ */ React$1.createElement("div", { className: "lb-lay" }, cprLocked(gs, id) ? /* @__PURE__ */ React$1.createElement(LbNeedsPass, { id, access: "none" }) : /* @__PURE__ */ React$1.createElement(LbFreshNow, { gid: id, title: e.title || edLabel(e), line: g.blurb, span: true, onPlay: () => gs.playReq({ kind: "edition", e }) })));
  };
  const GS_MORE_SCREENS = {};
  function initGsMoreGames() {
    GS_MORE.forEach((d) => {
      const tags = [d.when, d.long].filter(Boolean);
      GS_ART[d.k] = { ground: d.art[0], extend: d.art[1], svg: GS_SVG(d.art[2]) };
      GS_GAMES[d.k] = gsAccess({ real: false, access: "pass", name: d.name, category: d.category, art: d.k, route: d.k, ed: d.ed, once: d.once, added: true, blurb: d.blurb, tags });
      GS_PAGES[d.k] = {
        box: {
          label: "ONLY WITH THE PASS",
          heading: d.page.heading,
          session: null,
          steps: [GS_STEP_CONNECT, d.page.step, /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("b", null, "Keep your result."), " It stays in your history.")],
          small: d.name + " comes only with the After Pixels Pass."
        },
        facts: { long: d.long, often: d.page.often },
        tags: [],
        pitch: { h: d.page.h, ps: d.page.ps },
        who: { ai: d.page.ai, server: d.page.server },
        week: { title: d.page.heading, line: d.blurb }
      };
      GS_CHATS[d.k] = [{ cap: d.chat[0], turns: [gscU(d.chat[1]), gscAi(d.name, d.chat[2])] }];
      GS_LIB_READY[d.k] = d.ready;
      GS_EDITIONS[d.k] = (gs) => edSample(gs, d.k, d.editions);
      GS_LIBRARY[d.k] = () => /* @__PURE__ */ React$1.createElement(MgLibrary, { id: d.k });
      GP_CFG[d.k] = { units: d.units };
      GS_GAME_ORDER.push(d.k);
      CPR_STAGE[d.k] = GS_GAMES[d.k].access;
      CPR_SHOWN.push(d.k);
      GS_MORE_SCREENS[d.k] = gpGame(d.k);
    });
  }
  const GsPass = () => {
    const gs = useGs();
    const plans = gsPlans(gs.review.cur);
    const holds = gs.view === "pass";
    const { route } = gs;
    const justPaid = holds && !!route.justPaid;
    React$1.useEffect(() => () => {
      route.justPaid = false;
    }, [route]);
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-pass-page" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-pass-head" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1" }, "After Pixels Pass"), holds && /* @__PURE__ */ React$1.createElement("div", { className: "gs-pass-have" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-marker" }, /* @__PURE__ */ React$1.createElement(DS.Icon, { name: "check" }), /* @__PURE__ */ React$1.createElement("span", { style: { textWrap: "balance" } }, "You have the Pass", justPaid && ". Ask your AI for any game.")), !justPaid && /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: () => gs.go("account") }, "Manage in account"))), /* @__PURE__ */ React$1.createElement(GsCompare, { foot: !holds && /* @__PURE__ */ React$1.createElement("div", { className: "gs-stack-sm" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-pass-foot" }, /* @__PURE__ */ React$1.createElement("span", { className: "gs-pass-price gs-num-text" }, plans.yearly.price, /* @__PURE__ */ React$1.createElement("span", { className: "gs-muted" }, " or ", plans.monthly.price)), /* @__PURE__ */ React$1.createElement(DS.Button, { onClick: () => gs.go("subscribe") }, "Choose a plan")), /* @__PURE__ */ React$1.createElement("p", { className: "gs-small gs-pu-wrap gs-pu-payline" }, GS.tax, ". ", GS.purchase)) })));
  };
  const CPR_PICKS = [["delve", "A NEW RUN EVERY WEEK"], ["word", "A NEW WORD EVERY DAY"]];
  const cprSelection = (gs) => {
    const free = gs.view === "pass" ? [] : CPR_SHOWN.filter((k) => CPR_STAGE[k] !== "pass");
    return { free };
  };
  const CprDiscoverBody = ({ f, setF }) => {
    const { q, cat, rhy } = f;
    const setQ = (v) => setF((p) => ({ ...p, q: v }));
    const setCat = (v) => setF((p) => ({ ...p, cat: v }));
    const setRhy = (v) => setF((p) => ({ ...p, rhy: v }));
    const gs = useGs();
    const wait = useGsPart([q, cat, rhy]);
    const tools = React$1.useRef(null);
    const filtering = cat !== "all" || rhy !== "all" || !!q.trim();
    const clearAll = () => {
      setF({ q: "", cat: "all", rhy: "all" });
      setTimeout(() => {
        const i = tools.current && tools.current.querySelector("input");
        if (i) i.focus({ preventScroll: true });
      }, 0);
    };
    const ids = CPR_SHOWN.filter((k) => (cat === "all" || GS_GAMES[k].category === cat) && (rhy === "all" || gsRhythm(k) === rhy) && gsFind(q, k));
    const sel = cprSelection(gs);
    const cardRow = (title, ks) => ks.length ? /* @__PURE__ */ React$1.createElement("section", { className: "dc-sec" }, /* @__PURE__ */ React$1.createElement(DS.CardRow, { title, className: "gs-row4" }, ks.map((k) => /* @__PURE__ */ React$1.createElement(GsCard, { key: k, id: k })))) : null;
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("div", { ref: tools }, /* @__PURE__ */ React$1.createElement(LbTools, null, /* @__PURE__ */ React$1.createElement(DS.SearchField, { label: "Search", placeholder: "Name", value: q, onChange: (e) => setQ(e.target.value) }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Genre", value: cat, opts: [["all", "All games"], ...gsKinds().map((c) => [c, gsKind(c)])], onPick: setCat }), /* @__PURE__ */ React$1.createElement(LbChoice, { label: "Schedule", value: rhy, opts: [["all", "All games"], ...GS_RHYTHMS], onPick: setRhy }))), !filtering && /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("div", { className: "mcp-gpicks" }, CPR_PICKS.map(([k, l]) => /* @__PURE__ */ React$1.createElement(GsPick, { key: k, id: k, label: l }))), cardRow("Free to play", sel.free)), /* @__PURE__ */ React$1.createElement("section", { className: "dc-sec" }, /* @__PURE__ */ React$1.createElement("h2", { className: "mcp-t-sec" }, "All games"), wait ? /* @__PURE__ */ React$1.createElement(GsPart, { label: "Loading games" }) : ids.length ? /* @__PURE__ */ React$1.createElement("div", { className: "mcp-gwall" }, ids.map((k) => /* @__PURE__ */ React$1.createElement(GsTile, { key: k, id: k, pass: cprLocked(gs, k), first: cprFirstFree(gs, k) }))) : /* @__PURE__ */ React$1.createElement("div", { className: "gs-nomatch" }, /* @__PURE__ */ React$1.createElement("p", null, "Nothing matches that."), /* @__PURE__ */ React$1.createElement(DS.TextLink, { onClick: clearAll }, "Clear all"))));
  };
  const GsGames = () => {
    const gs = useGs();
    const [load, setLoad] = React$1.useState(gs.route.load || null);
    const fOf = (r, prevQ) => {
      const k = r.dcKeep || {};
      return { q: k.q != null ? k.q : prevQ, cat: k.cat || r.kind || "all", rhy: k.rhy || r.rhythm || "all" };
    };
    const [f, setF] = React$1.useState(() => fOf(gs.route, ""));
    React$1.useEffect(() => {
      setLoad(gs.route.load || null);
      setF((p) => fOf(gs.route, p.q));
    }, [gs.route]);
    React$1.useEffect(() => {
      gs.keep({ dcKeep: f });
    }, [f]);
    React$1.useEffect(() => {
      if (load !== "loading") return void 0;
      const t = setTimeout(() => setLoad(null), 1200);
      return () => clearTimeout(t);
    }, [load]);
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main" }, /* @__PURE__ */ React$1.createElement("h1", { className: "gs-h1" }, "Discover"), load === "hold" || load === "loading" ? /* @__PURE__ */ React$1.createElement("div", { className: "gs-inplace" }, /* @__PURE__ */ React$1.createElement(GsSpin, null)) : load === "failed" ? /* @__PURE__ */ React$1.createElement(GsLoadFailed, { onRetry: () => setLoad(null) }) : /* @__PURE__ */ React$1.createElement(CprDiscoverBody, { f, setF })));
  };
  const seeded = (seed) => () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const ROUTE = [
    ["the gate"],
    ["snaggle's den"],
    ["the gate", 1],
    ["the chime run"],
    ["the flooded cellar"],
    ["the chime run", 1],
    ["the shrine of the drowned saint"],
    ["the armoury"],
    ["the shrine of the drowned saint", 1],
    ["the well shaft"],
    ["the barracks"],
    ["the well shaft", 1],
    ["the chapel"],
    ["the crypt"],
    ["the chapel", 1],
    ["the bone pit"],
    ["the treasury"],
    ["the bone pit", 1],
    ["the crypt", 1],
    ["the treasury", 1],
    ["the great hall"],
    ["the crypt", 1],
    ["the great hall", 1],
    ["the chapel", 1],
    ["the great hall", 1]
  ];
  const ROLLS = [1, 3, 0, 3, 1, 0, 4, 2, 1, 2, 3, 0, 1, 2, 0, 3, 1, 1, 0, 1, 4, 1, 2, 0, 0];
  const CHECKS = [["Strength", "Force the door", "Athletics"], ["Wisdom", "Listen at the wall", "Perception"], ["Dexterity", "Slip the trap", null], ["Constitution", "Hold your breath", null]];
  const MISS = (n, i, k) => n === 20 && (i === 3 && k === 0 || i === 9 && k === 0 || i === 19 && k === 0);
  const FOE_ROOMS = ["snaggle's den", "the great hall"];
  function longRoute(n, live) {
    const rnd = seeded(7);
    const rec = dlRecorder("Bryn the Fighter", 24, { name: "delve-route-" + n + (live ? "-live" : "") });
    const die = () => 10 + Math.floor(rnd() * 10);
    const blow = () => ({ faces: [1 + Math.floor(rnd() * 4), 1 + Math.floor(rnd() * 4)], foe: { roll: 3 + Math.floor(rnd() * 17), faces: [1 + Math.floor(rnd() * 3), 1 + Math.floor(rnd() * 3)] } });
    ROUTE.slice(0, n).forEach(([name, back], i) => {
      rec.step(back && !(live && i === 24) ? "back" : "room", live && i === 24 ? "the watchtower" : name);
      for (let k = 0; k < ROLLS[i]; k += 1) {
        const lose = !live && MISS(n, i, k);
        const nat1 = lose && i === 3;
        const d = nat1 ? 1 : lose ? 3 : i === 6 && k === 1 ? 20 : die();
        if (FOE_ROOMS.includes(name) && rec.foeLeft() > 0) rec.step("atk", d, { ...blow(), heavy: k === 0 });
        else {
          const c = CHECKS[(i + k) % 4];
          rec.step("chk", c[0], c[1], c[2], d, lose ? 15 : 10, { harm: 1, threat: lose ? nat1 ? 2 : 1 : 0 });
        }
      }
      while (FOE_ROOMS.includes(name) && rec.foeLeft() > 0) rec.step("atk", 14, blow());
    });
    return rec.done();
  }
  const dlLongRun = (n, live = false) => {
    const rec = longRoute(n, live);
    return {
      ...GS_SESSIONS["delve-hard"],
      hero: "Bryn the Fighter",
      hpMax: 24,
      threat: rec.threat,
      foeMax: { "snaggle's den": 27, "the great hall": 16 },
      foeName: {},
      lightName: "the torch",
      light: 0,
      lightMax: 6,
      ...n === 25 && !live ? { lostOff: { over: true, name: "Going back" } } : {},
      ...live ? { live: true, loss: false, end: null, lostOff: null, result: "In progress", reached: "In progress", share: "In progress" } : { result: "Too late: the chant was completed", reached: "Too late: the chant was completed", share: "Too late: the chant was completed" },
      figures: dlFigures(rec, 24),
      tracks: { progress: n, threat: rec.threat, threatMax: 12 },
      lines: rec.lines,
      detail: rec.detail
    };
  };
  const keyMoments = (five) => dlRecord("Bryn the Fighter", 24, [
    ["chk", "Wisdom", "Search the lock-keeper's niche", "Perception", 11, 10],
    ["room", "the chime run"],
    ["chk", "Dexterity", "Slip past the chimes", null, 9, 10],
    ["room", "the warren"],
    ["raw", ["Turn", "The turncoat joins", GS_DV_TURNCOAT]],
    ["atk", 14, { faces: [3], foe: { roll: 3 } }],
    ["atk", 14, { faces: [3] }],
    ["room", "Snaggle's den"],
    ["chk", "Strength", "Climb the bone stair", "Athletics", 1, 10, { harm: 3 }],
    ["atk", 12, { heavy: true, faces: [five ? 4 : 2], foe: { roll: 15, faces: [2] } }],
    ["atk", 9, { faces: [3], foe: { roll: 6, faces: [1] } }],
    ["atk", 20, { heavy: true, faces: five ? [1, 1] : [4, 3], foe: { roll: 16, faces: [3] } }],
    ["atk", 4, { foe: { roll: 7, faces: [1] } }],
    ["atk", 14, { faces: [2] }],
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
    ["room", "the shrine cavern"],
    ["atk", 17, { faces: [3], foe: { roll: 4, faces: [1] } }],
    ["atk", 17, { faces: [3], foe: { roll: 4, faces: [1] } }],
    ["atk", 17, { faces: [2], foe: { roll: 4, faces: [1] } }],
    ["atk", 17, { faces: [4], foe: { roll: 4, faces: [1] } }],
    ["atk", 17, { faces: [3], foe: { roll: 4, faces: [1] } }],
    ["atk", 17, { faces: [3], foe: { roll: 4, faces: [1] } }],
    ["atk", 17, { faces: [2], foe: { roll: 4, faces: [1] } }],
    ["atk", 17, { faces: [4] }]
  ], { name: five ? "delve-five-moments" : "delve-key-moments" });
  function initGsDelveRuns() {
    const long = dlLongRun;
    GS_SESSIONS["delve-route-20"] = long(20);
    GS_SESSIONS["delve-route-20-live"] = long(20, true);
    GS_SESSIONS["delve-route-25"] = long(25);
    const km = keyMoments(false);
    const five = keyMoments(true);
    const kmBase = { ...GS_SESSIONS.delve, hpMax: 24, foeMax: { "snaggle's den": 27, "the shrine cavern": 44 }, sheet: { used: {}, insp: true } };
    const kmSession = (r) => ({ ...kmBase, lines: r.lines, detail: r.detail, figures: dlFigures(r, 24), threat: r.threat, tracks: { ...GS_SESSIONS.delve.tracks, progress: 11, threat: r.threat } });
    GS_SESSIONS["delve-key-moments"] = kmSession(km);
    GS_SESSIONS["delve-five-moments"] = kmSession(five);
    const fd = dlRecord("Bryn the Fighter", 24, [["room", "snaggle's den"], ["atk", 12, { faces: [2], foe: { roll: 20, faces: [2, 3], dark: true } }]], { name: "delve-fight-details" });
    fd.detail[1].light = 1;
    const fdBase = { ...GS_SESSIONS["delve-live"], hero: "Bryn the Fighter", hpMax: 24, light: 0, lightMax: 6, tracks: { progress: 1, threatMax: 12 } };
    const play = (r, more = {}) => ({ ...fdBase, threat: r.threat, lines: r.lines, detail: r.detail, figures: dlFigures(r, 24), tracks: { ...fdBase.tracks, threat: r.threat }, ...more });
    GS_SESSIONS["delve-fight-details"] = play(fd);
    GS_SESSIONS["delve-gear-strike"] = play(dlRecord("Bryn the Fighter", 24, [["room", "snaggle's den"], ["use", "Gear", "pepper pouch", { dmg: 4, foe: { roll: 9, faces: [1] } }]], { name: "delve-gear-strike" }));
    GS_SESSIONS["delve-gear-light"] = play(dlRecord("Bryn the Fighter", 24, [["room", "snaggle's den"], ["use", "Gear", "flask of lamp oil", { light: 3, foe: { roll: 9 } }]], { name: "delve-gear-light" }), { light: 3 });
    const fu = dlRecord("Bryn the Fighter", 24, [
      ["room", "the gate"],
      ["room", "snaggle's den"],
      ["atk", 3, { foe: { roll: 15, faces: [3] } }],
      ["atk", 5, { foe: { roll: 14, faces: [3] } }],
      ["atk", 2, { foe: { roll: 18, faces: [3] } }],
      ["atk", 6, { foe: { roll: 13, faces: [3] } }],
      ["atk", 4, { foe: { roll: 16, faces: [3] } }],
      ["use", "Gear", "pepper pouch", { dmg: 4, foe: { roll: 15, faces: [3] } }]
    ], { name: "delve-fallen-use" });
    GS_SESSIONS["delve-fallen-use"] = play(fu, { live: false, loss: true, end: "fallen", result: "Fell in Snaggle's den" });
    const wrenBase = { ...GS_SESSIONS["delve-live"], hpMax: 22, foeMax: { "the shrine cavern": 44 }, foeName: { "the shrine cavern": "Mortlake, the drowned captain" }, sheet: { used: {}, insp: true } };
    const wren = (r) => ({ ...wrenBase, lines: r.lines, detail: r.detail, figures: dlFigures(r, 22), tracks: { progress: 2, threat: r.threat, threatMax: 12 }, threat: r.threat });
    GS_SESSIONS["delve-one-roll"] = { ...wren(dlRecord("Wren the Rogue", 22, [["room", "the chime run"], ["chk", "Dexterity", null, null, 13, 18, { harm: 1 }]], { name: "delve-one-roll" })), tracks: { progress: 1, threat: 0, threatMax: 12 } };
    GS_SESSIONS["delve-fight-live"] = wren(dlRecord("Wren the Rogue", 22, [
      ["chk", "Dexterity", "Slip the shrine gate", null, 14, 10],
      ["room", "the shrine cavern"],
      ["atk", 6, { heavy: true, foe: { roll: 15, faces: [2] } }],
      ["atk", 15, { faces: [4], foe: { roll: 5, faces: [1] } }]
    ], { name: "delve-fight-live" }));
    GS_SESSIONS["delve-advantage"] = wren(dlRecord("Wren the Rogue", 22, [
      ["chk", "Dexterity", "Slip the shrine gate", null, 16, 10],
      ["room", "the shrine cavern"],
      ["atk", 14, { faces: [4], foe: { roll: 5, faces: [1] } }],
      ["atk", 12, { faces: [3], foe: { roll: 4, faces: [1] } }],
      ["atk", 6, { heavy: true, foe: { roll: 15, faces: [3] } }]
    ], { name: "delve-advantage" }));
    const ff = dlRecord("Bryn the Fighter", 24, [
      ["chk", "Dexterity", "Cross the trapped bridge", null, 3, 10, { harm: 2 }],
      ["room", "snaggle's den"],
      ["atk", 15, { heavy: true, faces: [3], foe: { roll: 18, faces: [3] } }],
      ["atk", 5, { foe: { roll: 17, faces: [3] } }],
      ["atk", 4, { heavy: true, foe: { roll: 16, faces: [3] } }],
      ["atk", 2, { foe: { roll: 15, faces: [3] } }],
      ["atk", 6, { foe: { roll: 14, faces: [3] } }],
      ["atk", 12, { faces: [3], foe: { roll: 17, faces: [3] } }]
    ], { name: "delve-fight-fallen" });
    GS_SESSIONS["delve-fight-fallen"] = {
      ...GS_SESSIONS["delve-fallen"],
      hpMax: 24,
      lines: ff.lines,
      detail: ff.detail,
      foeMax: { "snaggle's den": 27 },
      result: "Fell in Snaggle's den",
      reached: "Fell in Snaggle's den",
      share: "Fell in Snaggle's den",
      figures: dlFigures(ff, 24),
      tracks: { progress: 2, threat: ff.threat, threatMax: 12 },
      threat: ff.threat,
      sheet: { used: {}, insp: false }
    };
  }
  const PG = {};
  const PG_DESK = 1280;
  const pgQuery = () => new URLSearchParams(window.location.search);
  const pgActive = () => {
    const id = pgQuery().get("pg");
    return id && PG[id] ? PG[id] : null;
  };
  const pgOption = (s, v) => s.options.find((o) => o.value === v) || s.options[0];
  const pgValue = (s) => pgOption(s, pgQuery().get(s.key)).value;
  const pgSubs = /* @__PURE__ */ new Set();
  const pgTabName = () => {
    const d = pgActive();
    return d ? d.title || pgQuery().get("pg") : null;
  };
  const pgSubscribe = (f) => {
    pgSubs.add(f);
    return () => pgSubs.delete(f);
  };
  const pgOpen = (o, url, arriving) => {
    if (o.state) {
      const had = url.searchParams.get("state") === o.state;
      url.searchParams.set("state", o.state);
      if (!(arriving && had) && window.kitGoState) window.kitGoState(o.state);
    }
    if (o.go) pgPending = o.go;
  };
  let pgPending = null;
  const pgSet = (s, v) => {
    const url = new URL(window.location.href);
    url.searchParams.set(s.key, v);
    pgOpen(pgOption(s, v), url);
    window.history.replaceState(null, "", url);
    pgSubs.forEach((f) => f());
    if (isFitted()) fitForward(s.key, v);
  };
  window.pgSetFromParent = (key, v) => {
    var _a;
    const s = (_a = pgActive()) == null ? void 0 : _a.settings.find((x) => x.key === key);
    if (s) pgSet(s, v);
  };
  const PgPick = ({ s, v }) => {
    const [open, setOpen] = React$1.useState(false);
    const wrap = React$1.useRef(null);
    gsUseMenuDismiss(open, setOpen, wrap);
    const i = s.options.findIndex((o) => o.value === v);
    const step = (d) => {
      const o = s.options[i + d];
      if (o) pgSet(s, o.value);
    };
    return /* @__PURE__ */ React$1.createElement("div", { className: "pg-concept", role: "group", "aria-label": s.label }, /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "pg-step", "aria-label": "Previous " + s.label, disabled: i <= 0, onClick: () => step(-1) }, "‹"), /* @__PURE__ */ React$1.createElement("div", { className: "pg-pick gs-menu-anchor", ref: wrap }, /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "pg-pick-btn", "aria-label": s.label + ": " + pgOption(s, v).label, "aria-expanded": open, "aria-haspopup": "menu", onClick: () => setOpen((o) => !o) }, /* @__PURE__ */ React$1.createElement("span", null, pgOption(s, v).label)), open && /* @__PURE__ */ React$1.createElement("div", { className: "gs-pop pg-pop", role: "menu", "aria-label": s.label }, s.options.map((o) => /* @__PURE__ */ React$1.createElement("button", { key: o.value, type: "button", role: "menuitemradio", "aria-checked": o.value === v, className: "gs-menu-item", onClick: () => {
      setOpen(false);
      pgSet(s, o.value);
    } }, o.label)))), /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "pg-step", "aria-label": "Next " + s.label, disabled: i >= s.options.length - 1, onClick: () => step(1) }, "›"));
  };
  const PgConfig = ({ settings }) => {
    const [open, setOpen] = React$1.useState(false);
    const wrap = React$1.useRef(null);
    gsUseMenuDismiss(open, setOpen, wrap);
    return /* @__PURE__ */ React$1.createElement("div", { className: "pg-config", ref: wrap }, /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "pg-config-btn", "aria-expanded": open, "aria-haspopup": "dialog", onClick: () => setOpen((o) => !o) }, "Config"), open && /* @__PURE__ */ React$1.createElement("div", { className: "pg-config-pop", role: "dialog", "aria-label": "Config" }, /* @__PURE__ */ React$1.createElement("div", { className: "pg-config-head" }, /* @__PURE__ */ React$1.createElement("span", null, "Config"), /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "pg-config-x", onClick: () => {
      setOpen(false);
    } }, "Close")), /* @__PURE__ */ React$1.createElement("div", { className: "pg-config-body" }, settings.map((s) => {
      const v = pgValue(s);
      return /* @__PURE__ */ React$1.createElement("div", { key: s.key, className: "pg-config-set", role: "radiogroup", "aria-label": s.label }, /* @__PURE__ */ React$1.createElement("div", { className: "pg-config-label" }, s.label), /* @__PURE__ */ React$1.createElement("div", { className: "pg-config-opts" }, s.options.map((o) => /* @__PURE__ */ React$1.createElement("button", { key: o.value, type: "button", role: "radio", "aria-checked": o.value === v, className: "pg-config-opt", onClick: () => pgSet(s, o.value) }, o.label))));
    }))));
  };
  const usePgNarrow = () => {
    const [n, setN] = React$1.useState(window.innerWidth < PG_DESK);
    React$1.useEffect(() => {
      const f = () => setN(window.innerWidth < PG_DESK);
      window.addEventListener("resize", f);
      return () => window.removeEventListener("resize", f);
    }, []);
    return n;
  };
  const PgBar = () => {
    const def = pgActive();
    const [, bump] = React$1.useState(0);
    React$1.useEffect(() => {
      const f = () => bump((n) => n + 1);
      pgSubs.add(f);
      return () => pgSubs.delete(f);
    }, []);
    React$1.useEffect(() => {
      if (pgPending) {
        const f = pgPending;
        pgPending = null;
        f(window.gsApi);
      }
    });
    React$1.useEffect(() => {
      const url = new URL(window.location.href);
      def.settings.forEach((s) => pgOpen(pgOption(s, pgValue(s)), url, true));
      window.history.replaceState(null, "", url);
    }, []);
    const framed = isFramed();
    const fitted = useFit();
    const narrow = usePgNarrow();
    const shown = def.settings.filter((s) => !s.when || pgValue(def.settings.find((x) => x.key === s.when.key)) === s.when.value);
    const concept = shown.find((s) => s.kind === "concept");
    const config = shown.filter((s) => s !== concept);
    return /* @__PURE__ */ React$1.createElement("header", { className: "gs-top pg-top", "aria-label": "Playground: " + def.title, ...framed ? { inert: "", "aria-hidden": "true" } : {} }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-wrap pg-top-in" }, concept && /* @__PURE__ */ React$1.createElement(PgPick, { s: concept, v: pgValue(concept) }), /* @__PURE__ */ React$1.createElement("div", { className: "pg-tools" }, config.length > 0 && /* @__PURE__ */ React$1.createElement(PgConfig, { settings: config }), (narrow || fitted) && /* @__PURE__ */ React$1.createElement("button", { type: "button", className: "pg-fit-btn", "aria-pressed": fitted, onClick: () => setFit(!fitted) }, "Fit"))));
  };
  const WH_NOW_RESULT = { ok: { kind: "ok", label: "Solved" }, bad: { kind: "bad", label: "Failed" }, live: { kind: "live", label: "In progress" } };
  const WH_FRESH = { g: [], hint: null, live: true };
  const WhNow = ({ c, done, none, children }) => {
    const gs = useGs();
    if (none) return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "where", title: "#" + GS_SESSIONS[c.today].number, play: () => gs.playReq({ kind: "edition", e: edList(gs, "where")[0] }), next: c.next, className: "wh-now" }, /* @__PURE__ */ React$1.createElement("div", { className: "wh-row" }, /* @__PURE__ */ React$1.createElement("div", { className: "wh-last is-none" }, /* @__PURE__ */ React$1.createElement("span", { className: "wh-cap" }, "Last guess"), /* @__PURE__ */ React$1.createElement("b", null, "None yet")), /* @__PURE__ */ React$1.createElement("div", { className: "wh-figs" }, /* @__PURE__ */ React$1.createElement(DS.WhereGlobe, { p: WH_FRESH }), /* @__PURE__ */ React$1.createElement(DS.WhereChart, { p: WH_FRESH }))));
    const sid = done ? c.today : c.liveSid;
    const s = GS_SESSIONS[sid];
    if (!s) return children;
    const p = DS.WhereSession.read(s);
    const g = p.g[p.g.length - 1];
    if (!g) return children;
    return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "where", title: "#" + s.number, result: WH_NOW_RESULT[p.r.tone], open: () => gs.go("session", { id: sid }), next: c.next, className: "wh-now" }, /* @__PURE__ */ React$1.createElement("div", { className: "wh-row" }, /* @__PURE__ */ React$1.createElement("div", { className: "wh-last is-" + (p.lost ? "lost" : g.band) }, /* @__PURE__ */ React$1.createElement("span", { className: "wh-cap" }, p.lost ? "The country" : "Last guess"), /* @__PURE__ */ React$1.createElement("b", null, p.lost ? p.answer : g.c), /* @__PURE__ */ React$1.createElement("span", { className: "wh-km" }, p.lost ? "Not found" : g.dist)), /* @__PURE__ */ React$1.createElement("div", { className: "wh-figs" }, /* @__PURE__ */ React$1.createElement(DS.WhereGlobe, { p }), /* @__PURE__ */ React$1.createElement(DS.WhereChart, { p }))));
  };
  const initGsWhere = () => {
    GS_SESSION_BODY.where = DS.WhereSession;
    GS_NOW.where = WhNow;
  };
  const initGsChain = () => {
    GS_SESSION_BODY.chain = DS.ChainSession;
  };
  const CmMini = ({ x }) => /* @__PURE__ */ React$1.createElement("div", { className: "cmn-row is-" + x.state + " th-" + x.k, "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("span", { className: "cmn-tiles" }, [0, 1, 2, 3].map((i) => /* @__PURE__ */ React$1.createElement("span", { key: i, className: "cmn-t is-" + DS.CommonSession.item(x, i) }))), /* @__PURE__ */ React$1.createElement("span", { className: "cmn-pts" }, DS.CommonSession.closed(x) ? x.pts : ""));
  const cmBoardLabel = (p) => p.t.map((x) => "thread " + (x.k + 1) + ": " + (x.state === "found" ? "named, " + x.pts + (x.pts === 1 ? " point" : " points") : x.state === "passed" ? "passed" : x.state === "lost" ? "out of guesses" : x.state === "open" ? "open" : "not reached")).join("; ");
  const CmNowPic = ({ p }) => /* @__PURE__ */ React$1.createElement("div", { className: "cmn-pic" }, /* @__PURE__ */ React$1.createElement("div", { className: "cmn-board", role: "img", "aria-label": cmBoardLabel(p) }, p.t.map((x) => /* @__PURE__ */ React$1.createElement(CmMini, { key: x.k, x }))), /* @__PURE__ */ React$1.createElement("div", { className: "cmn-sum" }, /* @__PURE__ */ React$1.createElement("div", { className: "cmn-score", role: "img", "aria-label": DS.CommonSession.total(p) + " of 15 points" }, /* @__PURE__ */ React$1.createElement("b", { "aria-hidden": "true" }, DS.CommonSession.total(p)), /* @__PURE__ */ React$1.createElement("span", { "aria-hidden": "true" }, "/ 15")), /* @__PURE__ */ React$1.createElement(DS.CommonPool, { p })));
  const cmFresh = (play) => {
    const p = cmPlay({ c: play.c, m: [] }, true);
    return { ...p, t: p.t.map((x) => ({ ...x, shown: 0, state: "waiting" })) };
  };
  const CM_NOW_RESULT = { done: { kind: "ok", label: "Completed" }, live: { kind: "live", label: "In progress" } };
  const CmNow = ({ c, done, none, children }) => {
    const gs = useGs();
    const today = GS_SESSIONS[c.today];
    if (!today || !today.play) return children;
    const title = "#" + today.number;
    if (none) return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "common", title, play: () => gs.playReq({ kind: "edition", e: edList(gs, "common")[0] }), next: c.next, className: "cmn" }, /* @__PURE__ */ React$1.createElement(CmNowPic, { p: cmFresh(today.play) }));
    const sid = done ? c.today : c.liveSid;
    const s = GS_SESSIONS[sid];
    if (!s || !s.play) return children;
    return /* @__PURE__ */ React$1.createElement(LbNowCard, { gid: "common", title, result: CM_NOW_RESULT[done ? "done" : "live"], open: () => gs.go("session", { id: sid }), next: c.next, className: "cmn" }, /* @__PURE__ */ React$1.createElement(CmNowPic, { p: cmPlay(s.play, !done) }));
  };
  const initGsCommon = () => {
    GS_SESSION_BODY.common = DS.CommonSession;
    GS_NOW.common = CmNow;
  };
  const { useState, useEffect, useRef } = React$1;
  let GS_REVIEW_DEFAULT;
  let GS_USER_DEFAULT;
  let GS_SUB_DEFAULT;
  let GS_BARE;
  let GS_LISTING;
  let GS_FOOTER;
  let GS_SIGNED_IN_ONLY;
  let GS_GUARDED;
  const gsSignInFor = (r) => ({ name: "signin", next: { ...r, prev: void 0, next: void 0 } });
  let GS_AUTH_ONLY;
  let GS_ROUTES;
  const gsWithout = (list, r) => list.includes(r.name) && r.page !== "record";
  const GsScreen = ({ name }) => {
    const More = GS_MORE_SCREENS && GS_MORE_SCREENS[name];
    if (More) return /* @__PURE__ */ React$1.createElement(More, null);
    switch (name) {
      case "home":
        return /* @__PURE__ */ React$1.createElement(GsHome, null);
      case "signup":
        return /* @__PURE__ */ React$1.createElement(GsSignUp, null);
      case "signin":
        return /* @__PURE__ */ React$1.createElement(GsSignIn, null);
      case "verify":
        return /* @__PURE__ */ React$1.createElement(GsVerify, null);
      case "username":
        return /* @__PURE__ */ React$1.createElement(GsUsername, null);
      case "recover":
        return /* @__PURE__ */ React$1.createElement(GsRecover, null);
      case "returning":
        return /* @__PURE__ */ React$1.createElement(GsReturning, null);
      case "connect":
        return /* @__PURE__ */ React$1.createElement(GsConnect, null);
      case "games":
        return /* @__PURE__ */ React$1.createElement(GsGames, null);
      case "library":
        return /* @__PURE__ */ React$1.createElement(GsLibrary, null);
      case "delve":
        return /* @__PURE__ */ React$1.createElement(GsDelve, null);
      case "word":
        return /* @__PURE__ */ React$1.createElement(GsWord, null);
      case "groups":
        return /* @__PURE__ */ React$1.createElement(GsGroups, null);
      case "mystery":
        return /* @__PURE__ */ React$1.createElement(GsMystery, null);
      case "where":
        return /* @__PURE__ */ React$1.createElement(GsWhere, null);
      case "chain":
        return /* @__PURE__ */ React$1.createElement(GsChain, null);
      case "salvage":
        return /* @__PURE__ */ React$1.createElement(GsSalvage, null);
      case "common":
        return /* @__PURE__ */ React$1.createElement(GsCommon, null);
      case "escape":
        return /* @__PURE__ */ React$1.createElement(GsEscape, null);
      case "casebook":
        return /* @__PURE__ */ React$1.createElement(GsCasebook, null);
      case "hunter":
        return /* @__PURE__ */ React$1.createElement(GsHunter, null);
      case "barrow":
        return /* @__PURE__ */ React$1.createElement(GsBarrow, null);
      case "session":
        return /* @__PURE__ */ React$1.createElement(GsSession, null);
      case "history":
        return /* @__PURE__ */ React$1.createElement(GsHistory, null);
      case "pass":
        return /* @__PURE__ */ React$1.createElement(GsPass, null);
      case "subscribe":
        return /* @__PURE__ */ React$1.createElement(GsSubscribe, null);
      case "checkout":
        return /* @__PURE__ */ React$1.createElement(GsCheckout, null);
      case "update-card":
        return /* @__PURE__ */ React$1.createElement(GsUpdateCard, null);
      case "account":
        return /* @__PURE__ */ React$1.createElement(GsAccount, null);
      case "legal":
        return /* @__PURE__ */ React$1.createElement(GsLegal, null);
      case "loading":
        return /* @__PURE__ */ React$1.createElement(GsFullLoader, null);
      case "offline":
        return /* @__PURE__ */ React$1.createElement(GsOffline, null);
      case "directory-claude":
        return DlClaudeListing ? /* @__PURE__ */ React$1.createElement(DlClaudeListing, null) : null;
      case "directory-chatgpt":
        return DlChatGptListing ? /* @__PURE__ */ React$1.createElement(DlChatGptListing, null) : null;
      case "directory-grok":
        return DlGrokListing ? /* @__PURE__ */ React$1.createElement(DlGrokListing, null) : null;
      case "directory-muse":
        return DlMuseListing ? /* @__PURE__ */ React$1.createElement(DlMuseListing, null) : null;
      default:
        return /* @__PURE__ */ React$1.createElement(GsNotFound, null);
    }
  };
  let GS_ARRIVES;
  const GsArrival = ({ name, quick }) => {
    const gs = useGs();
    const r = gs.route;
    const held = r.hold === "page";
    const skip = quick || !GS_ARRIVES.includes(name) || name === "games" && !!r.load;
    const [ready, setReady] = useState(skip && !held);
    useEffect(() => {
      if (ready || held) return void 0;
      const t = setTimeout(() => setReady(true), GS_LOAD_MS);
      return () => clearTimeout(t);
    }, []);
    if (ready) return /* @__PURE__ */ React$1.createElement(GsScreen, { name });
    return /* @__PURE__ */ React$1.createElement("main", { className: "gs-wrap gs-main", "aria-busy": "true" }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-inplace", style: { minHeight: "60vh" } }, /* @__PURE__ */ React$1.createElement(GsSpin, null)));
  };
  const KitPhoneBars = () => /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement("div", { className: "kit-phone-status", "aria-hidden": "true" }, /* @__PURE__ */ React$1.createElement("span", null, "9:41"), /* @__PURE__ */ React$1.createElement("span", { className: "kit-phone-island" }), /* @__PURE__ */ React$1.createElement("svg", { width: "27", height: "13", viewBox: "0 0 27 13", fill: "none" }, /* @__PURE__ */ React$1.createElement("rect", { x: "0.5", y: "0.5", width: "23", height: "12", rx: "3.5", stroke: "currentColor", opacity: "0.4" }), /* @__PURE__ */ React$1.createElement("rect", { x: "2", y: "2", width: "20", height: "9", rx: "2", fill: "currentColor" }), /* @__PURE__ */ React$1.createElement("path", { d: "M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z", fill: "currentColor", opacity: "0.4" }))), /* @__PURE__ */ React$1.createElement("div", { className: "kit-phone-home", "aria-hidden": "true" }));
  const KitApp = () => {
    const fitted = useFit();
    const [layout, setLayout] = useState("auto");
    const [platform, setPlatform] = useState("web");
    const isApp = platform === "app";
    const forcedMobile = layout === "mobile" || isApp;
    const [route, setRoute] = useState({ name: "home" });
    const [signedIn, setSignedIn] = useState(false);
    const [sub, setSubState] = useState(GS_SUB_DEFAULT);
    const [user, setUserState] = useState(GS_USER_DEFAULT);
    const [provider, setProvider] = useState("email");
    const [choice, setChoice] = useState("yearly");
    const [connected, setConnected] = useState(false);
    const [review, setReviewState] = useState(GS_REVIEW_DEFAULT);
    const [playing, setPlaying] = useState(null);
    const [width, setWidth] = useState(() => window.innerWidth);
    const rootRef = useRef(null);
    const view = !signedIn ? "out" : GS_SUB_HOLDS.includes(sub.status) ? "pass" : "free";
    const viewRef = useRef(view);
    viewRef.current = view;
    const land = (r, v) => {
      if (v !== "out" && (GS_AUTH_ONLY.includes(r.name) || r.name === "home")) return { name: "games" };
      if (v === "out" && GS_GUARDED.includes(r.name)) return gsSignInFor(r);
      if (v === "out" && GS_SIGNED_IN_ONLY.includes(r.name)) return { name: "home" };
      if (v === "pass" && (r.name === "checkout" || r.name === "subscribe")) return { name: "account" };
      return r;
    };
    const stack = useRef([{ name: "home" }]);
    const idx = useRef(0);
    const backNav = useRef(false);
    useEffect(() => {
      try {
        window.history.replaceState({ ...window.history.state || {}, gsIdx: 0 }, "");
      } catch (e) {
      }
      const onPop = (e) => {
        const i = e.state && e.state.gsIdx;
        if (typeof i === "number" && stack.current[i]) {
          const r = land(stack.current[i], viewRef.current);
          stack.current[i] = r.reopen ? { ...r, reopen: null } : r;
          idx.current = i;
          backNav.current = true;
          setPlaying(r.reopen || null);
          setRoute(stack.current[i]);
        }
      };
      window.addEventListener("popstate", onPop);
      return () => window.removeEventListener("popstate", onPop);
    }, []);
    const go = (name, extra, asView) => {
      const { replace, ...rest } = extra || {};
      const r0 = { name, ...rest };
      const r = asView === false ? r0 : land(r0, asView || view);
      const cur = stack.current[replace ? idx.current - 1 : idx.current];
      if (asView !== false && cur) r.prev = { name: cur.name, page: cur.page || null };
      if (!replace) idx.current += 1;
      backNav.current = false;
      stack.current = stack.current.slice(0, idx.current).concat([r]);
      try {
        window.history[replace ? "replaceState" : "pushState"]({ gsIdx: idx.current }, "");
      } catch (e) {
      }
      setPlaying(null);
      setRoute(r);
      setTimeout(gsScrollTop, 0);
    };
    const setReview = (patch) => setReviewState((r) => ({ ...r, ...patch }));
    const setSub = (patch) => setSubState((s) => ({ ...s, ...patch }));
    const setUser = (patch) => setUserState((u) => ({ ...u, ...patch }));
    const setView = (v) => {
      if (v === "out") {
        setSignedIn(false);
        return;
      }
      setSignedIn(true);
      if (v === "free") setSubState({ ...GS_SUB_DEFAULT });
      if (v === "pass") setSubState({ ...GS_SUB_DEFAULT, status: "active", hadPass: true });
    };
    const reset = () => {
      setSignedIn(false);
      setSubState(GS_SUB_DEFAULT);
      setUserState(GS_USER_DEFAULT);
      setProvider("email");
      setChoice("yearly");
      setConnected(false);
      setReviewState(GS_REVIEW_DEFAULT);
      go("home", null, "out");
    };
    const gs = {
      route,
      view,
      sub,
      user,
      provider,
      choice,
      connected,
      review,
      playing,
      width,
      narrow: width < 640,
      isApp,
      go,
      setConnected,
      setReview,
      setView,
      setSub,
      setUser,
      setProvider,
      setChoice,
      // keep: write a page's own state into its history entry, so browser Back returns it as it was left.
      keep: (patch) => {
        const i = idx.current;
        stack.current[i] = { ...stack.current[i], ...patch };
      },
      // The preview frame can swallow history.back() with no popstate; if nothing moved, step the stack ourselves.
      back: () => {
        const from = idx.current;
        if (from < 1) return;
        try {
          window.history.back();
        } catch (e) {
        }
        setTimeout(() => {
          if (idx.current !== from) return;
          const i = from - 1;
          const r = land(stack.current[i], viewRef.current);
          stack.current[i] = r;
          idx.current = i;
          backNav.current = true;
          setPlaying(null);
          setRoute(r);
        }, 120);
      },
      goHow: () => go("connect"),
      howFromPlay: () => {
        stack.current[idx.current] = { ...stack.current[idx.current], reopen: playing };
        go("connect");
      },
      startFree: () => view === "out" ? go("signup") : go("games"),
      signOut: () => {
        setSignedIn(false);
        go("home", null, "out");
      },
      // Each view has its own home: signed out is `home`, signed in is `games`. Switching views swaps one for the other.
      // After signing in, and from Home or an auth screen on the demo bar, every player lands on Library.
      setDemoView: (v) => {
        setView(v);
        if (v === "out" && GS_GUARDED.includes(route.name)) go("signin", gsSignInFor(route), "out");
        else if (v === "out" && (GS_SIGNED_IN_ONLY.includes(route.name) || route.name === "games" && view !== "out")) go("home", null, "out");
        else if (v !== "out" && (route.name === "home" || GS_AUTH_ONLY.includes(route.name))) go("library", null, v);
      },
      // Every play control opens the play dialog with its prompt (gs-connect.jsx). The store can't know whether the AI is connected.
      play: (name) => setPlaying(gsPlayReq(gs, name)),
      playReq: (req) => setPlaying(req),
      closePlay: () => setPlaying(null),
      // Billing needs an account: signed out signs up first, then goes to checkout.
      // A Pass holder is sent to Account (land), so no second purchase starts.
      getPass: () => view === "out" ? go("signup", { next: "checkout" }) : go("checkout"),
      // An account exists only once it has a username, so the username always comes before any payment page.
      // Email: the username is on the sign-up form and the account is made when the email is verified.
      // Google or Apple: the provider returns, then Your username (no code); the account is made there.
      // A new account: names from the email form (a provider supplies its own), the username locked for 30 days from today, nothing played.
      accountMade: (name, how, next, names) => {
        setSignedIn(true);
        setProvider(how || "email");
        setConnected(false);
        setUser({ username: name, locked: true, since: GS_DAY0.getTime(), fresh: true, ...names && names.first ? { first: names.first, last: names.last } : {} });
        go(next === "checkout" ? "checkout" : "connect", null, "free");
      },
      afterCheckout: () => go("subscribe"),
      // Back from checkout's "Cancel and return" returns to the subscribe page with the plan still chosen (MCPG-012 EF-01).
      // next: where sign-in returns: a route name (the subscribe page, when sign-in started from its sign-up route), or the guarded page asked for.
      signedIn: (how, next) => {
        setSignedIn(true);
        setProvider(how || "email");
        setConnected(true);
        setUser({ fresh: false });
        const n = next && typeof next === "object" ? next : { name: next || "library" };
        go(n.name, n, "free");
      },
      paid: () => {
        const months = gsPlans(review.cur)[choice].months;
        setSubState({
          ...GS_SUB_DEFAULT,
          status: "active",
          plan: choice,
          hadPass: true,
          renew: gsAddMonths(GS_DAY0, months).getTime()
        });
        go("pass", { justPaid: true }, "pass");
      },
      deleteAccount: () => {
        setSignedIn(false);
        setSubState(GS_SUB_DEFAULT);
        setConnected(false);
        go("signin", null, "out");
      }
    };
    window.gsApi = gs;
    const [landing, setLanding] = useState(() => kitResolveState ? kitResolveState() : null);
    const { byId: STATE_BY_ID, groups: STATE_GROUPS } = buildStates ? buildStates({ reset, setView, setConnected, setReview, go: (n, e) => go(n, e, false), setSub, setProvider, setChoice, setUser, setPlatform }) : { byId: {}, groups: [] };
    const [shown, setShown] = useState(() => landing && landing.kind !== "unresolved" ? landing : null);
    const goState = (id) => {
      const s = STATE_BY_ID[id];
      if (s) {
        s.go();
        setLanding(null);
        setShown({ kind: "state", id });
      }
    };
    window.kitGoState = goState;
    const resetAndShow = buildStates && (() => {
      reset();
      setLanding(null);
      setShown(null);
    });
    const shownRef = useRef(shown);
    shownRef.current = shown;
    const retitle = () => {
      const pg = pgTabName();
      const s = shownRef.current;
      document.title = pg ? pg + " · playground · After Pixels" : s ? (s.kind === "index" ? "States" : s.id) + " · After Pixels" : "After Pixels";
    };
    useEffect(() => {
      retitle();
      return pgSubscribe(retitle);
    }, [shown]);
    const deepLinked = useRef(false);
    useEffect(() => {
      if (deepLinked.current || !landing || landing.kind !== "state") return;
      const st = STATE_BY_ID[landing.id];
      if (!st) return;
      deepLinked.current = true;
      st.go();
    }, [landing]);
    const StatesIndexView = StatesIndex;
    const showIndex = !!StatesIndexView && !!landing && (landing.kind === "index" || landing.kind === "unresolved");
    useEffect(() => {
      const el = rootRef.current;
      if (!el || !window.ResizeObserver) return void 0;
      const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
      ro.observe(el);
      return () => ro.disconnect();
    }, [forcedMobile, showIndex]);
    const Cand = window.KitCandidate || null;
    if (Cand && Cand.bind) Cand.bind(gs);
    const appTree = /* @__PURE__ */ React$1.createElement(GsCtx.Provider, { value: gs }, /* @__PURE__ */ React$1.createElement("div", { className: "gs-root" + (fitted ? " fitted" : ""), ref: rootRef }, GS_ROUTES.includes(route.name) && !gsWithout(GS_BARE, route) && (pgActive() ? !isDemoHidden() && /* @__PURE__ */ React$1.createElement(PgBar, null) : !fitted && /* @__PURE__ */ React$1.createElement(GsTopBar, null)), fitted ? /* @__PURE__ */ React$1.createElement(FitView, null) : /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, Cand && Cand.Screen ? /* @__PURE__ */ React$1.createElement(Cand.Screen, { api: gs }) : /* @__PURE__ */ React$1.createElement(GsArrival, { key: idx.current, name: route.name, quick: backNav.current }), (GS_FOOTER.includes(route.name) || !GS_ROUTES.includes(route.name)) && /* @__PURE__ */ React$1.createElement(GsFooter, null), /* @__PURE__ */ React$1.createElement("div", { id: "gs-announce", className: "gs-vh", role: "status", "aria-live": "polite" }), !gsWithout(GS_LISTING, route) && /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, /* @__PURE__ */ React$1.createElement(GsPlayPopup, null), !isDemoHidden() && /* @__PURE__ */ React$1.createElement(GsDemoBar, null)))));
    return /* @__PURE__ */ React$1.createElement(React$1.Fragment, null, showIndex ? /* @__PURE__ */ React$1.createElement(StatesIndexView, { reason: landing, groups: STATE_GROUPS, onGo: goState, onDismiss: () => {
      setLanding(null);
      setShown(null);
    } }) : forcedMobile ? /* @__PURE__ */ React$1.createElement("div", { className: "kit-stage" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-phone" }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-phone-clip", "data-app": isApp ? "1" : void 0 }, /* @__PURE__ */ React$1.createElement("div", { className: "kit-phone-screen" }, appTree), isApp && /* @__PURE__ */ React$1.createElement(KitPhoneBars, null)))) : appTree, ConfigLauncher && !isFramed() && !isDemoHidden() && /* @__PURE__ */ React$1.createElement(
      ConfigLauncher,
      {
        statesGroups: STATE_GROUPS,
        onGoState: goState,
        onOpenStatesIndex: () => {
          setLanding({ kind: "index", name: "index" });
          setShown({ kind: "index" });
        },
        onReset: resetAndShow,
        layout,
        onLayoutChange: setLayout,
        platform,
        onPlatformChange: setPlatform
      }
    ));
  };
  function initMain() {
    registerCasebook();
    registerDelveLibrary();
    registerPuzzlesLibrary();
    registerHunterLibrary();
    registerBarrowLibrary();
    registerPassLibrary();
    registerEscape();
    registerWord();
    registerDelve();
    GS_REVIEW_DEFAULT = { providerFail: false, device: "known", passFail: false, sheet: "completes", week: "done", begun: false, today: null, pastDay: "none", several: false, escape: "under", ed: null, later: false, cur: GS_CUR_SEED };
    GS_USER_DEFAULT = { username: "MonaLaser", first: "Mona", last: "Lasker", locked: false, since: null, fresh: false, email: "you@example.com" };
    GS_SUB_DEFAULT = { status: "none", plan: "monthly", hadPass: false, pending: null, renew: null };
    GS_BARE = ["signup", "signin", "verify", "username", "recover", "returning", "checkout", "update-card", "loading", "offline", "directory-claude", "directory-chatgpt", "directory-grok", "directory-muse", ...GS_MORE_IDS || []];
    GS_LISTING = ["directory-claude", "directory-chatgpt", "directory-grok", "directory-muse", ...GS_MORE_IDS || []];
    GS_FOOTER = ["home", "games", "library", "delve", "word", "groups", "mystery", ...DP_IDS, "escape", "casebook", "hunter", "barrow", "pass", "subscribe", "legal", "connect", "history", "session", "account"];
    GS_FOOTER.push(...GS_MORE_IDS || []);
    GS_SIGNED_IN_ONLY = ["library", "history", "account", "update-card", "checkout", "session"];
    GS_GUARDED = ["library", "history", "account", "session"];
    GS_AUTH_ONLY = ["signup", "signin", "verify", "username", "recover", "returning"];
    GS_ROUTES = [
      "home",
      "signup",
      "signin",
      "verify",
      "username",
      "recover",
      "returning",
      "connect",
      "games",
      "library",
      "delve",
      "word",
      "groups",
      "mystery",
      ...DP_IDS,
      "escape",
      "casebook",
      "hunter",
      "barrow",
      "session",
      "history",
      "pass",
      "subscribe",
      "checkout",
      "update-card",
      "account",
      "legal",
      "loading",
      "offline",
      "directory-claude",
      "directory-chatgpt",
      "directory-grok",
      "directory-muse",
      ...GS_MORE_IDS || []
    ];
    GS_ARRIVES = ["games", "library", "history", "session", "pass", "subscribe", "account", "delve", "word", "groups", "mystery", ...DP_IDS, "escape", "casebook", "hunter", "barrow", ...GS_MORE_IDS || []];
    client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React$1.createElement(KitApp, null));
  }
  initGsChats();
  initGsGame();
  initGsWhereChainSalvage();
  initGsChain();
  initGsCasebookData();
  initGsCasebook();
  initGsDelveLibrary();
  initGsAccuse();
  initGsPuzzlesLibrary();
  initGsHunterLibrary();
  initGsBarrowLibrary();
  initGsPlayer();
  initGsDiscover();
  initStates();
  initGsHistory();
  initGsEditions();
  initGsPassStore();
  initGsMoreGames();
  initGsPassHome();
  initGsPassLibrary();
  initGsDelve();
  initGsDelveRuns();
  initMain();
  initGsWhere();
  initGsCommon();
  initGsSalvage();
})(React, ReactDOM);
