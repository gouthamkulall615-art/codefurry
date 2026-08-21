import { useNavigate } from 'react-router-dom';
import { PiArrowLeft } from 'react-icons/pi';

export default function BackButton({ className = "" }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className={`absolute top-6 left-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-paper-100/80 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:shadow-md dark:bg-ink-800/80 dark:hover:bg-ink-700 print:hidden ${className}`}
      aria-label="Go back"
    >
      <PiArrowLeft className="text-xl text-ink-900 dark:text-paper-50" />
    </button>
  );
}
