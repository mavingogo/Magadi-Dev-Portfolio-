(function () {
  document.documentElement.classList.add("js");

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  var mq = window.matchMedia("(min-width: 761px)");

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".site-header") && nav.classList.contains("is-open")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      var returnFocus = nav.contains(document.activeElement);
      setOpen(false);
      if (returnFocus) {
        toggle.focus();
      }
    }
  });

  function handleViewportChange(e) {
    if (e.matches) {
      setOpen(false);
    }
  }

  if (mq.addEventListener) {
    mq.addEventListener("change", handleViewportChange);
  } else if (mq.addListener) {
    mq.addListener(handleViewportChange);
  }
})();
