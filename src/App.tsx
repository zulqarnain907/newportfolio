import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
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
import ProfilePage from "./pages/Auth/ProfilePage";
import { TalkToAI } from "./pages/talktoai/TalkToAI";

// JavaScript Tutorial Pages
import JavaScriptIntroPage from "./pages/LearnCode/Programming/javascript/jsIntro";

// Layout & Global Components
import { Navbar } from "./components/layout/Navbar";
import AIAskButton from "./components/AIAskButton";
import HTMLIntroPage from "./pages/LearnCode/Programming/javascript/html/HTMLIntroduction";
import CSSIntroduction from "./pages/LearnCode/Programming/javascript/css/CSSIntroduction";
import IntroductionToTypescript from "./pages/LearnCode/Programming/javascript/typescript/IbntroductionToTypescript";
import ReactIntroPage from "./pages/LearnCode/Programming/javascript/Reactjs/ReactJsIntro";
import NextJsIntroPage from "./pages/LearnCode/Programming/javascript/Nextjs/NextjsIntroPage";
import VueJsIntroduction from "./pages/LearnCode/Programming/vuejs/VuejsIntro";
import AngularIntroPage from "./pages/LearnCode/Programming/javascript/angular/AngularIntroPage";
import NodejsIntroPage from "./pages/LearnCode/Programming/nodejs/NodeJSIntro";
import JavaIntroPage from "./pages/LearnCode/Programming/java/JAVAIntroPage";
import NestJsIntro from "./pages/LearnCode/Programming/nestJS/NestJSIntro";
import SpringBootIntroPage from "./pages/LearnCode/Programming/springBoot/SpringBoot";
import PythonIntroPage from "./pages/LearnCode/Programming/python/PythonIntroPage";
import TailwindIntropage from "./pages/LearnCode/Programming/tailwindcss/TailwindIntroPage";

