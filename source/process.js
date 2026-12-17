class Process extends Ledger {
  start() {
    document.addEventListener(this.endpoint, (event) => {
      setTimeout(() => {
        this.process(this.endpoint, event.detail);
      }, event.detail.timeout || 0);
    });
    document.addEventListener(this.channel, (event) => {
      setTimeout(() => {
        console.log("CHANNEL", this.channel, event.detail);
        const header = event.detail[0];
        for (const c of event.detail.splice(1)) {
          this.setContent(header.result, c);
        }
        header.run = this.createRun();
        this.process(this.channel, header);
      }, event.detail.timeout || 0);
    });
    window.addEventListener("load", () => {
      const run = "/initial_load";
      this.compose({
        source: "/procedure/run",
        procedure: "/user_interface",
        run,
      });
      const result = this.ID();
      this.setContent(result, {
        source: "/user_input/data",
        value:"/schema/field",
      });
      this.emit({
        id: this.ID(),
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
    const procedureRun = this.accessComponent(header.run, "/procedure/run", "run");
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
    const subscriptionIds = this.accessComponentIds(header.event, "/procedure/subscription", "event");
    if (header.event === "/event/render/query") {
      console.log("HERE WE GO")
    }
    for (const subscriptionId of subscriptionIds) {
      const subscription = this.getComponent(subscriptionId);
      if (subscription.procedure !== procedureRun.procedure) continue;

      const result = this.ID();
      console.log("MESSAGE", endpoint, subscription.message);
      const event = subscription.routine(this, header, result);
      if (!event) continue;
      console.log("EVENT", event);
      const h = {
        id: this.ID(),
        timestamp: Date.now(),
        source: "/message/header",
        run: subscription.run || header.run,
        event,
        result,
      };
      this.emit(h);
    }
  }

  animate() {
    const events = {};
    const timestamp = Date.now();
    for (const id of this.accessComponentIds("/animate", "/animation", "entity")) {
      const c = this.getComponent(id);
      const a = this.accessComponent(c.procedure, "/procedure/animation", "procedure");
      if (!a.routine) return;
      const event = a.routine(this, c, timestamp);
      if (event) events[event] = c.run;
      if (c.complete) this.stopAnimation(c);
    }
    for (const event of Object.keys(events)) {
      this.emit({
        source: "/message/header",
        event: event,
        run: events[event],
        timestamp: Date.now(),
      })
    }
    requestAnimationFrame(() => { this.animate(); });
  }

  constructor(endpoint, channel, start) {
    super(endpoint, channel, start);
  }
}

const core = new Process("/endpoint/core", "/channel/core");
const primaryView = new Process("/endpoint/primary_view", "/channel/primary_view", 1);
const secondaryView = new Process("/endpoint/alternate_view", "/channel/alternate_view", 2);

COMMON.forEach((i) => {
  core.compose({...i});
  primaryView.compose({...i});
  // secondaryView.compose(i);
});
CORE.forEach((i) => { core.compose(i); });
PRIMARY_VIEW.forEach((i) => { primaryView.compose(i); });
core.start();
primaryView.start();
