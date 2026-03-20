import { motion } from "framer-motion";
import { sanskarStages, calculateDates } from "../data/sanskarData";
import mandala from "../assets/mandala.png";
import { toast } from "sonner";

interface SanskarTimelineProps {
  userName: string;
  firstMonthEndDate: Date;
}

const SanskarTimeline = ({ userName, firstMonthEndDate }: SanskarTimelineProps) => {
  const dates = calculateDates(firstMonthEndDate);



  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <section id="sanskar-timeline" className="py-24 px-6 scroll-mt-16">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img src={mandala} alt="" className="w-14 h-14 mx-auto mb-4 opacity-60" />
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            <span className="text-gold-gradient">{userName}'s</span>{" "}
            <span className="text-foreground">Sacred Plan</span>
          </h2>
          <p className="text-muted-foreground font-body">
            Your personalized Sanskar journey, calculated from your pregnancy timeline.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-saffron/40 via-gold/30 to-lotus-pink/20" />

          <div className="space-y-8">
            {sanskarStages.map((stage, index) => {
              const stageDate = dates.find((d) => d.stageId === stage.id);
              return (
                <motion.div
                  key={stage.id}
                  className="relative pl-16 md:pl-20"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-6 top-6 w-4 h-4 rounded-full gold-gradient border-2 border-background shadow-sm" />

                  <div className="card-sacred p-6 md:p-8">
                    {/* Stage number & name */}
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-lotus-pink-light text-secondary-foreground text-xs font-body font-bold uppercase tracking-wider mb-2">
                          Stage {stage.id}
                        </span>
                        <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground">
                          {stage.name}
                        </h3>
                      </div>
                    </div>

                    {/* Focus */}
                    <p className="text-sm font-body text-saffron font-semibold mb-1">
                      ✦ {stage.focus}
                    </p>

                    {/* Calculated date */}
                    <p className="text-sm font-body text-muted-foreground mb-4">
                      <span className="font-semibold text-foreground">Suggested Date:</span>{" "}
                      {stageDate ? formatDate(stageDate.date) : stage.timelineDesc}
                      <span className="text-muted-foreground ml-1">({stage.timelineDesc})</span>
                    </p>

                    {/* Benefits */}
                    <div className="mb-3">
                      <h4 className="font-display text-sm font-semibold text-foreground mb-1">Benefits</h4>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{stage.benefits}</p>
                    </div>

                    {/* Detailed Vidhi */}
                    <div className="mb-3">
                      <h4 className="font-display text-sm font-semibold text-foreground mb-1">Detailed Vidhi</h4>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{stage.detailedVidhi}</p>
                    </div>

                    {/* Info */}
                    <div className="bg-muted rounded-lg p-3 mt-3">
                      <p className="font-body text-xs text-muted-foreground italic">
                        ℹ {stage.info}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Download CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="divider-lotus">
            <img src={mandala} alt="" className="w-8 h-8 opacity-40" />
          </div>
          <p className="font-display text-lg text-muted-foreground italic mb-6">
            "May the divine light guide your sacred journey."
          </p>
          <button
            className="btn-sacred text-sm px-6 py-3"
            onClick={() => toast("📄 PDF download coming soon!", { description: "This feature is under development." })}
          >
            📄 Download as PDF
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default SanskarTimeline;
