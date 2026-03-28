import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import TeachingPage from "./pages/TeachingPage";
import AllCompilers from "./pages/compilers/All compilers/AllCompilers";
import InterviewPreparation from "./pages/interview-preparation/InterviewPreparation";
import NotFound from "./pages/NotFound";
import LearnSkill from "./pages/LearnCode/LearnCodingLayout";
import LoginPage from "./pages/Auth/LoginPage";
import Signup from "./pages/Auth/SignUpPage";
import CollegeProjectMade from "./pages/CollegeProjectMade";
import SelectSkills from "./pages/LearnCode/SelecttoLearn";
import JavaScriptIntroPage from "./pages/LearnCode/Programming/javascript/jsIntro";
import { Navbar } from "./components/layout/Navbar";
import AIAskButton from "./components/AIAskButton"; // ✅ import the new component
import { TalkToAI } from "./pages/talktoai/TalkToAI";
import ProfilePage from "./pages/Auth/ProfilePage";

const App = () => (
  <BrowserRouter>
    <div className="pb-16">
      <Navbar />
    </div>
    {/* <CustomCursor /> */}
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/get-your-college-projects-made" element={<CollegeProjectMade />} />
      <Route path="/coding/:Skill/:Topic" element={<LearnSkill />} />
      <Route path="/startToLearn" element={<SelectSkills />} />
      <Route path="/teaching" element={<TeachingPage />} />
      <Route path="/talk-to-ai" element={<TalkToAI/>}/>

      {/* Auth */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />
       <Route path="/profile" element={<ProfilePage />} />

      {/* JavaScript tutorial */}
      <Route path="/javascriptIntroduction" element={<JavaScriptIntroPage />} />

      {/* All compilers */}
      <Route path="/all-compilers" element={<AllCompilers />} />

      {/* Interview preparation */}
      <Route path="/interview-preparation" element={<InterviewPreparation />} />

      <Route path="*" element={<NotFound />} />
    </Routes>

    {/* ✅ Floating AI Ask button — renders on every page, outside Routes */}
    <AIAskButton />
  </BrowserRouter>
);

export default App;