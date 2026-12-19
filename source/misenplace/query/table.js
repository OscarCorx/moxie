class TableQuery {
  static fullRender(m, h, r) {
    return this.getWorkspace(m, h, r);
  }

  static getWorkspace(m, h, result) {
    const state = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);

    const archetypeEntity = m.accessComponent(state.current, "/card", "current");
    const entityPresent = m.accessComponent(archetypeEntity.entity, "/present", "entity") || {};
    const archetypePresent = m.accessComponent(archetypeEntity.archetype, "/present" ,"entity") || {};
    const entityProperty = m.accessComponent(state.current, "/face", "current");
    const propertyIds = m.accessComponentIds(archetypeEntity.entity, "/entity/property", "entity")
    const schemaPresent = m.accessComponent(entityProperty.schema, "/present", "entity") || {};
    const component = m.accessComponent(state.current, "/secondary", "current");
    const field = m.accessComponent(state.current, "/primary", "current");
    const fieldPresent = m.accessComponent(field.field, "/present", "entity") || {};
    const componentIds = m.accessComponentIdWindow(archetypeEntity.entity, entityProperty.schema, entityProperty.key, component.id, 20);
    let fieldIds = m.accessComponentIds(entityProperty.schema, "/schema/field", "parent");
    if (fieldIds.length === 0) fieldIds = m.accessComponentIds(component.source, "/schema/field", "parent");
    const userInput = m.accessComponent(m.endpoint, "/user_input", "endpoint");
    const c = m.accessComponent_(component.source, "/schema/field", "parent", "/absolute/workspace");
    if (!c.active) return;

    m.setContent(result, {
      source: "/hud",
      component_count: Object.keys(m._components).length,
      entity_count: Object.keys(m._entities).length,
    });
    m.setContent(result, {
      element: "/hud",
      source: "/absolute",
      parent: "/app",
      content: "Workspace",
    });
    m.setContent(result, {
      element: "/hud/table",
      source: "/table",
      parent: "/hud/card",
      header: "/hud/h",
      body: "/hud/body",
      table: "/hud/table_body",
      fields: "/hud/table/fields",
    });
    m.setContent(result, {
      element: "/hud/h/entry_0",
      source: "/entry",
      parent: "/hud/gutter_group",
      label: archetypePresent.label,
      name: archetypePresent.name,
      icon: archetypePresent.icon,
      description: archetypePresent.description,
      height: "20vh",
      width: "20vw",
    });
    m.setContent(result, {
      element: "/hud/h/entry_2",
      source: "/entry",
      parent: "/hud/gutter_group",
      label: schemaPresent.label,
      name: schemaPresent.name,
      icon: schemaPresent.icon,
      description: schemaPresent.description,
      action: "/event/user_input/create_component",
      action_state: "active",
      action_text: (userInput.bind) ? "Q" : "New Component",
      height: "20vh",
      width: "20vw",
    });
    m.setContent(result, {
      element: "/hud/h/entry_3",
      source: "/entry",
      parent: "/hud/h",
      label: `[${entityProperty.id}]${fieldPresent.label}`,
      name: fieldPresent.name,
      icon: fieldPresent.icon,
      description: fieldPresent.description,
      height: "20vh",
      width: "50vw",
    });

    if (userInput.edit) {
      userInput.selection = "";
      m.setContent(result, {
        element: "/buffer",
        source: "/entry",
        parent: "/hud/h",
        label: "BUFFER",
        name: userInput.buffer,
      });
      let count = 0;
      for (const optionId of m.accessComponentIds(m.endpoint, "/selection/list", "endpoint")) {
        if (count > 5) break;
        count++;
        const option = m.accessComponent_(m.endpoint, "/selection/list", "endpoint", optionId);
        if (!option) continue;
        m.setContent(result, {
          element: option.id,
          source: "/render/select/button",
          parent: "/buffer",
          name: option.name,
          // focus: userInput.selection === option.entity,
        });
      }
    }
    for (const fieldId of fieldIds) {
      const schemaField = m.accessComponent_(entityProperty.schema, "/schema/field", "parent", fieldId);
      const field = m.accessComponent(schemaField.field, "/present", "entity") || {};
      m.setContent(result, {
        element: `/hud/table/field/${fieldId}`,
        source: "/table/field",
        parent: "/hud/table/fields",
        content: field.name || schemaField.key,
      });
    }
    for (const r in componentIds) {
      const _componentId = componentIds[r];
      const _component = m.accessComponent_(archetypeEntity.entity, entityProperty.schema, entityProperty.key, _componentId);
      m.setContent(result, {
        element: `/hud/table/row/${r}`,
        source: "/table/row",
        parent: "/hud/table_body",
        row: r,
      });
      for (const c in fieldIds) {
        const _fieldId = fieldIds[c];
        const _field = m.accessComponent_(entityProperty.schema, "/schema/field", "parent", _fieldId)
        let content = _component[_field.key]

        if (_field.kind === "/entity") {
          const present = m.accessComponent(content, "/present", "entity") || {};
          content = present.name || content;
        }
        m.setContent(result, {
          element: `/hud/table/row/${r}/${c}`,
          source: "/table/cell",
          parent: `/hud/table/row/${r}`,
          content: content,
          component: _component.id,
          field: _fieldId,
          focus: _componentId == component.id && _fieldId === field.id,
        });
      }
    }
  }
}
