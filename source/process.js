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
      this.emit({
        id: this.ID(),
        timestamp: Date.now(),
        source: "/message/header",
        event: "/event/initial/test",
        result,
        run,
      });
    });
    requestAnimationFrame(() => { this.animate(); });
  }

  process(endpoint, header) {
    const procedureRun = this.accessComponent(header.run, "/procedure/run", "run");
    const subscription = this.accessComponent(header.event, "/procedure/subscription", "event");
    if (header.event === "/event/render/query") {
      console.log("HERE WE GO")
    }
    if (!subscription || subscription.procedure !== procedureRun.procedure) return;

    const result = this.ID();
    console.log("MESSAGE", endpoint, subscription.message);
    const event = subscription.method(this, header, result);
    if (!event) return;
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

  animate() {
    const events = {};
    const timestamp = Date.now();
    for (const id of this.accessComponentIds("/animate", "/animation", "entity")) {
      const c = this.accessComponent_("/animate", "/animation", "entity", id);
      const a = this.accessComponent(c.procedure, "/procedure/animation", "procedure");
      if (!a.method) return;
      const event = a.method(this, c, timestamp);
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
const TESTING = new Process("/endpoint/alternate_view", "/channel/alternate_view", 2);
function starting() {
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
}
