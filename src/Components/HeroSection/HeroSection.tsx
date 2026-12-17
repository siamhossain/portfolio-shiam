import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { staticData } from "../../data/staticData";
import scrollDown from "../../Static/icons/ic_scroll_down.png";
import resume from "../../Static/pdf/resume_shiam.pdf";
import '../../Static/StyleSheets/download-btn.css';
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/hero-section.css';



const HeroSection = () => {
    const {short_introduction, social_links} = staticData;
    return (
        <div>
            <div className="hero-section">
                <div className="container responsive-container">
                    <div className="row flex-row-reverse">
                        <div className="col-xs-12 col-sm-12 col-md-6 col-lg-6">
                            <div className="bg-container">
                                <div className="hero-section-image-container">

                                </div>
                            </div>
                        </div>
                        <div className="col-xs-12 col-sm-12 col-md-5 col-lg-5">
                            <div className="content-container">
                                <div className="content">
                                    {short_introduction.open_to_work && (
                                        <span className="open-to-work-badge">
                                            <span className="pulse-dot" aria-hidden="true"></span>
                                            {short_introduction.open_to_work}
                                        </span>
                                    )}
                                    <h6 className="person-name">{short_introduction.name}</h6>
                                    <h1 className="title-text">{short_introduction.title}</h1>
                                    <div className="designation-list-wrap">
                                        <ul className="designation-list justify-content-center justify-content-md-start">
                                            {short_introduction.designations.map((designation) => (
                                                <li className='designation-list-item' key={designation}>{designation}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <p className="subtitle-text">{short_introduction.sub_title}</p>
                                    <div className="download-btn hero-actions">
                                        <a href="#portfolio" className="view-projects-btn">
                                            View Projects
                                        </a>
                                        <a href={resume} download='Shiam_Hossain_Resume.pdf' className='cv-download-btn' >
                                            <i className="fa fa-download" aria-hidden="true"></i>
                                            Get Resume
                                        </a>
                                    </div>
                                    <div className="scroll-down-wrapper">
                                        <a href="#about">
                                            <div className="scroll-icon">
                                                <img src={scrollDown} alt="" aria-hidden="true"/>
                                            </div>
                                            <div className="scroll-text">
                                                <h6>Scroll Down</h6>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xs-12 col-sm-12 col-md-1 col-lg-1 d-flex justify-content-center align-items-center">
                            <div className="social-container">
                                <div className="social-link">
                                    <ul>
                                        {Object.values(social_links).map((link) => link?.href && (
                                            <li key={link.href}>
                                                <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.title}>
                                                    <i className={`fa ${link.icon}`} aria-hidden="true"></i>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="button">
                                    <button onClick={() => window.open(social_links.linkedin?.href, "_blank", "noopener,noreferrer")}>
                                        Follow Me <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
