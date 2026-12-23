// Renders the field entries and handles the filter chips.
(function () {
  var grid = document.getElementById("entry-grid");
  var chips = document.querySelectorAll(".chip");

  function render(filter) {
    grid.innerHTML = "";
    ENTRIES.forEach(function (entry) {
      if (filter !== "all" && entry.tag !== filter) return;
      var card = document.createElement("article");
      card.className = "card";
      var tag = document.createElement("div");
      tag.className = "tag";
      tag.textContent = entry.tag;
      var h = document.createElement("h3");
      h.textContent = entry.title;
      var p = document.createElement("p");
      p.textContent = entry.text;
      card.appendChild(tag);
      card.appendChild(h);
      card.appendChild(p);
      grid.appendChild(card);
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      render(chip.getAttribute("data-filter"));
    });
  });

  render("all");
})();
