class Application {
  start() {
    document.addEventListener(this.model.endpoint, (event) => {
      setTimeout(() => {
        this.process(this.model.endpoint, event.detail);
      }, event.detail.timeout || 0);
    });
    document.addEventListener(this.model.channel, (event) => {
      setTimeout(() => {
        console.log("CHANNEL", this.model.channel, event.detail);
        const header = event.detail[0];
        for (const c of event.detail.splice(1)) {
          this.model.setContent(header.result, c);
        }
        header.run = this.model.createRun();
        this.process(this.model.channel, header);
      }, event.detail.timeout || 0);
    });
    window.addEventListener("load", () => {
      const run = "/initial_load";
      this.model.setComponent({
        source: "/procedure/run",
        procedure: "/user_interface",
        run,
      });
      const result = this.model.ID();
      this.model.setContent(result, {
        source: "/user_input/data",
        value:"/schema/field",
      });
      this.model.emit({
        id: this.model.ID(),
        timestamp: Date.now(),
        source: "/message/header",
        event: "/event/initial/load",
        result,
        run,
      });
    });
    requestAnimationFrame(() => { this.animate(); });
  }

  process(endpoint, header) {
    const procedureRun = this.model.accessComponent(header.run, "/procedure/run", "run");
    // procedureRun.state should hold the current state of the run
    // Each event should trigger a query
    // Query should be a sequence of queries that build of the result to enhance the ECGraph
    // Upon completion, the result should be dumped to the actial model and the result released / audited
    // The end should be a singular event: if you want to cast multiple events, then come up with a name for them
    // In this way, results become transactions
    // Figure out how to do nested transactions / if we can avoid nesting
    //  Also, compare to manual and auto-manual procedures
    //
    // A result should have the transactional data
    // Data to update the data model with
    // And data to be broadcast
    // There should be a dump step with the event that dumps according to appropriate namespace
    //  Make this coordinate with REST endpoint design
    // A routine is composed of queries
    //     routines are executed async
    //     queries are executed synchronously
    //
    const subscriptionIds = this.model.accessComponentIds(header.event, "/procedure/subscription", "event");
    if (header.event === "/event/render/query") {
      console.log("HERE WE GO")
    }
    for (const subscriptionId of subscriptionIds) {
      const subscription = this.model.getComponent(subscriptionId);
      if (subscription.procedure !== procedureRun.procedure) continue;

      const result = this.model.ID();
      console.log("MESSAGE", endpoint, subscription.message);
      const event = subscription.routine(this.model, header, result);
      if (!event) continue;
      console.log("EVENT", event);
      const h = {
        id: this.model.ID(),
        timestamp: Date.now(),
        source: "/message/header",
        run: subscription.run || header.run,
        event,
        result,
      };
      this.model.emit(h);
    }
  }

  animate() {
    const events = {};
    const timestamp = Date.now();
    for (const id of this.model.accessComponentIds("/animate", "/animation", "entity")) {
      const c = this.model.getComponent(id);
      const a = this.model.accessComponent(c.procedure, "/procedure/animation", "procedure");
      if (!a.routine) return;
      const event = a.routine(this.model, c, timestamp);
      if (event) events[event] = c.run;
      if (c.complete) this.model.stopAnimation(c);
    }
    for (const event of Object.keys(events)) {
      this.model.emit({
        source: "/message/header",
        event: event,
        run: events[event],
        timestamp: Date.now(),
      })
    }
    requestAnimationFrame(() => { this.animate(); });
  }

  constructor(endpoint, channel) {
    this.model = new Model(endpoint, channel);
  }
}

function starting() {
  const core = new Application("/endpoint/core", "/channel/core", 1);
  const primaryView = new Application("/endpoint/primary_view", "/channel/primary_view", 1000000);
  const secondaryView = new Application("/endpoint/alternate_view", "/channel/alternate_view", 1);
  const again = new Application("/endpoint/a", "/channel/b", "c");

  COMMON.forEach((i) => {
    core.model.setComponent({...i});
    primaryView.model.setComponent({...i});
    // secondaryView.model.setComponent(i);
  });
  CORE.forEach((i) => { core.model.setComponent(i); });
  PRIMARY_VIEW.forEach((i) => { primaryView.model.setComponent(i); });
  core.start();
  primaryView.start();
}
