import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import AboutSection from "../../Components/AboutSection/AboutSection";
import AchievementsSection from "../../Components/AchievementsSection/AchievementsSection";
import ContactForm from "../../Components/ContactForm/ContactForm";
import EducationSection from "../../Components/EducationSection/EducationSection";
import ExperienceSection from "../../Components/ExperienceSection/ExperienceSection";
import FooterSection from "../../Components/FooterSection/FooterSection";
import Header from "../../Components/Header/Header";
import HeroSection from "../../Components/HeroSection/HeroSection";
import PortfolioSection from "../../Components/PortfolioSection/PortfolioSection";
import ServicesSection from "../../Components/ServicesSection/ServicesSection";
import SkillsSection from "../../Components/SkillsSection/SkillsSection";
import StatsSection from "../../Components/StatsSection/StatsSection";
import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import '../../Static/StyleSheets/global.css';
import '../../Static/StyleSheets/header.css';

const Home = () => {
    useRevealOnScroll();

    return (
        <div>
            <Header/>
            <HeroSection/>
            <StatsSection/>
            <AboutSection/>
            <ExperienceSection/>
            <SkillsSection/>
            <PortfolioSection/>
            <AchievementsSection/>
            <EducationSection/>
            <ServicesSection/>
            {/* <TestimonialSection/> */}
            <ContactForm/>
            {/* <BlogSection/> */}
            <FooterSection/>
        </div>
    );
};

export default Home;
