class CrudQuery {
  static build(m) {

  }

  static searchSelect(m, h, r) {
    const userInput = m.firstChange(m.transaction, m.endpoint, "/user_input", "endpoint");
    const presentIds = m.accessChangeIds(m.transaction, "/present", "/present", "schema");
    m.resetProperty(m.transaction, m.endpoint, "/selection/list", "endpoint");
    for (const id of presentIds) {
      const present = m.firstChange(m.transaction, m.endpoint, "/selection/list", "endpoint", id);
      if (!present.label.includes(userInput.buffer)) continue;
      m.setProperty(m.transaction, m.endpoint, "/selection/list", "endpoint", id);
    }
    console.log(userInput.buffer, m.accessChangeIds(m.transaction, m.endpoint, "/selection/list", "endpoint"));
  }

  static inputUpdate(m, h, r) {
    console.log("inputUpdate")
  }

  static updateComponent(m, h, r) {
    const data = m.firstChange(m.transaction, r, "/message/content", "message");
    const navigation = m.firstChange(m.transaction, m.endpoint, "/navigation", "endpoint", true);
    const component = m.firstChange(m.transaction, navigation.current, "/secondary", "current");
    const field = m.firstChange(m.transaction, navigation.current, "/primary", "current");
    component[field.key] = data.value;
  }

  static createComponent(m, h, r) {
    const navigation = m.firstChange(m.transaction, m.endpoint, "/navigation", "endpoint", true);
    const card = m.firstChange(m.transaction, navigation.current, "/card", "current");
    const face = m.firstChange(m.transaction, navigation.current, "/face", "current");
    const field = m.firstChange(m.transaction, navigation.current, "/primary", "current");
    const c = {
      source: face.schema,
      [face.key]: card.entity,
    }
    m.change(m.transaction, c);
    m.setContent(r, {
      source: "/user_input/data",
      value: c.id,
    });
  }

  static createEntity(m, h, r) {
    const navigation = m.firstChange(m.transaction, m.endpoint, "/navigation", "endpoint", true);
    const component = m.firstChange(m.transaction, navigation.current, "/secondary", "current");
    const field = m.firstChange(m.transaction, navigation.current, "/primary", "current");
    const entity = m.ID();

    const data = m.firstChange(m.transaction, r, "/message/content", "message");
    m.change(m.transaction, {
      source: "/present",
      label: `/${data.value}_${entity}`,
      name: `NEW: ${data.value}_${entity}`,
      entity: entity,
    });
    m.change(m.transaction, {
      source: "/entity/property",
      entity: entity,
      property: "/entity/property#entity",
      schema: "/entity/property",
      key: "entity"
    });
    component[field.key] = entity;
    m.setProperty(m.transaction, entity, component.source, field.key, component.id);
  }
}
