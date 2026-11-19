import Link from "next/link";
export function PageHero({
  breadcrumb,
  label,
  title,
  text,
}: {
  breadcrumb: string;
  label: string;
  title: React.ReactNode;
  text: string;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{breadcrumb}</span>
        </nav>
        <span className="eyebrow">
          <span className="small-star">✳</span>
          {label}
        </span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
