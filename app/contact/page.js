import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "Address & Timings", description: "Find Chai Nagar in Bhadohi, Uttar Pradesh: address, timings and phone.", alternates: { canonical: "/contact/" } };

const tips = [
  ["गरम-गरम", "Sabse achhi chai taza ubaal par milti hai, isliye subah aur shaam ki bheed mein bhi thoda ruk jaiye."],
  ["साथ आइए", "Dost aur parivaar ke saath baithne ki jagah hai. Akele aayenge to bhi koi na koi baat karne wala mil jaayega."],
  ["भुगतान", "TODO: batayiye ki UPI / cash dono chalte hain ya nahi."],
  ["पार्सल", "TODO: parcel ya delivery ho to yahan likhiye."],
];

export default function Contact() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Chai Nagar " + site.address)}`;
  const wa = site.phoneRaw ? `https://wa.me/${site.phoneRaw.replace(/\D/g, "")}` : "";

  // Only include fields that are filled in, so the SEO data never says something false.
  const ld= {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: site.fullName,
    url: site.url,
    description: site.description,
    address: { "@type": "PostalAddress", streetAddress: site.address, addressCountry: "IN" },
  };
  if (site.phoneRaw) ld.telephone = site.phoneRaw;

  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

    <section className="sec"><div className="wrap">
      <h1 className="pg">दुकान का पता</h1>
      <p className="big">{site.address}</p>
      {site.hours && <p className="big">{site.hours}</p>}
      <p style={{marginTop:"1rem"}}>
        <a className="btn y" href={map}>Google Maps पर खोलिए</a>
        {site.phone && <a className="btn" href={`tel:${site.phoneRaw}`}>फ़ोन करें: {site.phone}</a>}
        {wa && <a className="btn" href={wa}>WhatsApp</a>}
      </p>
      {/* TODO: fill address, hours and phone in lib/site.ts; they appear here automatically. */}
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">पता और समय</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Ek nazar mein</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:"1.2rem",marginTop:"1.5rem"}}>
        <div className="board" style={{padding:"1.3rem"}}>
          <h3 style={{marginTop:0}}>पता</h3>
          <p style={{marginBottom:0}}>{site.address}</p>
        </div>
        <div className="board" style={{padding:"1.3rem"}}>
          <h3 style={{marginTop:0}}>समय</h3>
          <p style={{marginBottom:0}}>{site.hours || "Jaldi hi yahan dukaan ka samay likha jaayega."}</p>
        </div>
        <div className="board" style={{padding:"1.3rem"}}>
          <h3 style={{marginTop:0}}>फ़ोन</h3>
          <p style={{marginBottom:0}}>
            {site.phone ? <a href={`tel:${site.phoneRaw}`}>{site.phone}</a> : "Jaldi hi yahan number jodiye."}
          </p>
        </div>
      </div>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">कैसे पहुँचें</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Dukaan tak rasta</h2>
      <p style={{maxWidth:"60ch",lineHeight:1.8}}>
        {/* TODO: give a landmark or two, e.g. "Bus stand se paidal 5 minute, ... ke saamne". */}
        Yahan koi jaana-pehchana landmark likhiye (bus stand, chauraha, mandir ya bazaar ke paas),
        taaki pehli baar aane wale ko dhoondhne mein dikkat na ho. Google Maps ka button upar hai.
      </p>
      <p><a className="btn y" href={map}>Rasta dekhiye</a></p>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">आने से पहले</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Kaam ki baatein</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"1.2rem",marginTop:"1.5rem"}}>
        {tips.map(([t, d]) => (
          <div key={t} className="board" style={{padding:"1.3rem"}}>
            <h3 style={{marginTop:0}}>{t}</h3>
            <p style={{marginBottom:0}}>{d}</p>
          </div>
        ))}
      </div>
    </div></section>

    <section className="sec"><div className="wrap" style={{textAlign:"center"}}>
      <span className="sticker">आइए</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Chai aapka intezaar kar rahi hai</h2>
      <p>Aane se pehle rate list dekhna chahein to ek click mein.</p>
      <p>
        <Link className="btn y" href="/menu/">रेट लिस्ट देखिए</Link>
        <Link className="btn" href="/about/">हमारी कहानी</Link>
      </p>
    </div></section>
  </>);
}