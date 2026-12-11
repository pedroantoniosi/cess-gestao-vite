import About from "@/components/Home/About";
import Features from "@/components/Home/Features";
import Hero from "@/components/Home/Hero";
import Partners from "@/components/Home/Partners";
import Projects from "@/components/Home/Projetos";
import MainTemplate from "@/components/MainTemplate/MainTemplate";
import CallToAction from "./../components/ui/CallToAction";

export default function Home() {
  return (
    <MainTemplate>
      <Hero />
      <Features />
      <About />

      <Projects />
      <Partners />
      <CallToAction />
    </MainTemplate>
  );
}
