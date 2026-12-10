class NavigationQuery {
  static build(m, h) {
    const c = {
      source: "/navigation",
      endpoint: m.endpoint,
      current: "/current",
    };
    m.setComponent(c);
    m.setReference(m.endpoint, "/navigation", "endpoint", c.id);

    this.setCards(m, h);
    this.setFaces(m);
    this.setSecondary(m);
    this.setPrimary(m);
  }

  static setCards(m, h) {
    const run = m.accessComponent(h.run, "/procedure/run", "run");
    const archetypeEntity = m.accessComponent(run.entity, "/archetype/entity", "entity");

    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint");
    const cardIds = m.accessComponentIds(archetypeEntity.archetype, "/archetype/entity", "archetype");
    m.resetReference(state.current, "/card/list", "current");
    for (const cardId of cardIds) {
      m.setReference(state.current, "/card/list", "current", cardId);
    }
    m.setReference(state.current, "/card", "current", archetypeEntity.id, true);
  }

  static setFaces(m, id) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint");
    const card = m.accessComponent(state.current, "/card", "current");
    const faceIds = m.accessComponentIds(card.entity, "/entity/property", "entity");
    m.resetReference(state.current, "/face/list", "current");
    for (const faceId of faceIds) {
      m.setReference(state.current, "/face/list", "current", faceId);
    }
    if (id && m.accessComponent(id)) {
      m.setReference(state.current, "/face", "current", id);
    } else {
      m.setReference(state.current, "/face", "current", faceIds[0], true);
    }
  }

  static setSecondary(m, id) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint");
    const card = m.accessComponent(state.current, "/card", "current");
    const face = m.accessComponent(state.current, "/face", "current");
    const secondaryIds = m.accessComponentIds(card.entity, face.schema, face.key);
    m.resetReference(state.current, "/secondary/list", "current");
    for (const secondaryId of secondaryIds) {
      m.setReference(state.current, "/secondary/list", "current", secondaryId);
    }
    if (id && m.accessComponent(id)) {
      m.setReference(state.current, "/secondary", "current", id);
    } else {
      m.setReference(state.current, "/secondary", "current", secondaryIds[0], true);
    }
  }

  static setPrimary(m, id) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint");
    const face = m.accessComponent(state.current, "/face", "current");
    const primaryIds = m.accessComponentIds(face.schema, "/schema/field", "parent");
    m.resetReference(state.current, "/primary/list", "current");
    for (const primaryId of primaryIds) {
      m.setReference(state.current, "/primary/list", "current", primaryId);
    }
    if (id && m.accessComponent(id)) {
      m.setReference(state.current, "/primary", "current", id);
    } else {
      m.setReference(state.current, "/primary", "current", primaryIds[0], true);
    }
  }

  static enterDeck(m, h) {

  }

  static exitDeck(m, h) {

  }

  static incrementCard(m, forward) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint");
    let id = m.accessComponent(state.current, "/card", "current").id;
    if (forward) {
      id = m.nextId(state.current, "/card/list", "current", id);
    } else {
      id = m.previousId(state.current, "/card/list", "current", id);
    }
    m.setReference(state.current, "/card", "current", id, true);
  }

  static incrementFace(m, forward) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint");
    let id = m.accessComponent(state.current, "/face", "current").id;
    if (forward) {
      id = m.nextId(state.current, "/face/list", "current", id);
    } else {
      id = m.previousId(state.current, "/face/list", "current", id);
    }
    m.setReference(state.current, "/face", "current", id, true);
  }

  static incrementSecondary(m, forward) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint");
    let id = m.accessComponent(state.current, "/secondary", "current").id;
    if (forward) {
      id = m.nextId(state.current, "/secondary/list", "current", id);
    } else {
      id = m.previousId(state.current, "/secondary/list", "current", id);
    }
    m.setReference(state.current, "/secondary", "current", id, true);
  }

  static incrementPrimary(m, forward) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint");
    let id = m.accessComponent(state.current, "/primary", "current").id;
    if (forward) {
      id = m.nextId(state.current, "/primary/list", "current", id);
    } else {
      id = m.previousId(state.current, "/primary/list", "current", id);
    }
    m.setReference(state.current, "/primary", "current", id, true);
  }

  static selectPrimary(m, h) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint");
    m.setReference(state.current, "/secondary", "current", h.component, true);
    m.setReference(state.current, "/primary", "current", h.field, true);
  }
}
