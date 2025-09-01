"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import Link from "next/link";

export default function Home() {
  const features = [
    {
      title: "Website Creation",
      description: "Fast, responsive, and SEO-optimized websites that convert visitors into customers.",
      icon: "🌐",
    },
    {
      title: "AI Chatbots",
      description: "Custom AI assistants that provide 24/7 support and qualify leads automatically.",
      icon: "🤖",
    },
    {
      title: "Automation",
      description: "Streamline your business processes with custom automation workflows.",
      icon: "⚡",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              I build revenue-driven systems with modern technology
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Custom websites, AI chatbots, and automation workflows that help your business grow 24/7.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/services">Learn More</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <Container>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="p-6 rounded-lg border hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to automate your growth?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let’s discuss how we can transform your business with custom technology solutions.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Book a Free Consultation</Link>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
