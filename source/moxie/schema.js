/* SCHEMA - FIELD */
COMPONENTS.push(
  // {
  //   source: "/schema/field",
  //   parent: F.SCHEMA_FIELD,
  //   kind: "/entity",
  //   key: "parent",
  // },
  {
    source: "/schema/field",
    parent: "/schema/field",
    kind: "/string",
    key: "key",
    field: "/field_key",
  },
  {
    source: "/schema/field",
    parent: "/schema/field",
    kind: "/string",
    key: "kind",
    field: "/field_kind",
  },
  {
    source: "/schema/field",
    parent: "/schema/field",
    kind: "/entity",
    key: "field",
    field: "/field_field",
  },
);
/* PRESENT */
COMPONENTS.push(
  {
    source: "/schema/field",
    parent: "/present",
    kind: "/entity",
    key: "entity",
    field: "/entity"
  },
  {
    source: "/schema/field",
    parent: "/present",
    kind: "/string",
    key: "label",
    field: "/label",
  },
  {
    source: "/schema/field",
    parent: "/present",
    kind: "/sting",
    key: "name",
    field: "/name",
  },
  {
    source: "/schema/field",
    parent: "/present",
    kind: "/sting",
    key: "icon",
    field: "/icon",
  },
  {
    source: "/schema/field",
    parent: "/present",
    kind: "/sting",
    key: "description",
    field: "/description",
  },
);
/* COMLPETE PRESENT */
COMPONENTS.push(
  {
    source: "/present",
    entity: "/field_parent",
    name: "Parent",
    label: "field_parent",
    description: "The description for the presentation.",
    icon: "[FP]",
  },
  {
    source: "/present",
    entity: "/field_key",
    name: "Key",
    label: "field_key",
    description: "The description for the presentation.",
    icon: "[FK]",
  },
  {
    source: "/present",
    entity: "/field_kind",
    name: "Kind",
    label: "field_kind",
    description: "The description for the presentation.",
    icon: "[FK]",
  },
  {
    source: "/present",
    entity: "/field_field",
    name: "Field",
    label: "field_field",
    description: "The description for the presentation.",
    icon: "[FF]",
  },
  {
    source: "/present",
    entity: "/schema/field",
    name: "Schema Field",
    label: "schema_field",
    description: "A component for the constituent fields of a schema.",
    icon: "[SF]"
  },
  {
    source: "/present",
    entity: "/present",
    name: "Presentation",
    label: "present",
    description: "The data used to present the entity.",
    icon: "[P]"
  },
  {
    source: "/present",
    entity: "/entity",
    name: "Present Entity",
    label: "present_entity",
    description: "The entity linked to the presentation.",
    icon: "[PE]"
  },
  {
    source: "/present",
    entity: "/label",
    name: "Present Label",
    label: "present_label",
    description: "The label for the presentation.",
    icon: "[PL]"
  },
  {
    source: "/present",
    entity: "/name",
    name: "Present Name",
    label: "present_name",
    description: "The name for the presentation.",
    icon: "[PN]"
  },
  {
    source: "/present",
    entity: "/icon",
    name: "Present Icon",
    label: "present_icon",
    description: "The icon for the presentation.",
    icon: "[PI]"
  },
  {
    source: "/present",
    entity: "/description",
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
    source: "/schema/field",
    kind: "/entity",
    key: "run",
  },
  {
    parent: "/procedure/run",
    source: "/schema/field",
    kind: "/entity",
    key: "procedure",
  },
  {
    source: "/present",
    entity: "/procedure/run",
    name: "Procedure Run",
    label: "procedure_run",
    description: "A particular instance of a procedure.",
    icon: "[PR]",
  },
  {
    parent: "/procedure/subscription",
    source: "/schema/field",
    kind: "/entity",
    key: "procedure",
  },
  {
    parent: "/procedure/subscription",
    source: "/schema/field",
    kind: "/entity",
    key: "event",
  },
  {
    source: "/present",
    entity: "/procedure/subscription",
    name: "Procedure Subscription",
    label: "procedure_subscription",
    description: "What method to run in reaction to an event.",
    icon: "[PS]",
  },
  {
    parent: "/message/header",
    source: "/schema/field",
    kind: "/entity",
    key: "result",
  },
  {
    parent: "/message/header",
    source: "/schema/field",
    kind: "/string",
    key: "event",
  },
  {
    source: "/present",
    entity: "/message/header",
    name: "Message Header",
    label: "message_header",
    description: "The context for a given message.",
    icon: "[PS]",
  },
  {
    parent: "/animation",
    source: "/schema/field",
    kind: "/entity",
    key: "entity",
  },
  {
    parent: "/animation",
    source: "/schema/field",
    kind: "/entity",
    key: "procedure",
  },
  {
    source: "/present",
    entity: "/animation",
    name: "Animation",
    label: "animation",
    description: "An animation connected to the process' /animate node.",
    icon: "[Ani]",
  },
  {
    parent: "/procedure/animation",
    source: "/schema/field",
    kind: "/entity",
    key: "procedure",
  },
  {
    source: "/present",
    entity: "/procedure/animation",
    name: "Procedure Animation",
    label: "procedure_animation",
    description: "Configuration for an animation instance.  Connects to the procedural definition of an animation.",
    icon: "[PA]",
  },
  {
    source: "/schema/field",
    parent: "/entity/property",
    kind: "/entity",
    key: "entity",
    field: "/entity/property/entity",
  },
  {
    source: "/schema/field",
    parent: "/entity/property",
    kind: "/string",
    key: "property",
    field: "/entity/property/property",
  },
  {
    source: "/present",
    entity: "/entity/property/entity",
    name: "Entity",
    label: "entity_property",
    description: "The entity linked to a property.",
    icon: "[EP]",
  },
  {
    source: "/present",
    entity: "/entity/property",
    name: "Entity - Property",
    label: "entity_property",
    description: "The link between an entity and the properties.",
    icon: "[EP]",
  },
  {
    source: "/present",
    entity: "/entity/property/property",
    name: "Property",
    label: "entity_property_property",
    description: "The property linked to the entity.",
    icon: "[EP]",
  },
  {
    source: "/entity/property",
    entity: "/schema/field",
    property: "/schema/field#parent",
    schema: "/schema/field",
    key: "parent"
  },
  {
    source: "/entity/property",
    entity: "/schema/field",
    property: "/schema/field#parent",
    schema: "/schema/field",
    key: "schema"
  },
);
