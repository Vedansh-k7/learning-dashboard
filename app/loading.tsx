// app/loading.tsx
export default function Loading() {
  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'var(--bg-void)' }}>
      {/* Sidebar skeleton */}
      <aside className="w-64 h-full flex flex-col gap-4 p-5 border-r" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
        {/* Logo */}
        <div className="skeleton h-10 w-32 rounded-xl mb-4" />
        {/* Nav items */}
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton h-10 w-full rounded-xl" />
        ))}
        <div className="mt-auto skeleton h-14 w-full rounded-xl" />
      </aside>

      {/* Main content skeleton */}
      <main className="flex-1 p-6 overflow-y-auto">
        {/* Top bar */}
        <div className="flex justify-between items-center mb-8">
          <div className="skeleton h-8 w-48 rounded-lg" />
          <div className="skeleton h-10 w-10 rounded-full" />
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-3 gap-4">
          {/* Hero tile */}
          <div className="skeleton col-span-2 h-52 rounded-2xl" />
          {/* Stats tile */}
          <div className="skeleton col-span-1 h-52 rounded-2xl" />
          {/* Course tiles */}
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-48 rounded-2xl" />
          ))}
          {/* Activity tile */}
          <div className="skeleton col-span-2 h-56 rounded-2xl" />
          <div className="skeleton col-span-1 h-56 rounded-2xl" />
        </div>
      </main>
    </div>
  );
}
