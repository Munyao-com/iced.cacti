// Iced Cacti: builds the video list and gallery from the content files, plays a video on click, sends the form.
(function () {
  var CHANNEL = "https://www.youtube.com/@icedcacti";
  var esc = function (s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  // Lines still marked NEEDED are notes for Zikki to fill in; the live site leaves them out.
  var line = function (s) { return /^NEEDED/.test(s || "") ? "" : esc(s); };
  var field = function (label, s) { var t = line(s); return t ? "<dt>" + label + "</dt><dd>" + t + "</dd>" : ""; };
  // YouTube's picture shows only after a yes (privacy/consent.js). Until then the card shows
  // the painting the video is about, from this site, or a plain background.
  var thumb = function (v) { return v.youtubeId ? "https://i.ytimg.com/vi/" + v.youtubeId + "/hqdefault.jpg" : ""; };
  var own = function (v) { return v.art_slug ? "assets/media/" + v.art_slug + ".jpg" : (v.youtubeId ? "" : "assets/media/hidden-moment-800.jpg"); };
  var player = document.getElementById("player");

  function play(v) {
    if (!v.youtubeId) { window.open(CHANNEL, "_blank", "noopener"); return; }
    MunyaoPrivacy.play(player, v.youtubeId, v.title);
    player.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function cue(v) {
    player.innerHTML = '<button class="player__btn" type="button" aria-label="Play ' + esc(v.title) + '"><img data-yt-src="' + thumb(v) + '" data-yt-fallback="' + own(v) + '" alt=""><span>▶ Play</span></button>';
    player.querySelector("button").addEventListener("click", function () { play(v); });
  }

  fetch("content/videos.json").then(function (r) { return r.json(); }).then(function (data) {
    var list = data.videos || [];
    var art = list.filter(function (v) { return v.art_slug; });
    var rest = list.filter(function (v) { return !v.art_slug; });
    if (art.length) cue(art[0]); else if (list.length) cue(list[0]);
    var card = function (v) {
      var el = document.createElement("article");
      el.className = "ep";
      var painting = v.art_slug
        ? '<dt>The painting</dt><dd><a href="https://undiscovartist.com/artwork/' + encodeURIComponent(v.art_slug) + '">' + esc(v.art_title) + "</a></dd>"
        : "";
      el.innerHTML =
        '<button class="ep__thumb" type="button" data-yt-bg="' + thumb(v) + '" data-yt-fallback="' + own(v) + '" aria-label="Play ' + esc(v.title) + '"></button>' +
        '<div class="ep__body"><h3>' + line(v.title) + "</h3><dl>" + painting +
        field("What it is about", v.about) +
        field("How the story is told", v.how) +
        "</dl></div>";
      el.querySelector("button").addEventListener("click", function () { play(v); });
      return el;
    };
    var box = document.getElementById("episodes");
    art.forEach(function (v) { box.appendChild(card(v)); });
    var more = document.getElementById("episodes-more");
    rest.forEach(function (v) { more.appendChild(card(v)); });
    MunyaoPrivacy.apply();
  });

  fetch("content/gallery.json").then(function (r) { return r.json(); }).then(function (data) {
    var box = document.getElementById("gallery");
    (data.items || []).forEach(function (it) {
      var img = '<img src="' + esc(it.src) + '" alt="' + esc(it.title) + '" loading="lazy">';
      var fig = document.createElement("figure");
      fig.innerHTML = (it.link ? '<a href="' + esc(it.link) + '">' + img + "</a>" : img) + "<figcaption>" + esc(it.title) + "</figcaption>";
      box.appendChild(fig);
    });
  });

  var form = document.querySelector("[data-ic-form]");
  if (form) form.addEventListener("submit", function (e) {
    if (!window.fetch) return;
    e.preventDefault();
    var status = form.querySelector(".form__status");
    status.textContent = "Sending…";
    fetch(form.getAttribute("data-ajax"), { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
      .then(function (r) { if (!r.ok) throw 0; form.reset(); status.textContent = "Thank you! We got your message and will write back."; })
      .catch(function () { status.textContent = "That did not send. Please email zikki@munyao.com."; });
  });
})();
