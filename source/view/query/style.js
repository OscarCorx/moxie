class StyleQuery {
  static build(m, h) {
    const c = {
      source: "/style/state",
      theme: "/theme/dark_mode",
      space: "/layout/0",
      display: "/display/0",
    };
    m.setComponent(c);
    m.setReference(m.endpoint, "/style", "endpoint", c.id);
  }

  static compile(m, h) {
    const state = m.accessComponent(m.endpoint, "/style", "endpoint");
    const display = {};
    const prototype = m.accessComponent(state.display, "/archetype/entity", "entity");
    const properties = m.accessComponentIds(prototype.archetype, "/archetype/property", "archetype");
    for (const id of properties) {
      const p = m.getComponent(id);
      Object.assign(display, m.accessComponent(state.display, p.schema, "display"));
    }
    for (const styleId of [state.theme, state.space]) {
      const style = m.getEntity(styleId);
      const definitionIds = m.accessComponentIds(styleId, "/style/definition", "style");
      for (const definitionId of definitionIds) {
        const definition = m.getComponent(definitionId);
        const s = {};

        for (const [k, v] of Object.entries(definition)) {
          if (!display[v]) continue;
          s[k] = display[v];
        }
        console.log(definition.key);
        style[definition.key] = s;
      }
    }
    const token = m.getEntity(state.main_theme);
    console.log(token);
  }
}
