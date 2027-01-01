class SchemaFieldQuery {
  static fullRender(m, h, r) {
    return this.getWorkspace(m, h, r);
  }

  static getWorkspace(m, h, r) {
    const state = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");

    const archetypeEntity = m.firstChange(m.transaction, state.current, "/card", "current");
    const entityPresent = m.firstChange(m.transaction, archetypeEntity.entity, "/present", "entity") || {};
    const schemaField = m.firstChange(m.transaction, state.current, "/secondary", "current");
    const schemaPresent = m.firstChange(m.transaction, schemaField.parent, "/present", "entity");
    const fieldPresent = m.firstChange(m.transaction, schemaField.field, "/present", "entity");
    let schemaFieldIds = m.accessChangeIds(m.transaction, schemaField.source, "/present", "entity");
    let primary = m.firstChange(m.transaction, state.current, "/primary", "current");

    m.setContent(r, {
      source: "/hud",
      component_count: Object.keys(m._components[m.transaction]).length,
      entity_count: Object.keys(m._entities[m.transaction]).length,
    });
    m.setContent(r, {
      element: "/hud/h/entry_2",
      source: "/entry",
      parent: "/hud/gutter_group",
      label: entityPresent.label,
      name: entityPresent.name,
      icon: entityPresent.icon,
      description: entityPresent.description,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
    });
    m.setContent(r, {
      element: "/hud/h/entry_3",
      source: "/entry",
      parent: "/hud/gutter_group",
      label: schemaPresent.label,
      name: schemaPresent.name,
      icon: schemaPresent.icon,
      description: schemaPresent.description,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
    });
    m.setContent(r, {
      element: "/hud/h/entry_3",
      source: "/entry",
      parent: "/hud/gutter_group",
      label: schemaPresent.label,
      name: schemaPresent.name,
      icon: schemaPresent.icon,
      description: schemaPresent.description,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
    });
    m.setContent(r, {
      element: "/hud/h/grid",
      source: "/board",
      parent: "/hud/card",
      grid: "/grid",
      header: "/board/header",
    });
    const parent = m.accessChange(m.transaction, "/field_parent", "/present", "parent", ID.P_SCHEMA_FIELD_PARENT);
    const kind = m.accessChange(m.transaction, "/field_kind", "/present", "parent", ID.P_SCHEMA_FIELD_KIND);
    const key = m.accessChange(m.transaction, "/field_key", "/present", "parent", ID.P_SCHEMA_FIELD_KEY);
    const entity = m.accessChange(m.transaction, "/field_parent", "/present", "parent", ID.SC_PRESENT_ENTITY);
    m.setContent(r, {
      element: "/hud/h/parent",
      source: "/board/tile",
      parent: "/grid",
      row: "/hud/grid/schema_field",
      label: parent.label,
      name: parent.name,
      icon: parent.icon,
      description: schemaField.parent,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
      focus: primary.field === parent.entity,
    });
    m.setContent(r, {
      element: "/hud/h/key",
      source: "/board/tile",
      parent: "/grid",
      row: "/hud/grid/schema_field",
      label: key.label,
      name: key.name,
      icon: key.icon,
      description: schemaField.key,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
      focus: primary.field === key.entity,
    });
    m.setContent(r, {
      element: "/hud/h/kind",
      source: "/board/tile",
      parent: "/grid",
      row: "/hud/grid/schema_field",
      label: kind.label,
      name: kind.name,
      icon: kind.icon,
      description: schemaField.kind,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
      focus: primary.field === kind.entity,
    });
    m.setContent(r, {
      element: "/hud/h/entity",
      source: "/board/tile",
      parent: "/grid",
      row: "/hud/grid/schema_field",
      label: entity.label,
      name: entity.name,
      icon: entity.icon,
      description: fieldPresent.entity,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
    });
    const label = m.accessChange(m.transaction, "/field_kind", "/present", "parent", ID.SC_PRESENT_LABEL);
    const name = m.accessChange(m.transaction, "/field_key", "/present", "parent", ID.SC_PRESENT_NAME);
    const icon = m.accessChange(m.transaction, "/field_field", "/present", "parent", ID.SC_PRESENT_ICON);
    const description = m.accessChange(m.transaction, "/field_field", "/present", "parent", ID.SC_PRESENT_DESCRIPTION);
    m.setContent(r, {
      element: "/hud/h/label",
      source: "/board/tile",
      parent: "/grid",
      row: "/hud/grid/field_present",
      label: label.label,
      name: label.name,
      icon: label.icon,
      description: fieldPresent.label,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
    });
    m.setContent(r, {
      element: "/hud/h/name",
      source: "/board/tile",
      parent: "/grid",
      row: "/hud/grid/field_present",
      label: name.label,
      name: name.name,
      icon: name.icon,
      description: fieldPresent.name,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
    });
    m.setContent(r, {
      element: "/hud/h/icon",
      source: "/board/tile",
      parent: "/grid",
      row: "/hud/grid/field_present",
      label: icon.label,
      name: icon.name,
      icon: icon.icon,
      description: fieldPresent.icon,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
    });
    m.setContent(r, {
      element: "/hud/h/description",
      source: "/board/tile",
      parent: "/grid",
      row: "/hud/grid/field_present_description",
      label: description.label,
      name: description.name,
      icon: description.icon,
      description: fieldPresent.description,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
    });
  }
}
