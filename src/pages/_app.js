import { AppCacheProvider } from '@mui/material-nextjs/v15-pagesRouter';
import GlobalStyles from '@mui/material/GlobalStyles';
import { emotionCache } from '@/createEmotionCache';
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
  const props = { Component, pageProps };
  return <AppCacheProvider {...props} emotionCache={emotionCache}>
      <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
      <Layout className={`${asap.variable} ${baloo.variable}`}>
        <Component {...pageProps} />
      </Layout>
    </AppCacheProvider>;
}
