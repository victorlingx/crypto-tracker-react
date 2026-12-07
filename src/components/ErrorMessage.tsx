import { Link } from "react-router-dom";

interface ErrorMessageProps {
  message: string;
}

function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="max-w-5xl mx-auto mt-10 px-6 py-8 bg-red-50 border border-red-100 rounded-xl text-red-600 text-center"
    >
      <p className="text-lg font-semibold">{message}</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-slate-700"
      >
        Volver
      </Link>
    </div>
  );
}

export default ErrorMessage;
