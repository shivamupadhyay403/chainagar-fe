import Link from "next/link";
import { site } from "@/lib/site";
export const metadata = { title: "Address & Timings", description: "Find Chai Nagar in Bhadohi, Uttar Pradesh: address, timings and phone.", alternates: { canonical: "/contact/" } };
export default function Contact() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Chai Nagar " + site.address)}`;
  return (<section className="sec"><div className="wrap">
    <h1 className="pg">दुकान का पता</h1>
    <p className="big">{site.address}</p>
    {site.hours && <p className="big">{site.hours}</p>}
    <p style={{marginTop:"1rem"}}>
      <a className="btn y" href={map}>Google Maps पर खोलिए</a>
      {site.phone && <a className="btn" href={`tel:${site.phoneRaw}`}>फ़ोन करें: {site.phone}</a>}
    </p>
    {/* TODO: fill address, hours and phone in lib/site.js; they appear here automatically. */}
  </div></section>);
}
