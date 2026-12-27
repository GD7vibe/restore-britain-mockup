import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <h1>Page not found</h1>
        <p>That policy page is not in this mock-up.</p>
        <Link className="btn btn-red" href="/">
          Back to Policy Papers
        </Link>
      </div>
    </section>
  );
}
