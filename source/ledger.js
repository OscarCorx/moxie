class Ledger {
  //ININE ALL this. METHOD REFERENCES
  id() { return this._currentId++; }

  emit(header) { document.dispatchEvent(new CustomEvent(this.endpoint, { detail: header })); }

  access(transaction, entity, schema, key) {
    const e = this._entities[entity] || {};
    let ids = e[`${transaction}${schema}#${key}`];
    if (ids) {
      const id = `${transaction}#${ids[0]}`;
      return this._components[id];
    }

    ids = e[`${this.endpoint}${schema}#${key}`] || [];
    const id = `${this.endpoint}#${ids[0]}`;
    return this._components[id];
  }

  accessEnd(transaction, entity, schema, key) {
    const e = this._entities[entity] || {};
    let ids = e[`${transaction}${schema}#${key}`];
    if (ids) {
      const id = `${transaction}#${ids[ids.length - 1]}`;
      return this._components[id];
    }

    ids = e[`${this.endpoint}${schema}#${key}`] || [];
    const id = `${this.endpoint}#${ids[ids.length - 1]}`;
    return this._components[id];
  }

  accessIds(transaction, entity, schema, key) {
    const e = this._entities[entity];
    if (!e) return [];
    const transactionIds = this._entities[`${transaction}${schema}#${key}`][property] || [];
    const enpointIds = this._entities[`${this.endpoint}${schema}#${key}`][property] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    return ids;
  }

  accessIdWindow(transaction, entity, schema, key, id, size) {
    const e = this._entities[entity];
    if (!e) return [];
    const transactionIds = this._entities[`${transaction}${schema}#${key}`][property] || [];
    const enpointIds = this._entities[`${this.endpoint}${schema}#${key}`][property] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    const index = ids.indexOf(id);
    if (index === -1) return ids.slice(0, size);
    const page = Math.floor(index / size);
    return ids.slice(page * size, size + page * size);
  }

  incrementAccess(transaction, entity, schema, key, id, jump = 1) {
    const e = this._entities[entity];
    if (!e) return [];
    const transactionIds = this._entities[`${transaction}${schema}#${key}`][property] || [];
    const enpointIds = this._entities[`${this.endpoint}${schema}#${key}`][property] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    let i = ids.indexOf(id);
    i += jump;
    if (i >= ids.length) i = ids.length - 1;
    return ids[i];
  }

  decrementAccess(transaction, entity, schema, key, id, jump = 1) {
    const e = this._entities[entity];
    if (!e) return [];
    const transactionIds = this._entities[`${transaction}${schema}#${key}`][property] || [];
    const enpointIds = this._entities[`${this.endpoint}${schema}#${key}`][property] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    let i = ids.indexOf(id);
    i = i - jump;
    if (i<= 0) i = 0;
    return ids[i];
  }

  getComponent(transaction, id) {
    return this._components[`${transaction}#${id}`] || this._components[`${this.endpoint}#${id}`];
  }

  changeComponent(transaction, change) {
    const schema = this._entities[change.source];
    if (!change.transaction) {
      console.log("MISSING TRANSACTION", change);
      retunr;
    }
    if (!schema) {
      console.log("MISSING SCHEMA", change);
      return;
    }
    if (!schema["/schema/field#parent"]) {
      console.log("MISSING FIELDS", change)
      return;
    }
    if (!change.id) change.id = this.id();
    const id = `${change.transaction}#${change.id}`;


    this._components[id] = { ...change };

    this.setReference(change.transaction, change.transaction, "/change", "item", id);
    for (const fieldId of schema[`${change.transaction}/schema/field#parent`]) {
      const f = this.getComponent(fieldId);
      if (!c[f.key]) continue;
      switch (f.kind) {
        case "/entity":
          this.setReference(c[f.key], c.source, f.key, c.id);
          break;
      }
    }
    return c;
  }

  setReference(transaction, entity, schema, key, id, replace) {
    /* ENSURE ENTITY */
    if (!this._entities[entity]) {
      const c = {
        id: this.id(),
        source: "/entity/property",
        entity: entity,
        property: "/entity/property#entity",
        schema: "/entity/property",
        key: "entity"
      };
      this._components[c.id] = c;
      this._entities[entity] = { "/entity/property#entity": [c.id] };
    }
    /* ENSURE PROPERTY */
    const property = `${schema}#${key}`;
    if (!this._entities[entity][property]) {
      this._entities[entity][property] = [];
      const c = {
        id: this.id(),
        entity,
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

  resetReference(transaction, entity, schema, key) {
    const property = `${schema}#${key}`;
    if (!this._entities[entity]) {
      this._entities[entity] = {
        "/entity/property#entity": [],
        [property]: [],
      };
      return;
    }
    this._entities[entity][property] = [];
  }

  removeReference(transaction, entity, schema, key, id) {
    if (!this._entities[entity]) return;
    const property = `${schema}#${key}`;
    if (!this._entities[entity][property]) return;
    const index = this._entities[entity][property].indexOf(id);
    if (this._entities[entity][property].indexOf(id) === -1) return;
    this._entities[entity][property].splice(index);
  }

  revert(transaction) { }

  resolve(transaction) {}

  undo(transaction, jump) { }

  redo(transaction, jump) { }

  rollforward(transaction, jump) { }

  audit(id) { }

  constructor(endpoint) {
    /* Set Endpoint For Emit */
    this.endpoint = endpoint;
    /* COMPUTE CURRENT WITH TIMESTAMP */
    this._currentId = 0;
    /* CREATE _components and _entities */
    this._entities = {
      "/schema/field": {
        ["/schema/field#parent"]: ["/origin"],
        ["/schema/field#schema"]: ["/origin"],
        "/entity/property#entity": ["/entity_property"],
      },
    };
    this._components = {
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
    };
  }
}
