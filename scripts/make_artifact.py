"""Usage: EXPORT=1 npx next build && python3 scripts/make_artifact.py .next-export <out-folder>

Turn the Next.js static export into a single-page claude.ai artifact with hash routing."""
import os, re, shutil, sys

SRC = sys.argv[1]   # .next-export
OUT = sys.argv[2]   # artifact folder

ROUTES = [  # (export file, hash, title)
    ("index.html", "about", "About"),
    ("projects.html", "projects", "Projects"),
    ("projects/tax-memo-tool.html", "project-tax-memo-tool", "Tax Memo Tool"),
    ("projects/corporate-taxation-weekly-briefing.html", "project-corporate-taxation-weekly-briefing", "Corporate Taxation Weekly Briefing"),
    ("projects/bookkeeping-agent-pipeline.html", "project-bookkeeping-agent-pipeline", "Bookkeeping Agent Pipeline"),
    ("projects/clearwater-intelligence.html", "project-clearwater-intelligence", "ClearWater Intelligence"),
    ("projects/paige.html", "project-paige", "Paige"),
    ("projects/passerby.html", "project-passerby", "Passerby"),
    ("skills.html", "skills", "Skills"),
    ("resume.html", "resume", "Resume"),
    ("contact.html", "contact", "Contact"),
]
ROUTE_MAP = {"/": "about", "/projects": "projects", "/skills": "skills", "/resume": "resume", "/contact": "contact"}
for f, h, _ in ROUTES:
    if f.startswith("projects/"):
        ROUTE_MAP["/" + f[:-5]] = h

def read(p):
    return open(os.path.join(SRC, p), encoding="utf8").read()

def rewrite(html):
    def link(m):
        attr, path = m.group(1), m.group(2)
        if path in ROUTE_MAP:
            return f'{attr}="#{ROUTE_MAP[path]}"'
        return f'{attr}="{path.lstrip("/")}"'
    html = re.sub(r'\b(href|src|poster)="(/[^"/][^"]*|/)"', link, html)
    html = re.sub(r"<script\b.*?</script>", "", html, flags=re.S)
    html = re.sub(r"<!--/?\$-->", "", html)
    return html

index = read("index.html")
body_class = re.search(r'<body class="([^"]+)"', index).group(1)

# Inline the stylesheet; fonts become relative files.
css_href = re.search(r'<link rel="stylesheet" href="/(_next/static/css/[^"]+)"', index).group(1)
css = read(css_href).replace("url(/_next/", "url(_next/").replace("url(../media/", "url(_next/static/media/")

aside = re.search(r"<aside\b.*?</aside>", index, re.S).group(0)
aside = re.sub(r'<span class="size-\[6px\][^"]*" aria-hidden="true"></span>', "", aside)
aside = aside.replace(' aria-current="page"', "")
aside = re.sub(r'class="flex items-center justify-between text-\[14px\][^"]*"', 'class="sbl"', aside)
aside = rewrite(aside)

mobile = re.search(r'<div class="lg:hidden print:hidden">.*?</header></div>', index, re.S).group(0)
mobile = rewrite(mobile)

sections = []
for f, h, title in ROUTES:
    page = read(f)
    m = re.search(r"<main\b[^>]*>(.*)</main>", page, re.S)
    inner = rewrite(m.group(1))
    sections.append(f'<section class="view" id="view-{h}" data-view="{h}" data-title="{title}" hidden>{inner}</section>')

main_open = re.search(r"<main\b[^>]*>", index).group(0)

EXTRA_CSS = """
:root { --muted-ink: #6b6b6b; }
body { background: var(--page); }
.sbl { display: flex; align-items: center; justify-content: space-between; font-size: 14px; color: var(--muted); transition: color .15s; }
.sbl:hover { color: var(--ink); }
.sbl.on { font-weight: 600; color: var(--ink); }
.sbl.on::after { content: ""; width: 6px; height: 6px; border-radius: 999px; background: var(--accent); }
#mm { position: fixed; inset: 64px 0 0 0; z-index: 40; background: var(--card); padding: 32px 20px; }
#mm ul { display: grid; gap: 20px; list-style: none; margin: 0; padding: 0; }
#mm a { font-family: var(--font-display); font-weight: 700; letter-spacing: -0.03em; font-size: 32px; color: var(--muted); display: flex; align-items: center; gap: 12px; }
#mm a.on { color: var(--ink); }
#mm a.on::after { content: ""; width: 8px; height: 8px; border-radius: 999px; background: var(--accent); }
#mm p { position: absolute; bottom: 32px; font-size: 12px; color: var(--muted); }
.preview-note { font-size: 11px; color: var(--muted); padding: 10px 20px 0; }
[data-tags][hidden] { display: none !important; }
"""

