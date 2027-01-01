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
      element: "/board",
      source: "/board",
      parent: "/hud/card",
      header: "/board/header",
    });
    const parent = m.accessChange(m.transaction, "/field_parent", "/present", "parent", ID.P_SCHEMA_FIELD_PARENT);
    const kind = m.accessChange(m.transaction, "/field_kind", "/present", "parent", ID.P_SCHEMA_FIELD_KIND);
    const key = m.accessChange(m.transaction, "/field_key", "/present", "parent", ID.P_SCHEMA_FIELD_KEY);
    const entity = m.accessChange(m.transaction, "/field_parent", "/present", "parent", ID.SC_PRESENT_ENTITY);
    const label = m.accessChange(m.transaction, "/field_kind", "/present", "parent", ID.SC_PRESENT_LABEL);
    const name = m.accessChange(m.transaction, "/field_key", "/present", "parent", ID.SC_PRESENT_NAME);
    const icon = m.accessChange(m.transaction, "/field_field", "/present", "parent", ID.SC_PRESENT_ICON);
    const description = m.accessChange(m.transaction, "/field_field", "/present", "parent", ID.SC_PRESENT_DESCRIPTION);
    m.setContent(r, {
      element: "/board/field_entity",
      source: "/entry",
      parent: "/board",
      row: "/board/header",
      label: entity.label,
      name: entity.name,
      icon: entity.icon,
      description: fieldPresent.entity,
      height: "20vh",
      width: "20vw",
    });
    m.setContent(r, {
      element: "/board/parent",
      source: "/board/tile",
      parent: "/board",
      row: "/board/0",
      label: parent.label,
      name: parent.name,
      icon: parent.icon,
      description: schemaField.parent,
      height: "20vh",
      width: "20vw",
      focus: primary.id === parent.id,
    });
    m.setContent(r, {
      element: "/board/key",
      source: "/board/tile",
      parent: "/board",
      row: "/board/0",
      label: key.label,
      name: key.name,
      icon: key.icon,
      description: schemaField.key,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
      focus: primary.id === key.id,
    });
    m.setContent(r, {
      element: "/board/kind",
      source: "/board/tile",
      parent: "/board",
      row: "/board/0",
      label: kind.label,
      name: kind.name,
      icon: kind.icon,
      description: schemaField.kind,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
      focus: primary.id === kind.id,
    });
    m.setContent(r, {
      element: "/board/label",
      source: "/board/tile",
      parent: "/board",
      row: "/board/1",
      label: label.label,
      name: label.name,
      icon: label.icon,
      description: fieldPresent.label,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
      focus: primary.id === label.id,
    });
    m.setContent(r, {
      element: "/board/name",
      source: "/board/tile",
      parent: "/board",
      row: "/board/1",
      label: name.label,
      name: name.name,
      icon: name.icon,
      description: fieldPresent.name,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
      focus: primary.id === name.id,
    });
    m.setContent(r, {
      element: "/board/icon",
      source: "/board/tile",
      parent: "/board",
      row: "/board/1",
      label: icon.label,
      name: icon.name,
      icon: icon.icon,
      description: fieldPresent.icon,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
      focus: primary.id === icon.id,
    });
    m.setContent(r, {
      element: "/board/description",
      source: "/board/tile",
      parent: "/board",
      row: "/board/2",
      label: description.label,
      name: description.name,
      icon: description.icon,
      description: fieldPresent.description,
      action: "/event/user_input/create_component",
      height: "20vh",
      width: "20vw",
      focus: primary.id === description.id,
    });
  }
}
