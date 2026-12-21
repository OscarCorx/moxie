const COMMON = [];
const CORE = [];
const PRIMARY_VIEW = [];
const ALTERNATE_VIEW = [];


const A = {
  CORE: "/application/core",
  PRIMARY_VIEW: "/application/primary_view",
  ALTERNATE_VIEW: "/application/alternate_view",
};
const E = {
  ARCHETYPE: "/archetype",
  ARCHETYPE_SCHEMA: "/archtype/schema",
  ARCHETYPE_FIELD: "/archetype/field",
  ARCHETYPE_PROCEDURE: "/archetype/procedure",
  ARCHETYPE_MESSAGE: "/archetype/message",
};
const S = {
  PRESENT: "/present",
  PRESENT_ENTITY: "/present#entity",
  SCHEMA_FIELD: "/schema/field",
  SCHEMA_FIELD_PARENT: "/schema/field#parent",
  SCHEMA_FIELD_SCHEMA: "/schema/field#schema",
  ARCHETYPE_ENTITY: "/archetype/entity",
  ARCHETYPE_PROPERTY: "/archetype/property"
};
const F = {
  PARENT: "/parent",
  KIND: "/kind",
  KEY: "/key",
  ENTITY: "/entity",
  LABEL: "/label",
  NAME: "/name",
  DESCRIPTION: "/description",
  ICON: "/icon",
};

class Model {
  ID() { return this._currentId++; }

  emit(header) { document.dispatchEvent(new CustomEvent(this.endpoint, { detail: header })); }

  broadcast(endpoint, header) {
    const detail = [header];
    const ids = this.accessComponentIds(header.result, "/message/content", "message");
    for (const id of ids) {
      detail.push(this.accessComponent_(header.result, "/message/content", "message", id));
    }
    document.dispatchEvent(new CustomEvent(endpoint, { detail }));
  }

  /* MODEL */
  accessComponent(entity, schema, key, end) {
    const e = this._entities[this.transaction][entity] || {};
    const property = `${schema}#${key}`;
    const componentIds = e[property] || [];
    const index = (end) ? componentIds.length - 1 : 0;
    return this._components[this.transaction][componentIds[index]];
  }

  firstComponent(entity, schema, key) {
    const e = this._entities[this.transaction][entity] || {};
    const property = `${schema}#${key}`;
    const componentIds = e[property] || [];
    const index = 0;
    return this._components[this.transaction][componentIds[index]];
  }

  lastComponent(entity, schema, key) {
    const e = this._entities[this.transaction][entity] || {};
    const property = `${schema}#${key}`;
    const componentIds = e[property] || [];
    const index = componentIds.length - 1;
    return this._components[this.transaction][componentIds[index]];
  }

  accessComponentIds(entity, schema, key) {
    if (!this._entities[this.transaction][entity]) return [];
    const property = `${schema}#${key}`;
    return this._entities[this.transaction][entity][property] || [];
  }

  accessComponentIdWindow(entity, schema, key, id, size) {
    if (!this._entities[this.transaction][entity]) return [];
    const property = `${schema}#${key}`;
    const ids = this._entities[this.transaction][entity][property] || [];
    const index = ids.indexOf(id);
    if (index === -1) return ids.slice(0, size);
    const page = Math.floor(index / size);
    return ids.slice(page * size, size + page * size);
  }

  accessComponent_(entity, schema, key, id) {
    return this._components[this.transaction][id];
  }

  getComponent(id) {
    return this._components[this.transaction][id];
  }

  getEntity(id) {
    if (!this._entities[this.transaction][id]) this._entities[this.transaction][id] = {
      id: id,
    };
    return this._entities[this.transaction][id];
  }

  compose(c) {
    if (!c.id) c.id = this.ID();
    this._components[this.transaction][c.id] = c;
    const schema = this._entities[this.transaction][c.source];
    if (!schema) {
      // console.log("MISSING", c.source)
      return;
    }
    if (this._currentId > 50 && this._currentId < 60) {
      // console.log("TESTING")
    }
    if (!schema[S.SCHEMA_FIELD_PARENT]) {
      console.log("MISSING", c.source)
      return;
    }
    this.setReference(c.source, c.source, "schema", c.id);
    for (const fieldId of schema[S.SCHEMA_FIELD_PARENT]) {
      const f = this._components[this.transaction][fieldId];
      if (!c[f.key]) continue;
      switch (f.kind) {
        case "/entity":
          this.setReference(c[f.key], c.source, f.key, c.id);
          break;
        default:
          break;
      }
    }
    return c;
  }

