import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { useEffect } from 'react';
import Headroom from 'react-headroom';
import { staticData } from "../../data/staticData";
import moon from "../../Static/icons/ic_moon.png";
import sun from "../../Static/icons/ic_sun.png";
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/header.css';
import '../../Static/StyleSheets/headroom.css';
import Sidebar from "../Sidebar/Sidebar";



const Header = () => {

    const {header_section} = staticData;

    useEffect(() => {
        // apply dark theme is set
        if ((window as any).isDarkTheme()) {
            (window as any).toggleTheme("dark");
        }

        // populate the theme switcher icon
        (window as any).populateThemeSwitcherIcon();

        const themeButton = document.querySelector('[data-toggle="theme"]');

        if (themeButton) {
            themeButton.addEventListener('click', function () {
                (window as any).toggleTheme();
            });
        }

        document.querySelectorAll('[data-toggle="sidebar-menu"]').forEach(function (element) {
            element.addEventListener('click', function () {
                (window as any).toggleSidebarMenu();
            });
        });

    }, [])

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
                                            <div className="theme-toggle" data-toggle="theme">
                                                <img src={moon} alt="Switch to dark theme" data-theme-icon="moon"/>
                                                <img src={sun} alt="Switch to light theme" data-theme-icon="sun"/>
                                            </div>
                                            <div className="menu-icon" data-toggle="sidebar-menu">
                                                <i className="fa fa-bars"></i>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </nav>
                    </div>
                </div>
            </Headroom>
            <Sidebar/>
        </div>
    );
};

export default Header;
