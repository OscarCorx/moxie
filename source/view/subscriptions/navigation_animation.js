COMPONENTS.push(
  {
    source: "/procedure/animation",
    procedure: "/slide/card",
    speed: 90,
    routine: (m, c, t) => {
      const event = Animate.cardSlide(m, c);
      switch (event) {
        case "/event/render/card_slide":
          Render.full(m, h);
          m.setComponent({
            source: "/message/header",
            result: r,
            event: "/command/render/full",
          });
          break;
        case "/event/render/card_slide_complete":
        Render.full(m, h);
          m.setComponent({
            source: "/message/header",
            result: r,
            event: "/command/render/paint",
          });
          break;
      }
    },
  },
);
