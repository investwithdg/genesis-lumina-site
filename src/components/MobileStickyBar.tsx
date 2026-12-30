import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3 } from "lucide-react";
import { SupercarBadge } from "@/components/SupercarMotifs";

const MobileStickyBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-foreground/95 backdrop-blur-md border-t border-white/10 px-3 py-3 flex items-center gap-2">
      <SupercarBadge className="w-7 h-7 text-white/70 shrink-0" />
      <Button asChild size="sm" className="flex-1 gap-1.5 min-h-[44px] bg-white text-foreground hover:bg-white/90 rounded-md label-mono">
        <Link to="/field-guides/audit">
          Audit by Lumina
          <ArrowRight className="w-4 h-4" />
        </Link>
      </Button>
      <Button asChild variant="outline" size="sm" className="flex-1 gap-1.5 min-h-[44px] border-white/25 bg-transparent text-white hover:bg-white/10 rounded-md label-mono">
        <Link to="/benchmark">
          <BarChart3 className="w-4 h-4" />
          Benchmark
        </Link>
      </Button>
    </div>
  );
};

export default MobileStickyBar;
