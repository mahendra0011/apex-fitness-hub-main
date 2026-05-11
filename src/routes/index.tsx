import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Programs } from "@/components/site/Programs";
import { Trainers } from "@/components/site/Trainers";
import { Schedule } from "@/components/site/Schedule";
import { Pricing } from "@/components/site/Pricing";
import { Testimonials } from "@/components/site/Testimonials";
import { BmiCalculator } from "@/components/site/BmiCalculator";
import { ContactFooter } from "@/components/site/ContactFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IronForge Gym — Sweat. Sacrifice. Succeed." },
      {
        name: "description",
        content:
          "Join IronForge — the city's most intense training ground. Elite coaches, premium equipment, real results. Strength, HIIT, yoga, and personal training.",
      },
      { property: "og:title", content: "IronForge Gym — Sweat. Sacrifice. Succeed." },
      { property: "og:description", content: "Elite coaches, premium equipment, real results. First week on us." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Programs />
        <Trainers />
        <Schedule />
        <Pricing />
        <Testimonials />
        <BmiCalculator />
        <ContactFooter />
      </main>
    </div>
  );
}
