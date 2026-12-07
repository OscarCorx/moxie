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

  setMessage(result, routine, run) {
    const c = {
      message: this.ID(),
      source: "/message/header",
      result,
      routine,
      run,
    };
    this.setComponent(c);
    return c.message;
  }

  setContent(messageId, c) {
    this.setComponent(c);
    this.setReference(messageId, "/message/content#message", c.id);
  }
  /* MODEL */
  accessComponent(entity, source, index) {
    const e = this._entities[entity] || {};
    const componentIds = e[source] || [];
    return this._components[componentIds[index || 0]];
  }

  accessComponentIds(entity, source) {
    if (!this._entities[entity]) return [];
    return this._entities[entity][source] || [];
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
    this.setReference(c.source, "/schema/component#schema", c.id);
    for (const fieldId of schema[S.SCHEMA_FIELD_PARENT]) {
      const f = this.getComponent(fieldId);
      if (!c[f.key]) continue;
      switch (f.kind) {
        case "/entity":
          const property = `${c.source}#${f.key}`;
          this.setReference(c[f.key], property, c.id);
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
  setReference(e, k, c, replace) {
    /* ENSURE ENTITY */
    if (!this._entities[e]) this._entities[e] = {};
    /* ENSURE PROPERTY */
    if (!this._entities[e][k]) {
      this._entities[e][k] = [];
    }
    if (replace) {
      this._entities[e][k] = [c];
      return;
    }
    if (this._entities[e][k].indexOf(c) !== -1) return;
    this._entities[e][k].push(c);
  }

  removeReference(e, source, id) {
    if (!this._entities[e]) return;
    if (!this._entities[e][source]) return;
    const index = this._entities[e][source].indexOf(id);
    if (this._entities[e][source].indexOf(id) === -1) return;
    this._entities[e][source].splice(index);
  }
  /* INDEX */
  nextId(entity, source, id) {
    const components = this._entities[entity][source] || [];
    let i = components.indexOf(id);
    let index = (i === -1) ? 0 : i;
    i++;
    i %= components.length;
    return components[i];
  }

  previousId(entity, source, id) {
    const components = this._entities[entity][source] || [];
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
