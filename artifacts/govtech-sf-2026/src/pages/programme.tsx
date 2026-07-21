import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { tracks, TRACKS_TAGLINE } from "@/data/tracks";

export default function Programme() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-5xl font-black font-serif text-sidebar mb-4">Event Program</h1>
            <p className="text-xl text-muted-foreground">{TRACKS_TAGLINE}</p>
          </div>
          <Link href="/register">
            <Button className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8">
              Apply to join the speaker program
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          {tracks.map((track, idx) => (
            <motion.div
              key={track.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.03 }}
              className="bg-white border border-border/60 hover:border-primary/50 transition-colors rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-5 md:gap-8"
              data-testid={`card-track-${idx + 1}`}
            >
              <div className="shrink-0">
                <span className="inline-flex w-12 h-12 items-center justify-center rounded-full bg-primary/10 text-primary font-black text-lg">
                  {idx + 1}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold font-serif text-sidebar mb-2">{track.name}</h3>
                <p className="text-muted-foreground mb-4">{track.framing}</p>
                <ul className="space-y-2">
                  {track.subtracks.map((sub) => (
                    <li key={sub} className="flex items-start gap-3 text-sm font-medium text-sidebar">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {sub}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
