export default function RecipesLoading() {
  return (
    <main className="min-h-screen bg-[#fafafa]" aria-busy="true" aria-label="Loading recipes">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="recipe-skeleton mb-6 h-4 w-28 rounded" />
        <div className="mb-8 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-8">
          <div className="recipe-skeleton h-3 w-40 rounded" />
          <div className="recipe-skeleton mt-4 h-10 max-w-sm rounded-xl" />
          <div className="recipe-skeleton mt-3 h-4 max-w-xl rounded" />
        </div>
        <div className="mb-8 flex gap-2 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="recipe-skeleton h-10 w-24 shrink-0 rounded-full" />
          ))}
        </div>
        <div className="mb-8 rounded-2xl bg-white p-4 shadow-sm">
          <div className="recipe-skeleton h-12 w-full rounded-xl" />
          <div className="recipe-skeleton mt-4 h-3 w-40 rounded" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="overflow-hidden rounded-xl bg-white shadow-sm">
              <div className="recipe-skeleton h-56 w-full" />
              <div className="space-y-3 p-6">
                <div className="recipe-skeleton h-3 w-24 rounded" />
                <div className="recipe-skeleton h-6 w-4/5 rounded" />
                <div className="recipe-skeleton h-4 w-full rounded" />
                <div className="recipe-skeleton h-4 w-2/3 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
