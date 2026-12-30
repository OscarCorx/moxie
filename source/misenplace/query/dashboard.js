class DashboardQuery {
  static fullRender(m, h, r) {
    return this.getWorkspace(m, h, r);
  }

  static getWorkspace(m, h, result) {
    const state = m.firstChange(m.transaction, m.endpoint, "/navigation", "endpoint", true);

    const archetypeEntity = m.firstChange(m.transaction, state.current, "/card", "current");
    const entityPresent = m.firstChange(m.transaction, archetypeEntity.entity, "/present", "entity") || {};
    const archetypePresent = m.firstChange(m.transaction, archetypeEntity.archetype, "/present" ,"entity") || {};
    const entityProperty = m.firstChange(m.transaction, state.current, "/face", "current");
    const propertyIds = m.accessChangeIds(m.transaction, archetypeEntity.entity, "/entity/property", "entity")
    const schemaPresent = m.firstChange(m.transaction, entityProperty.schema, "/present", "entity") || {};
    const component = m.firstChange(m.transaction, state.current, "/secondary", "current");
    const field = m.firstChange(m.transaction, state.current, "/primary", "current");
    const fieldPresent = m.firstChange(m.transaction, field.field, "/present", "entity") || {};
    const componentIds = m.accessChangeIdWindow(m.transaction, archetypeEntity.entity, entityProperty.schema, entityProperty.key, component.id, 20);
    let fieldIds = m.accessChangeIds(m.transaction, entityProperty.schema, "/schema/field", "parent");
    if (fieldIds.length === 0) fieldIds = m.accessChangeIds(m.transaction, component.source, "/schema/field", "parent");
    const userInput = m.firstChange(m.transaction, m.endpoint, "/user_input", "endpoint");
    // const c = m.getComponent("/absolute/workspace");
    // if (!c.active) return;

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
      element: "/hud/board",
      source: "/board",
      parent: "/hud/card",
      header: "/hud/h",
      body: "/hud/body",
      grid: "/hud/grid",
    });
    m.setContent(result, {
      element: "/hud/board/tile/0",
      source: "/board/tile",
      parent: "/hud/grid",
    });
    m.setContent(result, {
      element: "/hud/h/entry_9",
      source: "/entry",
      parent: "/hud/board/tile/0",
      label: "label",
      name: "name",
      icon: "icon",
      description: "description",
      height: "20vh",
      width: "20vw",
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
      for (const optionId of m.accessChangeIds(m.transaction, m.endpoint, "/selection/list", "endpoint")) {
        if (count > 5) break;
        count++;
        const option = m.firstChange(m.transaction, m.endpoint, "/selection/list", "endpoint", optionId);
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
      const schemaField = m.firstChange(m.transaction, entityProperty.schema, "/present", "entity", fieldId);
      const field = m.firstChange(m.transaction, schemaField.field, "/present", "entity") || {};
    }
    for (const r in componentIds) {
      const _componentId = componentIds[r];
      const _component = m.firstChange(m.transaction, archetypeEntity.entity, entityProperty.schema, entityProperty.key, _componentId);

      for (const c in fieldIds) {
        const _fieldId = fieldIds[c];
        const _field = m.firstChange(m.transaction, entityProperty.schema, "/schema/field", "parent", _fieldId)
        let content = _component[_field.key]

        if (_field.kind === "/entity") {
          const present = m.firstChange(m.transaction, content, "/present", "entity") || {};
          content = present.name || content;
        }

      }
    }
  }
}
