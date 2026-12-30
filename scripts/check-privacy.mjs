import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = "http://127.0.0.1:3268";
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3268"], { windowsHide: true });
let browser;
try {
  server.stderr.pipe(process.stderr);
  for (let i = 0; i < 50; i++) {
    if (await fetch(base + "/privacy").catch(() => null)) break;
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  const site = "https://letsfygure.com";
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.equal(urls.filter(url => url === site + "/privacy").length, 1);
  for (const url of urls) {
    const res = await fetch(url.replace(site, base));
    assert.equal(res.status, 200, url);
    const html = await res.text();
    assert.match(html, /<footer[\s\S]*href="\/privacy"/, url);
    if (url.endsWith("/career")) assert.match(html, /career-privacy[^<]*<a[^>]*href="\/privacy"/);
  }
  console.log("Sitemap and footer", urls.length);
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" });
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  page.setDefaultTimeout(6500);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  let chats = 0;
  await page.route("https://embed.tawk.to/**", r => {
    chats++;
    return r.fulfill({ contentType: "text/javascript", body: "window.Tawk_API.onLoad()" });
  });
  assert.equal((await page.goto(base + "/privacy")).status(), 200);
  assert.equal((await page.reload()).status(), 200);
  assert.equal(await page.title(), "Privacy Policy | LetsFygure");
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("link[rel=canonical]").getAttribute("href"), site + "/privacy");
  const internal = await page.locator('a[href^="/"]').evaluateAll(as => as.map(a => a.pathname));
  for (const path of new Set(internal)) assert.ok(urls.includes(site + (path === "/" ? "" : path)), path);
  assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "index, follow");
  assert.equal(await page.locator('meta[property="og:url"]').getAttribute("content"), site + "/privacy");
  assert.equal(await page.locator('meta[name="twitter:card"]').getAttribute("content"), "summary_large_image");
  for (const name of ["description","robots","og:title","og:description","og:url","og:image","twitter:title","twitter:card","twitter:image"]) {
    assert.ok(await page.locator('meta[name="'+name+'"],meta[property="'+name+'"]').getAttribute("content"));
  }
  const schema = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(s => JSON.parse(s)).find(s => s["@graph"]);
  assert.deepEqual(schema["@graph"].map(x => x["@type"]), ["WebPage","BreadcrumbList"]);
  const toc = page.locator('nav[aria-label="Policy contents"]');
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 820 });
    await page.evaluate(() => window.scrollTo(0,0));
    if (width < 901 && !(await toc.locator("details").evaluate(el => el.open))) await toc.locator("summary").press("Enter");
    const links = toc.locator("a:visible");
    assert.equal(await links.count(), 22);
    assert.ok(await links.evaluateAll(as => as.every(a => document.querySelector(a.hash))));
    await links.nth(9).press("Enter");
    await page.waitForURL("**/privacy#client-data");
    const top = await page.locator("#client-data").evaluate(el => el.getBoundingClientRect().top);
    assert.ok(top >= 70 && top < 220);
    if (width === 1440) assert.ok((await toc.boundingBox()).y > 0);
    assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth && document.documentElement.scrollWidth <= innerWidth));
    if (width === 1440 || width === 390) {
      const result = await new AxeBuilder({ page }).analyze();
      console.log("axe",result.violations.map(v => [v.id,v.nodes.map(n=>n.target.join(" ")).slice(0,4).join(",")]));
      assert.equal(result.violations.length, 0);
    }
    await page.evaluate(() => window.scrollTo(0,document.body.scrollHeight));
    await page.locator('footer a[href="/privacy"]').click({trial:true});
    console.log(width, "anchor, overflow and footer checks passed");
  }
  await page.setViewportSize({width:1280,height:850});
  await page.getByLabel("Open live chat").click();
  await page.getByText("Keep off",{exact:true}).click();
  assert.equal(chats,0);
  await page.getByLabel("Open live chat").click();
  await Promise.all([page.waitForRequest("https://embed.tawk.to/**"),page.getByText("Allow chat",{exact:true}).click()]);
  assert.equal(chats,1);
  await page.getByText("Chat settings",{exact:true}).click();
  await Promise.all([page.waitForEvent("load"),page.getByText("Turn off and reload").click()]);
  assert.equal(chats,1);
  await page.route("**/api/contact", r => r.fulfill({status:201,json:{ok:true,saved:true,emailDelivered:true}}));
  await page.goto(base+"/contact");
  for (const quote of [false,true]) {
    if (quote) await page.locator(".floating-quote").click();
    const form = page.locator(quote?".quote-form":".contact-form");
    await form.locator('a[href="/privacy"]').waitFor();
    const consent = form.locator("[name=privacyConsent]");
    assert.equal(await consent.isChecked(),false);
    for (const [name,value] of Object.entries({fullName:"Test Person",email:"test@example.com",country:"India",company:"Example",requirements:"Testing this local enquiry form",...(quote?{phone:"1234567890"}:{})})) {
      await form.locator("[name="+name+"]").fill(value);
    }
    await form.locator("select[name=service]").selectOption({index:1});
    assert.equal(await form.evaluate(f=>f.checkValidity()), false);
    await consent.check();
    await form.evaluate(f=>f.requestSubmit());
    await page.getByText(/Opening WhatsApp shares/).nth(Number(quote)).waitFor();
  }
  console.log("Chat and forms passed",errors);
  assert.deepEqual(errors,[]);
} finally {
  server.kill();
  await browser?.close();
}


