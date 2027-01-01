class Layout {
  static getWorkspace(m, h, r) {
    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    const face = m.firstChange(m.transaction, state.current, "/face", "current");
    if (face.schema === "/schema/field" && face.key === "schema") {
      SchemaFieldQuery.getWorkspace(m, h, r);
    } else {
      TableQuery.getWorkspace(m, h, r);
    }
  }
}
