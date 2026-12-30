import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ALL_ENGINE_DIMENSIONS } from "@/data/engineDimensions";

interface EngineHealthBarProps {
  dark?: boolean;
}

const EngineHealthBar = ({ dark = false }: EngineHealthBarProps) => {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-5 gap-3 ${dark ? "text-white" : ""}`}>
      {ALL_ENGINE_DIMENSIONS.map((d) => (
        <Link
          key={d.slug}
          to={`/dimensions/${d.slug}`}
          className={`edge-hover edge-green group p-5 rounded-md border relative flex flex-col justify-between transition-all ${
            dark
              ? "bg-white/[0.03] border-white/10 hover:bg-white/[0.07] hover:border-white/30"
              : "bg-white border-foreground/10 hover:border-foreground/30 hover:shadow-sm"
          }`}
        >
          <div>
            <div className={`label-mono mb-3 ${dark ? "text-white/40" : "text-foreground/40"}`}>
              {d.number} / 05
            </div>
            <div className="font-display font-medium mb-2 tracking-tight group-hover:text-ember transition-colors">
              {d.name}
            </div>
            <p className={`text-xs leading-relaxed mb-4 ${dark ? "text-white/55" : "text-foreground/55"}`}>
              {d.shortDesc}
            </p>
          </div>

          <div
            className={`flex items-center gap-1 text-[11px] font-mono ${
              dark ? "text-white/40 group-hover:text-ember" : "text-foreground/45 group-hover:text-foreground"
            }`}
          >
            <span>Explore</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>
      ))}
    </div>
  );
};

export default EngineHealthBar;
