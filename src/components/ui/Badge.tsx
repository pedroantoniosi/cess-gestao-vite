interface BadgeProps {
  title: string;
  variant?: "primary" | "accent" | "white";
}

const variants = {
  primary: {
    line: "bg-[#0F6F3D]",
    text: "text-[#0F6F3D]",
  },
  accent: {
    line: "bg-[#32CA89]",
    text: "text-[#32CA89]",
  },
  white: {
    line: "bg-white",
    text: "text-white",
  },
};

export default function Badge({ title, variant = "primary" }: BadgeProps) {
  const styles = variants[variant];

  return (
    <div className="flex items-center gap-2 mb-2">
      <span className={`h-0.5 w-8 shrink-0 ${styles.line}`} />

      <span
        className={`text-sm md:text-xl font-bold uppercase tracking-[0.12em] ${styles.text}`}
      >
        {title}
      </span>
    </div>
  );
}
