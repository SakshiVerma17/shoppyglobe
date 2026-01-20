// Import Link component for client-side navigation

import { Link } from 'react-router-dom';

function Header() {
  return (
     // Header section shown on all pages
    <header>
      <h1>ShoppyGlobe</h1>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/cart">Cart</Link>
      </nav>
    </header>
  );
}

// Export Header component
export default Header;
