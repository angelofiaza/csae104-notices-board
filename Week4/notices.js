(() => {
  const notices = [
    {
      id: 1,
      title: "Clean Up Drive",
      date: "2026-10-12",
      category: "Academic",
      message: "Every section is required to clean their rooms and their areas to promote the cleanliness and odorliness of our school.",
    },
    {
      id: 2,
      title: "Students inside the campus past class hours",
      date: "2026-10-12",
      category: "General",
      message: "Students are not allowed to stay inside the campus past class hours without written approval from the Chancellor.",
    },
    {
      id: 3,
      title: "School's Asychronous Class Arrangement",
      date: "2026-10-12",
      category: "General",
      message: "The classes will be conducted Asychronous due to the inspection of our School.",
    },
  ];

  const list = document.querySelector("#list");
  const search = document.querySelector("#search");
  const empty = document.querySelector("#empty");

  const formatDate = (iso) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  function renderNotices(items) {
    list.innerHTML = ""; // clear the old list first
    empty.classList.toggle("hidden", items.length > 0);

    items.forEach((n) => {
      const card = document.createElement("article");
      card.className = "notice";

      const h3 = document.createElement("h3");
      h3.textContent = n.title;

      const meta = document.createElement("p");
      meta.className = "meta";
      const time = document.createElement("time");
      time.dateTime = n.date;
      time.textContent = formatDate(n.date);
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = n.category;
      meta.append(time, " · ", tag);

      const body = document.createElement("p");
      body.textContent = n.message;

      card.append(h3, meta, body);
      list.appendChild(card);
    });
  }

  renderNotices(notices);

  search.addEventListener("input", () => {
    const text = search.value.trim().toLowerCase();
    const matches = notices.filter(
      (n) =>
        n.title.toLowerCase().includes(text) ||
        n.message.toLowerCase().includes(text)
    );
    renderNotices(matches);
  });

})();