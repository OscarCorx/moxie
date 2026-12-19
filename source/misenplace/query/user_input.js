class UserInputQuery {
  static addEventListeners(m, h, r) {
    window.addEventListener("keydown", (e) => {
      const result = m.ID();
      m.setContent(result, {
        source: "/user_input/data",
        value: e.key.toLowerCase(),
        raw: e.key,
      });
      m.emit({
        event: "/event/keyboard/down",
        run: m.createRun(),
        result,
      });
    });
    window.addEventListener("keyup", (e) => {
      m.emit({
        event: "/event/keyboard/up",
        run: m.createRun(),
        value: e.key.toLowerCase(),
        raw: e.key,
      });
    });
    window.addEventListener("mousemove", (event) => {
      event.preventDefault();
      const state = m.accessComponent(m.endpoint, "/user_input", "endpoint");
      if (!state.mouse_target) return;
      m.emit({
        event: "/event/mouse/move",
        run: m.createRun(),
        x: event.clientX,
        y: event.clientY,
      });
    });
    window.addEventListener("mouseup", (event) => {
      const state = m.accessComponent(m.endpoint, "/user_input", "endpoint");
      if (!state.mouse_target) return;
      m.emit({
        event: "/event/mouse/up",
        run: m.createRun(),
        x: event.clientX,
        y: event.clientY,
      });
    });
  }

  static build(m, h, r) {
    const c = {
      source: "/user_input/state",
      move: true,
      edit: false,
      bind: false,
      big: false,
      buffer: "",
    };
    m.compose(c);
    m.setReference(m.endpoint, "/user_input", "endpoint", c.id);
  }

  static compile(m, h, r) {
    const a = {
      source: "/action_mapping",
    };
    const b = {
      source: "/bind_mapping",
    };
    const c = {
      source: "/move_mapping",
    };
    const d = {
      source: "/modifier_mapping",
    }

    const bindingIds = m.accessComponentIds("/user_input", "/user_input/binding", "entity");
    for (const bindingId of bindingIds) {
      const binding = m.accessComponent_("/user_input", "/user_input/binding", "entity", bindingId);
      a[binding.action] = binding.key;
      if (binding.mode === "/move") {
        c[binding.key] = binding.action;
      } else if (binding.mode === "/bind") {
        b[binding.key] = binding.action;
      } else if (binding.mode === "/modifier") {
        d[binding.key] = binding.action;
      }
    }
    m.compose(a);
    m.setReference(m.endpoint, "/action_mapping", "endpoint", a.id);
    m.compose(b);
    m.setReference(m.endpoint, "/bind_mapping", "endpoint", b.id);
    m.compose(c);
    m.setReference(m.endpoint, "/move_mapping", "endpoint", c.id);
    m.compose(d);
    m.setReference(m.endpoint, "/modifier_mapping", "endpoint", d.id);
  }

  static keyDown(m, h, r) {
    let event;

    const state = m.accessComponent(m.endpoint, "/user_input", "endpoint");
    if (state.bind) {
      event = this.bind(m, h, r);
    } else if (state.move) {
      event = this.move(m, h, r);
    } else if (state.edit) {
      event = this.edit(m, h, r);
    }
    return event;

  }

  static move(m, h, r) {
    const state = m.accessComponent(m.endpoint, "/user_input", "endpoint");
    const data = m.accessComponent(h.result, "/message/content", "message");

    const modifiers = m.accessComponent(m.endpoint, "/modifier_mapping", "endpoint");
    const modifier = modifiers[data.value];
    switch (modifier) {
      case "/event/user_input/bind":
        state.bind = true;
        return modifier;
      case "/event/user_input/return":
      case "/event/user_input/mode":
        state.move = false;
        state.edit = true;
        return modifier;
      case "/event/user_input/big":
        state.big = true;
        return modifier;
    }
    const event = m.accessComponent(m.endpoint, "/move_mapping", "endpoint")[data.value];
    data.big = state.big;
    return event;
  }

  static edit(m, h, r) {
    const state = m.accessComponent(m.endpoint, "/user_input", "endpoint", true);
    const navigation = m.accessComponent(m.endpoint, "/navigation", "endpoint", true);
    const property = m.accessComponent(navigation.current, "/face", "current");
    const component = m.accessComponent(navigation.current, "/secondary", "current");
    const field = m.accessComponent(navigation.current, "/primary", "current");
    const data = m.accessComponent(h.result, "/message/content", "message");

    const modifiers = m.accessComponent(m.endpoint, "/modifier_mapping", "endpoint");
    let event = modifiers[data.value];
    if (event === "/event/user_input/bind") {
      state.bind = true;
      return event;
    }
    if (event === "/event/user_input/mode") {
      state.move = true;
      state.edit = false;
      m.resetReference(m.endpoint, "/selection/list", "endpoint");
      state.buffer = "";
      state.selection = "";
      return event;
    }
    if (event === "/event/user_input/return") {
      if (state.selection && field.kind === "/entity") {
        event = "/event/user_input/select_entity";
      } else if (state.buffer && field.kind === "/entity") {
        event = "/event/user_input/create_entity";
        state.move = true;
        state.edit = false;
        m.setContent(r, {
          source: "/user_input/data",
          value: state.buffer,
        });
      } else if (state.buffer) {
        event = "/event/user_input/enter_value";
        m.setContent(r, {
          source: "/user_input/data",
          value: state.buffer,
        });
      }
      m.resetReference(m.endpoint, "/selection/list", "endpoint");
      state.buffer = "";
      state.selection = "";

      return event;
    }
    if (data.value.length === 1) {
      state.buffer += data.raw;
    }
    if (data.value === "backspace") {
      state.buffer = state.buffer.slice(0, -1);
    }
    return (field.kind === "/entity") ? "/event/user_input/select_update" : "/event/user_input/input_update";
  }

  static bind(m, v) {
    const bindings = m.accessComponent(m.endpoint, "/bind_mapping", "endpoint");
    return bindings[v];
  }

  static keyUp(m, h, r) {
    const state = m.accessComponent(m.endpoint, "/user_input", "endpoint");
    const modifiers = m.accessComponent(m.endpoint, "/modifier_mapping", "endpoint");
    const event = modifiers[h.value];
    if (event === "/event/user_input/big") {
      state.big = false;
      return "/event/user_input/unbig";
    } else if (event === "/event/user_input/bind") {
      state.bind = false;
      return "/event/user_input/unbind";
    }
  }

  static mousseDrag(m, h, r) {

  }

  static mouseMove(m, h, r) {

  }

  static mouseUp(m, h, r) {

  }

  static clickEntry(m, h, r) {
    const state = m.accessComponent(m.endpoint, "/user_input", "endpoint");
    state.move = false;
    state.edit = true;
  }
}
