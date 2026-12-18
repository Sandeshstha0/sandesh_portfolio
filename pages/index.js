import { useRef } from "react";
import Header from "../components/Header";
import ServiceCard from "../components/ServiceCard";
import Socials from "../components/Socials";
import WorkCard from "../components/WorkCard";
import { useIsomorphicLayoutEffect } from "../utils";
import { stagger } from "../animations";
import Footer from "../components/Footer";
import Head from "next/head";
import Cursor from "../components/Cursor";
import Skills from "../components/sections/Skills";
import Experience from "../components/sections/Experience";
import Education from "../components/sections/Education";
import Projects from "../components/sections/Projects";

// Local Data
import data from "../data/portfolio.json";
import IDCard from "../components/Idcard/IDCard";
import Services from "../components/sections/Services";

export default function Home() {
  // Refs for the hero text entrance animation
  const textOne = useRef();
  const textTwo = useRef();
  const textThree = useRef();
  const textFour = useRef();

  // Text Animation
  useIsomorphicLayoutEffect(() => {
    stagger(
      [textOne.current, textTwo.current, textThree.current, textFour.current],
      {
        y: 40,
        x: -10,
        transform: "scale(0.95) skew(10deg)",
      },
      {
        y: 0,
        x: 0,
        transform: "scale(1)",
      },
    );
  }, []);

  return (
    <div
      className={`
        relative
        min-h-screen
        overflow-hidden
        bg-[#06142f]
        text-white
      `}
    >
      {/* Ambient background */}
      <div className="site-background" aria-hidden="true" />

      {/* Custom Cursor */}
      {data.showCursor && <Cursor />}

      {/* Page Title */}
      <Head>
        <title>{data.name}</title>
      </Head>

      {/* ================= BLUE BACKGROUND GLOW ================= */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {/* Top right glow */}
        <div
          className="
            absolute
            -right-40
            -top-40
            h-[500px]
            w-[500px]
            rounded-full
            bg-blue-600/20
            blur-[120px]
          "
        ></div>

        {/* Middle left glow */}
        <div
          className="
            absolute
            -left-40
            top-[35%]
            h-[450px]
            w-[450px]
            rounded-full
            bg-cyan-500/10
            blur-[120px]
          "
        ></div>

        {/* Bottom glow */}
        <div
          className="
            absolute
            bottom-[-200px]
            right-[15%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-blue-700/20
            blur-[140px]
          "
        ></div>
      </div>

      {/* ================= PAGE CONTAINER ================= */}

      <div className="relative z-10 mx-auto mb-10 w-full max-w-[1440px]">
        {/* ================= HEADER ================= */}

        <Header />


        {/* ================= HERO SECTION ================= */}

        <section
          id="home"
          className="
            scroll-mt-28
            flex
            flex-col
            laptop:flex-row
            items-center
            laptop:items-start
            justify-between
            gap-10
            laptop:gap-6
            px-2
            laptop:px-0
          "
        >
          {/* ================= TEXT SECTION ================= */}

          <div
            className="
              w-full
              laptop:w-3/5
              laptop:mt-16
              mt-8
            "
          >
            <div className="mt-5">
              {/* Small introduction */}
              <p
                className="
                  mb-5
                  text-sm
                  tablet:text-base
                  font-medium
                  uppercase
                  tracking-[0.3em]
                  text-blue-400
                "
              >
                Let&apos;s build something
              </p>

              {/* Line 1 */}
              <h1
                ref={textOne}
                className="
                  p-1
                  tablet:p-2
                  text-2xl
                  tablet:text-4xl
                  laptop:text-5xl
                  laptopl:text-6xl
                  font-bold
                  leading-tight
                  text-white
                "
              >
                {data.headerTaglineOne}
              </h1>

              {/* Line 2 */}
              <h1
                ref={textTwo}
                className="
                  p-1
                  tablet:p-2
                  text-2xl
                  tablet:text-4xl
                  laptop:text-5xl
                  laptopl:text-6xl
                  font-bold
                  leading-tight
                  text-blue-400
                "
              >
                {data.headerTaglineTwo}
              </h1>

              {/* Line 3 */}
              <h1
                ref={textThree}
                className="
                  p-1
                  tablet:p-2
                  text-2xl
                  tablet:text-4xl
                  laptop:text-5xl
                  laptopl:text-6xl
                  font-bold
                  leading-tight
                  text-white
                "
              >
                {data.headerTaglineThree}
              </h1>

              {/* Line 4 */}
              <h1
                ref={textFour}
                className="
                  p-1
                  tablet:p-2
                  text-2xl
                  tablet:text-4xl
                  laptop:text-5xl
                  laptopl:text-6xl
                  font-bold
                  leading-tight
                  text-blue-300
                "
              >
                {data.headerTaglineFour}
              </h1>
            </div>

            {/* Social Icons */}
            <Socials className="mt-5" />
          </div>

          {/* ================= ID CARD ================= */}

          <div
            className="
              w-full
              laptop:w-2/5
              flex
              justify-center
              laptop:justify-end
              mt-6
              laptop:mt-16
              mr-0
              laptop:mr-10
            "
          >
            <IDCard />
          </div>
        </section>

        {/* ================= WORK ================= */}

        <Skills />
        {/* Experience */}
        <Experience />

        {/* Education */}
        <Education />
        <Projects />
        <Services/>

        <Footer />
      </div>
    </div>
  );
}
