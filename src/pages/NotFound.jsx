import { Link } from 'react-router-dom';

import '../styles/pages/notFound.css';

function NotFound() {

  return (
    <div className="notfound-page">

      <div className="notfound-card">

        <h1>404</h1>

        <h2>Página no encontrada</h2>

        <p>
          La página que intentas visitar no existe.
        </p>

        <Link to="/">
          Volver al inicio
        </Link>

      </div>

    </div>
  );
}

export default NotFound;