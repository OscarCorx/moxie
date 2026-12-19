class Ledger  extends Model{
  //ININE ALL this. METHOD REFERENCES
  id() { return this._currentId++; }

  firstChange(transaction, entity, schema, key) {
    const e = this._entities[entity] || {};
    let tx = e[transaction] || {};
    let ids = tx[`${schema}#${key}`] || [];
    if (ids.length) {
      const id = `${transaction}#${ids[0]}`
      return this._components[id] || {};
    }

    tx = e[transaction] || {};
    ids = tx[`${schema}#${key}`] || [];
    const id = `${transaction}#${ids[0]}`
    return this._components[id] || {};
  }

  lastChange(transaction, entity, schema, key) {
    const e = this._entities[entity] || {};
    let tx = e[transaction] || {};
    let ids = tx[`${schema}#${key}`] || [];
    if (ids.length) {
      const id = `${transaction}#${ids[ids.length - 1]}`
      return this._components[id] || {};
    }

    tx = e[transaction] || {};
    ids = tx[`${schema}#${key}`] || [];
    const id = `${transaction}#${ids[ids.length - 1]}`
    return this._components[id] || {};
  }

  accessChangeIds(transaction, entity, schema, key) {
    const e = this._entities[entity];
    if (!e) return [];
    let tx = e[transaction] || {};
    const transactionIds = tx[`${schema}#${key}`] || [];
    tx = e[this.endpoint] || {};
    const enpointIds = tx[`${schema}#${key}`] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    return ids;
  }

  accessChangeIdWindow(transaction, entity, schema, key, id, size) {
    const e = this._entities[entity];
    if (!e) return [];
    let tx = e[transaction] || {};
    const transactionIds = tx[`${schema}#${key}`] || [];
    tx = e[this.endpoint] || {};
    const enpointIds = tx[`${schema}#${key}`] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    const index = ids.indexOf(id);
    if (index === -1) return ids.slice(0, size);
    const page = Math.floor(index / size);
    return ids.slice(page * size, size + page * size);
  }

  incrementChange(transaction, entity, schema, key, id, jump = 1) {
    const e = this._entities[entity];
    if (!e) return [];
    let tx = e[transaction] || {};
    const transactionIds = tx[`${schema}#${key}`] || [];
    tx = e[this.endpoint] || {};
    const enpointIds = tx[`${schema}#${key}`] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    let i = ids.indexOf(id);
    i += jump;
    if (i >= ids.length) i = ids.length - 1;
    return this._components[`${transaction}#${ids[i]}`];
  }

  decrementChange(transaction, entity, schema, key, id, jump = 1) {
    const e = this._entities[entity];
    if (!e) return [];
    let tx = e[transaction] || {};
    const transactionIds = tx[`${schema}#${key}`] || [];
    tx = e[this.endpoint] || {};
    const enpointIds = tx[`${schema}#${key}`] || [];
    const ids = [...new Set([...transactionIds, ...enpointIds])];
    let i = ids.indexOf(id);
    i = i - jump;
    if (i<= 0) i = 0;
    return this._components[`${transaction}#${ids[i]}`];
  }

  accessChange(transaction, entity, schema, key, id) {
    return this._components[`${transaction}#${id}`] || this._components[`${this.endpoint}#${id}`] || {};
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
    this._components[id] = { ...change };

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
    if (!this._entities[entity]) this._entities[entity] = { };
    /* ENSURE TRANSACTION */
    if (!this._entities[entity][transaction]) this._entities[entity][transaction] = {};
    /* ENSURE PROPERTY */
    const property = `${schema}#${key}`;
    if (!this._entities[entity][transaction][property]) this._entities[entity][transaction][property] = [];
    if (replace) {
      this._entities[entity][transaction][property] = [id];
      return;
    }
    if (this._entities[entity][transaction][property].indexOf(id) !== -1) return;
    this._entities[entity][transaction][property].push(id);
  }

  resetChange(transaction, entity, schema, key) {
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

  transact() {
    return this.ID();
  }

  revert(transaction) { }

  resolve(transaction) { }

  undo(transaction, jump) { }

  redo(transaction, jump) { }

  rollforward(transaction, jump) { }

  audit(id) { }

  push(id) { }

  constructor(endpoint, channel, start) {
    super(endpoint, channel, start);
  }
}
