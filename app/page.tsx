import Hero from "@/components/sections/hero";
import Intro from "@/components/sections/intro";
import Services from "@/components/sections/services";
import Why from "@/components/sections/why";
import Process from "@/components/sections/process";
import Testimonials from "@/components/sections/testimonials";
import Team from "@/components/sections/team";
import Faq from "@/components/sections/faq";
import BlogTeaser from "@/components/sections/blog-teaser";
import Instagram from "@/components/sections/instagram";
import ContactCta from "@/components/sections/contact-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Why />
      <Process />
      <Testimonials />
      <Team />
      <Faq />
      <BlogTeaser />
      <Instagram />
      <ContactCta />
    </>
  );
}
