import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import WhyMe from "@/components/WhyMe";
import Process from "@/components/Process";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Reviews />
        <Services />
        <WhyMe />
        <Process />
        <Contact />
      </main>
    </>
  );
}
