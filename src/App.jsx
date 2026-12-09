import { Link, Outlet } from 'react-router';

const App = () => {
  return (
    <>
      <header className="navbar">
        <nav>
          <Link to="/" className="navbarLogo">
            <img src="/logo.svg" alt="" />
            shopkart
          </Link>
        </nav>
      </header>

      <main className="pageWrapper">
        <Outlet />
      </main>

      <footer className="footer">
        <p>Product data from DummyJSON</p>
      </footer>
    </>
  );
};

export default App;
