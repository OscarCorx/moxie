class Layout {
  static getWorkspace(m, h, r) {
    const state = m.accessComponent(m.endpoint, "/render", "endpoint");
    switch (state.layout) {
      case "/table":
        TableQuery.getWorkspace(m, h, r);
        break;
      case "/dashboard":
        DashboardQuery.getWorkspace(m, h, r);
        break;
    }
  }
}
