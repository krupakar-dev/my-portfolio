import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-muted">That address doesn't exist on this site.</p>
      <Link to="/" className="btn-solid mt-6">Go to home</Link>
    </div>
  );
}
