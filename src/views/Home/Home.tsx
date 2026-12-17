import AboutSection from "../../Components/AboutSection/AboutSection";
import AchievementsSection from "../../Components/AchievementsSection/AchievementsSection";
import ContactForm from "../../Components/ContactForm/ContactForm";
import EducationSection from "../../Components/EducationSection/EducationSection";
import ExperienceSection from "../../Components/ExperienceSection/ExperienceSection";
import FooterSection from "../../Components/FooterSection/FooterSection";
import Header from "../../Components/Header/Header";
import HeroSection from "../../Components/HeroSection/HeroSection";
import PortfolioSection from "../../Components/PortfolioSection/PortfolioSection";
import RevealOnScroll from "../../Components/RevealOnScroll/RevealOnScroll";
import ServicesSection from "../../Components/ServicesSection/ServicesSection";
import SkillsSection from "../../Components/SkillsSection/SkillsSection";
import StatsSection from "../../Components/StatsSection/StatsSection";

const Home = () => {
    return (
        <div>
            <RevealOnScroll/>
            <Header/>
            <main>
                <HeroSection/>
                <StatsSection/>
                <AboutSection/>
                <ExperienceSection/>
                <SkillsSection/>
                <PortfolioSection/>
                <AchievementsSection/>
                <EducationSection/>
                <ServicesSection/>
                <ContactForm/>
            </main>
            <FooterSection/>
        </div>
    );
};

export default Home;
