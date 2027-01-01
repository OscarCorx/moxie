const COMPONENTS = [];

const ID = {
  SF_SCHMEA_FIELD_PARENT: "0",
  EP_SCHEMA_FIELD_ENTITY_PROPERTY: "1",
  SF_SCHMEA_FIELD_KEY: "2",
  SF_SCHMEA_FIELD_KIND: "3",
  SF_SCHMEA_FIELD_FIELD: "4",
  SF_PRESENT_ENTITY: "5",
  SF_PRESENT_LABEL: "6",
  SF_PRESENT_NAME: "7",
  SF_PRESENT_ICON: "8",
  SF_PRESENT_DESCRIPTION: "9",
  P_SCHEMA_FIELD_PARENT: "10",
  P_SCHEMA_FIELD_KEY: "11",
  P_SCHEMA_FIELD_KIND: "12",
  P_SCHEMA_FIELD_FIELD: "13",
  SC_PRESENT_ENTITY: "14",
  SC_PRESENT_LABEL: "15",
  SC_PRESENT_NAME: "16",
  SC_PRESENT_ICON: "17",
  SC_PRESENT_DESCRIPTION: "18",
};

class Model {
  startAnimation(procedure, options) {
    this.change(this.transaction, {
      ...options,
      source: "/animation",
      entity: "/animate",
      procedure: procedure,
    });
  }

  stopAnimation(a) {
    this.deleteComponent(a);
    a.entity = "/complete_animation";
    this.change(this.transaction, a);
  }

  constructor(keyword, start = 0) {
    /* Set Endpoint For Emit */
    this.keyword = keyword;
    this.transaction = `/transaction${keyword}`;
    this.endpoint = `/endpoint${keyword}`;
    this.channel = `/channel${keyword}`;
    /* COMPUTE CURRENT WITH TIMESTAMP */
    this._currentId = start * 1000000;
    /* CREATE _components and _entities */
    this._entities = {
      [this.transaction]: {
        "/schema/field": {
          "/schema/field#parent": { "/origin": true },
          "/schema/field#schema": { "/origin": true },
          "/entity/property#entity": { "/entity_property": true },
        },
      },
    };
    this._components = {
      [this.transaction]: {
        "/origin": {
          id: "/origin",
          parent: "/schema/field",
          source: "/schema/field",
          kind: "/entity",
          key: "parent",
          field: "/field_parent"
        },
        "/entity_property": {
          id: "/entity_property",
          source: "/entity/property",
          entity: "/schema/field",
          property: "/entity/property#entity",
          schema: "/entity/property",
          key: "entity",
        },
      },
    };
  }
}
