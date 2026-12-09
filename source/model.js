const ASSETS = [];
const COMPONENTS = [];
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
}

class Model {
  ID() {
    return this._currentId++;
  }

  emit(header) {
    document.dispatchEvent(new CustomEvent(this.endpoint, { detail: header }));
  }

  broadcast(run, action, message, result) {
    this.setComponent({
      event: `${this.channel}/broadcast`,
      run,
      message,
      result,
    });
    document.dispatchEvent(new CustomEvent(this.channel, { detail: header }));
  }

  listen(h) {
    this.setComponent({
      event: h.action,
      message: h.message,
      run: h.run,
    });
  }

  setContent(result, c) {
    this.setComponent(c);
    this.setReference(result, "/message/content", "message", c.id);
  }
  /* MODEL */
  accessComponent(entity, schema, key, index) {
    const e = this._entities[entity] || {};
    const property = `${schema}#${key}`;
    const componentIds = e[property] || [];
    return this._components[componentIds[index || 0]];
  }

  accessComponentIds(entity, schema, key) {
    if (!this._entities[entity]) return [];
    const property = `${schema}#${key}`;
    return this._entities[entity][property] || [];
  }

  getComponent(id) {
    return this._components[id];
  }

  getEntity(id) {
    if (!this._entities[id]) this._entities[id] = {
      id: id,
    };
    return this._entities[id];
  }

  setComponent(c) {
    if (!c.id) c.id = this.ID();
    this._components[c.id] = c;
    const schema = this._entities[c.source];

    if (!schema) {
      console.log("MISSING", c.source)
      return;
    }
    if (!schema[S.SCHEMA_FIELD_PARENT]) {
      console.log("MISSING", c.source)
      return;
    }
    this.setReference(c.source, "/schema/component", "schema", c.id);
    for (const fieldId of schema[S.SCHEMA_FIELD_PARENT]) {
      const f = this.getComponent(fieldId);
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
    const schema = this._entities[c.source];
    for (const id of schema[S.SCHEMA_FIELD_PARENT]) {
      const f = this._components[id];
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
    if (!this._entities[entity]) {
      this._entities[entity] = {
        "/entity/property#entity": [],
      };
    }
    /* ENSURE PROPERTY */
    const property = `${schema}#${key}`;
    if (!this._entities[entity][property]) {
      this._entities[entity][property] = [];
      const c = {
        id: this.ID(),
        source: "/entity/property",
        property,
        schema,
        key,
      };
      this._components[c.id] = c;
      this._entities[entity]["/entity/property#entity"].push(c.id);
    }
    if (replace) {
      this._entities[entity][property] = [id];
      return;
    }
    if (this._entities[entity][property].indexOf(id) !== -1) return;
    this._entities[entity][property].push(id);
  }

  removeReference(entity, schema, key, id) {
    if (!this._entities[entity]) return;
    const property = `${schema}#${key}`;
    if (!this._entities[entity][property]) return;
    const index = this._entities[entity][property].indexOf(id);
    if (this._entities[entity][property].indexOf(id) === -1) return;
    this._entities[entity][property].splice(index);
  }
  /* INDEX */
  nextId(entity, schema, key, id) {
    const property = `${schema}#${key}`;
    const components = this._entities[entity][property] || [];
    let i = components.indexOf(id);
    i++;
    i %= components.length;
    return components[i];
  }

  previousId(entity, source, id) {
    const property = `${schema}#${key}`;
    const components = this._entities[entity][property] || [];
    let i = components.indexOf(id);
    i = i + components.length - 1;
    i %= components.length;
    return components[i];
  }

  createRun() {
    const c = {
      source: "/procedure/run",
      procedure: "/user_interface",
      run: this.ID(),
    };
    this.setComponent(c);
    return c.run;
  }

  startAnimation(procedure, options) {
    this.setComponent({
      ...options,
      source: "/animation",
      entity: "/animate",
      procedure: procedure,
    });
  }

  stopAnimation(a) {
    this.deleteComponent(a);
    a.entity = "/complete_animation";
    this.setComponent(a);
  }

  constructor(endpoint, channel) {
    /* Set Endpoint For Emit */
    this.endpoint = endpoint;
    this.channel = channel;
    /* COMPUTE CURRENT WITH TIMESTAMP */
    this._currentId = 0;
    /* CREATE _components and _entities */
    this._entities = {
      [S.SCHEMA_FIELD]: {
        [S.SCHEMA_FIELD_PARENT]: ["/origin"],
        "/entity/property#entity": [],
      },
    };
    this._components = {
      "/origin": {
        id: this.ID(),
        parent: S.SCHEMA_FIELD,
        source: S.SCHEMA_FIELD,
        kind: "/entity",
        key: "parent",
      },
    };
  }
}
