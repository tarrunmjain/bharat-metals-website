/* Markup for the weight calculator page. */
module.exports = function (S) {
  const shapes = [["pipe", "Round pipe"], ["sqpipe", "Square pipe"], ["sheet", "Sheet / plate"], ["coil", "Coil"], ["wire", "Wire"], ["round", "Round bar / rod"], ["square", "Square bar"], ["hex", "Hex bar"], ["flat", "Flat bar"], ["angle", "Angle"], ["channel", "Channel"], ["circle", "Circle"]];
  const metals = [["ss", "Stainless steel"], ["al", "Aluminium"], ["br", "Brass"], ["cu", "Copper"]];
  const field = (name, label, ph) => `<label class="calc-field" data-field="${name}"><span>${label}</span><input type="number" name="${name}" min="0" step="any" inputmode="decimal" placeholder="${ph}"></label>`;
  const faqs = [
    ["How is stainless steel sheet weight calculated?", "Multiply length, width and thickness in millimetres, then multiply by the density and divide by one million. For SS 304 the density is 7.93 g/cm3, so a 1250 x 2500 x 2 mm sheet weighs about 49.6 kg."],
    ["How is stainless steel pipe weight calculated?", "For a round pipe, weight per metre in kg is (outside diameter minus wall thickness) x wall thickness x 0.0249 for SS 304, with sizes in millimetres."],
    ["Is the calculated weight exact?", "No. It is a theoretical weight. Actual weight varies with mill tolerance on thickness and size, so billing is done on the weighed quantity."],
  ];
  return `<main id="main" class="generated-page">
      <section class="page-hero section-pad"><div class="container text-flow"><nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="../">Home</a></li><li><span>Weight Calculator</span></li></ol></nav><p class="eyebrow">Free tool</p><h1>Stainless Steel Weight Calculator</h1><p>Stainless steel, aluminium, brass and copper. Choose the metal and shape, enter the size, and send us the result for a price. Looking for standard sizes? See the <a href="../weight-charts/">weight charts</a>.</p></div></section>
      <section class="section-pad compact-section"><div class="container"><form class="wcalc" id="weight-calc" novalidate>
        <div>
          <fieldset><legend>1. Metal</legend><div class="wpick">${metals.map(([v, l], i) => `<label><input type="radio" name="metal" value="${v}"${i ? "" : " checked"}>${l}</label>`).join("")}</div>
            <label class="calc-field" data-field="grade"><span>Stainless grade</span><select name="grade"><option value="7.93">SS 304 / 304L</option><option value="7.98">SS 316 / 316L</option><option value="7.8">SS 202</option><option value="7.7">SS 430</option><option value="7.9">SS 310 / 310S</option><option value="7.8">Duplex 2205</option></select></label></fieldset>
          <fieldset><legend>2. Shape</legend><div class="wpick">${shapes.map(([v, l], i) => `<label><input type="radio" name="shape" value="${v}" data-label="${l}"${i ? "" : " checked"}>${S[v]}${l}</label>`).join("")}</div></fieldset>
          <fieldset><legend>3. Size</legend><div class="wfields">
            <label class="calc-field"><span>Sizes are in</span><select name="unit"><option value="1">mm</option><option value="25.4">inch</option></select></label>
            <label class="calc-field" data-field="nb"><span>Pipe size (NB), optional</span><select name="nb"><option value="">Enter my own size</option></select></label>
            <label class="calc-field" data-field="sch"><span>Schedule</span><select name="sch"><option>5S</option><option>10S</option><option selected>40S</option><option>80S</option><option>160</option><option>XXS</option></select></label>
            <label class="calc-field" data-field="swg"><span>Thickness from SWG, optional</span><select name="swg"><option value="">Enter my own</option>${[[24, 0.559], [22, 0.711], [20, 0.914], [18, 1.219], [16, 1.626], [14, 2.032], [12, 2.642], [10, 3.251], [8, 4.064]].map(([g, t]) => `<option value="${t}">${g} SWG (${t} mm)</option>`).join("")}</select></label>
            ${field("od", "Outside diameter (OD)", "60.3")}${field("d", "Diameter (D)", "25")}${field("a", "Side / height (A or H)", "50")}${field("b", "Side / flange width (B)", "50")}${field("af", "Across flats (AF)", "24")}${field("w", "Width (W)", "1250")}${field("t", "Thickness (t)", "2")}${field("len", "Length in metres (L)", "6")}
            <label class="calc-field"><span>Number of pieces</span><input type="number" name="qty" min="1" step="1" value="1" inputmode="numeric"></label>
            <label class="calc-field"><span>Or enter total weight (kg)</span><input type="number" name="total" min="0" step="any" inputmode="decimal" placeholder="500"></label>
            <label class="calc-field"><span>Rate per kg, optional (Rs)</span><input type="number" name="rate" min="0" step="any" inputmode="decimal" placeholder="245"></label>
          </div></fieldset>
        </div>
        <aside class="wout" aria-live="polite"><div class="wfig" id="wfig">${S.pipe}</div><h2>Result</h2><p class="wbig" id="wbig">- kg</p><dl id="wlist"></dl><p id="wmsg">Enter the sizes to see the weight.</p><p class="button-row"><a class="button button-primary" id="wsend" href="https://wa.me/919941233888" target="_blank" rel="noopener" data-ga-event="click_whatsapp" data-ga-location="weight_calculator">Ask price on WhatsApp</a> <a class="button button-primary" href="../request-quote/">Request quote</a></p></aside>
      </form></div></section>
      <section class="section-pad compact-section"><div class="container text-flow"><h2>How the weight is worked out</h2><p>Weight is the area of the cross section multiplied by the length and the density of the metal. Densities used, in g/cm3: SS 304 7.93, SS 316 7.98, SS 202 7.80, SS 430 7.70, SS 310 7.90, duplex 2205 7.80, aluminium 2.70, brass 8.50, copper 8.96. The result is a theoretical weight; billing is on the actual weighed quantity.</p></div></section>
      <section class="section-pad"><div class="container text-flow"><h2>Frequently asked questions</h2><div class="faq-list">${faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section>
    </main>`;
};
