interface TitleProps {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  color?: "green" | "black" | "white";
  className?: string;
  children: React.ReactNode;
}

export default function Title({
  as: Tag = "h2",
  color = "black",
  className = "",
  children,
}: TitleProps) {
  const colors = {
    green: "text-green-800",
    black: "text-black",
    white: "text-white",
  };

  return (
    <Tag className={`${colors[color]} text-2xl font-bold ${className}`}>
      {children}
    </Tag>
  );
}
