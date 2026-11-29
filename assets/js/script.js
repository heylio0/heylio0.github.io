    const body = document.body;
    let timer;

    function renderSecret() {
      const on = location.hash === "#secret";
      clearTimeout(timer);
      body.classList.toggle("secret-active", on);
      body.classList.toggle("secret-loading", on);
      if (on) {
        scrollTo(0, 0);
        timer = setTimeout(() => body.classList.remove("secret-loading"), 1000);
      }
    }

    addEventListener("hashchange", renderSecret);
    renderSecret();

    document.addEventListener("click", (e) => {
      if (!e.target.matches("body, .cf-page-wrapper, .cf-footer")) return;
      (document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen?.()
      )?.catch(() => {});
    });
  
