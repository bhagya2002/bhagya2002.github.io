import { Link } from 'react-router-dom';
import { PageIntro } from '../components/Bits.jsx';

export default function NotFound() {
  return (
    <PageIntro label="404" title="This page wandered off.">
      <div className="actions">
        <Link to="/" className="btn btn-primary">Back home</Link>
      </div>
    </PageIntro>
  );
}
