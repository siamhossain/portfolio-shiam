import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import React from 'react';
import { staticData } from "../../data/staticData";
import '../../Static/StyleSheets/experience.css';
import '../../Static/StyleSheets/global.css';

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
                        <div className="experience-card-area">
                            <div className="row pad">
                                {experience_section?.data?.map((item, index) => (
                                    <div
                                        className={`col-xs-12 col-sm-12 col-md-12 col-lg-12`} key={index}>
                                        <div className="experience-card">
                                            <div className="experience-card-info">
                                                <div className="company-logo">
                                                    <img src={item.logo} alt={`${item.title} logo`} />
                                                </div>
                                                <p className='ex-year'>{item.year}</p>
                                                <h4 className='company-name'>{item.title} </h4>
                                                <p className="designation">{item.designation}</p>
                                                {item.highlights && item.highlights.length > 0 && (
                                                    <ul className="ex-highlights">
                                                        {item.highlights.map((highlight) => (
                                                            <li key={highlight}>{highlight}</li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </React.Fragment>
    );
};

export default ExperienceSection;
