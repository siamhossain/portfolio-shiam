import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { staticData } from "../../data/staticData";
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/header.css';
import '../../Static/StyleSheets/sidebar.css';
import Link from "next/link";

const menuLinks = [
    { href: "#about", title: "About" },
    { href: "#experience", title: "Experience" },
    { href: "#skills", title: "Skills" },
    { href: "#portfolio", title: "Portfolio" },
    { href: "#services", title: "Services" },
    { href: "#contact", title: "Contact" },
];

interface SidebarProps {
    open: boolean,
    onClose: () => void,
}

const Sidebar = ({open, onClose}: SidebarProps) => {
    const {header_section} = staticData;

    return (
        <div>
            <div className={`sidebar-container ${open ? "open" : ""}`}>
                <div className="sidebar">
                    <div className="sidebar-header">

                        <Link href="/" onClick={onClose}>
                            <span>{header_section.logo_letter}</span>
                        </Link>

                        <button type="button" className="close icon-button" onClick={onClose} aria-label="Close menu">
                            <i className="fa fa-times" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div className="menu">
                        <ul>
                            {menuLinks.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} onClick={onClose}>{link.title}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="hire-btn">
                        <button
                            type="button"
                            onClick={() => { onClose(); window.location.hash = "contact"; }}
                        >
                            Hire Me
                        </button>
                    </div>
                </div>

                <div className="sidebar-overlay" onClick={onClose} aria-hidden="true"></div>
            </div>
        </div>
    );
};

export default Sidebar;
