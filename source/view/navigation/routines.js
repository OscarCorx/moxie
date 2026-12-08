class DeckNavigation {
  static build(m, h) {
    const run = m.accessComponent(h.run, "/procedure/run#run");
    const archetype_entity = m.accessComponent(run.entity, "/archetype/entity#entity");
    const archetype_property = m.accessComponent(archetype_entity.archetype, "/archetype/property#archetype");
    const component = m.accessComponent(run.entity, archetype_property.property);
    const field = m.accessComponent(archetype_property.schema, "/schema/field#parent") || m.accessComponent(component.source, "/schema/field#parent");
    const c = {
      source: "/navigation/state",
      entity: archetype_entity.id,
      property: archetype_property.id,
      component: component.id,
      field: field.id,
    };
    m.setComponent(c);
    m.setReference(m.endpoint, "/navigation", c.id, true);
  }

  static enterDeck(m) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    let archetypeProperty = m.getComponent(state.property);
    let archetypeEntity = m.getComponent(state.entity);

    let component = m.getComponent(state.component);
    const field = m.getComponent(state.field);
    const entity = component[field.key];

    archetypeEntity = m.accessComponent(entity, "/archetype/entity#entity");
    state.entity = archetypeEntity.id;
    state.property = m.nextId(archetypeEntity.archetype, "/archetype/property#archetype");
    archetypeProperty = m.getComponent(state.property);
    state.component = m.nextId(archetypeEntity.entity, archetypeProperty.property);
    if (!state.component) {
      const c = { source: archetypeProperty.schema };
      m.setComponent(c);
      state.component = c.id;
    }
    component = m.getComponent(state.component);
    state.field = m.nextId(component.source, "/schema/field#parent");
  }

  static exitDeck(m) {
    // m.setReference(m.endpoint, state.source, state.exit, true);
  }

  static changeCard(m, entity) {
    const archetype_entity = m.accessComponent(entity, "/archetype/entity#entity");
    const state = m.accessComponent(m.endpoint, "/navigation");
    state.entity = archetype_entity.id;
    state.property = m.nextId(archetype_entity.archetype, "/archetype/property#archetype");
    const archetype_property = m.getComponent(state.property);
    state.component = m.nextId(archetype_entity.entity, archetype_property.property);
    const component = m.getComponent(state.component);
    state.field = m.nextId(archetype_property.schema,  "/schema/field#parent") || m.nextId(component.source,  "/schema/field#parent");
  }

  static incrementCard(m, reverse) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    let archetype_entity = m.getComponent(state.entity);
    if (reverse) {
      state.entity = m.previousId(archetype_entity.archetype, "/archetype/entity#archetype", state.entity);
    } else {
      state.entity = m.nextId(archetype_entity.archetype, "/archetype/entity#archetype", state.entity);
    }
    archetype_entity = m.getComponent(state.entity);
    state.property = m.nextId(archetype_entity.archetype, "/archetype/property#archetype");
    const archetype_property = m.getComponent(state.property);
    state.component = m.nextId(archetype_entity.entity, archetype_property.property);
    const component = m.getComponent(state.component);
    state.field = m.nextId(archetype_property.schema,  "/schema/field#parent") || m.nextId(component.source,  "/schema/field#parent");
  }

  static incrementFace(m, reverse) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    const archetype_entity = m.getComponent(state.entity);
    let archetype_property = m.getComponent(state.property);
    if (reverse) {
      state.property = m.previousId(archetype_property.archetype, "/archetype/property#archetype", state.property);
    } else {
      state.property = m.nextId(archetype_property.archetype, "/archetype/property#archetype", state.property);
    }
    archetype_property = m.getComponent(state.property);
    state.component = m.nextId(archetype_entity.entity, archetype_property.property);
    const component =  m.getComponent(state.component);
    state.field = m.nextId(archetype_property.schema,  "/schema/field#parent") || m.nextId(component.source,  "/schema/field#parent");
  }

  static incrementSecondary(m, reverse) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    const archetype_entity = m.getComponent(state.entity);
    const archetype_property = m.getComponent(state.property);
    if (reverse) {
      state.component = m.previousId(archetype_entity.entity, archetype_property.property, state.component);
    } else {
      state.component = m.nextId(archetype_entity.entity, archetype_property.property, state.component);
    }
  }

  static incrementPrimary(m, reverse) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    const archetype_property = m.getComponent(state.property);
    const component =  m.getComponent(state.component);
    if (reverse) {
      state.field = m.previousId(archetype_property.schema,  "/schema/field#parent", state.field) || m.previousId(component.source,  "/schema/field#parent", state.field);
    } else {
      state.field = m.nextId(archetype_property.schema,  "/schema/field#parent", state.field) || m.nextId(component.source,  "/schema/field#parent", state.field);
    }
  }

  static dragMove(m, x, y) {
    const user_input = m.accessComponent(m.endpoint, "/user_input");
    const target = m.getComponent(user_input.mouse_target);
    target.x = x - target.offset_x;
    target.y = y - target.offset_y;
  }

  static selectPrimary(m, h) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    if (h.component) state.component = h.component;
    if (h.field) state.field = h.field;
  }

  static selectFace(m, h) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    state.property = h.value;
  }
}
