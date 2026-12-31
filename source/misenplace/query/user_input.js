class UserInputQuery {
  static addEventListeners(m, h, r) {
    window.addEventListener("keydown", (e) => {
      const result = m.id();
      m.setContent(result, {
        source: "/user_input/data",
        value: e.key.toLowerCase(),
        raw: e.key,
      });
      m.emit({
        event: "/event/keyboard/down",
        run: m.runProcedure("/user_interface"),
        result,
      });
    });
    window.addEventListener("keyup", (e) => {
      m.emit({
        event: "/event/keyboard/up",
        run: m.runProcedure("/user_interface"),
        value: e.key.toLowerCase(),
        raw: e.key,
      });
    });
    window.addEventListener("mousemove", (event) => {
      event.preventDefault();
      const state = m.firstChange(m.transaction, m.endpoint, "/user_input", "endpoint");
      if (!state.mouse_target) return;
      m.emit({
        event: "/event/mouse/move",
        run: m.runProcedure("/user_interface"),
        x: event.clientX,
        y: event.clientY,
      });
    });
    window.addEventListener("mouseup", (event) => {
      const state = m.firstChange(m.transaction, m.endpoint, "/user_input", "endpoint");
      if (!state.mouse_target) return;
      m.emit({
        event: "/event/mouse/up",
        run: m.runProcedure("/user_interface"),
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
    m.change(m.transaction, c);
    m.setProperty(m.transaction, m.endpoint, "/user_input", "endpoint", c.id);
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

    const bindingIds = m.accessChangeIds(m.transaction, "/user_input", "/user_input/binding", "entity");
    for (const bindingId of bindingIds) {
      const binding = m.accessChange(m.transaction, "/user_input", "/user_input/binding", "entity", bindingId);
      a[binding.action] = binding.key;
      if (binding.mode === "/move") {
        c[binding.key] = binding.action;
      } else if (binding.mode === "/bind") {
        b[binding.key] = binding.action;
      } else if (binding.mode === "/modifier") {
        d[binding.key] = binding.action;
      }
    }
    m.change(m.transaction, a);
    m.setProperty(m.transaction, m.endpoint, "/action_mapping", "endpoint", a.id);
    m.change(m.transaction, b);
    m.setProperty(m.transaction, m.endpoint, "/bind_mapping", "endpoint", b.id);
    m.change(m.transaction, c);
    m.setProperty(m.transaction, m.endpoint, "/move_mapping", "endpoint", c.id);
    m.change(m.transaction, d);
    m.setProperty(m.transaction, m.endpoint, "/modifier_mapping", "endpoint", d.id);
  }

  static keyDown(m, h, r) {
    let event;

    const state = m.firstChange(m.transaction, m.endpoint, "/user_input", "endpoint");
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
    const state = m.firstChange(m.transaction, m.endpoint, "/user_input", "endpoint");
    const data = m.firstChange(m.transaction, h.result, "/message/content", "message");

    const modifiers = m.firstChange(m.transaction, m.endpoint, "/modifier_mapping", "endpoint");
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
    const event = m.firstChange(m.transaction, m.endpoint, "/move_mapping", "endpoint")[data.value];
    data.big = state.big;
    return event;
  }

  static edit(m, h, r) {
    const state = m.lastChange(m.transaction, m.endpoint, "/user_input", "endpoint");
    const navigation = m.lastChange(m.transaction, m.endpoint, "/navigation", "endpoint");
    const property = m.firstChange(m.transaction, navigation.current, "/face", "current");
    const component = m.firstChange(m.transaction, navigation.current, "/secondary", "current");
    const field = m.firstChange(m.transaction, navigation.current, "/primary", "current");
    const data = m.firstChange(m.transaction, h.result, "/message/content", "message");

    const modifiers = m.firstChange(m.transaction, m.endpoint, "/modifier_mapping", "endpoint");
    let event = modifiers[data.value];
    if (event === "/event/user_input/bind") {
      state.bind = true;
      return event;
    }
    if (event === "/event/user_input/mode") {
      state.move = true;
      state.edit = false;
      m.setProperty(m.transaction, m.endpoint, "/selection/list", "endpoint");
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
      m.setProperty(m.transaction, m.endpoint, "/selection/list", "endpoint");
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
    const bindings = m.firstChange(m.transaction, m.endpoint, "/bind_mapping", "endpoint");
    return bindings[v];
  }

  static keyUp(m, h, r) {
    const state = m.firstChange(m.transaction, m.endpoint, "/user_input", "endpoint");
    const modifiers = m.firstChange(m.transaction, m.endpoint, "/modifier_mapping", "endpoint");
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
    const state = m.firstChange(m.transaction, m.endpoint, "/user_input", "endpoint");
    state.move = false;
    state.edit = true;
  }
}
