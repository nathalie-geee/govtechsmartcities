export default function CodeOfConduct() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <h1 className="text-5xl font-black font-serif text-sidebar mb-4">Code of Conduct</h1>
        <p className="text-muted-foreground mb-12">
          GovTech Smart Cities 2026 is dedicated to providing a safe, respectful, and inclusive
          experience for everyone. This Code of Conduct applies to all attendees, speakers,
          sponsors, exhibitors, volunteers, and staff, across every conference space — in person
          and online.
        </p>

        <div className="prose prose-lg max-w-none text-muted-foreground space-y-8">
          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Our Commitment</h2>
            <p>
              We are committed to fostering an environment free from harassment and discrimination
              of any kind, regardless of age, disability, ethnicity, gender identity or expression,
              nationality, physical appearance, race, religion, or sexual orientation. We celebrate
              diversity of thought as a catalyst for inclusive innovation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Expected Behaviour</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Treat all participants with respect, courtesy, and professionalism.</li>
              <li>Engage in constructive dialogue and welcome differing viewpoints.</li>
              <li>Be mindful of your surroundings and of fellow participants.</li>
              <li>Respect the privacy and consent of others, including in photography and recording.</li>
              <li>Follow the instructions of conference staff and venue security.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Unacceptable Behaviour</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Harassment, intimidation, or discrimination in any form.</li>
              <li>Offensive verbal comments or imagery, and unwelcome sexual attention.</li>
              <li>Deliberate disruption of sessions, talks, or other events.</li>
              <li>Sustained interruption, threats, or advocating for the above behaviour.</li>
              <li>Any conduct that endangers the safety or wellbeing of others.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Reporting an Incident</h2>
            <p>
              If you experience or witness unacceptable behaviour, or have any other concerns,
              please contact a member of conference staff immediately or email{" "}
              <a href="mailto:govtechsmartcities@gmail.com" className="text-primary font-medium hover:underline">
                govtechsmartcities@gmail.com
              </a>
              . All reports will be handled with discretion and confidentiality.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Consequences</h2>
            <p>
              Participants asked to stop any unacceptable behaviour are expected to comply
              immediately. Conference organizers may take any action they deem appropriate,
              including a warning or expulsion from the event without refund.
            </p>
          </section>
        </div>

        <p className="text-sm text-muted-foreground mt-12 pt-6 border-t border-border">
          Questions about this Code of Conduct? Email{" "}
          <a href="mailto:govtechsmartcities@gmail.com" className="text-primary hover:underline">
            govtechsmartcities@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
