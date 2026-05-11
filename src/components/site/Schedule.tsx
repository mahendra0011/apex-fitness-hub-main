const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const schedule = [
  { time: "06:00", classes: ["HIIT Burn", "Power Yoga", "HIIT Burn", "Strength 101", "HIIT Burn", "Open Gym"] },
  { time: "08:00", classes: ["Strength 101", "Cardio Box", "Mobility", "Cardio Box", "Strength 101", "Bootcamp"] },
  { time: "12:00", classes: ["Lunch Lift", "HIIT Burn", "Lunch Lift", "HIIT Burn", "Lunch Lift", "Yoga Flow"] },
  { time: "18:00", classes: ["Powerlifting", "Spin", "Olympic Lifts", "Spin", "Powerlifting", "Open Gym"] },
  { time: "20:00", classes: ["Yoga Flow", "Bootcamp", "Yoga Flow", "Bootcamp", "Recovery", "—"] },
];

export function Schedule() {
  return (
    <section id="schedule" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-sm font-bold uppercase tracking-widest text-primary">Class Schedule</span>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold uppercase">
            This week at <span className="text-gradient-primary">IronForge</span>
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border bg-card/50 backdrop-blur">
          <table className="w-full min-w-[760px]">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="p-4 text-left text-xs uppercase tracking-widest text-muted-foreground font-bold">Time</th>
                {days.map((d) => (
                  <th key={d} className="p-4 text-left text-xs uppercase tracking-widest text-muted-foreground font-bold">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedule.map((row) => (
                <tr key={row.time} className="border-b border-border/50 last:border-0 hover:bg-card transition-colors">
                  <td className="p-4 font-display font-bold text-primary">{row.time}</td>
                  {row.classes.map((c, i) => (
                    <td key={i} className="p-3">
                      {c === "—" ? (
                        <span className="text-muted-foreground/40 text-sm">—</span>
                      ) : (
                        <button className="w-full text-left rounded-lg border border-border bg-background/60 px-3 py-2 text-sm font-medium hover:border-primary/60 hover:bg-primary/10 hover:text-primary transition-all">
                          {c}
                        </button>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
