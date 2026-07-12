import { Outlet } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { UI_IDS } from "../../../constants/identifiers";
import TopBar from "../TopBar";
import Header from "../Header";
import Navbar from "../Navbar";
import Footer from "../Footer";

const Layout = () => {
  return (
    <div id={UI_IDS.appShell} className="app-shell">
      <div className="app-shell__sticky">
        <TopBar />
        <Header />
        <Navbar />
      </div>

      <main id={UI_IDS.pageContent} className="page-content">
        <div className="layout-container page-content__inner">
          <Outlet />
        </div>
      </main>

      <Footer />

      <a
        className="whatsapp-button"
        href="https://wa.me/10000000000"
        aria-label="Contact us on WhatsApp placeholder"
      >
        <FaWhatsapp aria-hidden="true" />
        <span className="sr-only">WhatsApp contact placeholder</span>
      </a>
    </div>
  );
};

export default Layout;



