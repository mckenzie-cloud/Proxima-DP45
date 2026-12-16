import { CircleHelp, FileText, MessageCircleQuestion } from "lucide-react";
import { Tex } from "@/components/tex";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DescriptionContent, FaqContent, UsageContent } from "./help-content";

function HelpDialog({ icon: Icon, label, title, children }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-[10px] px-3 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Icon className="size-[18px]" />
          {label}
        </button>
      </DialogTrigger>

      <DialogContent>
        <div className="border-b py-5 pl-7 pr-16">
          <DialogTitle className="text-xl font-bold tracking-tight">
            {title}
          </DialogTitle>
          <DialogDescription className="sr-only">{title}</DialogDescription>
        </div>
        <div className="overflow-y-auto px-7 pb-7 pt-2 text-[15px] leading-relaxed text-foreground/80">
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProblemHeader() {
  return (
    <header className="flex flex-col items-center pb-8 pt-[clamp(2.5rem,8vw,4.5rem)] text-center">
      <h1 className="text-[clamp(1.75rem,6vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.035em]">
        Solve an initial value problem
      </h1>

      <div className="mt-3.5 flex flex-wrap justify-center gap-x-8 gap-y-1 text-foreground/80">
        <Tex>{String.raw`\frac{dy}{dt} = f(t, y)`}</Tex>
        <Tex>{String.raw`y(t_0) = y_0`}</Tex>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <HelpDialog icon={FileText} label="Description" title="Solver parameters">
          <DescriptionContent />
        </HelpDialog>
        <HelpDialog icon={CircleHelp} label="How to use" title="How to input ODE systems">
          <UsageContent />
        </HelpDialog>
        <HelpDialog
          icon={MessageCircleQuestion}
          label="FAQ"
          title="Frequently asked questions"
        >
          <FaqContent />
        </HelpDialog>
      </div>
    </header>
  );
}
