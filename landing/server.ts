// ycdri.org: landing page, access code, and the courses under /youth and /AI
import { createHmac } from "node:crypto";

const CODE = Bun.env.ACCESS_CODE ?? "";
// One cookie per course, so each course asks for the code itself.
const pass = (course: string) => `access_${course.slice(1)}=${createHmac("sha256", CODE).update(course).digest("hex")}`;
const COURSES: Record<string, string> = {
  "/youth": Bun.env.YOUTH_UPSTREAM ?? "http://commoncourses-ycdri-teen-program.railway.internal:8080",
  "/AI": Bun.env.AI_UPSTREAM ?? "", // empty until AI Education is deployed
};

const LIB = "https://mcarthurlibrary.org";
const UP = `${LIB}/wp-content/uploads`;

const page = (body: string, status = 200) =>
  new Response(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>York County Digital Risk Initiative</title>
<script>
let t; try { t = localStorage.getItem("theme"); } catch (e) {}
document.documentElement.dataset.theme = t || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
</script>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root { --bg: #fff; --card: #fff; --band: #f5f2f3; --text: #222; --muted: #555; --line: #ddd6d8; --accent: #860234; }
  :root[data-theme="dark"] { --bg: #17161a; --card: #222026; --band: #1d1b21; --text: #ece9e4; --muted: #b9b4ac; --line: #3b373f; --accent: #f08aa8; }
  body { background: var(--bg); color: var(--text); font: 17px/1.65 "Segoe UI", system-ui, -apple-system, Helvetica, Arial, sans-serif; }
  html { scroll-behavior: smooth; }
  .wrap { max-width: 1080px; margin: 0 auto; padding: 0 24px; }
  h1, h2, h3 { line-height: 1.2; }
  a { color: var(--accent); text-underline-offset: 3px; }
  header { border-bottom: 1px solid var(--line); background: var(--card); position: sticky; top: 0; z-index: 1; }
  header .wrap { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding-top: 12px; padding-bottom: 12px; }
  .logo img { display: block; width: 180px; height: auto; }
  :root[data-theme="dark"] .logo img { filter: brightness(0) invert(1); }
  nav { display: flex; flex-wrap: wrap; align-items: center; gap: 24px; font-size: .95rem; font-weight: 600; }
  nav a { color: var(--text); text-decoration: none; }
  nav a:hover { color: var(--accent); }
  #theme { font: inherit; font-size: .85rem; background: none; color: var(--muted); border: 1px solid var(--line); border-radius: 4px; padding: 4px 10px; cursor: pointer; }
  .hero { background: #860234; color: #fff; text-align: center; padding: 72px 0 128px; }
  h1 { font-size: clamp(2.1rem, 5.5vw, 3.4rem); max-width: 15em; margin: 0 auto 18px; }
  .hero p { font-size: 1.15rem; max-width: 36em; margin: 0 auto; }
  section { padding: 64px 0; }
  h2 { font-size: 1.8rem; margin-bottom: 8px; text-align: center; }
  h3 { font-size: 1.2rem; }
  .band { background: var(--band); }
  .note { color: var(--muted); max-width: 40em; margin: 0 auto 32px; text-align: center; }
  #courses { padding-top: 0; margin-top: -72px; scroll-margin-top: 160px; }
  section { scroll-margin-top: 70px; }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
  .card { display: flex; flex-direction: column; gap: 14px; padding: 32px; background: var(--card); border: 1px solid var(--line); border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.10); }
  .card h3 { font-size: 1.5rem; }
  .card .more { margin-top: auto; text-align: center; }
  .dates { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; list-style: none; }
  .dates li { width: 180px; background: var(--card); border: 1px solid var(--line); border-radius: 10px; overflow: hidden; text-align: center; }
  .dates .month { display: block; background: #860234; color: #fff; font-weight: 600; padding: 6px; }
  .dates .day { display: block; font-size: 2.6rem; font-weight: 700; line-height: 1.3; }
  .dates .weekday { display: block; color: var(--muted); font-size: .9rem; }
  .dates .place { display: block; font-weight: 600; line-height: 1.35; padding: 12px; }
  .center { text-align: center; margin-top: 28px; }
  .help { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; margin-top: 24px; }
  .help .card { box-shadow: none; }
  .more { display: inline-block; background: #860234; color: #fff; padding: 13px 22px; border-radius: 6px; text-decoration: none; font-weight: 600; overflow-wrap: anywhere; }
  .more:hover { background: #640127; }
  .logos { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 40px; background: #fff; padding: 28px; border-radius: 10px; margin-top: 24px; }
  .logos img { max-width: 100%; height: auto; }
  footer { background: #2a0a17; color: #e9dde1; padding: 40px 0; font-size: .95rem; text-align: center; }
  footer a { color: #fff; }
  form { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 24px 0; }
  input, form button { font: inherit; padding: 10px 14px; border: 1px solid var(--line); border-radius: 6px; background: var(--card); color: var(--text); }
  form button { background: #860234; border-color: #860234; color: #fff; cursor: pointer; font-weight: 600; }
  .error { color: var(--accent); font-weight: 600; margin-top: 12px; }
  .plain { padding-top: 72px; padding-bottom: 112px; text-align: center; }
  @media (max-width: 640px) { header { position: static; } .hero { padding-top: 48px; } .dates li { width: calc(50% - 8px); } }
</style>
</head>
<body>
<header><div class="wrap">
  <a class="logo" href="/"><img src="${UP}/mcarther-full-1-1.webp" alt="McArthur Library" width="180" height="52"></a>
  <nav><a href="/#courses">Courses</a><a href="/#programs">Programs</a><a href="/#help">Getting help</a><button id="theme" type="button"></button></nav>
</div></header>
<main>${body}</main>
<script>
const b = document.getElementById("theme"), r = document.documentElement;
const label = () => b.textContent = r.dataset.theme === "dark" ? "Light mode" : "Dark mode";
label();
b.onclick = () => { r.dataset.theme = r.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", r.dataset.theme); } catch (e) {} label(); };
</script>
</body>
</html>`, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });

// From the "AI: On Your Terms" flyer. Past dates drop off the page by themselves.
const SESSIONS = [
  ["2027-01-15", "Friday, January 15", "York Public Library"],
  ["2027-01-25", "Monday, January 25", "McArthur Library"],
  ["2027-02-03", "Wednesday, February 3", "Goodall Memorial Library"],
  ["2027-02-23", "Tuesday, February 23", "Kennebunk Free Library"],
  ["2027-03-10", "Wednesday, March 10", "Limerick Library"],
];
const contact = `<a href="tel:+12072869326">207-286-9326</a> or <a href="mailto:cleclair@mcarthurlibrary.org">cleclair@mcarthurlibrary.org</a>`;

const home = () => {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
  const upcoming = SESSIONS.filter(([day]) => day >= today);
  return page(`
<div class="hero"><div class="wrap">
  <h1>York County Digital Risk Initiative</h1>
  <p>The McArthur Library was awarded a grant from the Maine Connectivity Authority to develop interactive educational programs surrounding digital risk.</p>
</div></div>

<section id="courses" aria-label="Online courses"><div class="wrap">
  <div class="cards">
    <article class="card"><h3>Teen Programming</h3><p>Games and activities about cyberbullying, cyberstalking, AI chats and building online platforms.</p><a class="more" href="/youth">Open Teen Programming</a></article>
    <article class="card"><h3>AI Education</h3><p>The risks and benefits of AI, how to turn it off, and how to spot scams.</p>${COURSES["/AI"] ? '<a class="more" href="/AI">Open AI Education</a>' : "<p><em>Coming soon.</em></p>"}</article>
  </div>
  <p class="center">You will be asked for an access code.</p>
</div></section>

<section id="programs" class="band"><div class="wrap">
  <h2>AI: On Your Terms</h2>
  <p class="note">A free-choice, hands-on lunch and learn: explore AI and its effects, then practice using it or avoiding it on secure devices. Lunch is provided.</p>
  ${upcoming.length ? `<ul class="dates">${upcoming.map(([, date, place]) => {
    const [weekday, rest] = date.split(", ");
    const [month, day] = rest.split(" ");
    return `<li><span class="month">${month}</span><span class="day">${day}</span><span class="weekday">${weekday}, 12 pm</span><span class="place">${place}</span></li>`;
  }).join("")}</ul>` : `<p class="note">New dates will be posted on the library's page.</p>`}
  <p class="center">To register, contact Corie at ${contact}.</p>
</div></section>

<section id="help"><div class="wrap">
  <h2>Getting help</h2>
  <div class="help">
    <div class="card"><h3>Getting to a program</h3><p>Our Transportation Coordinator, Corie, can buy tickets and arrange a taxi, Uber, Lyft or assisted ride.</p></div>
    <div class="card"><h3>Ride reimbursement</h3><p>Eligible rideshare, taxi, bus and assisted-ride costs can be reimbursed. Bring your receipt to the program or email it to Corie.</p></div>
    <div class="card"><h3>One-on-one tech help</h3><p>Book an appointment at McArthur Library, or by phone or video. <a href="${LIB}/services/technology-classes-help/">TechHelp at McArthur</a></p></div>
  </div>
  <p class="center">Call ${contact}.</p>
</div></section>

<section><div class="wrap">
  <h2>Partners and sponsors</h2>
  <div class="logos">
    <img src="${UP}/mcarther-full-1-1.webp" alt="McArthur Library" width="220" height="64">
    <img src="${UP}/images-3.jpg" alt="Maine Connectivity Authority" width="220" height="63">
    <img src="${UP}/Combined.png" alt="Lifelong Communities Maine, University of Maine Center on Aging, CAPRA and Age-Friendly University" width="270" height="181">
  </div>
  <p class="center"><a class="more" href="${LIB}/ycdri">See more information: mcarthurlibrary.org/ycdri</a></p>
</div></section>

<footer><div class="wrap"><p>York County Digital Risk Initiative, McArthur Library</p><p>${contact}</p></div></footer>`);
};

const gate = (next: string, wrong = false) => page(`<div class="wrap plain"><h1>Enter the access code</h1>
<p>You need a code to open this course.</p>
${wrong ? '<p class="error" role="alert">That code is not right. Try again.</p>' : ""}
<form method="post" action="/enter">
  <input type="hidden" name="next" value="${next}">
  <input name="code" type="password" aria-label="Access code" placeholder="Access code" autocomplete="off" required autofocus>
  <button type="submit">Continue</button>
</form>
<a href="/">Back to the home page</a></div>`, wrong ? 403 : 200);

const notice = (title: string, text: string, status = 200) =>
  page(`<div class="wrap plain"><h1>${title}</h1><p>${text}</p><p><a href="/">Back to the home page</a></p></div>`, status);

const redirect = (to: string, headers: Record<string, string> = {}) =>
  new Response(null, { status: 303, headers: { location: to, ...headers } });

// The course apps assume they sit at the root, so prefix the paths they send back.
const prefixPaths = (text: string, prefix: string) =>
  text
    .replace(/(["'`(])\/(api|static|admin|course|plugins|game-editor|game)(?=[\/"'`?)])/g, `$1${prefix}/$2`)
    .replace(/href="\/"/g, `href="${prefix}/"`);

async function proxy(req: Request, prefix: string, upstream: string, path: string, search: string) {
  const headers = new Headers(req.headers);
  headers.delete("host");
  headers.delete("accept-encoding");
  headers.delete("if-none-match");
  headers.delete("if-modified-since");
  const res = await fetch(upstream + path + search, {
    method: req.method,
    headers,
    body: req.method === "GET" || req.method === "HEAD" ? undefined : await req.arrayBuffer(),
    redirect: "manual",
  });
  const out = new Headers(res.headers);
  out.delete("content-encoding");
  out.delete("content-length");
  const location = out.get("location");
  if (location?.startsWith("/")) out.set("location", prefix + location);
  const cookies = res.headers.getSetCookie();
  out.delete("set-cookie");
  for (const c of cookies) out.append("set-cookie", c.replace(/Path=\/(?=;|$)/i, `Path=${prefix}`));
  const type = out.get("content-type") ?? "";
  const body = /text\/html|text\/css|javascript|application\/json/.test(type)
    ? prefixPaths(await res.text(), prefix)
    : res.body;
  return new Response(body, { status: res.status, headers: out });
}

Bun.serve({
  port: Number(Bun.env.PORT ?? 8080),
  hostname: "0.0.0.0",
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/") return home();
    const secure = req.headers.get("x-forwarded-proto") === "https" ? "; Secure" : "";

    if (url.pathname === "/enter" && req.method === "POST") {
      const form = await req.formData();
      const next = String(form.get("next"));
      if (!(next in COURSES)) return redirect("/");
      const to = next;
      const typed = String(form.get("code")).trim().toUpperCase();
      if (!CODE || typed !== CODE.toUpperCase()) return gate(to, true);
      return redirect(to, { "set-cookie": `${pass(to)}; Path=/; HttpOnly; SameSite=Lax${secure}` });
    }

    const prefix = Object.keys(COURSES).find((p) => {
      const lower = url.pathname.toLowerCase();
      return lower === p.toLowerCase() || lower.startsWith(p.toLowerCase() + "/");
    });
    if (!prefix) return notice("Page not found", "There is nothing at this address.", 404);
    if (!url.pathname.startsWith(prefix)) return redirect(prefix + url.pathname.slice(prefix.length) + url.search);

    const allowed = CODE && req.headers.get("cookie")?.split("; ").includes(pass(prefix));
    if (!allowed) return gate(prefix);

    const upstream = COURSES[prefix];
    if (!upstream) return notice("AI Education", "This course is coming soon.");
    try {
      return await proxy(req, prefix, upstream, url.pathname.slice(prefix.length) || "/", url.search);
    } catch (err) {
      console.error("course unreachable", prefix, String(err));
      return notice("Course unavailable", "Please try again in a minute.", 502);
    }
  },
});
