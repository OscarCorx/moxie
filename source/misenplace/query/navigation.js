class NavigationQuery {
  static build(m, h, r) {
    const c = {
      source: "/navigation",
      endpoint: m.endpoint,
      current: m.ID(),
    };
    m.compose(c);
    m.setReference(m.endpoint, "/navigation", "endpoint", c.id, true);

    this.setCards(m, h, r);
    this.setFaces(m, h, r);
    this.setSecondary(m, h, r);
    this.setPrimary(m, h, r);
  }

  static setCards(m, h, r) {
    const data = m.accessComponent(h.result, "/message/content", "message") || {};
    const c = {
      source: "/temp/card",
      entity: data.value,
    };
    m.compose(c);
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    m.setReference(state.current, "/card", "current", c.id, true);
  }

  static setFaces(m, h, r) {
    const data = m.accessComponent(r, "/message/content", "message") || {};

    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    const card = m.accessComponent(state.current, "/card", "current");
    const faceIds = m.accessComponentIds(card.entity, "/entity/property", "entity");
    m.resetReference(state.current, "/face/list", "current");
    for (const faceId of faceIds) {
      m.setReference(state.current, "/face/list", "current", faceId);
    }
    if (data.value && m.accessComponent_(state.current, "/face", "current", data.value)) {
      m.setReference(state.current, "/face", "current", data.value);
    } else {
      m.setReference(state.current, "/face", "current", faceIds[0], true);
    }
  }

  static setSecondary(m, h, r) {
    const data = m.accessComponent(r, "/message/content", "message") || {};

    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    const card = m.accessComponent(state.current, "/card", "current");
    const face = m.accessComponent(state.current, "/face", "current");
    const secondaryIds = m.accessComponentIds(card.entity, face.schema, face.key);
    m.resetReference(state.current, "/secondary/list", "current");
    for (const secondaryId of secondaryIds) {
      m.setReference(state.current, "/secondary/list", "current", secondaryId);
    }
    if (data.value && m.accessComponent_(state.current, "/secondary", "current", data.value)) {
      m.setReference(state.current, "/secondary", "current", data.value, true);
    } else {
      m.setReference(state.current, "/secondary", "current", secondaryIds[0], true);
    }
  }

  static setPrimary(m, h, r) {
    const data = m.accessComponent(r, "/message/content", "message") || {};

    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    const face = m.accessComponent(state.current, "/face", "current");
    const primaryIds = m.accessComponentIds(face.schema, "/schema/field", "parent");
    m.resetReference(state.current, "/primary/list", "current");
    for (const primaryId of primaryIds) {
      m.setReference(state.current, "/primary/list", "current", primaryId);
    }
    if (data.value && m.accessComponent_(state.current, "/primary", "current", data.value)) {
      m.setReference(state.current, "/primary", "current", data.value);
    } else {
      m.setReference(state.current, "/primary", "current", primaryIds[0], true);
    }
  }

  static enterDeck(m, h, r) {
    const data = m.accessComponent(h.result, "/message/content", "message") || {};

    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    const card = m.accessComponent(state.current, "/card", "current");
    const component = m.accessComponent(state.current, "/secondary", "current");
    const field = m.accessComponent(state.current, "/primary", "current");
    if (field.kind !== "/entity") {
      data.value = card.entity;
      return;
    }
    if (component[field.key] === card.entity) {
      data.value = card.entity;
      return;
    }
    const c = {
      source: "/navigation",
      endpoint: m.endpoint,
      current: m.ID(),
    };
    m.compose(c);
    m.setReference(m.endpoint, "/navigation", "endpoint", c.id);
    data.value = component[field.key];
  }

  static exitDeck(m, h, r) {
    const data = m.accessComponent(h.result, "/message/content", "message") || {};

    const stateIds = m.accessComponentIds(m.endpoint, "/navigation", "endpoint");
    let state = m.accessComponent_(m.endpoint, "/navigation", "endpoint", stateIds[stateIds.length - 1]);
    if (stateIds < 2) {
      const card = m.accessComponent(state.current, "/card", "current");
      data.value = card.entity;
      return;
    }
    m.removeReference(m.endpoint, "/navigation", "endpoint", state.id);
    state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    const card = m.accessComponent(state.current, "/card", "current");
    data.value = card.entity;
  }

  static incrementCard(m, forward) {
    // const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    // let id = m.accessComponent(state.current, "/card", "current").id;
    // if (forward) {
    //   id = m.nextId(state.current, "/card/list", "current", id);
    // } else {
    //   id = m.previousId(state.current, "/card/list", "current", id);
    // }
    // m.setReference(state.current, "/card", "current", id, true);
  }

  static incrementFace(m, forward) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    let id = m.accessComponent(state.current, "/face", "current").id;
    if (forward) {
      id = m.nextId(state.current, "/face/list", "current", id);
    } else {
      id = m.previousId(state.current, "/face/list", "current", id);
    }
    m.setReference(state.current, "/face", "current", id, true);
  }

  static incrementSecondary(m, h, forward) {
    const data = m.accessComponent(h.result, "/message/content", "message") || {};
    const jump = (data.big) ? 5 : 1;

    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    let id = m.accessComponent(state.current, "/secondary", "current").id;
    if (forward) {
      id = m.nextId(state.current, "/secondary/list", "current", id, jump);
    } else {
      id = m.previousId(state.current, "/secondary/list", "current", id, jump);
    }
    m.setReference(state.current, "/secondary", "current", id, true);
  }

  static incrementPrimary(m, forward) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    let id = m.accessComponent(state.current, "/primary", "current").id;
    if (forward) {
      id = m.nextId(state.current, "/primary/list", "current", id);
    } else {
      id = m.previousId(state.current, "/primary/list", "current", id);
    }
    m.setReference(state.current, "/primary", "current", id, true);
  }

  static selectPrimary(m, h) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    m.setReference(state.current, "/secondary", "current", h.component, true);
    m.setReference(state.current, "/primary", "current", h.field, true);
  }
}
