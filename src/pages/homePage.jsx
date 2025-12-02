import Footer from "../components/footer";
import Header from "../components/header";
// import FloatButton from "../components/floatButton";
import FrontBack from "../components/frontBackComponent";
import HomeAbout from "../components/homeAbout";
import FeatureHome from "../components/featureHome";
// import Ack from "../components/acknowledged";
import Services from "../components/services";
import Question from "../components/question";
import SendFeedBack from "../components/sendFeedback";
import FeedBackHome from "../components/feedbackHome";
import ProblemSection from "../components/solved";
import RoadmapSection from "../components/roadmap";
import MentorshipSection from "../components/mentorship";
import Roadmap from "../components/pathway";
import Testimonials from "../components/testimonial";
import ProjectGallery from "../components/projectGallery";
import EmailCapture from "../components/newsletter";
import BlogStrip from "../components/blog";

export default function HomePage() {

    return (
        <>
            <Header />
            <FrontBack />
            <ProblemSection/>
            <Roadmap/>
            <ProjectGallery/>
            <RoadmapSection/>
            <HomeAbout/>
            <FeatureHome/>
            <MentorshipSection/>
            <Testimonials/>
           
            <Services/>
            <BlogStrip/>
            <Question/>
            <FeedBackHome/>
            <SendFeedBack/>
            {/* <FloatButton /> */}
            <EmailCapture/>
            <Footer />
            {/* <Ack/> */}
            {/* <Bottom /> */}
        </>
    )
}
