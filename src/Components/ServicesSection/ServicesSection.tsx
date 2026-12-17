import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import React from 'react';
import { staticData } from "../../data/staticData";
import explore from '../../Static/icons/ic_explore.png';
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/services.css';


const ServicesSection = () => {
    const {service_section} = staticData;
    return (
        <React.Fragment>
            {service_section?.data && service_section?.data?.length > 0 && (
                <div className="service-section section-padding" id="services">
                    <div className="container">
                        <div className="row">
                            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-4">
                                <div className="my-services">
                                    <h1>{service_section.section_title}</h1>
                                    <p>{service_section.sub_title}</p>
                                    <div className="explore-btn">
                                        <button onClick={() => { window.location.hash = "portfolio"; }}><img src={explore} alt="" aria-hidden="true"/> View My Work</button>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-8">
                                <div className="row">
                                    {service_section?.data?.map((item, index) => (
                                        <div className="col-xs-12 col-sm-12 col-md-12 col-lg-6" key={index}>
                                            <div className="service-card graphic-design">
                                                <div className="service-card-icon">
                                                    <img src={item.icon} alt="" aria-hidden="true"/>
                                                </div>
                                                <h2>{item.title}</h2>
                                                <p>{item.description}
                                                </p>
                                                {item.button?.href && (
                                                    <div className="card-details-button">
                                                        <button onClick={() => { window.location.hash = (item.button?.href ?? "").replace("#", ""); }}>
                                                            {item.button.title}
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </React.Fragment>
    );
};

export default ServicesSection;