const App = () => (
  <BrowserRouter>
    <Navbar  />

    <main className="">
      <Routes>
        {/* Core */}
        <Route path="/" element={<Index />} />
        <Route path="/teaching" element={<TeachingPage />} />
        <Route path="/get-your-college-projects-made" element={<CollegeProjectMade />} />
        <Route path="/talk-to-ai" element={<TalkToAI />} />

        {/* Learning */}
        <Route path="/startToLearn" element={<SelectSkills />} />
        <Route path="/coding/:Skill/:Topic" element={<LearnSkill />} />

       

        {/* Tools */}
        <Route path="/all-compilers" element={<AllCompilers />} />
        <Route path="/interview-preparation" element={<InterviewPreparation />} />

        {/* Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<ProfilePage />} />

       
        {/* HTML */}
<Route path="/HTML">
  <Route index element={<HTMLIntroPage />} />
</Route>
{/* CSS */}
<Route path="/CSS" >
  <Route index element={<CSSIntroduction />} />
</Route>

{/* JavaScript */}
<Route path="/javascript">
  <Route index element={<JavaScriptIntroPage />} />
</Route>

{/* TypeScript */}
<Route path="/typescript" >
  <Route index element={<IntroductionToTypescript/>} />
</Route>

{/* React */}
<Route path="/react" >
  <Route index element={<ReactIntroPage/> } />
</Route>

{/* Next.js */}
<Route path="/next.js" >
  <Route index element={<NextJsIntroPage/>} />
</Route>

{/* Vue.js */}
<Route path="/vue.js" >
  <Route index element={<VueJsIntroduction />} />
</Route>

{/* Angular */}
<Route path="/angular" >
  <Route index element={<AngularIntroPage />} />
</Route>

{/* Tailwind CSS */}
<Route path="/tailwindcss" >
  <Route index element={<TailwindIntropage />} />
</Route>

{/* Bootstrap */}
<Route path="/bootstrap" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-bootstrap" element={<JavaScriptIntroPage />} />
</Route>

{/* SASS */}
<Route path="/sass" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-sass" element={<JavaScriptIntroPage />} />
</Route>

{/* Node.js */}
<Route path="/node.js" >
  <Route index element={<NodejsIntroPage />} />
</Route>

{/* Express.js */}
<Route path="/expressjs" >
  <Route path="introduction-to-expressjs" element={<JavaScriptIntroPage />} />
</Route>

{/* NestJS */}
<Route path="/nestjs" >
  <Route index element={<NestJsIntro />} />
</Route>

{/* Java */}
<Route path="/java" >
  <Route index element={<JavaIntroPage />} />
</Route>

{/* Spring Boot */}
<Route path="/SpringBoot" >
  <Route index element={<SpringBootIntroPage />} />
</Route>

{/* Python */}
<Route path="/python" >
  <Route index element={<PythonIntroPage />} />
</Route>

{/* Django */}
<Route path="/django" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-django" element={<JavaScriptIntroPage />} />
</Route>

{/* Flask */}
<Route path="/flask" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-flask" element={<JavaScriptIntroPage />} />
</Route>

{/* PHP */}
<Route path="/php" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-php" element={<JavaScriptIntroPage />} />
</Route>

{/* Laravel */}
<Route path="/laravel" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-laravel" element={<JavaScriptIntroPage />} />
</Route>

{/* Ruby on Rails */}
<Route path="/ruby-on-rails" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-ruby-on-rails" element={<JavaScriptIntroPage />} />
</Route>

{/* SQL Basics */}
<Route path="/sql-basics" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-sql-basics" element={<JavaScriptIntroPage />} />
</Route>

{/* MySQL */}
<Route path="/mysql" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-mysql" element={<JavaScriptIntroPage />} />
</Route>

{/* PostgreSQL */}
<Route path="/postgresql" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-postgresql" element={<JavaScriptIntroPage />} />
</Route>

{/* MongoDB */}
<Route path="/mongodb" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-mongodb" element={<JavaScriptIntroPage />} />
</Route>

{/* Redis */}
<Route path="/redis" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-redis" element={<JavaScriptIntroPage />} />
</Route>

{/* Firebase */}
<Route path="/firebase" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-firebase" element={<JavaScriptIntroPage />} />
</Route>

{/* SQLite */}
<Route path="/sqlite" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-sqlite" element={<JavaScriptIntroPage />} />
</Route>

{/* React Native */}
<Route path="/react-native" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-react-native" element={<JavaScriptIntroPage />} />
</Route>

{/* Flutter */}
<Route path="/flutter" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-flutter" element={<JavaScriptIntroPage />} />
</Route>

{/* Android (Java) */}
<Route path="/android-java" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-android-java" element={<JavaScriptIntroPage />} />
</Route>

{/* Android (Kotlin) */}
<Route path="/android-kotlin" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-android-kotlin" element={<JavaScriptIntroPage />} />
</Route>

{/* iOS (Swift) */}
<Route path="/ios-swift" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-ios-swift" element={<JavaScriptIntroPage />} />
</Route>

{/* Git */}
<Route path="/git" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-git" element={<JavaScriptIntroPage />} />
</Route>

{/* GitHub */}
<Route path="/github" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-github" element={<JavaScriptIntroPage />} />
</Route>

{/* Docker */}
<Route path="/docker" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-docker" element={<JavaScriptIntroPage />} />
</Route>

{/* Kubernetes */}
<Route path="/kubernetes" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-kubernetes" element={<JavaScriptIntroPage />} />
</Route>

{/* AWS */}
<Route path="/aws" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-aws" element={<JavaScriptIntroPage />} />
</Route>

{/* Azure */}
<Route path="/azure" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-azure" element={<JavaScriptIntroPage />} />
</Route>

{/* Google Cloud */}
<Route path="/google-cloud" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-google-cloud" element={<JavaScriptIntroPage />} />
</Route>

{/* CI/CD */}
<Route path="/cicd" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-cicd" element={<JavaScriptIntroPage />} />
</Route>

{/* Linux Basics */}
<Route path="/linux-basics" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-linux-basics" element={<JavaScriptIntroPage />} />
</Route>

{/* Nginx */}
<Route path="/nginx" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-nginx" element={<JavaScriptIntroPage />} />
</Route>

{/* Data Structures */}
<Route path="/data-structures" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-data-structures" element={<JavaScriptIntroPage />} />
</Route>

{/* Algorithms */}
<Route path="/algorithms" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-algorithms" element={<JavaScriptIntroPage />} />
</Route>

{/* OOP Concepts */}
<Route path="/oop-concepts" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-oop-concepts" element={<JavaScriptIntroPage />} />
</Route>

{/* Design Patterns */}
<Route path="/design-patterns" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-design-patterns" element={<JavaScriptIntroPage />} />
</Route>

{/* Operating Systems */}
<Route path="/operating-systems" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-operating-systems" element={<JavaScriptIntroPage />} />
</Route>

{/* Computer Networks */}
<Route path="/computer-networks" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-computer-networks" element={<JavaScriptIntroPage />} />
</Route>

{/* Database Design */}
<Route path="/database-design" element={<JavaScriptIntroPage />}>
  <Route path="introduction-to-database-design" element={<JavaScriptIntroPage />} />
</Route>
         {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>

    {/* Floating AI button — global, outside Routes */}
    <AIAskButton />
  </BrowserRouter>
);

export default App;