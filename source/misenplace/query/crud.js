class CrudQuery {
  static build(m) {

  }

  static searchSelect(m, h, r) {
    const userInput = m.accessComponent(m.endpoint, "/user_input", "endpoint");
    const presentIds = m.accessComponentIds("/present", "/present", "schema");
    m.resetReference(m.endpoint, "/selection/list", "endpoint");
    for (const id of presentIds) {
      const present = m.accessComponent_(m.endpoint, "/selection/list", "endpoint", id);
      if (!present.label.includes(userInput.buffer)) continue;
      m.setReference(m.endpoint, "/selection/list", "endpoint", id);
    }
    console.log(userInput.buffer, m.accessComponentIds(m.endpoint, "/selection/list", "endpoint"));
  }

  static inputUpdate(m, h, r) {
    console.log("inputUpdate")
  }

  static updateComponent(m, h, r) {
    const data = m.accessComponent(r, "/message/content", "message");
    const navigation = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    const component = m.accessComponent(navigation.current, "/secondary", "current");
    const field = m.accessComponent(navigation.current, "/primary", "current");
    component[field.key] = data.value;
  }

  static createComponent(m, h, r) {
    const navigation = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    const card = m.accessComponent(navigation.current, "/card", "current");
    const face = m.accessComponent(navigation.current, "/face", "current");
    const field = m.accessComponent(navigation.current, "/primary", "current");
    const c = {
      source: face.schema,
      [face.key]: card.entity,
    }
    m.compose(c);
    m.setContent(r, {
      source: "/user_input/data",
      value: c.id,
    });
  }

  static createEntity(m, h, r) {
    const navigation = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    const component = m.accessComponent(navigation.current, "/secondary", "current");
    const field = m.accessComponent(navigation.current, "/primary", "current");
    const entity = m.ID();

    const data = m.accessComponent(r, "/message/content", "message");
    m.compose({
      source: "/present",
      label: `/${data.value}_${entity}`,
      name: `NEW: ${data.value}_${entity}`,
      entity: entity,
    });
    m.compose({
      source: "/entity/property",
      entity: entity,
      property: "/entity/property#entity",
      schema: "/entity/property",
      key: "entity"
    });
    component[field.key] = entity;
    m.setReference(entity, component.source, field.key, component.id);
  }
}
