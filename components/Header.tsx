import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between p-4">
        <Link href="/" className="text-lg font-bold">
          Mes Recettes
        </Link>
        <ul className="flex gap-4">
          <li>
            <Link href="/" className="hover:underline">
              Les recettes
            </Link>
          </li>
          <li>
            <Link href="/login" className="hover:underline">
              Connexion
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
