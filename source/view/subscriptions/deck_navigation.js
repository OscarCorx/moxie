/* PRIMARY */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/next",
    message: "/message/navigation/user_interface",
    routine: (m, h, r) => {
      DeckNavigation.incrementPrimary(m, false);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/user_interface",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/previous",
    message: "/message/navigation/user_interface",
    routine: (m, h, r) => {
      DeckNavigation.incrementPrimary(m, h, true);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/user_interface",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/user_interface",
    message: "/query/render/full",
    routine: (m, h, r) => {
      Render.full(m, h);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/command/render/full",
      });
    },
  },
);
/* SECONDARY */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/forward",
    message: "/message/navigation/increment_secondary",
    routine: (m, h, r) => {
      DeckNavigation.incrementSecondary(m, false);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/increment_secondary",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/back",
    message: "/message/navigation/increment_secondary",
    routine: (m, h, r) => {
      DeckNavigation.incrementSecondary(m, true);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/increment_secondary",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/increment_secondary",
    message: "/query/render/full",
    routine: (m, h, r) => {
      Render.full(m, h);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/command/render/full",
      });
    },
  },
);
/* FACE */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/flip",
    message: "/message/navigation/increment_face",
    routine: (m, h, r) => {
      DeckNavigation.incrementFace(m, false);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/increment_face",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/reverse",
    message: "/message/navigation/increment_face",
    routine: (m, h, r) => {
      DeckNavigation.incrementFace(m, true);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/increment_face",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/increment_face",
    message: "/query/render/full",
    routine: (m, h, r) => {
      Render.full(m, h);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/command/render/full",
      });
    },
  },
);
/* CARD */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/draw",
    message: "/message/navigation/increment_card",
    routine: (m, h, r) => {
      DeckNavigation.incrementCard(m, false);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/increment_card",
        direction: "/down",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/replace",
    message: "/message/navigation/increment_card",
    routine: (m, h, r) => {
      DeckNavigation.incrementCard(m, true);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/increment_card",
        direction: "/up",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/increment_card",
    message: "/message/slide/card",
    routine: (m, h, r) => {
      m.startAnimation("/slide/card", {
        direction: h.direction,
        run: h.run,
        count: 0,
        top: 0,
        left: 0,
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/enter_deck",
    message: "/message/slide/card",
    routine: (m, h, r) => {
      m.startAnimation("/slide/card", {
        direction: h.direction,
        run: h.run,
        count: 0,
        top: 0,
        left: 150,
      });
    },
  },
);
/* DECK */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/crud/enter_deck",
    message: "/message/navigation/enter_deck",
    routine: (m, h, r) => {
      DeckNavigation.enterDeck(m);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/enter_deck",
        direction: "/left"
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/exit",
    message: "/message/navigation/exit_deck",
    routine: (m, h, r) => {
      DeckNavigation.exitDeck(m, false);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/exit_deck",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/exit_deck",
    message: "/query/render/full",
    routine: (m, h, r) => {
      Render.full(m, h);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/command/render/full",
      });
    },
  },
);
/* USER INPUT */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/return",
    message: "/message/navigation/user_interface",
    routine: (m, h, r) => {
      DeckNavigation.incrementPrimary(m, false);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/user_interface",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/view/entry_select",
    message: "/message/user_input/click_entry",
    routine: (m, h, r) => {
      UserInput.clickEntry(m, h);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/user_input/click_entry",
        component: h.component,
        field: h.field,
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/click_entry",
    message: "/message/navigation/select_primary",
    routine: (m, h, r) => {
      DeckNavigation.selectPrimary(m, h);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/select_primary",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/face/select",
    message: "/message/navigation/select_face",
    routine: (m, h, r) => {
      DeckNavigation.selectFace(m, h);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/select_primary",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/select_primary",
    message: "/query/render/full",
    routine: (m, h, r) => {
      Render.full(m, h);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/command/render/full",
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/select_face",
    message: "/query/render/full",
    routine: (m, h, r) => {
      Render.full(m, h);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/command/render/full",
      });
    },
  },
);
