class LedgerExpectation {
  static compareObject(object_0, object_1) {
    if (Object.keys(object_0).length == 0 && Object.keys(object_1) == 0) return true;
    if (Object.keys(object_0).length !== Object.keys(object_1).length) return false;
    return Object.keys(object_0).every((k) => object_0[k] === object_1[k]);
  }
  static compareArray(array_0, array_1){
    if (array_0.length !== array_1.length) return false;
    return array_0.every((value, index) => value === array_1[index]);
  }

  static testEmptyTransaction(m) {
    let transaction = m.transact();
    let entity_0 = "/entity_0";
    let entity1 = "/entity_1";
    let entity2 = "/entity_2";
    let source = "/testing_schema";
    let key = "key";

    let outputs = [];
    let output;
    output = m.firstChange(transaction, entity_0, source, key);
    outputs.push(this.compareObject(output, {}));
    output = m.lastChange(transaction, entity_0, source, key);
    outputs.push(this.compareObject(output, {}));
    output = m.accessChangeIds(transaction, entity_0, source, key);
    outputs.push(this.compareArray(output, []));
    output = m.accessChangeIdWindow(transaction, entity_0, source, key, "FAKE ID", 10);
    outputs.push(this.compareArray(output, []));
    output = m.incrementChange(transaction, entity_0, source, key, "FAKE ID");
    outputs.push(output === undefined);
    output = m.decrementChange(transaction, entity_0, source, key, "FAKE ID");
    outputs.push(output === undefined);
    output = m.accessChange(transaction, entity_0, source, key, "FAKE ID");
    outputs.push(this.compareObject(output, {}));
    output = m.accessChange(transaction, entity_0, source, key, undefined);
    outputs.push(this.compareObject(output, {}));
    console.log("ACCESS SHOULD BE NO-OP FOR EMPTY DATA", outputs.every((i) => i === true));
  }

  static testSingleChange(m) {
    let entity_0 = "/entity_0";
    let entity_1 = "/entity_1";
    let entity_2 = "/entity_2";
    let source = "/testing_schema";
    let key = "key";

    let outputs = [];
    let output;
    let transaction = m.transact();
    let component = {
      source,
      transaction,
      entity_0,
      entity_1
    };
    m.change(component);
    output = m.firstChange(transaction, entity_0, source, "entity_0");
    outputs.push(this.compareObject(output, component));
    output = m.lastChange(transaction, entity_0, source, "entity_0");
    outputs.push(this.compareObject(output, component));
    output = m.accessChangeIds(transaction, entity_0, source, "entity_0");
    outputs.push(this.compareArray(output, [component.id]));
    output = m.accessChangeIdWindow(transaction, entity_0, source, "entity_0", component.id, 10);
    outputs.push(this.compareArray(output, [component.id]));
    output = m.incrementChange(transaction, entity_0, source, "entity_0", component.id);
    outputs.push(component.id === output);
    output = m.decrementChange(transaction, entity_0, source, "entity_0", component.id);
    outputs.push(component.id === output);
    output = m.accessChange(transaction, entity_0, source, "entity_0", component.id);
    outputs.push(this.compareObject(output, component));
    console.log("ACCESS SHOULD STORE 1 CHANGE", outputs.every((i) => i === true));
  }

  static testMultipleChange(m) {

  }
}
