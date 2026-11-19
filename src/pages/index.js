import Head from "next/head";
import Nav from "@/components/nav";

export default function Home() {
  return (
    <>
    <Head>
      <title>Pocket Pneuma</title>
      <meta name="viewport" content="width=device-width" />
    </Head>

    <Nav />

    <div>
      <div id="intro">
        <img id="intro-swirl" src="/assets/bg/bg-swirl.svg" alt="" className="fixed right-0 bottom-0 max-w-[80vw] z-0"/>

        <div className="relative flex justify-center items-center mt-40 flex-wrap md:flex-wrap z-10">

          <div className="w-full max-w-150 min-w-50 px-10">
            <img id="main-logo" src="/assets/popn-logo.svg" alt="Pocket Pneuma logo."/>
          </div>
          <div className="w-full max-w-150 min-w-50 px-10">
            <h1>A Psychologically-Informed Prayer Support Resource</h1>
            <p className="text-xl mt-5"><i>For when the spirit is willing but the brain is weak.</i></p>
            <br />
            <a className="button wide" href="https://forms.gle/UY9u6Tsic28NCt9p7" target="_blank">INTEREST FORM</a>
          </div>

        </div>
      </div>
    </div>
    </>
  );
}
