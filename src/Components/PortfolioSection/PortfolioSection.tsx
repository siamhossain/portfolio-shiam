import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { useState } from 'react';
import { staticData } from "../../data/staticData";
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/portfolio-section.css';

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
                                {category.items.map((item, itemIndex) => (
                                    <div className="col-xs-12 col-sm-12 col-md-12 col-lg-4" key={itemIndex}>
                                        <div className="portfolio-card">
                                            {item.image && (
                                                <a href={item.portfolioLink} target="_blank" rel="noopener noreferrer" className="project-thumb" tabIndex={-1}>
                                                    <img src={item.image} alt={`${item.name} screenshot`} loading="lazy" />
                                                </a>
                                            )}
                                            <h3 className='title'>
                                                <a href={item.portfolioLink} className='title-link' target="_blank" rel="noopener noreferrer">{item.name}</a>
                                            </h3>
                                            <p className='description'>{item.description}</p>

                                            <div className="project-link-wrap">
                                                <ul className="link-list">
                                                    {item.githubLink && (
                                                        <li className='link'>
                                                            <a href={item.githubLink} target="_blank" rel="noopener noreferrer" title="Source code on GitHub" aria-label={`${item.name} source code on GitHub`}>
                                                                <i className="fa fa-github" aria-hidden="true"></i>
                                                            </a>
                                                        </li>
                                                    )}
                                                    {item.portfolioLink && (
                                                        <li className='link'>
                                                            <a href={item.portfolioLink} target="_blank" rel="noopener noreferrer" title="Visit Site" aria-label={`Visit ${item.name} live site`}>
                                                                <i className="fa fa-external-link-square" aria-hidden="true"></i>
                                                            </a>
                                                        </li>
                                                    )}
                                                </ul>
                                            </div>

                                            <div className="project-technology-wrap">
                                                <ul className="technology-list">
                                                    <label htmlFor="">Tech: </label>
                                                    {item?.technologies?.map((technology, technologyIndex) =>( 
                                                        <li className='technology' key={technologyIndex}>
                                                            {technology.name}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
};

export default PortfolioSection;
