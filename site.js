/* The only owner of the masthead, navigation and footer.
 *
 * A page opts in with <div data-site-header></div> and <div data-site-footer></div>.
 * The active nav item is derived from the URL, so adding a page means adding a mount.
 * No build step, no dependency.
 *
 * Trade-off: the chrome is rendered by this file, so without JavaScript (or if it
 * fails to load) a page has no header, nav or footer. Each page carries a one-line
 * <noscript> link back to the front page. That is the cost of one owner without a
 * build step; keep site.js in the same commit as the pages that depend on it.
 */
(function () {
  "use strict";

  var SITE = {
    title: "The CharlieKirkDay Chronicle",
    subtitle: "An independent public-record archive of Charlie Kirk, Erika Kirk &amp; Turning Point USA",
    nav: [
      { href: "/",         label: "Homepage" },
      { href: "/shooting", label: "The Shooting" },
      { href: "/charlie",  label: "Charlie Kirk" },
      { href: "/erika",    label: "Erika Kirk" },
      { href: "/tpusa",    label: "Turning Point USA" }
    ]
  };

  var FOOTER =
    '<footer class="paper-footer">' +
      "<span>THE CHARLIEKIRKDAY CHRONICLE</span>" +
      "<span>INDEPENDENT PUBLIC-RECORD ARCHIVE \u00B7 CLAIMS GRADED A\u2013D</span>" +
    "</footer>";

  /* "/charlie/", "/charlie/index.html" and "/charlie" all compare equal.
     Match is exact: the nav links are root-relative, so the site is served from
     the domain root. An unrecognised path falls back to Home. */
  function normalize(pathname) {
    var path = pathname.replace(/index\.html$/i, "").replace(/\/+$/, "").toLowerCase();
    return path === "" ? "/" : path;
  }

  function activeHref(path) {
    for (var i = 0; i < SITE.nav.length; i++) {
      if (SITE.nav[i].href === path) {
        return SITE.nav[i].href;
      }
    }
    return null;
  }

  function navHtml(active) {
    return SITE.nav.map(function (item) {
      return '<a href="' + item.href + '"' +
        (item.href === active ? ' class="active" aria-current="page"' : "") +
        ">" + item.label + "</a>";
    }).join("");
  }

  function headerHtml(active) {
    return '<header class="masthead">' +
        '<h1 class="paper-name"><a href="/">' + SITE.title + "</a></h1>" +
        '<p class="masthead-sub">' + SITE.subtitle + "</p>" +
      "</header>" +
      '<nav class="top-nav" aria-label="Main navigation">' + navHtml(active) + "</nav>";
  }

  var active = activeHref(normalize(location.pathname));
  var mounts = document.querySelectorAll("[data-site-header], [data-site-footer]");

  for (var i = 0; i < mounts.length; i++) {
    mounts[i].innerHTML = mounts[i].hasAttribute("data-site-header")
      ? headerHtml(active)
      : FOOTER;
  }
})();
