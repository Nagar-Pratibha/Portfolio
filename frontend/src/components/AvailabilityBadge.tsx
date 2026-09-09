interface Props {
  label: string;
  available: boolean;
}

export default function AvailabilityBadge({ label, available }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
        available
          ? "bg-sage-soft text-sage-dark"
          : "bg-cream-deep text-charcoal-soft"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          available ? "bg-sage-dark" : "bg-charcoal-soft"
        }`}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
