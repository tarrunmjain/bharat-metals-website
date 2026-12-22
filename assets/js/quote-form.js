/* Bharat Metals quote form: builds a ready-to-send WhatsApp or email message. Nothing is stored or sent by the page itself. */
(function () {
  var form = document.getElementById("quote-form");
  if (!form) return;
  var status = document.getElementById("quote-form-status");
  var WHATSAPP = "919941233888";
  var EMAIL = "stainlesssteeldealers@gmail.com";

  function val(name) {
    var el = form.querySelector("[name=" + name + "]");
    if (!el) return "";
    if (el.type === "checkbox") return el.checked ? "Yes" : "";
    return (el.value || "").trim();
  }

  function message() {
    var lines = ["Hello Bharat Metals, please quote for:", ""];
    var fields = [["Product", "product"], ["Grade", "grade"], ["Size / thickness", "size"], ["Quantity", "quantity"], ["Finish", "finish"], ["Delivery location", "location"], ["Test certificate (MTC) needed", "mtc"], ["Notes", "notes"], ["Name / company", "name"]];
    for (var i = 0; i < fields.length; i++) {
      var v = val(fields[i][1]);
      if (v) lines.push(fields[i][0] + ": " + v);
    }
    return lines.join("\n");
  }

  function ready() {
    var missing = [];
    if (!val("product")) missing.push("product");
    if (!val("size")) missing.push("size or thickness");
    if (!val("quantity")) missing.push("quantity");
    if (missing.length) {
      status.textContent = "Please fill in: " + missing.join(", ") + ".";
      return false;
    }
    return true;
  }

  function track(method) {
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", { method: method, form_name: "quote_form", page_path: window.location.pathname });
    }
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); });
  form.querySelector("[data-send=whatsapp]").addEventListener("click", function () {
    if (!ready()) return;
    track("whatsapp");
    status.textContent = "Opening WhatsApp. You can attach a drawing or photo there before you send.";
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message()), "_blank", "noopener");
  });
  form.querySelector("[data-send=email]").addEventListener("click", function () {
    if (!ready()) return;
    track("email");
    status.textContent = "Opening your email app. You can attach a drawing there before you send.";
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Quote request: " + val("grade") + " " + val("product")) + "&body=" + encodeURIComponent(message());
  });
})();
