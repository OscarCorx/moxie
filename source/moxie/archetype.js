/* SCHEMA */
COMPONENTS.push(
  {
    parent: "/archetype/property",
    source: "/schema/field",
    kind: "/entity",
    key: "archetype",
  },
  {
    parent: "/archetype/property",
    source: "/schema/field",
    kind: "/string",
    key: "property",
  },
  {
    parent: "/archetype/property",
    source: "/schema/field",
    kind: "/entity",
    key: "schema",
  },
  {
    parent: "/archetype/entity",
    source: "/schema/field",
    kind: "/entity",
    key: "entity",
    as: "/archetype/entity?entity"
  },
  {
    parent: "/archetype/entity",
    source: "/schema/field",
    kind: "/entity",
    key: "archetype",
    as: "/archetype/entity?archetype"
  },
);
/* ARCHETYPE */
COMPONENTS.push(
  {
    source: "/archetype/property",
    property: "/present",
    archetype: "/archetype",
    field: "entity",
  },
  {
    source: "/archetype/entity",
    entity: "/archetype",
    archetype: "/archetype",
  },
  {
    source: "/present",
    entity: "/archetype",
    title: "Archetype",
    description: "This is the top entity"
  },
  {
    source: "/archetype/property",
    property: "/archetype/property",
    archetype: "/archetype",
    field: "archetype",
  },
  {
    source: "/archetype/property",
    property: "/archetype/entity?entity",
    schema: "/archetype/entity",
    archetype: "/archetype",
    field: "archetype",
  },
  {
    source: "/archetype/property",
    property: "/archetype/entity?archetype",
    schema: "/archetype/entity",
    archetype: "/archetype",
    field: "archetype",
  },
  {
    source: "/archetype/property",
    property: "/schema/field",
    archetype: "/archetype/schema",
  },
);
