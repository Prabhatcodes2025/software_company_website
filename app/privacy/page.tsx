import Link from "next/link";
import { company } from "@/lib/site";
import { withSocial } from "@/lib/social-metadata";
import { effective, sections, updated } from "./policy";
import styles from "./privacy.module.css";

const title = "Privacy Policy";
const description = "Learn how LetsFygure collects, uses, protects and manages personal information across its website, project enquiries and digital services.";
const url = company.url + "/privacy";

export const metadata = {
  ...withSocial({ title, description, alternates: { canonical: url } }),
  robots: { index: true, follow: true }
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", name: title, url, description, dateModified: updated,
      inLanguage: "en", breadcrumb: { "@id": url + "#breadcrumb" } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: company.url + "/" },
      { "@type": "ListItem", position: 2, name: title, item: url }
    ] }
  ]
};

function date(value: string) {
  return <time dateTime={value}>{new Date(value).toLocaleDateString("en-GB", {
    dateStyle: "long", timeZone: "UTC"
  })}</time>;
}

function Contents() {
  return <ol>{sections.map(({ id, title }, i) =>
    <li key={id}><a href={"#" + id}><span aria-hidden>{String(i + 1).padStart(2, "0")}</span>{title}</a></li>
  )}</ol>;
}

export default function PrivacyPage() {
  return <article className={styles.policy}>
    <header className={styles.hero}>
      <div className="shell">
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">{title}</span></nav>
        <h1>{title}</h1>
        <div className={styles.dates}>
          <span>Effective date <strong>{effective ? date(effective) : "Pending approval"}</strong></span>
          <span>Last updated <strong>{date(updated)}</strong></span>
        </div>
      </div>
    </header>
    <div className={"shell " + styles.layout}>
      <nav aria-label="Policy contents" className={styles.contents}>
        <div><strong>On this page</strong><Contents /></div>
        <details><summary>On this page</summary><Contents /></details>
      </nav>
      <div className={styles.copy}>
        {sections.map(({ id, title, text }, i) =>
          <section id={id} key={id} tabIndex={-1}>
            <h2><a href={"#" + id}><span aria-hidden>{String(i + 1).padStart(2, "0")}</span>{title}</a></h2>
            {text.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {id === "cookies" && <a href="https://help.tawk.to/article/what-are-tawkto-cookies-and-what-do-they-do">View tawk.to’s cookie and storage details</a>}
            {id === "contact" && <address>
              <strong>{company.name}</strong>
              <a href={"mailto:" + company.email}>{company.email}</a>
              <a href={"tel:" + company.phone.replace(/\s/g, "")}>{company.phone}</a>
              {company.address}
            </address>}
          </section>
        )}
      </div>
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
  </article>;
}
