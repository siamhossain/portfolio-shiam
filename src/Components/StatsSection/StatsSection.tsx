import { staticData } from "../../data/staticData";
import '../../Static/StyleSheets/enhancements.css';

const StatsSection = () => {
    const {stats_section} = staticData;
    if (!stats_section || stats_section.length === 0) return null;

    return (
        <div className="stats-section">
            <div className="container responsive-container">
                <ul className="stats-strip">
                    {stats_section.map((stat) => (
                        <li className="stat" key={stat.label}>
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default StatsSection;
