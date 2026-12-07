/* KEYBOARD INPUT */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    system: "/crud",
    procedure: "/user_interface",
    event: "/event/user_input/select",
    message: "/message/crud/select",
    routine: (m, h, r) => {
      Crud.select(m, h, r);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/crud/enter_deck",
      });
    },
  },
  {
    source: "/procedure/subscription",
    system: "/render",
    procedure: "/user_interface",
    event: "/event/user_input/keyboard_input",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.full(m, h, r);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/render/full",
      });
    },
  },
);
/* CREATE ENTITY */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    system: "/crud",
    procedure: "/user_interface",
    event: "/event/user_input/create_entity",
    message: "/message/crud/create_entity",
    routine: (m, h, r) => {
      Crud.createEntity(m, h, r);
    },
  },
  {
    source: "/procedure/subscription",
    system: "/crud",
    procedure: "/user_interface",
    event: "/event/crud/create_entity",
    message: "/message/navigation/select_card",
    routine: (m, h, r) => {
      DeckNavigation.changeCard(m, h.entity);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/navigation/select_card",
      });
    },
  },
  {
    source: "/procedure/subscription",
    system: "/render",
    procedure: "/user_interface",
    event: "/event/navigation/select_card",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.full(m, h, r);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/render/full",
      });
    },
  },
);
/* CREATE COMPONENT */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    system: "/crud",
    procedure: "/user_interface",
    event: "/event/user_input/create_component",
    message: "/message/crud/create_component",
    routine: (m, h, r) => {
      Crud.createComponent(m, h, r);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/crud/create_component",
      });
    },
  },
  {
    source: "/procedure/subscription",
    system: "/render",
    procedure: "/user_interface",
    event: "/event/crud/create_component",
    message: "/message/render/full",
    routine: (m, h, r) => {
      Render.full(m, h, r);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/render/full",
      });
    },
  },
);
