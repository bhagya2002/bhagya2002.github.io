import { Link } from 'react-router-dom';
import { Eyebrow } from '../components/Bits.jsx';

export default function NotFound() {
  return (
    <section className="container page-head">
      <Eyebrow accent>404</Eyebrow>
      <h1 className="display-lg">This page wandered off.</h1>
      <div className="actions" style={{ marginTop: 32 }}>
        <Link to="/" className="btn btn-primary">Back home</Link>
      </div>
    </section>
  );
}
