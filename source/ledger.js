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
    const schema = this._entities[this.transaction][change.source];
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
    for (const fieldId of schema[`/schema/field#parent`]) {
      const field = this.accessChange(change.transaction, change.source, "/schema/field", "parent", fieldId);
      if (!change[field.key]) continue;
      switch (field.kind) {
        case "/entity":
          this.setProperty(change.transaction, change[field.key], change.source, field.key, change.id);
          break;
      }
    }
  }

  setProperty(transaction, entity, schema, key, id, replace) {
    if (!this._entities[transaction][entity]) this._entities[transaction][entity] = { };
    const property = `${schema}#${key}`;
    if (!this._entities[transaction][entity][property]) this._entities[transaction][entity][property] = {};
    if (replace) {
      this._entities[transaction][entity][property] = { id: true };
      return;
    }
    this._entities[transaction][entity][property][id] = true;
  }

  resetProperty(transaction, entity, schema, key) {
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

  removeProperty(transaction, entity, schema, key, id) {
    if (!this._entities[transaction][entity]) return;
    const property = `${schema}#${key}`;
    if (!this._entities[transaction][entity][property]) return;
    const index = this._entities[transaction][entity][property].indexOf(id);
    if (this._entities[transaction][entity][property].indexOf(id) === -1) return;
    this._entities[transaction][entity][property].splice(index);
  }

  transact() {
    const transaction = this.id();
    this._components[transaction] = {};
    this._entities[transaction] = {};
    const id = this.id();
    this._components[this.transaction][id] = {
      id,
      source: "/transaction/transact",
      transaction,
      timestamp: Date.now(),
    }
    this._entities[this.transaction][transaction] = {
      "/transaction/transact": {
        [id]: true,
      }
    };
    return transaction;
  }

  revert(transaction) {
    this._components[transaction] = { };
    this._entities[transaction] = { };

    if (!this._entities[this.transaction][transaction]["/transaction/action"]) {
      this._entities[this.transaction][transaction]["/transaction/action"] = {};
    }
    const id = this.id();
    this._entities[this.transaction][transaction]["/transaction/action"][id] = true;
    this._components[this.transaction][id] = {
      id,
      source: "/transaction/revert",
      transaction,
      timestamp: Date.now(),
    }
  }

  rollUp(upstream, downstream) {
    for (const entity of Object.keys(this._entities[upstream])) {
      if (!this._entities[downstream][entity]) this._entities[downstream][entity] = {};
      for (const property of Object.keys(this._entities[upstream][entity])) {
        if (!this._entities[downstream][entity][property]) this._entities[downstream][entity][property] = {};
        Object.assign(this._entities[upstream][entity][property], this._entities[downstream][entity][property]);
      }
    }
    for (const component of Object.keys(this._components[upstream])) {
      if (!this._components[downstream][component]) this._components[downstream][component] = {};
      Object.assign(this._components[upstream][component][property], this._components[downstream][component][property]);
    }

    if (!this._entities[this.transaction][downstream]["/transaction/action"]) {
      this._entities[this.transaction][downstream]["/transaction/action"] = {};
    }
    let id = this.id();
    this._entities[this.transaction][downstream]["/transaction/action"][id] = true;
    this._components[this.transaction][id] = {
      id,
      source: "/transaction/roll_up",
      transaction,
      timestamp: Date.now(),
    }
    if (!this._entities[this.transaction][downstream]["/transaction/change"]) {
      this._entities[this.transaction][downstream]["/transaction/change"] = {};
    }
    id = this.id();
    this._entities[this.transaction][downstream]["/transaction/change"][id] = true;
    this._components[this.transaction][id] = {
      id,
      source: "/transaction/change",
      transaction,
      timestamp: Date.now(),
    }
  }

  push(transaction, channel) { }

  runProcedure(procedure) {
    const c = {
      source: "/procedure/run",
      procedure: "/user_interface",
      transaction: this.transact(),
      run: this.ID(),
    };
    this.compose(c);

    return c.run;
  }

  constructor(keyword, start) {
    super(keyword, start);
  }
}
