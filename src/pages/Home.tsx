import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/profile/Hero";

export function Home() {
  return (
    <section id="home" className="overflow-hidden pt-16 pb-8 md:pt-14">
      <Container>
        <Hero
          name="Ruan Pereira"
          avatarImage="/ruan-pereira.png"
          yearsExperience={5}
          email="ruanpinheiro762@gmail.com"
        />
      </Container>
    </section>
  );
}
