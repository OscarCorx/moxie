/* ARCHETYPE */
COMPONENTS.push(
  {
    source: "/archetype/property",
    property: "/archetype/property",
    archetype: "/archetype",
  },
  {
    source: "/archetype/property",
    property: "/archetype/entity",
    archetype: "/archetype",
  },
  {
    source: "/archetype/property",
    property: "/schema/field",
    archetype: "/archetype/schema",
  },
);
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
    parent: "/archetype/entity",
    source: "/schema/field",
    kind: "/entity",
    key: "entity",
  },
  {
    parent: "/archetype/entity",
    source: "/schema/field",
    kind: "/entity",
    key: "archetype",
  },
);
