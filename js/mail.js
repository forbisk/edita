/* Public address, split so a simple scraper does not see a mailto in HTML.
   Keep this in step with every <noscript> fallback. */
(function () {
  var user = "edita.pociute";
  var domain = "gmail.com";
  var address = user + "@" + domain;
  var slots = document.querySelectorAll("[data-email]");
  for (var i = 0; i < slots.length; i++) {
    var link = document.createElement("a");
    link.href = "mailto:" + address;
    link.textContent = address;
    slots[i].appendChild(link);
  }
})();
