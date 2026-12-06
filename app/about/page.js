import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "Our Story", description: "The story of Chai Nagar, a chai stop in Bhadohi.", alternates: { canonical: "/about/" } };

const steps = [
  ["१", "Doodh ubalta hai", "Taza doodh dheemi aanch par."],
  ["२", "Masala padta hai", "Kuti hui adrak, elaichi aur kadak patti."],
  ["३", "Kulhad mein aati hai", "Chhankar seedhe aapke haath mein."],
];

const promises = [
  ["सादा", "Koi dikhawa nahi. Sahi doodh, sahi patti, sahi ubaal."],
  ["साफ़", "Saaf bartan, saaf kulhad, saaf jagah."],
  ["सही दाम", "Rate list dukaan par aur website par, dono mein ek hi."],
  ["अपनापन", "Regular ho ya pehli baar, sabka swagat barabar."],
];

const faqs = [
  ["Kulhad mein chai kyun?", "Mitti ka kulhad chai ko halka sa sondha swaad deta hai, aur use ke baad mitti mein hi mil jaata hai."],
  ["Kya chai dobara garam hoti hai?", "Nahi. Chai roz taza ubalti hai, kabhi dobara garam nahi hoti."],
  ["Chai kam cheeni ya bina cheeni ki mil sakti hai?", "Haan, bas bol dijiye. Aap jaisa kahenge waisi banegi."],
  ["Kya aap parcel dete hain?", "TODO: apna jawab likhiye (parcel / delivery ho to batayiye)."],
];

export default function About() {
  return (<>
    <section className="sec"><div className="wrap">
      <h1 className="pg">हमारी कहानी</h1>
      <p className="big">Chai Nagar ek chhoti si jagah hai jahan Bhadohi ruk kar chai peeta hai. Doodh, adrak, patti aur kadak ubaal. Bas.</p>
      {/* TODO: write your real story: who started it, when, what makes your chai special. Real stories rank and convert better than any template text. */}
      <div className="cols" style={{marginTop:"2rem"}}>
        <div><span className="sticker">ताज़ा</span><p>Chai roz taza ubalti hai, kabhi dobara garam nahi hoti.</p></div>
        <div><span className="sticker">कुल्हड़</span><p>Mitti ke kulhad mein chai ka swaad alag hi hota hai.</p></div>
        <div><span className="sticker">अड्डा</span><p>Dost, parivaar ya akele: baithiye, chai pijiye.</p></div>
      </div>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">शुरुआत</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Shuruat kaise hui</h2>
      <p style={{maxWidth:"60ch",lineHeight:1.8}}>
        {/* TODO: replace with the real founding story: year, who started it, why. */}
        Yahan apni dukaan ki asli kahani likhiye: kisne shuru ki, kab, aur kyun. Do-teen
        vaakya bhi kaafi hain. Sachchi baat sabse achhi lagti hai.
      </p>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">चाय कैसे बनती है</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Patila se kulhad tak</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"1.2rem",marginTop:"1.5rem"}}>
        {steps.map(([n, t, d]) => (
          <div key={n} style={{textAlign:"center"}}>
            <div style={{fontSize:"2.6rem",color:"var(--sign)",lineHeight:1}}>{n}</div>
            <h3 style={{margin:".4rem 0"}}>{t}</h3>
            <p style={{margin:0}}>{d}</p>
          </div>
        ))}
      </div>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">हमारा वादा</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Humare char vaade</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"1.2rem",marginTop:"1.5rem"}}>
        {promises.map(([t, d]) => (
          <div key={t} className="board" style={{padding:"1.3rem"}}>
            <h3 style={{marginTop:0}}>{t}</h3>
            <p style={{marginBottom:0}}>{d}</p>
          </div>
        ))}
      </div>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">अक्सर पूछे जाने वाले सवाल</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Aapke sawaal</h2>
      <div style={{marginTop:"1.2rem",maxWidth:"70ch"}}>
        {faqs.map(([q, a]) => (
          <details key={q} style={{padding:".8rem 0",borderBottom:"1px dashed currentColor"}}>
            <summary style={{cursor:"pointer",fontWeight:700}}>{q}</summary>
            <p style={{marginBottom:0}}>{a}</p>
          </details>
        ))}
      </div>
    </div></section>

    <section className="sec"><div className="wrap" style={{textAlign:"center"}}>
      <span className="sticker">आइए</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Chai aapka intezaar kar rahi hai</h2>
      <p>{site.address}{site.hours ? ` · ${site.hours}` : ""}</p>
      <p>
        <Link className="btn y" href="/contact/">दुकान कहाँ है?</Link>
        <Link className="btn" href="/menu/">रेट लिस्ट</Link>
      </p>
    </div></section>
  </>);
}