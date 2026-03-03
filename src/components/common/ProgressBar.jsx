const colorClasses = {
  primary: 'bg-primary-600',
  green: 'bg-green-500',
  red: 'bg-red-500',
  yellow: 'bg-yellow-500',
  blue: 'bg-blue-500',
  gray: 'bg-gray-500',
};

export default function ProgressBar({ value = 0, label, color = 'primary' }) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className="w-full">
      {label && (
        <div className="mb-1 flex items-center justify-between text-sm">
          <span className="font-medium text-gray-700">{label}</span>
          <span className="text-gray-500">{Math.round(clamped)}%</span>
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={`h-full rounded-full transition-all duration-300 ease-in-out ${colorClasses[color] || colorClasses.primary}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
