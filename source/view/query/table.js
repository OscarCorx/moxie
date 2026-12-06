class TableQuery {
  static fullRender(model, header) {
    const contents = [
      {
        id: model.ID(),
        source: "/hud"
      }
    ];
    this.getWorkspace(model, header, contents);
    return contents;
  }

  static getAbsolute(model, element_id) {
    const c = model.getComponent(element_id);
    return {
      id: model.ID(), element: c.id,
      source: "/move/absolute",
      x: c.x,
      y: c.y,
    };
  }

  static getAlternate(model) {

  }
  /* ACTUAL WORK PRODUCT */
  static getWorkspace(model, header, contents) {
    const state = model.accessComponent(model.endpoint, "/navigation");
    const archetype_entity = model.getComponent(state.entity);
    const entity_present = model.accessComponent(archetype_entity.entity, "/present#entity") || {};
    const archetype_present = model.accessComponent(archetype_entity.archetype, "/present#entity") || {};
    const archetype_property = model.getComponent(state.property);
    const property_ids = model.accessComponentIds(archetype_property.archetype, "/archetype/property#archetype")
    const schema_present = model.accessComponent(archetype_property.schema, "/present#entity") || {};
    const component = model.getComponent(state.component);
    const field = model.getComponent(state.field);
    const field_present = model.accessComponent(field.field, "/present#entity") || {};
    const component_ids = model.accessComponentIds(archetype_entity.entity, archetype_property.property);
    let field_ids = model.accessComponentIds(archetype_property.schema, "/schema/field#parent");
    if (field_ids.length === 0) field_ids = model.accessComponentIds(component.source, "/schema/field#parent");
    const user_input = model.accessComponent(model.endpoint, "/user_input");
    const c = model.getComponent("/absolute/workspace");
    if (!c.active) return;


    contents.push(
      {
        id: model.ID(), element: "/hud",
        source: "/absolute",
        parent: "/app",
        content: "Workspace",
      },
      {
        id: model.ID(), element: "/hud/table",
        source: "/table",
        parent: "/hud/card",
        header: "/hud/header",
        body: "/hud/body",
        table: "/hud/table_body",
        fields: "/hud/table/fields",
      },
      {
        id: model.ID(), element: "/hud/header/entry_0",
        source: "/entry",
        parent: "/hud/gutter_group",
        label: archetype_present.label,
        name: archetype_present.name,
        icon: archetype_present.icon,
        description: archetype_present.description,
        height: "20vh",
        width: "20vw",
      },
      {
        id: model.ID(), element: "/hud/header/entry_2",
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
      },
      {
        id: model.ID(), element: "/hud/header/entry_3",
        source: "/entry",
        parent: "/hud/header",
        label: field_present.label,
        name: field_present.name,
        icon: field_present.icon,
        description: field_present.description,
        height: "20vh",
        width: "50vw",
      },
    );
    if (field.archetype && user_input.edit) {
      user_input.selection = "";
      for (const archetypeEntityId of model.accessComponentIds(field.archetype, "/archetype/entity#archetype")) {
        const archetypeEntity = model.getComponent(archetypeEntityId);
        const option = model.accessComponent(archetypeEntity.entity, "/present")
        if (!option.title.toLowerCase().includes(user_input.buffer)) continue;
        if (!user_input.selection && user_input.buffer) user_input.selection = option.entity;
        contents.push(
          {
            id: model.ID(), element: option.id,
            source: "/entry",
            parent: "/hud/header/entry_3",
            title: option.title,
            focus: user_input.selection === option.entity,
          }
        )
      }
    }
    for (const field_id of field_ids) {
      const schema_field = model.getComponent(field_id);
      const field = model.accessComponent(schema_field.field, "/present#entity") || {};
      contents.push({
        id: model.ID(), element: `/hud/table/field/${field_id}`,
        source: "/table/field",
        parent: "/hud/table/fields",
        content: field.name || schema_field.key,
      });
    }
    for (const r in component_ids) {
      const component_id = component_ids[r];
      const component = model.getComponent(component_id);
      contents.push({
        id: model.ID(), element: `/hud/table/row/${r}`,
        source: "/table/row",
        parent: "/hud/table_body",
        row: r,
      });

      for (const c in field_ids) {
        const field_id = field_ids[c];
        const field = model.getComponent(field_id)
        let content = component[field.key]

        if (field.kind === "/entity") {
          const present = model.accessComponent(content, "/present#entity") || {};
          content = present.name || content;
        }
        contents.push({
          id: model.ID(), element: `/hud/table/row/${r}/${c}`,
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
