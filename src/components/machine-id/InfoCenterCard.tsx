type InfoCenterCardProps = {
  label: string;
  value: string | number;
  subText?: string;
  valueClassName?: string;
};

export default function SideInfoPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <InfoCenterCard label="PIC Process" value="Budi Santoso" />

      <InfoCenterCard label="Running Model" value="Model X1" />

      <InfoCenterCard
        label="Hourly Achievement"
        value="87%"
        subText="Target per hour"
        valueClassName="text-2xl font-bold text-emerald-500 tabular-nums"
      />
    </div>
  );
}

function InfoCenterCard({
  label,
  value,
  subText,
  valueClassName = "text-lg font-semibold text-foreground",
}: InfoCenterCardProps) {
  return (
    <div className="flex flex-1 items-center justify-center rounded-xl border border-border bg-card shadow-sm">
      <div className="text-center">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {label}
        </p>

        <p className={`mt-1 ${valueClassName}`}>{value}</p>

        {subText && (
          <p className="mt-1 text-xs text-muted-foreground">{subText}</p>
        )}
      </div>
    </div>
  );
}
