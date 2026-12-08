/* PRIMARY */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/next",
    message: "/message/navigation/increment_primary",
    routine: (m, h, r) => {
      DeckNavigation.incrementPrimary(m, false);
      return "/event/navigation/increment_primary";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/user_input/previous",
    message: "/message/navigation/increment_primary",
    routine: (m, h, r) => {
      DeckNavigation.incrementPrimary(m, h, true);
      return "/event/navigation/increment_primary";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/increment_primary",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.full(m, h, r);
      return "/event/render/full";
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
      return "/event/navigation/increment_secondary";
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
      return "/event/navigation/increment_secondary";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/increment_secondary",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.full(m, h, r);
      return "/event/render/full";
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
      return "/event/navigation/increment_face";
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
      return "/event/navigation/increment_face";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/increment_face",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.full(m, h, r);
      return "/event/render/full";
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
      return "/event/navigation/increment_card";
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
      return "/event/navigation/increment_card";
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
        direction: "/up",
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
        direction: "/left",
        run: h.run,
        count: 0,
        top: 0,
        left: 150,
      });
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/render/card_slide_complete",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.full(m, h, r);
      return "/event/render/full";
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
      return "/event/navigation/enter_deck";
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
      return "/event/navigation/exit_deck";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/exit_deck",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.full(m, h, r);
      return "/event/render/full";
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
    message: "/message/navigation/increment_primary",
    routine: (m, h, r) => {
      DeckNavigation.incrementPrimary(m, false);
      return "/event/navigation/increment_primary";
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
      return "/event/user_input/click_entry";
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
      return "/event/navigation/select_primary";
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
      return "/event/navigation/select_face";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/select_primary",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.full(m, h, r);
      return "/event/render/full";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/navigation/select_face",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.full(m, h, r);
      return "/event/render/full";
    },
  },
);
