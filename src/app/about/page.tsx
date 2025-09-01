import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import Link from "next/link";

export default function AboutPage() {
  return (
    <Container className="py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">About Stefan</h1>
          <p className="text-xl text-muted-foreground">
            Building digital solutions that drive real business results
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-6">Hi, I’m Stefan</h2>
            <div className="space-y-4 text-lg">
              <p>
                I’m a digital solutions architect who specializes in building revenue-driven 
                systems for growing businesses. With expertise in modern web technologies, 
                AI integration, and business automation, I help companies streamline their 
                operations and accelerate growth.
              </p>
              <p>
                My approach combines technical excellence with business strategy to deliver 
                solutions that not only work flawlessly but also drive measurable results 
                for your bottom line.
              </p>
            </div>
          </div>
          <div className="bg-muted rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-4">What I Do</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="mr-3">🌐</span>
                <span>Build high-converting websites and web applications</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">🤖</span>
                <span>Create custom AI chatbots and automation tools</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">⚡</span>
                <span>Design workflow automations that save time and money</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">🎯</span>
                <span>Implement lead generation and CRM systems</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center bg-muted/30 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Let’s Work Together</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Ready to transform your business with custom technology solutions?
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/contact">Start a Project</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/services">View Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}
