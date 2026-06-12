interface SectionHeaderProps {
  number: string;
  title: string;
}

export default function SectionHeader({ number, title }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-4 mb-16">
      <span className="text-[10px] text-on-surface-variant font-mono">
        {number}
      </span>
      <div className="h-px w-8 bg-outline-variant" />
      <span className="text-[11px] tracking-[0.25em] text-on-surface-variant uppercase font-medium">
        {title}
      </span>
    </div>
  );
}
