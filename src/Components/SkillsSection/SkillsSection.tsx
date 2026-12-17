'use client';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { useState } from 'react';
import { staticData } from "../../data/staticData";
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/skills.css';

const SkillsSection = () => {

    const {skills} = staticData;
    const categories = skills.data.categories;
    const [activeKey, setActiveKey] = useState(
        (categories.find((category) => category.initial) ?? categories[0])?.key
    );

    return (
        <div>
            <div className="skill-section section-padding" id="skills">
                <div className="container">
                    <div className="row">
                        <div className="skill-tab-pane">
                            <h2>{skills.section_title}</h2>
                            <div className="btnContainer">
                                {categories.map((category) => (
                                    <button
                                        key={category.key}
                                        type="button"
                                        className={`tab-btn ripple ${category.key === activeKey ? "active" : ""}`}
                                        aria-pressed={category.key === activeKey}
                                        onClick={() => setActiveKey(category.key)}
                                    >
                                        {category.title}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {categories.filter((category) => category.key === activeKey).map((category) => (
                            <div className="skill-tab-content show" key={category.key}>
                                <div className="row">
                                    {category.items.map((item, itemIndex) => (
                                        <div className="col-xs-12 col-sm-12 col-md-6 col-lg-4" key={itemIndex}>
                                            <div className={`item ${item.color}`}>
                                                <div className="icon">
                                                    {item.icon ? (
                                                        <img src={item.icon} alt="" aria-hidden="true" className={item.invert ? "invert-on-dark" : ""} />
                                                    ) : (
                                                        <i className={`fa ${item.fa ?? "fa-code"}`} aria-hidden="true"></i>
                                                    )}
                                                </div>
                                                <div className="content">
                                                    <div className="sub-content">
                                                        <h3>{item.title}</h3>
                                                        {/* <span>{item.progress}</span> */}
                                                    </div>
                                                    {/* <div className="progress-bar" style={{width: `${item.progress}` }}></div> */}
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
        </div>
    );
};

export default SkillsSection;
