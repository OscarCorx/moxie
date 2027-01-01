COMPONENTS.push(
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/initial/load",
    message: "/message/initial/build",
    method: (m, c, h, r) => {
      NavigationQuery.build(m, h, r);
      UserInputQuery.build(m, h, r);
      UserInputQuery.addEventListeners(m, h, r);
      RenderCommand.build(m, h, r);
      StyleQuery.build(m, h, r);
      StyleQuery.compile(m, h, r);
      UserInputQuery.compile(m, h, r);
      Layout.getWorkspace(m, h, r);
      RenderCommand.background(m, h);
      return "/event/render/query";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/keyboard/down",
    message: "/message/user_input/key_down",
    method: (m, c, h, r) => {
      const event = UserInputQuery.keyDown(m, h, r);
      console.log("EVENT", event)
      switch (event) {
        case "/event/user_input/next":
          NavigationQuery.incrementPrimary(m, h, true);
          break;
        case "/event/user_input/previous":
          NavigationQuery.incrementPrimary(m, h, false);
          break;
        case "/event/user_input/forward":
          NavigationQuery.incrementSecondary(m, h, true);
          break;
        case "/event/user_input/back":
          NavigationQuery.incrementSecondary(m, h, false);
          break;
        case "/event/user_input/flip":
          NavigationQuery.incrementFace(m, h, true);
          NavigationQuery.setSecondary(m, h, r);
          NavigationQuery.setPrimary(m, h, r);
          break;
        case "/event/user_input/reverse":
          NavigationQuery.incrementFace(m, h, false);
          NavigationQuery.setSecondary(m, h, r);
          NavigationQuery.setPrimary(m, h, r);
          break;
        case "/event/user_input/draw":
          NavigationQuery.incrementCard(m, h, true);
          NavigationQuery.setFaces(m, h, r);
          NavigationQuery.setSecondary(m, h, r);
          NavigationQuery.setPrimary(m, h, r);
          break;
        case "/event/user_input/replace":
          NavigationQuery.incrementCard(m, h, false);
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
          NavigationQuery.setCards(m, h, r);
          NavigationQuery.setFaces(m, h, r);
          NavigationQuery.setSecondary(m, h, r);
          NavigationQuery.setPrimary(m, h, r);
          break;
        case "/event/user_input/return":
          NavigationQuery.incrementPrimary(m, h, true);
          break;
        case "/event/user_input/select":
          CrudQuery.select(m, h, r);
          break;
        case "/event/user_input/flush_buffer":
          CrudQuery.updateComponent(m, h, r);
          NavigationQuery.incrementPrimary(m, h, true);
          break;
        case "/event/user_input/select_entity":
          CrudQuery.updateComponent(m, h, r);
          NavigationQuery.incrementPrimary(m, h, h, r);
          break;
        case "/event/user_input/create_entity":
          CrudQuery.createEntity(m, h, r);
          break;
        case "/event/user_input/enter_value":
          CrudQuery.updateComponent(m, h, r);
          NavigationQuery.incrementPrimary(m, h, h, r);
          break;
        case "/event/user_input/input_update":
          CrudQuery.inputUpdate(m, h, r);
          break;
        case "/event/user_input/select_update":
        CrudQuery.searchSelect(m, h, r);
          break;

      }
      Layout.getWorkspace(m, h, r);
      return "/event/render/query";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/navigation",
    event: "/event/view/entry_select",
    message: "/message/user_input/click_entry",
    method: (m, c, h, r) => {
      UserInputQuery.clickEntry(m, h);
      NavigationQuery.selectPrimary(m, h);
      Layout.getWorkspace(m, h, r);
      return "/event/render/query";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/keyboard/up",
    message: "/message/user_input/key_up",
    method: (m, c, h, r) => {
      const event = UserInputQuery.keyUp(m, h, r);
      switch (event) {
        case "/event/user_input/unbind":
          Layout.getWorkspace(m, h, r);
          return "/event/render/query";
      }
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/user_input/create_component",
    message: "/message/user_input/key_up",
    method: (m, c, h, r) => {
      CrudQuery.createComponent(m, h, r);
      NavigationQuery.setFaces(m, h, r);
      NavigationQuery.setSecondary(m, h, r);
      Layout.getWorkspace(m, h, r);
      return "/event/render/query";
    },
  },
  {
    source: "/procedure/subscription",
    procedure: "/user_interface",
    system: "/user_input",
    event: "/event/render/query",
    message: "/message/render/paint",
    method: (m, c, h, r) => {
      RenderCommand.paint(m, h, r);
      return "/event/render/paint";
    },
  },
);
