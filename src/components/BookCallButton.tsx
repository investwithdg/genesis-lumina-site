import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface BookCallButtonProps {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
  className?: string;
  children?: React.ReactNode;
}

/**
 * Primary entryway CTA — routes directly to Audit by Lumina ($297).
 */
const BookCallButton = ({
  variant = "default",
  size = "default",
  className = "",
  children = "Start Audit by Lumina — $297",
}: BookCallButtonProps) => {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link to="/field-guides/audit">
        {children}
      </Link>
    </Button>
  );
};

export default BookCallButton;
