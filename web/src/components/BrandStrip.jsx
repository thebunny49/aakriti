export default function BrandStrip({ className = '' }) {
  return (
    <div className={`brand-strip ${className}`} aria-hidden="true">
      <span className="bs-red" />
      <span className="bs-orange" />
      <span className="bs-sky" />
      <span className="bs-blue" />
    </div>
  );
}
