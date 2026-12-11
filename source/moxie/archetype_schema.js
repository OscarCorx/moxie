/* SCHEMA - FIELD */
COMPONENTS.push(
  // {
  //   source: S.SCHEMA_FIELD,
  //   parent: F.SCHEMA_FIELD,
  //   kind: "/entity",
  //   key: "parent",
  // },
  {
    source: S.SCHEMA_FIELD,
    parent: S.SCHEMA_FIELD,
    kind: "/string",
    key: "kind",
    field: "/field_kind",
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.SCHEMA_FIELD,
    kind: "/string",
    key: "key",
    field: "/field_key",
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.SCHEMA_FIELD,
    kind: "/entity",
    key: "field",
    field: "/field_field",
  },
);
/* PRESENT */
COMPONENTS.push(
  {
    source: S.SCHEMA_FIELD,
    parent: S.PRESENT,
    kind: "/entity",
    key: "entity",
    field: F.ENTITY,
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.PRESENT,
    kind: "/string",
    key: "label",
    field: F.LABEL,
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.PRESENT,
    kind: "/sting",
    key: "name",
    field: F.NAME,
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.PRESENT,
    kind: "/sting",
    key: "icon",
    field: F.ICON,
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.PRESENT,
    kind: "/sting",
    key: "description",
    field: F.DESCRIPTION,
  },
);
/* COMLPETE PRESENT */
COMPONENTS.push(
  {
    source: S.PRESENT,
    entity: "/field_parent",
    name: "Parent 0",
    label: "field_parent",
    description: "The description for the presentation.",
    icon: "[FP]",
  },
  {
    source: S.PRESENT,
    entity: "/field_key",
    name: "Key 1",
    label: "field_key",
    description: "The description for the presentation.",
    icon: "[FK]",
  },
  {
    source: S.PRESENT,
    entity: "/field_kind",
    name: "Kind 2",
    label: "field_kind",
    description: "The description for the presentation.",
    icon: "[FK]",
  },
  {
    source: S.PRESENT,
    entity: "/field_field",
    name: "Field 3",
    label: "field_field",
    description: "The description for the presentation.",
    icon: "[FF]",
  },
  {
    source: S.PRESENT,
    entity: S.SCHEMA_FIELD,
    name: "Schema Field",
    label: "schema_field",
    description: "A component for the constituent fields of a schema.",
    icon: "[SF]"
  },
  {
    source: S.PRESENT,
    entity: S.PRESENT,
    name: "Presentation",
    label: "present",
    description: "The data used to present the entity.",
    icon: "[P]"
  },
  {
    source: S.PRESENT,
    entity: F.ENTITY,
    name: "Present Entity",
    label: "present_entity",
    description: "The entity linked to the presentation.",
    icon: "[PE]"
  },
  {
    source: S.PRESENT,
    entity: F.LABEL,
    name: "Present Label",
    label: "present_label",
    description: "The label for the presentation.",
    icon: "[PL]"
  },
  {
    source: S.PRESENT,
    entity: F.NAME,
    name: "Present Name",
    label: "present_name",
    description: "The name for the presentation.",
    icon: "[PN]"
  },
  {
    source: S.PRESENT,
    entity: F.ICON,
    name: "Present Icon",
    label: "present_icon",
    description: "The icon for the presentation.",
    icon: "[PI]"
  },
  {
    source: S.PRESENT,
    entity: F.DESCRIPTION,
    name: "Present Description",
    label: "present_description",
    description: "The description for the presentation.",
    icon: "[PD]",
  },
);
/* ARCHETYPE - INITIAL */
COMPONENTS.push(
  {
    source: S.PRESENT,
    entity: E.ARCHETYPE,
    name: "Initial Archetype",
    label: "initial_archetype",
    description: "The prime archetype.",
    icon: "[A]",
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.ARCHETYPE_ENTITY,
    kind: "/entity",
    key: "entity",
    field: "/archetype/entity#entity",
    archetype: E.ARCHETYPE,
  },
  {
    source: S.PRESENT,
    entity: "/archetype/entity#entity",
    name: "Archetype Entity: Entity",
    label: "archetype_entity_entity",
    description: "The entity of the association.",
    icon: "[AE]"
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.ARCHETYPE_ENTITY,
    kind: "/entity",
    key: "archetype",
    field: "/archetype/entity#archetype",
  },
  {
    source: S.PRESENT,
    entity: S.ARCHETYPE_ENTITY,
    name: "Archetype Entity",
    label: "archetype_entity",
    description: "The component for the constituent entities of an archetype.",
    icon: "[AE]",
  },
  {
    source: S.PRESENT,
    entity: "/archetype/entity#archetype",
    name: "Archetype Entity: Archetype",
    label: "archetype_entity_archetype",
    description: "The archetype of the association.",
    icon: "[AE]",
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.ARCHETYPE_PROPERTY,
    kind: "/entity",
    key: "archetype",
    field: "/archetype/property#archetype",
  },
  {
    source: S.PRESENT,
    entity: "/archetype/property#archetype",
    name: "Archetype Property: Archetype",
    label: "archetype_property_archetype",
    description: "The archetype of the association.",
    icon: "[AP]",
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.ARCHETYPE_PROPERTY,
    kind: "/entity",
    key: "schema",
    field: "/archetype/property#schema",
  },
  {
    source: S.PRESENT,
    entity: S.ARCHETYPE_PROPERTY,
    name: "Archetype Property",
    label: "archetype_property",
    description: "The component for the constituent properties of an archetype.",
    icon: "[AP]",
  },
  {
    source: S.PRESENT,
    entity: "/archetype/property#schema",
    name: "Archetype Property: Schema",
    label: "archetype_property_schema",
    description: "The schema of the association.",
    icon: "[AP]",
  },
  {
    source: S.SCHEMA_FIELD,
    parent: S.ARCHETYPE_PROPERTY,
    kind: "/string",
    key: "key",
    field: "/archetype/property#key",
  },
  {
    source: S.PRESENT,
    entity: "/archetype/property#key",
    name: "Archetype Property: Key",
    label: "archetype_property_key",
    description: "The key of the association.",
    icon: "[AP]",
  },
  {
    source: S.ARCHETYPE_ENTITY,
    archetype: E.ARCHETYPE,
    entity: E.ARCHETYPE,
  },
  {
    source: S.ARCHETYPE_PROPERTY,
    archetype: E.ARCHETYPE,
    schema: S.PRESENT,
    key: "entity",
    property: "/present#entity",
  },
  {
    source: S.ARCHETYPE_PROPERTY,
    archetype: E.ARCHETYPE,
    schema: S.ARCHETYPE_PROPERTY,
    key: "archetype",
    property: "/archetype/property#archetype",
  },
  {
    source: S.ARCHETYPE_PROPERTY,
    archetype: E.ARCHETYPE,
    schema: S.ARCHETYPE_ENTITY,
    key: "archetype",
    property: "/archetype/entity#archetype",
  },
  {
    source: S.ARCHETYPE_PROPERTY,
    archetype: E.ARCHETYPE,
    schema: S.ARCHETYPE_ENTITY,
    key: "entity",
    property: "/archetype/entity#entity",
  },
);
/* ARCHETYPE - SCHEMA */
COMPONENTS.push(
  {
    source: S.PRESENT,
    entity: E.ARCHETYPE_SCHEMA,
    name: "Archetype Schema",
    label: "archetype_schema",
    description: "The archetype for a schema entity.",
    icon: "[AS]",
  },
  {
    source: S.ARCHETYPE_ENTITY,
    archetype: E.ARCHETYPE,
    entity: E.ARCHETYPE_SCHEMA,
  },
  // {
  //   source: S.ARCHETYPE_ENTITY,
  //   archetype: E.ARCHETYPE,
  //   entity: E.ARCHETYPE_SCHEMA,
  // },
  {
    source: S.ARCHETYPE_PROPERTY,
    archetype: E.ARCHETYPE_SCHEMA,
    schema: S.PRESENT,
    key: "entity",
    property: "/present#entity",
  },
  {
    source: S.ARCHETYPE_PROPERTY,
    archetype: E.ARCHETYPE_SCHEMA,
    schema: S.SCHEMA_FIELD,
    key: "parent",
    property: "/schema/field#parent",
  },
  // {
  //   source: S.ARCHETYPE_PROPERTY,
  //   archetype: E.ARCHETYPE_SCHEMA,
  //   schema: "/schema/component",
  //   key: "schema",
  //   property: "/schema/component#schema",
  // },
);
COMPONENTS.push(
  {
    source: S.ARCHETYPE_ENTITY,
    archetype: E.ARCHETYPE,
    entity: "/archetype/field",
  },
  {
    source: S.ARCHETYPE_ENTITY,
    archetype: "/archetype/field",
    entity: F.ENTITY,
  },
  {
    source: S.ARCHETYPE_PROPERTY,
    archetype: "/archetype/field",
    schema: S.ARCHETYPE_ENTITY,
    key: "entity",
    property: "/archetype/entity#entity",
  },
  {
    source: S.PRESENT,
    entity: "/archetype/field",
    name: "Archetype Field",
    label: "archetype_field",
    description: "The archetype for a field in a schema.",
    icon: "[PS]",
  },
);
/* PROCEDURE */
COMPONENTS.push(
  {
    parent: "/procedure/run",
    source: S.SCHEMA_FIELD,
    kind: "/entity",
    key: "run",
  },
  {
    parent: "/procedure/run",
    source: S.SCHEMA_FIELD,
    kind: "/entity",
    key: "procedure",
  },
  {
    source: S.PRESENT,
    entity: "/procedure/run",
    name: "Procedure Run",
    label: "procedure_run",
    description: "A particular instance of a procedure.",
    icon: "[PR]",
  },
  {
    parent: "/procedure/subscription",
    source: S.SCHEMA_FIELD,
    kind: "/entity",
    key: "procedure",
  },
  {
    parent: "/procedure/subscription",
    source: S.SCHEMA_FIELD,
    kind: "/entity",
    key: "event",
  },
  {
    source: S.PRESENT,
    entity: "/procedure/subscription",
    name: "Procedure Subscription",
    label: "procedure_subscription",
    description: "What routine to run in reaction to an event.",
    icon: "[PS]",
  },
  {
    parent: "/message/header",
    source: S.SCHEMA_FIELD,
    kind: "/entity",
    key: "result",
  },
  {
    parent: "/message/header",
    source: S.SCHEMA_FIELD,
    kind: "/string",
    key: "event",
  },
  {
    source: S.PRESENT,
    entity: "/message/header",
    name: "Message Header",
    label: "message_header",
    description: "The context for a given message.",
    icon: "[PS]",
  },
  {
    parent: "/animation",
    source: S.SCHEMA_FIELD,
    kind: "/entity",
    key: "entity",
  },
  {
    parent: "/animation",
    source: S.SCHEMA_FIELD,
    kind: "/entity",
    key: "procedure",
  },
  {
    source: S.PRESENT,
    entity: "/animation",
    name: "Animation",
    label: "animation",
    description: "An animation connected to the process' /animate node.",
    icon: "[Ani]",
  },
  {
    parent: "/procedure/animation",
    source: S.SCHEMA_FIELD,
    kind: "/entity",
    key: "procedure",
  },
  {
    source: S.PRESENT,
    entity: "/procedure/animation",
    name: "Procedure Animation",
    label: "procedure_animation",
    description: "Configuration for an animation instance.  Connects to the procedural definition of an animation.",
    icon: "[PA]",
  },

);
COMPONENTS.push(
  {
    source: S.ARCHETYPE_ENTITY,
    entity: S.SCHEMA_FIELD,
    archetype: E.ARCHETYPE_SCHEMA,
  },
  {
    source: S.ARCHETYPE_ENTITY,
    entity: S.PRESENT,
    archetype: E.ARCHETYPE_SCHEMA,
  },
  {
    source: S.ARCHETYPE_ENTITY,
    entity: S.ARCHETYPE_ENTITY,
    archetype: E.ARCHETYPE_SCHEMA,
  },
  {
    source: S.ARCHETYPE_ENTITY,
    entity: S.ARCHETYPE_PROPERTY,
    archetype: E.ARCHETYPE_SCHEMA,
  },
);
