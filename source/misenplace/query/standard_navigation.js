class StandardNavigationQuery {
  static build(m, h, r) {
    const c = {
      source: "/navigation",
      endpoint: m.endpoint,
      current: m.id(),
    };
    m.change(m.transaction, c);
    m.setProperty(m.transaction, m.endpoint, "/navigation", "endpoint", c.id, true);

    this.setCards(m, h, r);
    this.setFaces(m, h, r);
    this.setSecondary(m, h, r);
    this.setPrimary(m, h, r);
  }

  static setCards(m, h, r) {
    const data = m.firstChange(m.transaction, h.result, "/message/content", "message") || {};
    const c = {
      source: "/temp/card",
      entity: data.value,
    };
    m.change(m.transaction, c);
    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    m.setProperty(m.transaction, state.current, "/card", "current", c.id, true);
  }

  static setFaces(m, h, r) {
    const data = m.firstChange(m.transaction, r, "/message/content", "message") || {};

    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    const card = m.firstChange(m.transaction, state.current, "/card", "current");
    const faceIds = m.accessChangeIds(m.transaction, card.entity, "/entity/property", "entity");
    m.resetProperty(m.transaction, state.current, "/face/list", "current");
    for (const faceId of faceIds) {
      m.setProperty(m.transaction, state.current, "/face/list", "current", faceId);
    }
    if (data.value && m.firstChange(m.transaction, state.current, "/face", "current", data.value)) {
      m.setProperty(m.transaction, state.current, "/face", "current", data.value);
    } else {
      m.setProperty(m.transaction, state.current, "/face", "current", faceIds[0], true);
    }
  }

  static setSecondary(m, h, r) {
    const data = m.firstChange(m.transaction, r, "/message/content", "message") || {};

    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    const card = m.firstChange(m.transaction, state.current, "/card", "current");
    const face = m.firstChange(m.transaction, state.current, "/face", "current");
    const secondaryIds = m.accessChangeIds(m.transaction, card.entity, face.schema, face.key);
    m.resetProperty(m.transaction, state.current, "/secondary/list", "current");
    for (const secondaryId of secondaryIds) {
      m.setProperty(m.transaction, state.current, "/secondary/list", "current", secondaryId);
    }
    if (data.value && m.firstChange(m.transaction, state.current, "/secondary", "current", data.value)) {
      m.setProperty(m.transaction, state.current, "/secondary", "current", data.value, true);
    } else {
      m.setProperty(m.transaction, state.current, "/secondary", "current", secondaryIds[0], true);
    }
  }

  static setPrimary(m, h, r) {
    const data = m.firstChange(m.transaction, r, "/message/content", "message") || {};

    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    const face = m.firstChange(m.transaction, state.current, "/face", "current");
    const primaryIds = m.accessChangeIds(m.transaction, face.schema, "/schema/field", "parent");
    m.resetProperty(m.transaction, state.current, "/primary/list", "current");
    for (const primaryId of primaryIds) {
      m.setProperty(m.transaction, state.current, "/primary/list", "current", primaryId);
    }
    if (data.value && m.firstChange(m.transaction, state.current, "/primary", "current", data.value)) {
      m.setProperty(m.transaction, state.current, "/primary", "current", data.value);
    } else {
      m.setProperty(m.transaction, state.current, "/primary", "current", primaryIds[0], true);
    }
  }

  static enterDeck(m, h, r) {
    const data = m.firstChange(m.transaction, h.result, "/message/content", "message") || {};

    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    const card = m.firstChange(m.transaction, state.current, "/card", "current");
    const component = m.firstChange(m.transaction, state.current, "/secondary", "current");
    const field = m.firstChange(m.transaction, state.current, "/primary", "current");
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
      current: m.id(),
    };
    m.change(m.transaction, c);
    m.setProperty(m.transaction, m.endpoint, "/navigation", "endpoint", c.id);
    data.value = component[field.key];
  }

  static exitDeck(m, h, r) {
    const data = m.firstChange(m.transaction, h.result, "/message/content", "message") || {};

    const stateIds = m.accessChangeIds(m.transaction, m.endpoint, "/navigation", "endpoint");
    let state = m.accessChange(m.transaction, m.endpoint, "/navigation", "endpoint", stateIds[stateIds.length - 1]);
    const card_0 = m.firstChange(m.transaction, state.current, "/card", "current");
    if (stateIds < 2) {
      const card = m.firstChange(m.transaction, state.current, "/card", "current");
      data.value = card.entity;
      return;
    }
    m.removeProperty(m.transaction, m.endpoint, "/navigation", "endpoint", state.id);
    state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    const card = m.firstChange(m.transaction, state.current, "/card", "current");
    data.value = card.entity;
  }

  static incrementCard(m, h,  forward) {
    // const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    // let id = m.firstChange(m.transaction, state.current, "/card", "current").id;
    // if (forward) {
    //   id = m.nextId(state.current, "/card/list", "current", id);
    // } else {
    //   id = m.previousId(state.current, "/card/list", "current", id);
    // }
    // m.setProperty(m.transaction, state.current, "/card", "current", id, true);
  }

  static incrementFace(m, h,  forward) {
    const state = m.lastChange("", m.endpoint, "/navigation", "endpoint");
    let id = m.firstChange("", state.current, "/face", "current").id;
    if (forward) {
      id = m.incrementChange(m.transaction, state.current, "/face/list", "current", id);
    } else {
      id = m.decrementChange(m.transaction, state.current, "/face/list", "current", id);
    }
    m.setProperty(m.transaction, state.current, "/face", "current", id, true);
  }

  static incrementSecondary(m, h, forward) {
    const data = m.firstChange(m.transaction, h.result, "/message/content", "message") || {};
    const jump = (data.big) ? 5 : 1;

    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    let id = m.firstChange(m.transaction, state.current, "/secondary", "current").id;
    if (forward) {
      id = m.incrementChange(m.transaction, state.current, "/secondary/list", "current", id, jump);
    } else {
      id = m.decrementChange(m.transaction, state.current, "/secondary/list", "current", id, jump);
    }
    m.setProperty(m.transaction, state.current, "/secondary", "current", id, true);
  }

  static incrementPrimary(m, h,  forward) {
    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    let id = m.firstChange(m.transaction, state.current, "/primary", "current").id;
    if (forward) {
      id = m.incrementChange(m.transaction, state.current, "/primary/list", "current", id);
    } else {
      id = m.decrementChange(m.transaction, state.current, "/primary/list", "current", id);
    }
    m.setProperty(m.transaction, state.current, "/primary", "current", id, true);
  }

  static selectPrimary(m, h) {
    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    m.setProperty(m.transaction, state.current, "/secondary", "current", h.component, true);
    m.setProperty(m.transaction, state.current, "/primary", "current", h.field, true);
  }
}
