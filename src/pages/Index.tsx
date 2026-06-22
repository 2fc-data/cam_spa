import { About } from "../components/About.component";
import { Footer } from "../components/Footer.component";
import { Hero } from "../components/Hero.component";
import { Location } from "../components/Location.component";
import { Navbar } from "../components/Navbar.component";
import { Schedule } from "../components/Schedule.component";
import { Services } from "../components/Services.component";
import { useSEO } from "../hooks/useSEO";

export const Index = () => {
  useSEO({
    title: "Dr. Carlos Alberto Marcondes | Ortopedia e Traumatologia em Poços de Caldas",
    description: "Dr. Carlos Alberto Marcondes - Médico Cirurgião especialista em Ortopedia e Traumatologia em Poços de Caldas, MG. Agende: (35) 3714-2893.",
    url: "https://seudominio.com.br/"
  });
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Location />
      <Schedule />
      <Footer />
    </>
  );
};
