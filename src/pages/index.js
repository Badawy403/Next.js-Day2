import HomePage from "@/components/HomePage";
import Link from "next/link";

export default function Home({post} ) {
  return <>
    <HomePage post={post} />
  </>;
}

export async function getStaticProps() {
  const res = await fetch("https://dummyjson.com/posts");
  const post = await res.json();
  return {
    props: { post },
    revalidate: 10, 
  };
}