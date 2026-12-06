import Link from "next/link";
import { site } from "@/lib/site";
import { RateList } from "@/components/Chrome";

const reasons = [
  { t: "कुल्हड़ की खुशबू", d: "हर चाय मिट्टी के कुल्हड़ में, ताकि स्वाद में सोंधापन बना रहे।" },
  { t: "ताज़ा अदरक-इलायची", d: "रोज़ सुबह कुटी हुई अदरक और इलायची, पैकेट वाला मसाला नहीं।" },
  { t: "उबलता दूध, कड़क पत्ती", d: "धीमी आँच पर पकती चाय, जैसी घर पर दादी बनाती थीं।" },
];

const pairings = [
  { n: "समोसा", d: "गरम और कुरकुरा" },
  { n: "बन-मक्खन", d: "चाय में डुबोने वाला" },
  { n: "मठरी", d: "नमकीन और खस्ता" },
  { n: "बिस्कुट", d: "सीधा-सादा साथी" },
];

const voices = [
  { q: "सुबह की पहली चाय यहीं की, दिन अपने आप बन जाता है।", w: "नियमित ग्राहक" },
  { q: "कुल्हड़ वाली चाय का असली स्वाद यहीं मिला।", w: "राहगीर" },
  { q: "दोस्तों के साथ बैठकर बातें करने की सबसे अच्छी जगह।", w: "शाम का अड्डा" },
];

const steps = [
  { s: "१", t: "दूध उबले", d: "ताज़ा दूध धीमी आँच पर" },
  { s: "२", t: "मसाला पड़े", d: "अदरक, इलायची और कड़क पत्ती" },
  { s: "३", t: "कुल्हड़ में आए", d: "छनकर सीधे आपके हाथ में" },
];

export default function Home() {
  return (<>
    <section className="hero"><div className="wrap"><div className="board">
      <svg className="steam" viewBox="0 0 90 60" aria-hidden="true"><path d="M20 55c-10-12 10-18 0-30"/><path d="M45 55c-10-12 10-18 0-30"/><path d="M70 55c-10-12 10-18 0-30"/></svg>
      <h1>{site.hindi}</h1>
      <p>गरम चाय, कुल्हड़ की खुशबू और बातों का अड्डा।<br />Hot chai and good company in Bhadohi.</p>
    </div>
    <p style={{textAlign:"center",marginTop:"2.2rem"}}>
      <Link className="btn y" href="/menu/">रेट लिस्ट देखिए</Link>
      <Link className="btn" href="/contact/">दुकान कहाँ है?</Link>
    </p></div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">आज की चाय</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Adrak, elaichi, kulhad: pick your cup</h2>
      <RateList limit={1} />
      <p style={{textAlign:"center",marginTop:"1.5rem"}}><Link className="btn" href="/menu/">पूरी लिस्ट</Link></p>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">हमारी कहानी</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>एक कप चाय, बहुत सारी बातें</h2>
      <p style={{maxWidth:"60ch",lineHeight:1.8}}>
        भदोही की गलियों में चाय सिर्फ़ पेय नहीं, मिलने-जुलने का बहाना है। यहाँ हर कप
        उसी भरोसे के साथ बनता है: सही दूध, सही पत्ती और थोड़ा-सा अपनापन।
        Whether you are on your way to work or just out for an evening with friends,
        there is always a seat and a hot cup waiting.
      </p>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">क्यों हमारी चाय?</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Three reasons people come back</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:"1.2rem",marginTop:"1.5rem"}}>
        {reasons.map((r) => (
          <div key={r.t} className="board" style={{padding:"1.4rem"}}>
            <h3 style={{marginTop:0}}>{r.t}</h3>
            <p style={{marginBottom:0}}>{r.d}</p>
          </div>
        ))}
      </div>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">चाय कैसे बनती है</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>From the pot to your kulhad</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"1.2rem",marginTop:"1.5rem"}}>
        {steps.map((s) => (
          <div key={s.s} style={{textAlign:"center"}}>
            <div style={{fontSize:"2.6rem",color:"var(--sign)",lineHeight:1}}>{s.s}</div>
            <h3 style={{margin:".4rem 0"}}>{s.t}</h3>
            <p style={{margin:0}}>{s.d}</p>
          </div>
        ))}
      </div>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">चाय के साथ</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>Best sipped with these</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:"1rem",marginTop:"1.5rem"}}>
        {pairings.map((p) => (
          <div key={p.n} className="board" style={{padding:"1.1rem",textAlign:"center"}}>
            <strong style={{fontSize:"1.2rem"}}>{p.n}</strong>
            <div>{p.d}</div>
          </div>
        ))}
      </div>
      <p style={{textAlign:"center",marginTop:"1.5rem"}}><Link className="btn" href="/menu/">नाश्ते का रेट देखिए</Link></p>
    </div></section>

    <section className="sec"><div className="wrap">
      <span className="sticker">ग्राहकों की बात</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>What the regulars say</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:"1.2rem",marginTop:"1.5rem"}}>
        {voices.map((v) => (
          <figure key={v.q} className="board" style={{margin:0,padding:"1.4rem"}}>
            <blockquote style={{margin:0,lineHeight:1.7}}>“{v.q}”</blockquote>
            <figcaption style={{marginTop:".8rem",opacity:.75}}>— {v.w}</figcaption>
          </figure>
        ))}
      </div>
    </div></section>

    <section className="sec"><div className="wrap" style={{textAlign:"center"}}>
      <span className="sticker">आइए, बैठिए</span>
      <h2 style={{fontSize:"2.2rem",color:"var(--sign)"}}>चाय तैयार है, आप कब आ रहे हैं?</h2>
      <p>सुबह से रात तक, गरम चाय आपका इंतज़ार करती है।</p>
      <p>
        <Link className="btn y" href="/contact/">रास्ता और समय देखिए</Link>
        <Link className="btn" href="/menu/">रेट लिस्ट</Link>
      </p>
    </div></section>
  </>);
}