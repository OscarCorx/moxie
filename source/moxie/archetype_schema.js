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
    key: "key",
    field: "/field_key",
  },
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
  {
    source: S.SCHEMA_FIELD,
    parent: "/entity/property",
    kind: "/entity",
    key: "entity",
    field: "/entity/property/entity",
  },
  {
    source: S.SCHEMA_FIELD,
    parent: "/entity/property",
    kind: "/string",
    key: "property",
    field: "/entity/property/property",
  },
  {
    source: S.PRESENT,
    entity: "/entity/property/entity",
    name: "Entity",
    label: "entity_property",
    description: "The entity linked to a property.",
    icon: "[EP]",
  },
  {
    source: S.PRESENT,
    entity: "/entity/property",
    name: "Entity - Property",
    label: "entity_property",
    description: "The link between an entity and the properties.",
    icon: "[EP]",
  },
  {
    source: S.PRESENT,
    entity: "/entity/property/property",
    name: "Property",
    label: "entity_property_property",
    description: "The property linked to the entity.",
    icon: "[EP]",
  },
  {
    source: "/entity/property",
    entity: S.SCHEMA_FIELD,
    property: "/schema/field#parent",
    schema: "/schema/field",
    key: "parent"
  },
  {
    source: "/entity/property",
    entity: S.SCHEMA_FIELD,
    property: "/entity/property#entity",
    schema: "/entity/property",
    key: "entity"
  },
);
