function Spinner() {
  return (
    <div className="flex items-center justify-center py-20" role="status" aria-live="polite">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-800" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export default Spinner;
