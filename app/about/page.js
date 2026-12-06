export const metadata = { title: "Our Story", description: "The story of Chai Nagar, a chai stop in Bhadohi.", alternates: { canonical: "/about/" } };
export default function About() {
  return (<section className="sec"><div className="wrap">
    <h1 className="pg">हमारी कहानी</h1>
    <p className="big">Chai Nagar ek chhoti si jagah hai jahan Bhadohi ruk kar chai peeta hai. Doodh, adrak, patti aur kadak ubaal. Bas.</p>
    {/* TODO: write your real story: who started it, when, what makes your chai special. Real stories rank and convert better than any template text. */}
    <div className="cols" style={{marginTop:"2rem"}}>
      <div><span className="sticker">ताज़ा</span><p>Chai roz taza ubalti hai, kabhi dobara garam nahi hoti.</p></div>
      <div><span className="sticker">कुल्हड़</span><p>Mitti ke kulhad mein chai ka swaad alag hi hota hai.</p></div>
      <div><span className="sticker">अड्डा</span><p>Dost, parivaar ya akele: baithiye, chai pijiye.</p></div>
    </div>
  </div></section>);
}
