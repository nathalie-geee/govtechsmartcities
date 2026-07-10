export default function Terms() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <h1 className="text-5xl font-black font-serif text-sidebar mb-4">Terms of Service</h1>
        <p className="text-muted-foreground mb-12">
          These Terms of Service govern your registration for and participation in GovTech Smart
          Cities 2026, and your use of this website. By registering or purchasing a ticket, you
          agree to these terms.
        </p>

        <div className="prose prose-lg max-w-none text-muted-foreground space-y-8">
          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Registration & Tickets</h2>
            <p>
              Tickets are valid only for the named attendee and the date of the conference. You are
              responsible for providing accurate information at registration. We reserve the right to
              refuse or cancel registrations that violate these terms or our Code of Conduct.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Transfers & Refunds</h2>
            <p>
              Tickets may be transferred to another attendee at no charge prior to the event by
              contacting us. Refund eligibility depends on the timing of your cancellation; requests
              made closer to the event may be subject to a fee or may be non-refundable. Contact us
              to request a transfer or refund.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Programme Changes</h2>
            <p>
              The conference programme, speakers, and format are subject to change. We will make
              reasonable efforts to deliver the advertised experience but are not liable for changes
              due to circumstances beyond our control.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Conduct</h2>
            <p>
              All participants must comply with our Code of Conduct. We may remove any participant
              who violates it, without refund.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Liability</h2>
            <p>
              Attendance is at your own risk. To the fullest extent permitted by law, we are not
              liable for any loss, injury, or damage arising from your participation, except where
              caused by our negligence.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Intellectual Property</h2>
            <p>
              All content on this website and at the conference is owned by us or our partners and
              may not be reproduced without permission. By attending, you consent to photography and
              recording as described in our Privacy Policy.
            </p>
          </section>
        </div>

        <p className="text-sm text-muted-foreground mt-12 pt-6 border-t border-border">
          Questions about these terms? Email{" "}
          <a href="mailto:govtechsmartcities@gmail.com" className="text-primary hover:underline">
            govtechsmartcities@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
