import Quotes from "@/components/Qouts";

const index = ({ quotes }) => {
  return <div className="container mt-5"><Quotes quotes={quotes} /></div>;
}

export default index

export async function getStaticProps() {
  const res = await fetch("https://dummyjson.com/quotes");
  const quotes = await res.json();
  
  return {
    props: { quotes },
  };
}