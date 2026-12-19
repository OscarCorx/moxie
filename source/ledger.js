class Ledger  extends Model{
  id() { return this._currentId++; }

  firstChange(transaction, entity, schema, key) {
    let e = this._entities[transaction][entity] || {};
    let ids = e[`${schema}#${key}`] || {};
    let idList = Object.keys(ids);
    for (let i = 0; i < idList.length; i++) {
      if (!ids[idList[i]]) continue;
      const component = this._components[transaction][idList[i]] || {};
      if (component.inactive) continue;
      return component;
    }

    e = this._entities[this.transaction][entity] || {};
    ids = e[`${schema}#${key}`] || {};
    idList = Object.keys(ids);
    for (let i = 0; i < idList.length; i++) {
      if (!ids[idList[i]]) continue;
      const component = this._components[this.transaction][idList[i]] || {};
      return component;
    }
    return [];
  }

  lastChange(transaction, entity, schema, key) {
    let e = this._entities[transaction][entity] || {};
    let ids = e[`${schema}#${key}`] || {};
    let idList = Object.keys(ids);
    for (let i = idList.length - 1; i >= 0; i--) {
      if (!ids[idList[i]]) continue;
      const component = this._components[transaction][idList[i]] || {};
      if (component.inactive) continue;
      return component;
    }

    e = this._entities[this.transaction][entity] || {};
    ids = e[`${schema}#${key}`] || {};
    idList = Object.keys(ids);
    for (let i = idList.length - 1; i >= 0; i--) {
      if (!ids[idList[i]]) continue;
      const component = this._components[this.transaction][idList[i]] || {};
      return component;
    }
    return [];
  }

  accessChangeIds(transaction, entity, schema, key) {
    const activeKeys = [];

    let e = this._entities[this.transaction][entity] || {};
    const ids = e[`${schema}#${key}`] || {};
    e = this._entities[transaction][entity] || {};
    const txIds = e[`${schema}#${key}`] || {};
    Object.assign(ids, txIds);
    const keys = Object.keys(ids);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!ids[k]) continue;
      activeKeys.push(Number(k));
    }
    return activeKeys;
  }

  accessChangeIdWindow(transaction, entity, schema, key, id, size) {
    const activeKeys = [];

    let e = this._entities[this.transaction][entity] || {};
    const ids = e[`${schema}#${key}`] || {};
    e = this._entities[transaction][entity] || {};
    const txIds = e[`${schema}#${key}`] || {};
    Object.assign(ids, txIds);
    const keys = Object.keys(ids);
    let count = 0;
    let index = 0;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!ids[k]) continue;
      activeKeys.push(Number(k));
      if (k === id) index = count;
      count++;
    }
    const page = Math.floor(index / size);
    return activeKeys.slice(page * size, size + page * size);
  }

  incrementChange(transaction, entity, schema, key, id, jump = 1) {
    const activeKeys = [];

    let e = this._entities[this.transaction][entity] || {};
    const ids = e[`${schema}#${key}`] || {};
    e = this._entities[transaction][entity] || {};
    const txIds = e[`${schema}#${key}`] || {};
    Object.assign(ids, txIds);
    const keys = Object.keys(ids);
    let count = 0;
    let index = 0;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!ids[k]) continue;
      activeKeys.push(Number(k));
      if (k === id) index = count;
      count++;
    }
    if (index + jump > count - 1) return activeKeys[count - 1];
    return activeKeys[index + jump];
  }

  decrementChange(transaction, entity, schema, key, id, jump = 1) {
    const activeKeys = [];

    let e = this._entities[this.transaction][entity] || {};
    const ids = e[`${schema}#${key}`] || {};
    e = this._entities[transaction][entity] || {};
    const txIds = e[`${schema}#${key}`] || {};
    Object.assign(ids, txIds);
    const keys = Object.keys(ids);
    let count = 0;
    let index = 0;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!ids[k]) continue;
      activeKeys.push(Number(k));
      if (k === id) index = count;
      count++;
    }
    if (index - jump < 0) return activeKeys[0];
    return activeKeys[index - jump];
  }

  accessChange(transaction, entity, schema, key, id) {
    const component = this._components[transaction][id] || this._components[this.transaction][id] || {};
    return (component.inactive) ? {} : component;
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
    this._components[change.transaction][change.id] = { ...change };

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
    if (!this._entities[transaction][entity][property]) this._entities[transaction][entity][property] = {};
    if (replace) {
      this._entities[transaction][entity][property] = { id: true };
      return;
    }
    this._entities[transaction][entity][property][id] = true;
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

  rollforward(jump) { }

  snapshot(transaction) {}

  audit(transaction) { }

  constructor(keyword, start) {
    super(keyword, start);
  }
}
