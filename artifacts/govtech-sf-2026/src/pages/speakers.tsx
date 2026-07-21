import { motion } from "framer-motion";
import { Mic, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Speakers() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-6">Speakers</h1>
          <p className="text-xl text-muted-foreground">
            World-class voices from government, industry, academia, and civil society will take the stage at GovTech
            Smart Cities 2026.
          </p>
        </div>

        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex flex-col items-center gap-4 bg-white border border-border rounded-3xl px-12 py-10 shadow-sm"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Mic className="text-primary" size={32} />
            </div>
            <p className="text-2xl font-bold text-sidebar">Speaker selection in progress</p>
            <p className="text-muted-foreground max-w-md">
              We are curating an exceptional lineup across eight interdisciplinary tracks. Confirmed speakers will be
              announced here.
            </p>
            <Link
              href="/register"
              className="text-primary font-semibold hover:underline flex items-center gap-2"
              data-testid="link-speakers-proposal"
            >
              Submit a proposal <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
