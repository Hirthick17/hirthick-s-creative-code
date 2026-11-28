import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Systems from "@/components/site/Systems";
import WorkGrid from "@/components/site/WorkGrid";
import { Contact, Education, Footer, Process, Skills, Vision } from "@/components/site/Closing";

const Index = () => (
  <div className="bg-white text-[#111827]">
    <Nav />
    <main>
      <Hero />
      <Systems />
      <WorkGrid />
      <Vision />
      <Process />
      <Skills />
      <Education />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Index;
