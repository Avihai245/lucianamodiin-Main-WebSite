import Link from "next/link";
export default function NotFound() {
  return (
    <section className="phero plain" style={{ minHeight: "70svh" }}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1 className="h-xl">העמוד לא נמצא</h1>
        <p className="lead">אבל השולחן שלכם עדיין מחכה.</p>
        <div style={{ marginTop: 30 }}>
          <Link className="btn btn-solid" href="/">
            לדף הבית
          </Link>
        </div>
      </div>
    </section>
  );
}
