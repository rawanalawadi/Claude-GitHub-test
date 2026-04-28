import Link from 'next/link';

export default function Home() {
  return (
    <div className="page">
      <div className="home-hero">
        <div className="home-logo">spread</div>
        <div className="home-tagline">
          The smarter way to organize what&apos;s coming to the table.
        </div>
        <div className="home-actions">
          <Link href="/create" className="btn btn-primary">
            🍽️&nbsp; Host an Event
          </Link>
          <Link href="/join" className="btn btn-outline">
            🔗&nbsp; Join with a Link
          </Link>
        </div>
      </div>
      <div className="home-footer">No accounts · No downloads · Just a link</div>
    </div>
  );
}
