interface LoadingProps {
  label?: string;
}

function Loading({ label = "Cargando" }: LoadingProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="min-h-[50vh] flex items-center justify-center"
    >
      <svg
        viewBox="0 0 48 48"
        className="w-14 h-14 animate-spin text-slate-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      >
        <path d="M24 24 m0 -2 a2 2 0 0 1 2 2 a4 4 0 0 1 -4 4 a6 6 0 0 1 -6 -6 a8 8 0 0 1 8 -8 a10 10 0 0 1 10 10 a12 12 0 0 1 -12 12 a14 14 0 0 1 -14 -14 a16 16 0 0 1 16 -16 a18 18 0 0 1 18 18" />
      </svg>
    </div>
  );
}

export default Loading;
