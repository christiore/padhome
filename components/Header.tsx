import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold text-indigo-600">PADOMEAI</span>
        </Link>
        <nav className="flex items-center space-x-6">
          <Link
            href="/"
            className="text-sm font-medium text-gray-700 hover:text-indigo-600"
          >
            Accueil
          </Link>
          <a
            href="https://github.com/Nutlope/roomGPT"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-700 hover:text-indigo-600"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
