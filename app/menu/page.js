import { RateList } from "@/components/Chrome";
export const metadata = { title: "Rate List: Chai, Bun Maska & Snacks", description: "Chai Nagar Bhadohi rate list: adrak chai, masala chai, kulhad chai, bun maska, samosa and more.", alternates: { canonical: "/menu/" } };
export default function Menu() {
  return (<section className="sec"><div className="wrap">
    <h1 className="pg">रेट लिस्ट</h1>
    <p className="big">Chai Nagar ki poori rate list, garma garam.</p>
    <RateList />
    <p className="note" style={{textAlign:"center"}}>दाम बदल सकते हैं। Prices may change.</p>
  </div></section>);
}
