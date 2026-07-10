export default function Privacy() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <h1 className="text-5xl font-black font-serif text-sidebar mb-4">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">
          This Privacy Policy explains how GovTech Smart Cities 2026 ("we", "us") collects, uses,
          and protects the personal information you provide when interacting with our website and
          conference.
        </p>

        <div className="prose prose-lg max-w-none text-muted-foreground space-y-8">
          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Information We Collect</h2>
            <p>We collect information you provide directly to us, including when you:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Register to attend the conference or pre-register for updates.</li>
              <li>Apply to sponsor, exhibit, volunteer, or speak.</li>
              <li>Subscribe to our email updates.</li>
              <li>Contact us with enquiries.</li>
            </ul>
            <p>
              This may include your name, email address, phone number, organization, job title,
              country, and any files or details you choose to submit through our forms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To process registrations, applications, and submissions.</li>
              <li>To communicate with you about the conference, including programme updates.</li>
              <li>To provide requested support such as visa invitation letters.</li>
              <li>To improve our website, content, and attendee experience.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Sharing Your Information</h2>
            <p>
              We do not sell your personal information. We may share it with trusted service
              providers who help us operate the conference (for example, payment and hosting
              providers), and where required by law. Sponsors and exhibitors only receive attendee
              details where you have explicitly consented.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Data Retention & Security</h2>
            <p>
              We retain personal information only as long as necessary for the purposes described
              here, and we apply appropriate technical and organizational measures to protect it
              against unauthorized access, loss, or misuse.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your personal information,
              and you can unsubscribe from our email updates at any time. To exercise any of these
              rights, contact us at{" "}
              <a href="mailto:govtechsmartcities@gmail.com" className="text-primary font-medium hover:underline">
                govtechsmartcities@gmail.com
              </a>
              .
            </p>
          </section>
        </div>

        <p className="text-sm text-muted-foreground mt-12 pt-6 border-t border-border">
          For any privacy-related questions, email{" "}
          <a href="mailto:govtechsmartcities@gmail.com" className="text-primary hover:underline">
            govtechsmartcities@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
