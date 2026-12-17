import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { staticData } from "../../data/staticData";
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/header.css';
import '../../Static/StyleSheets/sidebar.css';

const menuLinks = [
    { href: "#about", title: "About" },
    { href: "#experience", title: "Experience" },
    { href: "#skills", title: "Skills" },
    { href: "#portfolio", title: "Portfolio" },
    { href: "#services", title: "Services" },
    { href: "#contact", title: "Contact" },
];

const Sidebar = () => {
    const {header_section} = staticData;

    // Elements with data-toggle="sidebar-menu" close the sidebar on click
    // (the listener is attached in Header.tsx).
    return (
        <div>
            <div className="sidebar-container">
                <div className="sidebar">
                    <div className="sidebar-header">

                        <a href="/">
                            <span>{header_section.logo_letter}</span>
                        </a>

                        <div className="close" data-toggle="sidebar-menu" aria-label="Close menu">
                            <i className="fa fa-times" aria-hidden="true"></i>
                        </div>
                    </div>
                    <div className="menu">
                        <ul>
                            {menuLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} data-toggle="sidebar-menu">{link.title}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="hire-btn">
                        <button
                            data-toggle="sidebar-menu"
                            onClick={() => { window.location.hash = "contact"; }}
                        >
                            Hire Me
                        </button>
                    </div>
                </div>

                <div className="sidebar-overlay" data-toggle="sidebar-menu"></div>
            </div>
        </div>
    );
};

export default Sidebar;
