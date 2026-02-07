// import { QueryClient,  } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";

import AboutPage from "./pages/AboutPage";

// import LearnToCodePage from "./pages/LearnToCodePage";
import TeachingPage from "./pages/TeachingPage";
import AllCompilers from "./pages/compilers/All compilers/AllCompilers"
import InterviewPreparation from "./pages/interview-preparation/InterviewPreparation"
import NotFound from "./pages/NotFound";
import LearnSkill from "./pages/LearnCode/LearnCodingLayout";
import LoginPage from "./pages/Auth/LoginPage";
import Signup from "./pages/Auth/SignUpPage";

import SelectSkills from "./pages/LearnCode/SelecttoLearn";
import JavaScriptIntroPage from "./pages/LearnCode/Programming/javascript/jsIntro";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
// const queryClient = new QueryClient();

const App = () => (
  
    <BrowserRouter>
   <div className="pb-16">  <Navbar /></div>
      <Routes>
       
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/coding/:Skill/:Topic" element={<LearnSkill/>} />
        <Route path="/startToLearn" element={<SelectSkills />} />
       
        
       
        <Route path="/teaching" element={<TeachingPage />} />
        

{/* Auth */}
<Route path="/login" element={<LoginPage/>}/>
<Route path="/signup" element={<Signup/>}/>


{/* javascript */}
        {/* <Route path="javascript/javascriptIntroduction" element={<IntroductionToJavaScript />} /> */}

        <Route path="*" element={<NotFound />} />




{/* javascript tutorial*/}

<Route path="/javascriptIntroduction" element={<JavaScriptIntroPage/>}/>


{/* all compilers */}

<Route path="/all-compilers" element={<AllCompilers/>}/>




 {/* interview preparation */}

 <Route path="/interview-preparation" element={<InterviewPreparation/>} />
 
      </Routes>
      <Footer/>
    </BrowserRouter>

);

export default App;
