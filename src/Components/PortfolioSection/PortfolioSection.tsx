'use client';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { useState } from 'react';
import { staticData } from "../../data/staticData";
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/portfolio-section.css';
import '../../Static/StyleSheets/enhancements.css';

const PortfolioSection = () => {
    const {portfolio_section} = staticData;
    const categories = portfolio_section.data.categories;
    const [activeKey, setActiveKey] = useState<string>(
        (categories.find((category) => category.initial) ?? categories[0])?.key ?? "all"
    );
    const tabs = [{key: "all", title: "All"}, ...categories];

    return (
        <div>
            <div className="portfolio-section section-padding" id="portfolio">
                <div className="container responsive-container">
                    <h1>{portfolio_section.section_title}</h1>
                    <div className="portfolio-tab-pane">
                        <div className="btn-container">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.key}
                                    type="button"
                                    className={`tab-btn ${tab.key === activeKey ? "active" : ""}`}
                                    aria-pressed={tab.key === activeKey}
                                    onClick={() => setActiveKey(tab.key)}
                                >
                                    {tab.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    {categories.filter((category) => activeKey === "all" || category.key === activeKey).map((category) => (
                        <div className="tab show" key={category.key}>
                            <div className="row portfolio-cards-container">
                                {category.items.map((item, itemIndex) => {
                                    const featured = category.key === "featured";
                                    return (
                                    <div className={`col-12 col-md-6 d-flex ${featured ? "featured-col" : "col-lg-4"}`} key={itemIndex}>
                                        <div className={`portfolio-card ${featured ? "featured" : "compact"}`}>
                                            {featured && (
                                                item.image ? (
                                                    <a href={item.portfolioLink} target="_blank" rel="noopener noreferrer" className="project-thumb" tabIndex={-1} aria-hidden="true">
                                                        <img src={item.image} alt="" loading="lazy" />
                                                    </a>
                                                ) : (
                                                    <div className="project-thumb project-thumb-placeholder" aria-hidden="true">
                                                        <span>{item.name}</span>
                                                    </div>
                                                )
                                            )}
                                            <h3 className='title'>
                                                <a href={item.portfolioLink} className='title-link' target="_blank" rel="noopener noreferrer">{item.name}</a>
                                            </h3>
                                            <p className='description'>{item.description}</p>

                                            <ul className="technology-list" aria-label="Technologies used">
                                                {item?.technologies?.map((technology) => (
                                                    <li className='technology' key={technology.name}>
                                                        {technology.name}
                                                    </li>
                                                ))}
                                            </ul>

                                            <div className="project-actions">
                                                {item.portfolioLink && (
                                                    <a href={item.portfolioLink} target="_blank" rel="noopener noreferrer" className="project-btn primary" aria-label={`${item.name} live demo`}>
                                                        <i className="fa fa-external-link" aria-hidden="true"></i> Live Demo
                                                    </a>
                                                )}
                                                {item.githubLink && (
                                                    <a href={item.githubLink} target="_blank" rel="noopener noreferrer" className="project-btn" aria-label={`${item.name} source code on GitHub`}>
                                                        <i className="fa fa-github" aria-hidden="true"></i> Source Code
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
};

export default PortfolioSection;
