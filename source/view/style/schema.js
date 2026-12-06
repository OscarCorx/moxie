/* CURRENT VIEW STATE */
COMPONENTS.push(
  {
    parent: "/style/definition",
    source: "/schema/field",
    kind: "/entity",
    key: "style",
  },
  {
    parent: "/display/space",
    source: "/schema/field",
    kind: "/entity",
    key: "display",
  },
  {
    parent: "/display/cursor",
    source: "/schema/field",
    kind: "/entity",
    key: "display",
  },
  {
    parent: "/display/glyph",
    source: "/schema/field",
    kind: "/entity",
    key: "display",
  },
  {
    parent: "/display/layout",
    source: "/schema/field",
    kind: "/entity",
    key: "display",
  },
  {
    parent: "/display/grid",
    source: "/schema/field",
    kind: "/entity",
    key: "display",
  },
  {
    parent: "/display/color/neutral",
    source: "/schema/field",
    kind: "/entity",
    key: "display",
  },
  {
    parent: "/display/color/primary",
    source: "/schema/field",
    kind: "/entity",
    key: "display",
  },
  {
    parent: "/display/color/secondary",
    source: "/schema/field",
    kind: "/entity",
    key: "display",
  },
  {
    parent: "/display/color/general",
    source: "/schema/field",
    kind: "/entity",
    key: "display",
  },
);
/* ARCHETYPE */
COMPONENTS.push(
  {
    source: "/archetype/property",
    property: "/display/space#display",
    archetype: "/archetype/display",
  },
  {
    source: "/archetype/property",
    property: "/display/glyph#display",
    archetype: "/archetype/display",
  },
  {
    source: "/archetype/property",
    property: "/display/layout#display",
    archetype: "/archetype/display",
  },
  {
    source: "/archetype/property",
    property: "/display/grid#display",
    archetype: "/archetype/display",
  },
  {
    source: "/archetype/property",
    property: "/display/color/neutral#display",
    archetype: "/archetype/display",
  },
  {
    source: "/archetype/property",
    property: "/display/color/primary#display",
    archetype: "/archetype/display",
  },
  {
    source: "/archetype/property",
    property: "/display/color/secondary#display",
    archetype: "/archetype/display",
  },
  {
    source: "/archetype/property",
    property: "/display/color/general#display",
    archetype: "/archetype/display",
  },
);
