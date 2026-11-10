import Layout from "@/components/layout";
import { Asap, Baloo_Chettan_2 } from "next/font/google";

const asap = Asap({
  variable: "--font-asap",
  subsets: ['latin'],
})

const baloo = Baloo_Chettan_2({
  variable: "--font-baloo",
  subsets: ['latin'],
})

import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return <Layout className={`${asap.variable} ${baloo.variable}`}>
      <Component {...pageProps} />
    </Layout>;
}
