/* Bharat Metals metal weight calculator. All sizes in mm, length in metres. */
(function () {
  var form = document.getElementById("weight-calc");
  if (!form) return;

  var DENSITY = {
    "304": 7.93, "316": 7.98, "202": 7.8, "430": 7.7, "310": 7.9, "2205": 7.8,
    "aluminium": 2.7, "copper": 8.96, "brass": 8.5
  };
  // Each shape: fields to show, and cross-section area in square mm (or null if sizes are invalid).
  var SHAPES = {
    sheet: { fields: ["thickness", "width", "lengthmm"], area: null },
    roundpipe: { fields: ["od", "wall", "length"], area: function (v) { return v.wall * 2 < v.od ? Math.PI * (v.od - v.wall) * v.wall : null; } },
    sqpipe: { fields: ["sidea", "sideb", "wall", "length"], area: function (v) { return v.wall * 2 < Math.min(v.sidea, v.sideb) ? 2 * v.wall * (v.sidea + v.sideb - 2 * v.wall) : null; } },
    roundbar: { fields: ["dia", "length"], area: function (v) { return Math.PI * v.dia * v.dia / 4; } },
    squarebar: { fields: ["sidea", "length"], area: function (v) { return v.sidea * v.sidea; } },
    hexbar: { fields: ["af", "length"], area: function (v) { return 0.8660254 * v.af * v.af; } },
    flat: { fields: ["width", "thickness", "length"], area: function (v) { return v.width * v.thickness; } },
    angle: { fields: ["sidea", "sideb", "thickness", "length"], area: function (v) { return v.thickness < Math.min(v.sidea, v.sideb) ? v.thickness * (v.sidea + v.sideb - v.thickness) : null; } }
  };

  var shapeSel = form.querySelector("[name=shape]");
  var out = document.getElementById("weight-result");

  function showFields() {
    var wanted = SHAPES[shapeSel.value].fields;
    var rows = form.querySelectorAll("[data-field]");
    for (var i = 0; i < rows.length; i++) {
      var on = wanted.indexOf(rows[i].getAttribute("data-field")) !== -1;
      rows[i].hidden = !on;
    }
  }

  function num(name) {
    var el = form.querySelector("[name=" + name + "]");
    var n = el ? parseFloat(el.value) : NaN;
    return isFinite(n) && n > 0 ? n : NaN;
  }

  function fmt(n) {
    return n >= 100 ? n.toFixed(1) : n >= 10 ? n.toFixed(2) : n.toFixed(3);
  }

  function calculate() {
    var shape = SHAPES[shapeSel.value];
    var v = {};
    for (var i = 0; i < shape.fields.length; i++) {
      v[shape.fields[i]] = num(shape.fields[i]);
      if (isNaN(v[shape.fields[i]])) { out.textContent = "Enter all sizes to see the weight."; return; }
    }
    var density = DENSITY[form.querySelector("[name=material]").value];
    var each;
    if (shapeSel.value === "sheet") {
      each = v.thickness * v.width * v.lengthmm * density / 1e6;
    } else {
      var area = shape.area(v);
      if (area === null) { out.textContent = "Check the sizes: the wall or thickness is too large for this section."; return; }
      each = area * v.length * density / 1000;
    }
    var qty = num("qty");
    if (isNaN(qty)) qty = 1;
    var total = each * qty;
    var text = "Approximate weight: " + fmt(each) + " kg per piece";
    if (qty !== 1) text += ", " + fmt(total) + " kg for " + qty + " pieces";
    text += ".";
    var rate = num("rate");
    if (!isNaN(rate)) text += " At Rs " + rate + " per kg, about Rs " + Math.round(total * rate).toLocaleString("en-IN") + " before taxes and transport.";
    out.textContent = text;
  }

  shapeSel.addEventListener("change", function () { showFields(); calculate(); });
  form.addEventListener("input", calculate);
  form.addEventListener("submit", function (e) { e.preventDefault(); calculate(); });
  showFields();
  calculate();
})();
