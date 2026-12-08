COMPONENTS.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/initial/load",
    message: "/message/initial/build",
    routine: (m, h, r) => {
      DeckNavigation.build(m, h);
      Render.build(m);
      Style.build(m);
      UserInput.build(m);
      UserInput.addEventListeners(m);
      return "/event/initial/build";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/view",
    event: "/event/initial/build",
    message: "/message/initial/compile",
    routine: (m, h, r) => {
      UserInput.compile(m);
      Style.compile(m);
      return "/event/initial/compile";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/initial/compile",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.background(m, h, r);
      Render.full(m, h, r);
      return "/event/render/full";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/render",
    event: "/event/render/full",
    message: "/message/render/paint",
    routine: (m, h, r) => {
      Render.paint(m, h);
      return "/event/render/paint";
    },
  },
);
