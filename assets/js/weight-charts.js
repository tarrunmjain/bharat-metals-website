/* Size search for the weight charts. */
document.querySelectorAll("[data-wsearch]").forEach(function (input) {
  var box = input.closest(".wblock");
  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase().replace(/\s+/g, "");
    box.querySelectorAll("tbody tr").forEach(function (tr) {
      var first = tr.cells[0].textContent.toLowerCase().replace(/\s+/g, "");
      tr.hidden = q !== "" && first.indexOf(q) !== 0;
    });
  });
});
