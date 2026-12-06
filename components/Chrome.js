import Link from "next/link";
import { site, rates } from "@/lib/site";
export function Header() {
  return (
    <header className="bar"><div className="wrap">
      <Link className="logo" href="/">{site.hindi}</Link>
      <nav aria-label="Main"><ul>
        <li><Link href="/menu/">रेट लिस्ट</Link></li>
        <li><Link href="/about/">हमारी कहानी</Link></li>
        <li><Link href="/contact/">पता</Link></li>
      </ul></nav>
    </div></header>
  );
}
export function Footer() {
  return (
    <footer className="foot"><div className="wrap">
      <b>{site.hindi} · {site.name}</b>
      <p>{site.address}{site.hours ? ` · ${site.hours}` : ""}</p>
      {site.phone && <p><a href={`tel:${site.phoneRaw}`}>{site.phone}</a></p>}
      <p>© {new Date().getFullYear()} {site.fullName}</p>
    </div></footer>
  );
}
export function RateList({ limit }) {
  return rates.slice(0, limit || rates.length).map(([t, items]) => (
    <section className="rate" key={t}>
      <h2>{t}</h2>
      <ul>{items.map(([h, e, p]) => (
        <li key={e}><b>{h}</b> <small>{e}</small><i />{p ? <em>₹{p}</em> : null}</li>
      ))}</ul>
    </section>
  ));
}
