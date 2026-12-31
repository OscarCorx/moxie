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
        header.run = this.runProcedure("/user_interface");
        this.process(this.channel, header);
      }, event.detail.timeout || 0);
    });
    window.addEventListener("load", () => {
      const run = this.runProcedure("/user_interface");
      this.change(this.transaction, {
        source: "/procedure/run",
        procedure: "/user_interface",
        run,
      });
      const result = this.id();
      this.setContent(result, {
        source: "/user_input/data",
        value:"/schema/field",
      });
      this.emit({
        id: this.id(),
        timestamp: Date.now(),
        source: "/message/header",
        event: "/event/initial/load",
        result,
        run,
      });
      this.emit({
        id: this.id(),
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
    const procedureRun = this.firstChange(this.transaction, header.run, "/procedure/run", "run");
    const subscription = this.firstChange(this.transaction, header.event, "/procedure/subscription", "event");
    if (!subscription || subscription.procedure !== procedureRun.procedure) return;

    const result = this.id();
    console.log("MESSAGE", endpoint, subscription.message);
    const event = subscription.method(this, subscription, header, result);
    if (!event) return;
    console.log("EVENT", event);
    const h = {
      id: this.id(),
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
    // for (const id of this.accessComponentIds("/animate", "/animation", "entity")) {
    //   const c = this.accessComponent_("/animate", "/animation", "entity", id);
    //   const a = this.firstChange(this.transaction, c.procedure, "/procedure/animation", "procedure");
    //   if (!a.method) return;
    //   const event = a.method(this, c, timestamp);
    //   if (event) events[event] = c.run;
    //   if (c.complete) this.stopAnimation(c);
    // }
    // for (const event of Object.keys(events)) {
    //   this.emit({
    //     source: "/message/header",
    //     event: event,
    //     run: events[event],
    //     timestamp: Date.now(),
    //   })
    // }
    requestAnimationFrame(() => { this.animate(); });
  }

  constructor(keyword, start) {
    super(keyword, start);
  }
}
function starting() {
  const core = new Process("/core", 1);

  COMPONENTS.forEach((i) => {
    core.change(core.transaction, {...i});
  });
  core.start();
}
