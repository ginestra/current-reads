(function () {
  const tabs = Array.from(document.querySelectorAll(".filter-tab"));
  const cards = Array.from(document.querySelectorAll(".book-card"));
  const panel = document.getElementById("book-grid");

  if (!tabs.length || !cards.length) {
    return;
  }

  const filters = {
    all: () => true,
    reading: (status) => status === "reading",
    finished: (status) => status === "finished",
    "want-to-read": (status) => status === "want-to-read",
  };

  function setActiveTab(filter) {
    tabs.forEach((tab) => {
      const isActive = tab.dataset.filter === filter;
      tab.setAttribute("aria-selected", String(isActive));
      if (panel && isActive) {
        panel.setAttribute("aria-labelledby", tab.id);
      }
    });
  }

  function applyFilter(filter) {
    const match = filters[filter] || filters.all;

    cards.forEach((card) => {
      const status = card.dataset.status;
      const visible = filter === "all" ? true : match(status);
      card.classList.toggle("is-hidden", !visible);
    });

    setActiveTab(filter);
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      applyFilter(filter);
      history.replaceState(null, "", filter === "all" ? "/" : `/#${filter}`);
    });

    tab.addEventListener("keydown", (event) => {
      const index = tabs.indexOf(tab);
      let nextIndex = index;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    });
  });

  const hash = window.location.hash.replace("#", "");
  if (hash && filters[hash]) {
    applyFilter(hash);
  }
})();
