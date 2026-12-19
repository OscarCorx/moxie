CORE.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/initial/test",
    message: "/message/initial/test",
    method: (m, h, r) => {
      LedgerExpectation.testEmptyTransaction(m);
      LedgerExpectation.testSingleChange(m);
      return "/event/initial/tested";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/initial/load",
    message: "/message/initial/build",
    method: (m, h, r) => {
      NavigationQuery.build(m, h, r);
      UserInputQuery.build(m, h, r);
      UserInputQuery.addEventListeners(m, h, r);
      RenderCommand.build(m, h, r);
      UserInputQuery.compile(m, h, r);
      DashboardQuery.getWorkspace(m, h, r);
      const header = {
        id: m.ID(),
        timestamp: Date.now(),
        source: "/message/header",
        event: "/event/render/query",
        result: r,
      };
      m.broadcast("/channel/primary_view", header);
      return "/event/render/query";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/keyboard/down",
    message: "/message/user_input/key_down",
    method: (m, h, r) => {
      const event = UserInputQuery.keyDown(m, h, r);
      switch (event) {
        case "/event/user_input/next":
          NavigationQuery.incrementPrimary(m, true);
          break;
        case "/event/user_input/previous":
          NavigationQuery.incrementPrimary(m, false);
          break;
        case "/event/user_input/forward":
          NavigationQuery.incrementSecondary(m, h, true);
          break;
        case "/event/user_input/back":
          NavigationQuery.incrementSecondary(m, h, false);
          break;
        case "/event/user_input/flip":
          NavigationQuery.incrementFace(m, true);
          NavigationQuery.setSecondary(m, h, r);
          NavigationQuery.setPrimary(m, h, r);
          break;
        case "/event/user_input/reverse":
          NavigationQuery.incrementFace(m, false);
          NavigationQuery.setSecondary(m, h, r);
          NavigationQuery.setPrimary(m, h, r);
          break;
        case "/event/user_input/draw":
          NavigationQuery.incrementCard(m, true);
          NavigationQuery.setFaces(m, h, r);
          NavigationQuery.setSecondary(m, h, r);
          NavigationQuery.setPrimary(m, h, r);
          break;
        case "/event/user_input/replace":
          NavigationQuery.incrementCard(m, false);
          NavigationQuery.setFaces(m, h, r);
          NavigationQuery.setSecondary(m, h, r);
          NavigationQuery.setPrimary(m, h, r);
          break;
        case "/event/user_input/enter":
          NavigationQuery.enterDeck(m, h, r);
          NavigationQuery.setCards(m, h, r);
          NavigationQuery.setFaces(m, h, r);
          NavigationQuery.setSecondary(m, h, r);
          NavigationQuery.setPrimary(m, h, r);
          break;
        case "/event/user_input/exit":
          NavigationQuery.exitDeck(m, h, r);
          // NavigationQuery.setCards(m, h, r);
          // NavigationQuery.setFaces(m, h, r);
          // NavigationQuery.setSecondary(m, h, r);
          // NavigationQuery.setPrimary(m, h, r);
          break;
        case "/event/user_input/return":
          NavigationQuery.incrementPrimary(m, true);
          break;
        case "/event/user_input/select":
          CrudQuery.select(m, h, r);
          break;
        case "/event/user_input/flush_buffer":
          CrudQuery.updateComponent(m, h, r);
          NavigationQuery.incrementPrimary(m, true);
          break;
        case "/event/user_input/select_entity":
          CrudQuery.updateComponent(m, h, r);
          NavigationQuery.incrementPrimary(m, h, r);
          break;
        case "/event/user_input/create_entity":
          CrudQuery.createEntity(m, h, r);
          break;
        case "/event/user_input/enter_value":
          CrudQuery.updateComponent(m, h, r);
          NavigationQuery.incrementPrimary(m, h, r);
          break;
        case "/event/user_input/input_update":
          CrudQuery.inputUpdate(m, h, r);
          break;
        case "/event/user_input/select_update":
        CrudQuery.searchSelect(m, h, r);
          break;

      }
      DashboardQuery.getWorkspace(m, h, r);
      return "/event/render/paint";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/view/entry_select",
    message: "/message/user_input/click_entry",
    method: (m, h, r) => {
      UserInputQuery.clickEntry(m, h);
      NavigationQuery.selectPrimary(m, h);
      DashboardQuery.getWorkspace(m, h, r);
      return "/event/render/paint";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/keyboard/up",
    message: "/message/user_input/key_up",
    method: (m, h, r) => {
      const event = UserInputQuery.keyUp(m, h, r);
      switch (event) {
        case "/event/user_input/unbind":
          DashboardQuery.getWorkspace(m, h, r);
          return "/event/render/paint";
      }
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/user_input/create_component",
    message: "/message/user_input/key_up",
    method: (m, h, r) => {
      CrudQuery.createComponent(m, h, r);
      NavigationQuery.setFaces(m, h, r);
      NavigationQuery.setSecondary(m, h, r);
      DashboardQuery.getWorkspace(m, h, r);
      return "/event/render/paint";
    },
  },
);
PRIMARY_VIEW.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/initial/load",
    message: "/message/initial/build",
    method: (m, h, r) => {
      StyleQuery.build(m, h, r);
      StyleQuery.compile(m, h, r);
      return "/event/style/build";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/render/query",
    message: "/message/render/pain",
    method: (m, h, r) => {
      RenderCommand.paint(m, h, r);
      return "/event/render/paint";
    },
  },
);
