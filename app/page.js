import Link from "next/link";
import { site } from "@/lib/site";
import { RateList } from "@/components/Chrome";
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
  </>);
}