SCRIPT = r"""
(function () {
  var views = Array.prototype.slice.call(document.querySelectorAll('.view'));
  var names = views.map(function (v) { return v.dataset.view; });
  function show() {
    var h = (location.hash || '').slice(1);
    if (names.indexOf(h) < 0) h = 'about';
    views.forEach(function (v) {
      var on = v.dataset.view === h;
      if (!on) v.querySelectorAll('video').forEach(function (vid) { try { vid.pause(); } catch (e) {} });
      v.hidden = !on;
      if (on) document.title = v.dataset.title + ' · Rapha AI';
    });
    var section = h.indexOf('project-') === 0 ? 'projects' : h;
    document.querySelectorAll('.sbl, #mm a').forEach(function (a) {
      var on = a.getAttribute('href') === '#' + section;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    closeMenu();
    window.scrollTo(0, 0);
  }

  // Mobile menu
  var btn = document.querySelector('[aria-controls="mobile-menu"]');
  var menu = null;
  function closeMenu() {
    if (menu) { menu.remove(); menu = null; }
    document.body.style.overflow = '';
    if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open menu'); setBars(false); }
  }
  function setBars(open) {
    var bars = btn.querySelectorAll('span > span');
    if (bars.length < 2) return;
    bars[0].style.top = open ? '3px' : '0'; bars[0].style.transform = open ? 'rotate(45deg)' : '';
    bars[1].style.top = open ? '3px' : '6.5px'; bars[1].style.transform = open ? 'rotate(-45deg)' : '';
  }
  if (btn) btn.addEventListener('click', function () {
    if (menu) { closeMenu(); return; }
    menu = document.createElement('nav');
    menu.id = 'mobile-menu'; menu.setAttribute('aria-label', 'Primary');
    var html = '<div id="mm"><ul>';
    document.querySelectorAll('.sbl').forEach(function (a) {
      html += '<li><a href="' + a.getAttribute('href') + '" class="' + (a.classList.contains('on') ? 'on' : '') + '">' + a.textContent + '</a></li>';
    });
    html += '</ul><p>Law · Tax · AI</p></div>';
    menu.innerHTML = html;
    btn.closest('header').after(menu);
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    document.body.style.overflow = 'hidden';
    btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-label', 'Close menu'); setBars(true);
  });

  // Project filters
  var buttons = document.querySelectorAll('[data-filter]');
  var ON = ['border-ink', 'bg-ink', 'text-white'], OFF = ['border-hairline', 'text-ink', 'hover:border-ink'];
  var grid = buttons.length ? buttons[0].closest('.view') : null;
  var empty = null;
  if (grid) {
    empty = document.createElement('p');
    empty.className = 'mt-12 text-[14px] text-muted';
    empty.textContent = 'No projects with this tag yet.';
    empty.hidden = true;
    grid.querySelector('[aria-live]').appendChild(empty);
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.filter, shown = 0;
      buttons.forEach(function (o) {
        var on = o === b;
        o.setAttribute('aria-pressed', on ? 'true' : 'false');
        ON.forEach(function (c) { o.classList.toggle(c, on); });
        OFF.forEach(function (c) { o.classList.toggle(c, !on); });
      });
      grid.querySelectorAll('[data-tags]').forEach(function (card) {
        var ok = f === 'All' || card.dataset.tags.split('|').indexOf(f) >= 0;
        card.hidden = !ok; if (ok) shown++;
      });
      grid.querySelectorAll('[aria-live] > div, [data-other]').forEach(function (block) {
        block.hidden = !block.querySelector('[data-tags]:not([hidden])');
      });
      empty.hidden = shown > 0;
    });
  });

  window.addEventListener('hashchange', show);
  show();
})();
"""

page = f"""<title>Rapha AI</title>
<meta name="description" content="Law · Tax · AI portfolio of Rapheal Akuffo, J.D. candidate at Howard University School of Law.">
<style>{css}
{EXTRA_CSS}</style>
<div class="{body_class}">
<div class="lg:p-5 xl:px-[4.5vw] xl:py-5"><div class="mx-auto flex min-h-dvh max-w-[1200px] bg-card lg:min-h-[calc(100dvh-2.5rem)] lg:rounded-[20px]">
{aside}
<div class="min-w-0 flex-1">
{mobile}
{main_open}
{''.join(sections)}
</main>
</div></div></div>
</div>
<script>{SCRIPT}</script>
"""

if os.path.exists(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT)
# claude.ai reserves top-level names starting with "_", so fonts live in fonts/.
open(os.path.join(OUT, "index.html"), "w", encoding="utf8").write(page.replace("_next/static/media/", "fonts/"))

# Copy every relative asset the page references.
refs = set(re.findall(r'(?:href|src|poster)="((?:projects|_next)/[^"#]+|[a-z0-9-]+\.(?:pdf|jpg|jpeg|png|webp|svg))"', page))
refs |= set(re.findall(r"url\((_next/static/media/[^)]+)\)", page))
for r in sorted(refs):
    s = os.path.join(SRC, r)
    if not os.path.isfile(s):
        print("MISSING", r); continue
    d = os.path.join(OUT, r.replace("_next/static/media/", "fonts/"))
    os.makedirs(os.path.dirname(d), exist_ok=True)
    shutil.copy2(s, d)
print("page bytes", len(page))
for r in sorted(refs): print(r)
leftover = re.findall(r'(?:href|src|poster)="/[^"]*"', page)
print("absolute refs left:", leftover[:10])
