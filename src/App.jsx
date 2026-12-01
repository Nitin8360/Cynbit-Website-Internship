import { RouterProvider, useRouter } from './context/RouterContext.jsx';
import Navbar from './components/Navbar.jsx';
import MobileBottomNav from './components/MobileBottomNav.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import CompanyPage from './pages/CompanyPage.jsx';
import ExpertisePage from './pages/ExpertisePage.jsx';
import BitElevatePage from './pages/BitElevatePage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import './App.css';

function PageView() {
  const { currentPath } = useRouter();

  switch (currentPath) {
    case '/company':
      return <CompanyPage />;
    case '/expertise':
      return <ExpertisePage />;
    case '/bitelevate':
      return <BitElevatePage />;
    case '/blog':
      return <BlogPage />;
    case '/contact':
      return <ContactPage />;
    case '/':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <div id="top" className="app-shell">
        <Navbar />
        <main>
          <PageView />
        </main>
        <Footer />
        <MobileBottomNav />
      </div>
    </RouterProvider>
  );
}
