class TableQuery {
  static fullRender(m, h, r) {
    return this.getWorkspace(m, h, r);
  }

  static getWorkspace(m, h, result) {
    const state = m.accessComponent(m.endpoint, "/navigation");
    const archetype_entity = m.getComponent(state.entity);
    const entity_present = m.accessComponent(archetype_entity.entity, "/present#entity") || {};
    const archetype_present = m.accessComponent(archetype_entity.archetype, "/present#entity") || {};
    const archetype_property = m.getComponent(state.property);
    const property_ids = m.accessComponentIds(archetype_property.archetype, "/archetype/property#archetype")
    const schema_present = m.accessComponent(archetype_property.schema, "/present#entity") || {};
    const component = m.getComponent(state.component);
    const field = m.getComponent(state.field);
    const field_present = m.accessComponent(field.field, "/present#entity") || {};
    const component_ids = m.accessComponentIds(archetype_entity.entity, archetype_property.property);
    let field_ids = m.accessComponentIds(archetype_property.schema, "/schema/field#parent");
    if (field_ids.length === 0) field_ids = m.accessComponentIds(component.source, "/schema/field#parent");
    const user_input = m.accessComponent(m.endpoint, "/user_input");
    const c = m.getComponent("/absolute/workspace");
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
      label: archetype_present.label,
      name: archetype_present.name,
      icon: archetype_present.icon,
      description: archetype_present.description,
      height: "20vh",
      width: "20vw",
    });
    m.setContent(result, {
      element: "/hud/h/entry_2",
      source: "/entry",
      parent: "/hud/gutter_group",
      label: schema_present.label,
      name: schema_present.name,
      icon: schema_present.icon,
      description: schema_present.description,
      action: "/event/user_input/create_component",
      action_state: "active",
      action_text: (user_input.bind) ? "Q" : "New Component",
      height: "20vh",
      width: "20vw",
    });
    m.setContent(result, {
      element: "/hud/h/entry_3",
      source: "/entry",
      parent: "/hud/h",
      label: field_present.label,
      name: field_present.name,
      icon: field_present.icon,
      description: field_present.description,
      height: "20vh",
      width: "50vw",
    });

    if (field.archetype && user_input.edit) {
      user_input.selection = "";
      m.setContent(result, {
        element: "/buffer",
        source: "/entry",
        parent: "/hud/h",
        label: "BUFFER",
        name: user_input.buffer,
      });
      for (const archetypeEntityId of m.accessComponentIds(field.archetype, "/archetype/entity#archetype")) {
        const archetypeEntity = m.getComponent(archetypeEntityId);
        const option = m.accessComponent(archetypeEntity.entity, "/present#entity")
        if (!option.label.includes(user_input.buffer)) continue;
        if (!user_input.selection && user_input.buffer === option.label) user_input.selection = option.entity;
        m.setContent(result, {
          element: option.id,
          source: "/entry",
          parent: "/buffer",
          name: option.name,
          focus: user_input.selection === option.entity,
        });
      }
    }
    for (const field_id of field_ids) {
      const schema_field = m.getComponent(field_id);
      const field = m.accessComponent(schema_field.field, "/present#entity") || {};
      m.setContent(result, {
        element: `/hud/table/field/${field_id}`,
        source: "/table/field",
        parent: "/hud/table/fields",
        content: field.name || schema_field.key,
      });
    }
    for (const r in component_ids) {
      const component_id = component_ids[r];
      const component = m.getComponent(component_id);
      m.setContent(result, {
        element: `/hud/table/row/${r}`,
        source: "/table/row",
        parent: "/hud/table_body",
        row: r,
      });
      for (const c in field_ids) {
        const field_id = field_ids[c];
        const field = m.getComponent(field_id)
        let content = component[field.key]

        if (field.kind === "/entity") {
          const present = m.accessComponent(content, "/present#entity") || {};
          content = present.name || content;
        }
        m.setContent(result, {
          element: `/hud/table/row/${r}/${c}`,
          source: "/table/cell",
          parent: `/hud/table/row/${r}`,
          content: content,
          component: component.id,
          field: field_id,
          focus: component_id == state.component && field_id === state.field,
        });
      }
    }
  }
}
