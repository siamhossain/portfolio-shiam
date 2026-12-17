import 'font-awesome/css/font-awesome.min.css';
import { staticData } from "../../data/staticData";
import '../../Static/StyleSheets/enhancements.css';

const AchievementsSection = () => {
    const {achievements_section} = staticData;
    if (!achievements_section?.data || achievements_section.data.length === 0) return null;

    return (
        <div className="achievements-section section-padding" id="achievements">
            <div className="container responsive-container">
                <h2 className="section-heading-title">{achievements_section.section_title}</h2>
                <div className="row">
                    {achievements_section.data.map((achievement) => (
                        <div className="col-12 col-lg-6" key={achievement}>
                            <div className="achievement-card">
                                <span className="achievement-icon" aria-hidden="true">
                                    <i className="fa fa-trophy"></i>
                                </span>
                                <p>{achievement}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AchievementsSection;