  deleteComponent(c) {
    const schema = this._entities[this.transaction][c.source];
    for (const id of schema[S.SCHEMA_FIELD_PARENT]) {
      const f = this._components[this.transaction][id];
      if (!c[f.key]) return;
      switch (f.kind) {
        case "/entity":
          const property = `${c.source}#${f.key}`;
          this.removeReference(c[f.key], property, c.id);
          break;
        default:
          break;
      }
    }
  }

  setReference(entity, schema, key, id, replace) {
    /* ENSURE ENTITY */
    if (!this._entities[this.transaction][entity]) {
      const c = {
        id: this.ID(),
        source: "/entity/property",
        entity: entity,
        property: "/entity/property#entity",
        schema: "/entity/property",
        key: "entity"
      };
      this._components[this.transaction][c.id] = c;
      this._entities[this.transaction][entity] = { "/entity/property#entity": [c.id] };
    }
    /* ENSURE PROPERTY */
    const property = `${schema}#${key}`;
    if (!this._entities[this.transaction][entity][property]) {
      this._entities[this.transaction][entity][property] = [];
      const c = {
        id: this.ID(),
        entity,
        source: "/entity/property",
        property,
        schema,
        key,
      };
      this._components[this.transaction][c.id] = c;
      this._entities[this.transaction][entity]["/entity/property#entity"].push(c.id);
    }
    if (replace) {
      this._entities[this.transaction][entity][property] = [id];
      return;
    }
    if (this._entities[this.transaction][entity][property].indexOf(id) !== -1) return;
    this._entities[this.transaction][entity][property].push(id);
  }

  resetReference(entity, schema, key) {
    if (!this._entities[this.transaction][entity]) {
      this._entities[this.transaction][entity] = {
        "/entity/property#entity": [],
      };
    }
    const property = `${schema}#${key}`;
    this._entities[this.transaction][entity][property] = [];
  }

  removeReference(entity, schema, key, id) {
    if (!this._entities[this.transaction][entity]) return;
    const property = `${schema}#${key}`;
    if (!this._entities[this.transaction][entity][property]) return;
    const index = this._entities[this.transaction][entity][property].indexOf(id);
    if (this._entities[this.transaction][entity][property].indexOf(id) === -1) return;
    this._entities[this.transaction][entity][property].splice(index);
  }
  /* INDEX */
  nextId(entity, schema, key, id, jump = 1) {
    const property = `${schema}#${key}`;
    const components = this._entities[this.transaction][entity][property] || [];
    let i = components.indexOf(id);
    i += jump;
    if (i >= components.length) i = 0;
    return components[i];
  }

  previousId(entity, schema, key, id, jump = 1) {
    const property = `${schema}#${key}`;
    const components = this._entities[this.transaction][entity][property] || [];
    let i = components.indexOf(id);
    i = i - jump;
    if (i<= 0) i = 0;
    return components[i];
  }

  setContent(result, c) {
    this.compose(c);
    this.setReference(result, "/message/content", "message", c.id);
  }

  createRun() {
    const c = {
      source: "/procedure/run",
      procedure: "/user_interface",
      run: this.ID(),
    };
    this.compose(c);
    return c.run;
  }

  startAnimation(procedure, options) {
    this.compose({
      ...options,
      source: "/animation",
      entity: "/animate",
      procedure: procedure,
    });
  }

  stopAnimation(a) {
    this.deleteComponent(a);
    a.entity = "/complete_animation";
    this.compose(a);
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
        [S.SCHEMA_FIELD]: {
          [S.SCHEMA_FIELD_PARENT]: ["/origin"],
          [S.SCHEMA_FIELD_SCHEMA]: ["/origin"],
          "/entity/property#entity": ["/entity_property"],
        },
      },
      [S.SCHEMA_FIELD]: {
        [S.SCHEMA_FIELD_PARENT]: ["/origin"],
        [S.SCHEMA_FIELD_SCHEMA]: ["/origin"],
        "/entity/property#entity": ["/entity_property"],
      },
    };
    this._components = {
      [this.transaction]: {
        "/origin": {
          id: "/origin",
          parent: S.SCHEMA_FIELD,
          source: S.SCHEMA_FIELD,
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
      "/origin": {
        id: "/origin",
        parent: S.SCHEMA_FIELD,
        source: S.SCHEMA_FIELD,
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
    };
  }
}
