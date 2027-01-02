class Layout {
  static getBuffer(m, h, r) {
    const userInput = m.firstChange(m.transaction, m.endpoint, "/user_input", "endpoint");
    if (userInput.edit) {
      userInput.selection = "";
      m.setContent(r, {
        element: "/buffer",
        source: "/buffer/entry",
        parent: "/hud/header",
        label: "BUFFER",
        name: userInput.buffer,
      });
      let count = 0;
      for (const optionId of m.accessChangeIds(m.transaction, m.endpoint, "/selection/list", "endpoint")) {
        if (count > 5) break;
        count++;
        const option = m.accessChange(m.transaction, m.endpoint, "/selection/list", "endpoint", optionId);
        if (!option) continue;
        m.setContent(r, {
          element: option.id,
          source: "/render/select/button",
          parent: "/buffer",
          name: option.name,
        });
      }
    }
  }
  static getWorkspace(m, h, r) {
    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    const face = m.firstChange(m.transaction, state.current, "/face", "current");
    if (face.schema === "/schema/field" && face.key === "schema") {
      SchemaFieldQuery.getWorkspace(m, h, r);
      this.getBuffer(m, h, r)
    } else {
      TableQuery.getWorkspace(m, h, r);
      this.getBuffer(m, h, r)
    }
  }
}
