/* Bharat Metals weight calculator. Sizes in mm or inch, length in metres. */
(function () {
  var form = document.getElementById("weight-calc");
  if (!form) return;
  var DENSITY = { al: 2.7, br: 8.5, cu: 8.96 };
  var METAL = { ss: "Stainless steel", al: "Aluminium", br: "Brass", cu: "Copper" };
  // fields shown, and cross-section area in sq mm (null when the sizes cannot be right)
  var SHAPES = {
    pipe: { f: ["nb", "sch", "od", "t", "len"], a: function (v) { return v.t * 2 < v.od ? Math.PI * (v.od - v.t) * v.t : null; } },
    sqpipe: { f: ["a", "b", "t", "swg", "len"], a: function (v) { return v.t * 2 < Math.min(v.a, v.b) ? v.a * v.b - (v.a - 2 * v.t) * (v.b - 2 * v.t) : null; } },
    sheet: { f: ["w", "t", "swg", "len"], a: function (v) { return v.w * v.t; } },
    coil: { f: ["w", "t", "swg", "len"], a: function (v) { return v.w * v.t; } },
    wire: { f: ["d", "len"], a: function (v) { return Math.PI * v.d * v.d / 4; } },
    round: { f: ["d", "len"], a: function (v) { return Math.PI * v.d * v.d / 4; } },
    square: { f: ["a", "len"], a: function (v) { return v.a * v.a; } },
    hex: { f: ["af", "len"], a: function (v) { return 0.8660254 * v.af * v.af; } },
    flat: { f: ["w", "t", "len"], a: function (v) { return v.w * v.t; } },
    angle: { f: ["a", "b", "t", "len"], a: function (v) { return v.t < Math.min(v.a, v.b) ? v.t * (v.a + v.b - v.t) : null; } },
    channel: { f: ["a", "b", "t", "len"], a: function (v) { return v.t * 2 < v.a && v.t < v.b ? v.t * (v.a + 2 * v.b - 2 * v.t) : null; } },
    circle: { f: ["d", "t", "swg"], a: function (v) { return Math.PI * v.d * v.d / 4; } }
  };
  var SIZES = { od: "OD", d: "D", a: "A", b: "B", af: "AF", w: "W", t: "t" };
  var el = form.elements;
  var pipes = window.BM_PIPES || [];
  pipes.forEach(function (p, i) { el.nb.add(new Option(p.nps + " inch (DN" + p.dn + ")", i)); });

  function pick(name) { return form.querySelector("[name=" + name + "]:checked").value; }
  function num(name) { var n = parseFloat(el[name].value); return isFinite(n) && n > 0 ? n : NaN; }
  function fmt(n) { return n >= 100 ? n.toFixed(1) : n >= 1 ? n.toFixed(2) : n.toFixed(3); }

  function layout() {
    var shape = pick("shape"), fields = SHAPES[shape].f;
    form.querySelectorAll("[data-field]").forEach(function (row) {
      var f = row.getAttribute("data-field");
      row.hidden = f === "grade" ? pick("metal") !== "ss" : fields.indexOf(f) === -1;
    });
    document.getElementById("wfig").innerHTML = form.querySelector("[name=shape]:checked").parentNode.querySelector("svg").outerHTML;
  }

  function fromTables(changed) {
    if (pick("shape") === "pipe" && (changed === "nb" || changed === "sch" || changed === "unit") && el.nb.value !== "") {
      var p = pipes[+el.nb.value], wall = p.wall[el.sch.value], unit = +el.unit.value;
      el.od.value = +(p.od / unit).toFixed(4);
      el.t.value = wall ? +(wall / unit).toFixed(4) : "";
    }
    if (changed === "od" || changed === "t") el.nb.value = "";
    if (changed === "swg" && el.swg.value) el.t.value = +(+el.swg.value / +el.unit.value).toFixed(4);
  }

  function calculate() {
    var key = pick("shape"), shape = SHAPES[key], metal = pick("metal"), unit = +el.unit.value;
    var density = metal === "ss" ? +el.grade.value : DENSITY[metal];
    var v = {}, parts = [], missing = false;
    shape.f.forEach(function (f) {
      if (!SIZES[f]) return;
      var n = num(f);
      if (isNaN(n)) missing = true;
      v[f] = n * unit;
      parts.push(SIZES[f] + " " + el[f].value);
    });
    var big = document.getElementById("wbig"), list = document.getElementById("wlist"), msg = document.getElementById("wmsg"), send = document.getElementById("wsend");
    function stop(text) { big.textContent = "- kg"; list.innerHTML = ""; msg.textContent = text; send.href = "https://wa.me/919941233888"; }
    if (missing) return stop(key === "pipe" && el.nb.value !== "" ? "That schedule is not defined for this pipe size." : "Enter the sizes to see the weight.");
    var area = shape.a(v);
    if (area === null) return stop("Check the sizes: the thickness is too large for this shape.");

    var len = key === "circle" ? v.t / 1000 : num("len");
    var perMetre = key === "circle" ? NaN : area * density / 1000;
    var each = area * len * density / 1000;
    var qty = num("qty") || 1, total = num("total"), rate = num("rate");
    var rows = [], head = "";
    if (perMetre) rows.push(["Per metre", fmt(perMetre) + " kg"]);
    if (!isNaN(total)) {
      if (!isNaN(each)) { rows.push(["One piece", fmt(each) + " kg"], ["Pieces in " + fmt(total) + " kg", fmt(total / each)]); }
      if (perMetre) rows.push(["Total length in " + fmt(total) + " kg", fmt(total / perMetre) + " m"]);
      head = fmt(total) + " kg";
    } else if (!isNaN(each)) {
      rows.push(["One piece", fmt(each) + " kg"], ["Pieces", qty]);
      total = each * qty;
      head = fmt(total) + " kg";
    } else {
      head = fmt(perMetre) + " kg/m";
    }
    if (rate && total) rows.push(["Value at Rs " + rate + "/kg", "Rs " + Math.round(total * rate).toLocaleString("en-IN") + " + GST"]);
    big.textContent = head;
    list.innerHTML = rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + r[1] + "</dd>"; }).join("");
    msg.textContent = "Theoretical weight.";
    var name = METAL[metal] + (metal === "ss" ? " (" + el.grade.options[el.grade.selectedIndex].text + ")" : "");
    var shapeName = form.querySelector("[name=shape]:checked").getAttribute("data-label");
    var text = "Hello Bharat Metals, please quote: " + name + " " + shapeName + ", " + parts.join(", ") + (unit === 1 ? " mm" : " inch") +
      (key !== "circle" && !isNaN(len) ? ", length " + len + " m" : "") + (isNaN(num("total")) ? ", qty " + qty : "") + (total ? ", about " + fmt(total) + " kg" : "");
    send.href = "https://wa.me/919941233888?text=" + encodeURIComponent(text);
  }

  form.addEventListener("input", function (e) {
    var name = e.target.name;
    if (name === "shape" || name === "metal") {
      if (name === "shape") ["od", "d", "a", "b", "af", "w", "t", "nb", "swg"].forEach(function (f) { el[f].value = ""; });
      layout();
    }
    fromTables(name);
    calculate();
  });
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  layout();
  calculate();
})();
