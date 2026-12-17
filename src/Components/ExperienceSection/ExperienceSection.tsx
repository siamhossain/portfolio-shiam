import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import React from 'react';
import { staticData } from "../../data/staticData";
import '../../Static/StyleSheets/experience.css';
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/enhancements.css';

const ExperienceSection = () => {
    const {experience_section} = staticData;

    return (
        <React.Fragment>
            {experience_section?.data && experience_section?.data?.length > 0 && (
                <div className="experience-section section-padding" id="experience">
                    <div className="container responsive-container">
                        <div className="section-heading">
                            <h1>{experience_section.section_title}</h1>
                        </div>
                        <ol className="experience-timeline">
                            {experience_section.data.map((item, index) => (
                                <li className="timeline-item" key={index}>
                                    <span className="timeline-dot" aria-hidden="true"></span>
                                    <div className="timeline-card">
                                        <div className="timeline-header">
                                            {item.logo && (
                                                <img className="timeline-logo" src={item.logo} alt={`${item.title} logo`} />
                                            )}
                                            <div className="timeline-titles">
                                                <h3 className="timeline-company">{item.title}</h3>
                                                <p className="timeline-role">{item.designation}</p>
                                            </div>
                                            <span className="timeline-date">{item.year}</span>
                                        </div>
                                        {item.highlights && item.highlights.length > 0 && (
                                            <ul className="timeline-highlights">
                                                {item.highlights.map((highlight) => (
                                                    <li key={highlight}>{highlight}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            )}
        </React.Fragment>
    );
};

export default ExperienceSection;
