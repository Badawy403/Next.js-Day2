import "@/styles/globals.css";
import NavBar from "@/components/NavBar";
import { useEffect } from "react";
export default function App({ Component, pageProps }) {
  return  <>
    <NavBar />
    <Component {...pageProps} />
  </>
}
