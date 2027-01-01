class NavigationQuery {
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
    StandardNavigationQuery.setCards(m, h, r);
  }

  static setFaces(m, h, r) {
    StandardNavigationQuery.setFaces(m, h, r);
  }

  static setSecondary(m, h, r) {
    StandardNavigationQuery.setSecondary(m, h, r);
  }

  static setPrimary(m, h, r) {
    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    const face = m.firstChange(m.transaction, state.current, "/face", "current");
    if (face.schema === "/schema/field" && face.key === "schema") {
      SchemaFieldNavigation.setPrimary(m, h, r);
    } else {
      StandardNavigationQuery.setPrimary(m, h, r);
    }
  }

  static enterDeck(m, h, r) {
    StandardNavigationQuery.enterDeck(m, h, r);
  }

  static exitDeck(m, h, r) {
    StandardNavigationQuery.exitDeck(m, h, r);
  }

  static incrementCard(m, h, forward) {
    StandardNavigationQuery.incrementCard(m, h, forward);
  }

  static incrementFace(m, h, forward) {
    StandardNavigationQuery.incrementFace(m, h, forward);
  }

  static incrementSecondary(m, h, forward) {
    StandardNavigationQuery.incrementSecondary(m, h, forward);
  }

  static incrementPrimary(m, h, forward) {
    StandardNavigationQuery.incrementPrimary(m, h, forward);
  }

  static selectPrimary(m, h) {
    StandardNavigationQuery.selectPrimary(m, h);
  }
}
