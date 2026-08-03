interface EquipmentHealthBarProps {
  value: number;
}

export default function EquipmentHealthBar({
  value,
}: EquipmentHealthBarProps) {
  let color = "bg-green-500";

  if (value < 90) {
    color = "bg-yellow-500";
  }

  if (value < 70) {
    color = "bg-red-500";
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          Equipment Health
        </span>

        <span className="text-sm font-bold">
          {value}%
        </span>
      </div>

      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}