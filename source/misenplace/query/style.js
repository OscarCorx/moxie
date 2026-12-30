class StyleQuery {
  static build(m, h) {
    const c = {
      source: "/style/state",
      theme: "/theme/dark_mode",
      space: "/layout/0",
      display: "/display/0",
    };
    m.change(m.transaction, c);
    m.setProperty(m.transaction, m.endpoint, "/style", "endpoint", c.id);
  }

  static compile(m, h) {
    const state = m.firstChange(m.transaction, m.endpoint, "/style", "endpoint");
    const display = {};
    const properties = m.accessChangeIds(m.transaction, state.display, "/entity/property", "entity");
    for (const id of properties) {
      const p = m.accessChange(m.transaction, state.display, "/entity/property", "entity", id);
      Object.assign(display, m.firstChange(m.transaction, state.display, p.schema, "display"));
    }
    for (const styleId of [state.theme, state.space]) {
      const style = m.getEntity(styleId);
      const definitionIds = m.accessChangeIds(m.transaction, styleId, "/style/definition", "style");
      for (const definitionId of definitionIds) {
        const definition = m.accessChange(m.transaction, styleId, "/style/definition", "style", definitionId);
        const s = {};

        for (const [k, v] of Object.entries(definition)) {
          if (!display[v]) continue;
          s[k] = display[v];
        }
        style[definition.key] = s;
      }
    }
  }
}
