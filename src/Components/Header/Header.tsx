import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { useState } from 'react';
import Headroom from 'react-headroom';
import { staticData } from "../../data/staticData";
import moon from "../../Static/icons/ic_moon.png";
import sun from "../../Static/icons/ic_sun.png";
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/header.css';
import '../../Static/StyleSheets/headroom.css';
import { useTheme } from "../../hooks/useTheme";
import Sidebar from "../Sidebar/Sidebar";

const Header = () => {
    const {header_section} = staticData;
    const {theme, toggleTheme} = useTheme();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div>
            <Headroom 
                disableInlineStyles={true}
                style={{
                    WebkitTransition: 'all .5s ease-in-out',
                    MozTransition: 'all .5s ease-in-out',
                    OTransition: 'all .5s ease-in-out',
                    transition: 'all .5s ease-in-out',
                }}
            >
                <div className={`header-section`}>
                    <div className="container">
                        <nav>
                            <table>
                                <tbody>
                                <tr>
                                    <td>
                                        <a href="/">
                                            <div className="logo" aria-label="Shiam Hossain - home"><p>{header_section.logo_letter}</p></div>
                                        </a>
                                    </td>
                                    <td>
                                        <ul>
                                            <li><a href="#about">About</a></li>
                                            <li><a href="#experience">Experience</a></li>
                                            <li><a href="#skills">Skills</a></li>
                                            <li><a href="#portfolio">Portfolio</a></li>
                                            <li><a href="#services">Services</a></li>
                                            <li><a href="#contact">Contact</a></li>
                                        </ul>
                                    </td>
                                    <td>
                                        <div className="wrapper">
                                            <div>
                                                <a href="#contact" className='button'>Hire Me</a>
                                            </div>
                                            <button
                                                type="button"
                                                className="theme-toggle icon-button"
                                                onClick={toggleTheme}
                                                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                                            >
                                                <img src={theme === 'dark' ? sun : moon} alt="" aria-hidden="true"/>
                                            </button>
                                            <button
                                                type="button"
                                                className="menu-icon icon-button"
                                                onClick={() => setSidebarOpen(true)}
                                                aria-label="Open menu"
                                                aria-expanded={sidebarOpen}
                                            >
                                                <i className="fa fa-bars" aria-hidden="true"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </nav>
                    </div>
                </div>
            </Headroom>
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)}/>
        </div>
    );
};

export default Header;
