import { Container } from "@/components/container";

export default function BookPage() {
  return (
    <Container className="py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Book a Call</h1>
          <p className="text-xl text-muted-foreground">
            Schedule a free consultation to discuss your project and how I can help.
          </p>
        </div>

        <div className="bg-muted/30 rounded-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4">Free 30-Minute Consultation</h2>
            <p className="text-muted-foreground">
              We’ll discuss your goals, challenges, and how technology can help grow your business.
            </p>
          </div>
          
          {/* Placeholder for Calendly embed */}
          <div className="bg-white rounded-lg p-12 text-center border-2 border-dashed border-muted-foreground/20">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-xl font-semibold mb-2">Calendly Integration</h3>
            <p className="text-muted-foreground mb-4">
              Add your Calendly embed code here to enable direct booking.
            </p>
            <p className="text-sm text-muted-foreground">
              For now, please use the contact form to schedule a call.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
