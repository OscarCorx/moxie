class Crud {
  static select(m, h, r) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    const archetypeEntity = m.getComponent(state.entity);
    const component = m.getComponent(state.component);
    const field = m.getComponent(state.field);
    if (archetypeEntity.entity === component[field.key]) {
      console.log("SELECT THE SAME");
    } else if (field.kind === "/entity") {
      console.log("SELECT ENTITY");
    } else {
      console.log("SELECT FIELD");
    }
  }

  static updateComponent(m, v) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    const component = m.getComponent(state.component);
    const field = m.getComponent(state.field);
    component[field.key] = v;
  }

  static createComponent(m, h) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    const archetype_entity = m.getComponent(state.entity);
    const archetype_property = m.getComponent(state.property);
    const schema = m.accessComponentIds(archetype_property.schema || archetype_property.property, "/schema/field");
    const c = {
      source: archetype_property.schema || archetype_property.property,
    };
    for (const id of schema) {
      const f = m.getComponent(id);
      if (archetype_property.field === f.key) {
        c[f.key] = archetype_entity.entity;
      } else {
        c[f.key] = "";
      }
    }
    m.setComponent(c);
    state.component = c.id;
  }

  static createEntity(m, h, r) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    let archetype_entity = m.getComponent(state.entity);
    const c = {
      source: archetype_entity.source,
      archetype: archetype_entity.archetype,
      entity: m.ID(),
    };
    m.setComponent(c);
    m.setComponent({
      source: "/message/header",
      result: r,
      event: "/event/crud/create_entity",
      entity: c.entity,
    });
  }
}
