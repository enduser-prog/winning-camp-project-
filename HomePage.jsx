export default function SkeletonCard() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-square skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-4 skeleton rounded w-3/4" />
        <div className="h-3 skeleton rounded w-1/2" />
        <div className="flex justify-between items-center pt-1">
          <div className="h-6 skeleton rounded w-16" />
          <div className="h-8 skeleton rounded w-16" />
        </div>
      </div>
    </div>
  );
}
