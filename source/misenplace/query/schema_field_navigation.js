class SchemaFieldNavigation {

  static setPrimary(m, h, r) {
    console.log("SchemaFieldNavigation", "setPrimary");
    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    m.resetProperty(m.transaction, state.current, "/primary/list", "current");
    m.setProperty(m.transaction, state.current, "/primary/list", "current", ID.P_SCHEMA_FIELD_PARENT);
    m.setProperty(m.transaction, state.current, "/primary/list", "current", ID.P_SCHEMA_FIELD_KEY);
    m.setProperty(m.transaction, state.current, "/primary/list", "current", ID.P_SCHEMA_FIELD_KIND);
    m.setProperty(m.transaction, state.current, "/primary/list", "current", ID.SC_PRESENT_LABEL);
    m.setProperty(m.transaction, state.current, "/primary/list", "current", ID.SC_PRESENT_NAME);
    m.setProperty(m.transaction, state.current, "/primary/list", "current", ID.SC_PRESENT_ICON);
    m.setProperty(m.transaction, state.current, "/primary/list", "current", ID.SC_PRESENT_DESCRIPTION);

    m.setProperty(m.transaction, state.current, "/primary", "current", ID.P_SCHEMA_FIELD_PARENT, true);

  }
}
