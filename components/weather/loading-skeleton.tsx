export function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]" aria-busy="true" aria-label="Loading weather">
      <div className="space-y-4">
        <div className="glass h-[22rem] rounded-3xl p-6">
          <div className="skeleton h-7 w-40 rounded-lg" />
          <div className="skeleton mt-3 h-4 w-28 rounded-lg" />
          <div className="skeleton mt-10 h-24 w-44 rounded-2xl" />
          <div className="skeleton mt-6 h-5 w-32 rounded-lg" />
        </div>
        <div className="glass h-56 rounded-3xl" />
      </div>
      <div className="space-y-4">
        <div className="glass h-52 rounded-3xl p-5">
          <div className="skeleton h-3 w-24 rounded" />
          <div className="mt-6 flex gap-6">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="skeleton h-24 w-10 rounded-xl" />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="glass h-[11.5rem] rounded-3xl p-5">
              <div className="skeleton h-3 w-20 rounded" />
              <div className="skeleton mt-5 h-8 w-24 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
