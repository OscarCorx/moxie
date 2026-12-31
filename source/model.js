const COMPONENTS = [];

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
          source: "/scema/field",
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
