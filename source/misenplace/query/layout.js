class Layout {
  static getWorkspace(m, h, r) {
    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    const component = m.firstChange(m.transaction, state.current, "/secondary", "current");
    switch (component.source) {
      case "/schema/field":
        SchemaFieldQuery.getWorkspace(m, h, r);
        break;
      case "/dashboard":
        DashboardQuery.getWorkspace(m, h, r);
        break;
      default:
        TableQuery.getWorkspace(m, h, r);
        break;
    }
  }
}
