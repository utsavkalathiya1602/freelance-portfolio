import type { Palette } from "@/data/website-preview";

const line = "0.08em solid #e6e6ea";
const tasks = [
  ["Review new home page", "Design", "Today"],
  ["Send April invoice", "Finance", "Today"],
  ["Call with the Pune team", "Sales", "Tomorrow"],
  ["Fix the sign-up form", "Product", "Wed"],
  ["Plan the June launch", "Marketing", "Fri"],
  ["Update help pages", "Support", "Fri"],
];
const bars = [38, 52, 46, 64, 58, 76, 88];
const days = ["M", "T", "W", "T", "F", "S", "S"];

function Tasks({ palette, phone }: { palette: Palette; phone: boolean }) {
  return tasks.slice(0, phone ? 4 : 6).map(([title, team, due], index) => (
    <div key={title} className="flex items-center" style={{ gap: "0.9em", padding: "0.8em 0", borderTop: index ? line : undefined }}>
      <span
        className="grid shrink-0 place-items-center"
        style={{ width: "1.3em", height: "1.3em", borderRadius: "0.35em", background: index < 2 ? palette.main : "#ffffff", boxShadow: index < 2 ? undefined : "inset 0 0 0 0.1em #c4c4cc" }}
      >
        {index < 2 ? (
          <svg viewBox="0 0 12 12" style={{ width: "0.85em" }} aria-hidden="true" focusable="false">
            <path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
      </span>
      <span className="min-w-0 flex-1 truncate" style={{ fontWeight: 600, color: index < 2 ? "#6b6b74" : "#1c1c21" }}>{title}</span>
      <span style={{ background: palette.soft, color: palette.dark, borderRadius: "0.4em", padding: "0.1em 0.6em", fontSize: "0.88em", fontWeight: 600 }}>{team}</span>
      {phone ? null : <span className="text-right" style={{ width: "5em", color: "#62626b", fontSize: "0.92em" }}>{due}</span>}
    </div>
  ));
}

function Report({ palette }: { palette: Palette }) {
  return (
    <>
      <div className="flex items-end justify-between">
        <div>
          <div style={{ color: "#62626b", fontSize: "0.92em" }}>Tasks finished this week</div>
          <div style={{ fontSize: "2.2em", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.2 }}>128</div>
        </div>
        <span style={{ border: line, borderRadius: "0.5em", padding: "0.3em 0.8em", fontSize: "0.9em" }}>This week</span>
      </div>
      <div className="flex items-end" style={{ gap: "0.9em", height: "9em", marginTop: "1.2em", borderBottom: line }}>
        {bars.map((height, index) => (
          <span key={index} className="flex-1" style={{ height: `${height}%`, borderRadius: "0.3em 0.3em 0 0", background: index === 6 ? palette.main : `color-mix(in srgb, ${palette.main} 28%, #ffffff)` }} />
        ))}
      </div>
      <div className="flex text-center" style={{ gap: "0.9em", color: "#62626b", fontSize: "0.88em", marginTop: "0.4em" }}>
        {days.map((day, index) => (
          <span key={index} className="flex-1">{day}</span>
        ))}
      </div>
    </>
  );
}

/** The product screen on the app and tech preview: a small work app, drawn like a real one. */
export function AppScreen({ palette, view = "home", phone }: { palette: Palette; view?: "home" | "tasks" | "report"; phone: boolean }) {
  const panel = { background: "#ffffff", border: line, borderRadius: "0.8em", padding: phone ? "1em" : "1.3em" };
  return (
    <div
      className="flex h-full w-full overflow-hidden text-left"
      style={{ background: "#f7f7f9", color: "#1c1c21", borderRadius: "0.9em", fontFamily: "var(--font-sans)", fontSize: phone ? "0.92em" : "1em", boxShadow: "0 0 0 0.08em rgba(0,0,0,.12), 0 2.4em 5em -2.4em rgba(0,0,0,.45)" }}
    >
      {phone || view !== "home" ? null : (
        <div className="shrink-0" style={{ width: "14em", borderRight: line, padding: "1.3em 1em" }}>
          <div className="flex items-center" style={{ gap: "0.6em", fontWeight: 700, padding: "0 0.6em 1em" }}>
            <span style={{ width: "1.5em", height: "1.5em", borderRadius: "0.4em", background: palette.main }} />
            My workspace
          </div>
          {["Home", "My tasks", "Projects", "Reports", "Team chat", "Settings"].map((item, index) => (
            <div key={item} style={{ padding: "0.5em 0.6em", borderRadius: "0.5em", background: index === 1 ? "#ebebef" : undefined, fontWeight: index === 1 ? 600 : 400 }}>{item}</div>
          ))}
        </div>
      )}
      <div className="min-w-0 flex-1" style={{ padding: phone ? "1em" : "1.5em" }}>
        {view === "report" ? null : (
          <div className="flex items-center justify-between" style={{ marginBottom: "1em" }}>
            <span style={{ fontSize: "1.4em", fontWeight: 700, letterSpacing: "-0.02em" }}>My tasks</span>
            <span style={{ background: palette.main, color: "#ffffff", borderRadius: "0.5em", padding: "0.4em 0.9em", fontWeight: 600, fontSize: "0.95em" }}>New task</span>
          </div>
        )}
        <div className="grid" style={{ gap: "1.1em", gridTemplateColumns: view === "home" && !phone ? "minmax(0,1.5fr) minmax(0,1fr)" : "minmax(0,1fr)", alignItems: "start" }}>
          {view === "report" ? null : (
            <div style={{ ...panel, paddingBlock: "0.4em" }}>
              <Tasks palette={palette} phone={phone} />
            </div>
          )}
          {view === "tasks" || (phone && view === "home") ? null : (
            <div style={panel}>
              <Report palette={palette} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
