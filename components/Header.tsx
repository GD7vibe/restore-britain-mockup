import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand">
          <img
            src="/images/logo-restore-britain.png"
            alt="Restore Britain"
            width={180}
            height={54}
          />
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link className="nav-link" href="/">
            Policy Papers
          </Link>
        </nav>
      </div>
    </header>
  );
}
