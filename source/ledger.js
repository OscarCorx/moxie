class Ledger  extends Model{
  id() { return this._currentId++; }

  firstChange(transaction, entity, schema, key) {
    let e = this._entities[transaction][entity] || {};
    let ids = e[`${schema}#${key}`] || [];
    if (ids.length) {
      return this._components[ids[0]] || {};
    }

    e = this._entities[this.transaction][entity] || {};
    ids = e[`${schema}#${key}`] || [];
    return this._components[ids[0]] || {};
  }

  lastChange(transaction, entity, schema, key) {
    let e = this._entities[transaction][entity] || {};
    let ids = e[`${schema}#${key}`] || [];
    if (ids.length) {
      return this._components[ids.length - 1] || {};
    }

    e = this._entities[this.transaction][entity] || {};
    ids = e[`${schema}#${key}`] || [];
    return this._components[ids[ids.length - 1]] || {};
  }

  accessChangeIds(transaction, entity, schema, key) {
    let e = this._entities[transaction][entity] || {};
    const transactionIds = e[`${schema}#${key}`] || [];
    e = this._entities[this.transaction][entity] || {};
    const enpointIds = e[`${schema}#${key}`] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    return ids;
  }

  accessChangeIdWindow(transaction, entity, schema, key, id, size) {
    let e = this._entities[transaction][entity] || {};
    const transactionIds = e[`${schema}#${key}`] || [];
    e = this._entities[this.transaction][entity] || {};
    const enpointIds = e[`${schema}#${key}`] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    const index = ids.indexOf(id);
    if (index === -1) return ids.slice(0, size);
    const page = Math.floor(index / size);
    return ids.slice(page * size, size + page * size);
  }

  incrementChange(transaction, entity, schema, key, id, jump = 1) {
    let e = this._entities[transaction][entity] || {};
    const transactionIds = e[`${schema}#${key}`] || [];
    e = this._entities[this.transaction][entity] || {};
    const enpointIds = e[`${schema}#${key}`] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    let i = ids.indexOf(id);
    i += jump;
    if (i >= ids.length) i = ids.length - 1;
    return this._components[transaction][ids[i]] || {};
  }

  decrementChange(transaction, entity, schema, key, id, jump = 1) {
    let e = this._entities[transaction][entity] || {};
    const transactionIds = e[`${schema}#${key}`] || [];
    e = this._entities[this.transaction][entity] || {};
    const enpointIds = e[`${schema}#${key}`] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    let i = ids.indexOf(id);
    i = i - jump;
    if (i<= 0) i = 0;
    return this._components[transaction][ids[i]] || {};
  }

  accessChange(transaction, entity, schema, key, id) {
    return this._components[transaction][id] || this._components[this.transaction][id] || {};
  }

  change(change) {
    const schema = this._entities[change.source];
    if (!change.transaction) {
      console.log("MISSING TRANSACTION", change);
      return;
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
    this._components[change.transaction][id] = { ...change };

    // this.setReference(change.transaction, change.transaction, "/change", "item", id);
    for (const fieldId of schema[`/schema/field#parent`]) {
      const field = this.accessComponent_(change.source, "/schema/field", "parent", fieldId);
      if (!change[field.key]) continue;
      switch (field.kind) {
        case "/entity":
          this.setChange(change.transaction, change[field.key], change.source, field.key, change.id);
          break;
      }
    }
  }

  setChange(transaction, entity, schema, key, id, replace) {
    /* ENSURE ENTITY */
    if (!this._entities[transaction][entity]) this._entities[transaction][entity] = { };
    /* ENSURE PROPERTY */
    const property = `${schema}#${key}`;
    if (!this._entities[transaction][entity][property]) this._entities[transaction][entity][property] = [];
    if (replace) {
      this._entities[transaction][entity][property] = [id];
      return;
    }
    if (this._entities[transaction][entity][property].indexOf(id) !== -1) return;
    this._entities[transaction][entity][property].push(id);
  }

  resetChange(transaction, entity, schema, key) {
    const property = `${schema}#${key}`;
    if (!this._entities[transaction][entity]) {
      this._entities[transaction][entity] = {
        "/entity/property#entity": [],
        [property]: [],
      };
      return;
    }
    this._entities[transaction][entity][property] = [];
  }

  removeReference(transaction, entity, schema, key, id) {
    if (!this._entities[transaction][entity]) return;
    const property = `${schema}#${key}`;
    if (!this._entities[transaction][entity][property]) return;
    const index = this._entities[transaction][entity][property].indexOf(id);
    if (this._entities[transaction][entity][property].indexOf(id) === -1) return;
    this._entities[transaction][entity][property].splice(index);
  }

  transact() {
    const id = this.id();
    this._components[id] = {};
    this._entities[id] = {};
    return id;
  }

  revert(transaction) { }

  resolve(transaction) { }

  undo(transaction, jump) { }

  redo(transaction, jump) { }

  rollforward(transaction, jump) { }

  audit(id) { }

  push(id) { }

  constructor(keyword, start) {
    super(keyword, start);
  }
}
