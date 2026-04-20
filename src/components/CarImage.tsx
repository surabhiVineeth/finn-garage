import type { Car } from "../data/cars";

type Props = {
  car: Car;
  priority?: boolean;
  className?: string;
  showCredit?: boolean;
};

export function CarImage({
  car,
  priority = false,
  className = "",
  showCredit = false,
}: Props) {
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <img
        src={car.image}
        alt={`${car.make} ${car.model}`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="w-full h-full object-cover object-center select-none"
        draggable={false}
      />
      {showCredit && (
        <div className="absolute bottom-2 right-2 text-[10px] text-ink-300/70 bg-ink-950/60 backdrop-blur-sm px-2 py-0.5 rounded">
          {car.photoCredit}
        </div>
      )}
    </div>
  );
}
