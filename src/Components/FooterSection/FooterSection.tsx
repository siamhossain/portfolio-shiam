import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import React from 'react';
import { staticData } from '../../data/staticData';
import '../../Static/StyleSheets/footer.css';
import '../../Static/StyleSheets/global.css';
import Link from "next/link";

const FooterSection = () => {
    const {footer_section, social_links} = staticData;

    return (
        <div>
            <div className="footer-section">
                <div className="container">
                    {footer_section?.topCard && (
                        <div className="row">
                            <div className="col-xs-12 col-sm-12 col-md-12 col-xl-12 col-xxl-12">
                                <div className="footer-banner">
                                    <h2>{footer_section.topCard?.title}<br/><span>{footer_section.topCard?.subtitle}</span></h2>
                                    <div className="btn-wrapper">
                                        {footer_section.topCard.hireButton && (
                                            <a href={footer_section.topCard.hireButton?.href} className="btn-banner"> {footer_section.topCard.hireButton?.title} </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="footer-nav">
                        <div className="row">
                            <div className="col-xs-12 col-sm-6 col-md-3 col-xl-3 col-xxl-3">
                                <div className="footer-logo">
                                    <Link href="/">
                                        <div className="logo">
                                            <p>
                                                {footer_section?.logo_letter}
                                            </p>
                                        </div>
                                    </Link>

                                    {footer_section?.description && (
                                        <p>{footer_section?.description}</p>
                                    )}
                                </div>
                                <div className="social-list">
                                    <ul>
                                        {footer_section?.showSocialIcons && (
                                            <React.Fragment>
                                                {Object.values(social_links).map((link) => link?.href && (
                                                    <li key={link.href}>
                                                        <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.title}>
                                                            <i className={`fa ${link.icon}`} aria-hidden="true"></i>
                                                        </a>
                                                    </li>
                                                ))}
                                            </React.Fragment>
                                        )}

                                    </ul>
                                </div>
                            </div>
                            {footer_section?.service_links && footer_section?.service_links?.length > 0 && (
                                <div className="col-xs-12 col-sm-6 col-md-3 col-xl-3 col-xxl-3">
                                    <div className="footer-menu">
                                        <h3>Menus</h3>
                                        <ul>
                                            {footer_section?.service_links?.map((link, index) => (
                                                <li key={index}>
                                                    <a href={link.href} >{link.title}</a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}

                            {footer_section?.about_links && footer_section?.about_links?.length > 0 && (
                                <div className="col-xs-12 col-sm-6 col-md-3 col-xl-3 col-xxl-3">
                                    <div className="footer-menu">
                                        <h3>Services</h3>
                                        <ul>
                                            {footer_section?.about_links?.map((link, index) => (
                                                <li key={index}>
                                                    <a href={link.href}>{link.title}</a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}
                            
                            {footer_section?.contact_info && (
                                <div className="col-xs-12 col-sm-6 col-md-3 col-xl-3 col-xxl-3">
                                    <div className="footer-menu">
                                        <h3>Contact</h3>
                                        <ul>
                                            <li><a href={`tel:${(footer_section?.contact_info?.phone ?? "").replace(/[^+\d]/g, "")}`}>{footer_section?.contact_info?.phone}</a></li>
                                            <li><a href={`mailto:${footer_section?.contact_info?.email}`}>{footer_section?.contact_info?.email}</a></li>
                                            <li>{footer_section?.contact_info?.address}</li>
                                        </ul>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <hr className="hr_r"/>
                    <div className="row">
                        <div className="footer-copyright">
                            <p>© {new Date().getFullYear()} Shiam Hossain. All rights reserved.</p>
                        </div>
                    </div>
                </div>
                <a href="#top" className="top" title="Back to top">&#8593;</a>
            </div>
        </div>
    );
};

export default FooterSection;
