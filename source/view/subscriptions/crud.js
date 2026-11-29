/* KEYBOARD INPUT */
COMPONENTS.push(
  {
    source: "/procedure/subscription",
    system: "/crud",
    procedure: "/user_interface",
    event: "/event/user_input/temp",
    message: "/message/crud/update",
    routine: (m, h, r) => {
      Crud.update(m, h);
      m.setComponent({
        source: "/message/header",
        result: r,
        event: "/event/crud/update",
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
      Render.full(m, h);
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
      Render.full(m, h);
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
      Render.full(m, h);
    },
  },
);
