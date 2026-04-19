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
// import CollegeProjectMade from "./pages/CollegeProjectMade";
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
import NextJsIntroPage from "./pages/LearnCode/Programming/javascript/Nextjs/NextjsIntroPage";
import VueJsIntroduction from "./pages/LearnCode/Programming/vuejs/VuejsIntro";
import AngularIntroPage from "./pages/LearnCode/Programming/javascript/angular/AngularIntroPage";
import NodejsIntroPage from "./pages/LearnCode/Programming/nodejs/NodeJSIntro";
import JavaIntroPage from "./pages/LearnCode/Programming/java/JAVAIntroPage";
import NestJsIntro from "./pages/LearnCode/Programming/nestJS/NestJSIntro";
import SpringBootIntroPage from "./pages/LearnCode/Programming/springBoot/SpringBoot";
import PythonIntroPage from "./pages/LearnCode/Programming/python/PythonIntroPage";
import TailwindIntropage from "./pages/LearnCode/Programming/tailwindcss/TailwindIntroPage";
import DjangoIntroPage from "./pages/LearnCode/Programming/django/DjangoIntroPage";
import FlaskIntroPage from "./pages/LearnCode/Programming/flask/FlaskIntroPage";
import PHPIntroPage from "./pages/LearnCode/Programming/Php/PHPIntroPage";
import LaravelIntroPage from "./pages/LearnCode/Programming/laravel/LaravelIntroPage";
import RubyIntroPage from "./pages/LearnCode/Programming/ruby/RubyIntroPage";
import SQLIntroPage from "./pages/LearnCode/Programming/SQL/SQLIntroPage";
import PostgreSQLIntroPage from "./pages/LearnCode/Programming/postgresql/PostgreSQLIntroPage";
import RedisIntroPage from "./pages/LearnCode/Programming/redis/RedisIntroPage";
import MongoDBIntroPage from "./pages/LearnCode/Programming/mongodb/MongodbIntroPage";
import ReactNativeIntroPage from "./pages/LearnCode/Programming/reactnative/ReactNativeIntroPage";
import FlutterIntroPage from "./pages/LearnCode/Programming/flutter/FlutterIntroPage";
import FirebaseIntroPage from "./pages/LearnCode/Programming/FireBase/FireBaseIntroPae";
import CLanguageIntroPage from "./pages/LearnCode/Programming/Clanguage/Clanguage";
import CSharpIntroPage from "./pages/LearnCode/Programming/Csharp/CsharpIntroPage";
import CppIntroPage from "./pages/LearnCode/Programming/C++/CppIntroPage";

import RustIntroPage from "./pages/LearnCode/Programming/rust/RustIntroPage";
import KotlinIntroPage from "./pages/LearnCode/Programming/kotlin/KotlinIntroPage";
import LoopBackIntroPage from "./pages/LearnCode/Programming/loopback/LoopBack";
import GitIntroPage from "./pages/LearnCode/Programming/git/GitIntroPage";
import { AndroidJava } from "./pages/LearnCode/Programming/AndroidJava/AndroidJavaIntroPage";
import { AndroidKotlin } from "./pages/LearnCode/Programming/Androidkotlin/AndroidKotlinIntroPage";
import DockerIntroPage from "./pages/LearnCode/Programming/docker/DockerIntroPage";
import KubernetesIntroPage from "./pages/LearnCode/Programming/kubernetes/KubernetesIntroPage";
import AWSIntroPage from "./pages/LearnCode/Programming/AWS/AWSIntroPage";
import CICDIntroPage from "./pages/LearnCode/Programming/cicd/CICDIntroPage";
import LinuxIntroPage from "./pages/LearnCode/Programming/linuxOS/LinuxIntroPage";
import NginxIntroPage from "./pages/LearnCode/Programming/NginxIntroPage/NginxIntroPage";
import DSAWithJavaIntroPage from "./pages/LearnCode/Programming/dsawithjava/DSAWithJavaIntroPage";
import OperatingSystemIntroPage from "./pages/LearnCode/Programming/OperatingSystem/OperatingSystemIntroPage";
import DBMSIntroPage from "./pages/LearnCode/Programming/dbms/DBMSIntroPage";
import GoogleCloudIntroPage from "./pages/LearnCode/Programming/googlecloud/GoogleCloud";
import IOSSwiftIntroPage from "./pages/LearnCode/Programming/IOSSwiftIntroPage/IOSSwiftIntroPage";
import GoLangIntroPage from "./pages/LearnCode/Programming/Golang/GoLangIntroPage";
import GithubIntroPage from "./pages/LearnCode/Programming/github/GithubIntroPage";
import NetworkSecurityIntroPage from "./pages/LearnCode/Programming/networksecurity/NetworSecurity";
import ProjectsPage from "./pages/projects/ProjectsPage";
import ReactLayout from "./pages/LearnCode/Programming/javascript/Reactjs/ReactLayout";
import ReactIntroPage from "./pages/LearnCode/Programming/javascript/Reactjs/React-Intermediate/ReactIntroPage";
import { reactRoutes } from "./pages/LearnCode/Programming/javascript/Reactjs/ReactRoutes";
import CyberSecurityIntroPage from "./pages/LearnCode/Programming/cybersecurity/CyberSecurityIntroPage";
import EthicalHackingPage from "./pages/LearnCode/Programming/ethicalhacking/EthicalHackingPage";
import DataScienceTutorialPage from "./pages/LearnCode/Programming/datascience/DataScinecPage";
import { javascriptRoutes } from "./pages/LearnCode/Programming/javascript/jsroutes";
import JavascriptLayout from "./pages/LearnCode/Programming/javascript/jsLAyout";
import LeetCodePanel from "./pages/LearnCode/Programming/LeetcodePanel";



const App = () => (
  <BrowserRouter>
   

    <main className="">
      <div className="mb-24"> <Navbar   /></div>
      <Routes>
        {/* Core */}
        <Route path="/" element={<Index />} />
        <Route path="/teaching" element={<TeachingPage />} />
        {/* <Route path="/get-your-college-projects-made" element={<CollegeProjectMade />} /> */}
        <Route path="/talk-to-ai" element={<TalkToAI />} />

        {/* Learning */}
        <Route path="/startToLearn" element={<SelectSkills />} />
        <Route path="/coding/:Skill/:Topic" element={<LearnSkill />} />

       {/* Projects */}
<Route path="/projects" element={<ProjectsPage />} />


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
<Route path="/javascript" element={<JavascriptLayout/>}>
  <Route index element={<JavaScriptIntroPage />} />
  {javascriptRoutes.map((route, index) => (
    <Route key={index} path={route.path} element={route.element} />
  ))}
</Route>

{/* TypeScript */}
<Route path="/typescript" >
  <Route index element={<IntroductionToTypescript/>} />
</Route>

{/* React */}
{/* <Route path="/React" element={<ReactLayout />}> */}
{/* 
  <Route index element={<ReactIntroPage />} />
  <Route path="react-home" element={<ReactHomePage/>} />
  <Route path="react-introduction" element={<ReactIntroPage />} />
  <Route path="react-getting-started" element={<ReactGettingStartedPage />} />
  <Route path="react-es6" element={<ReactES6Page />} />
  <Route path="react-render-html" element={<ReactRenderHtmlPage />} />
    <Route path="react-jsx" element={<ReactJSXPage />} />
    <Route path="react-components" element={<ReactComponentsPage />} />
     <Route path="react-class-components" element={<ClassComponentsPage />} />
     <Route path="react-function-components" element={<FunctionalComponentsPage/>} />
     <Route path="react-props" element={< ReactPropsPage/>} />
        <Route path="react-state" element={<ReactStatePage />} />
                <Route path="react-lifecycle" element={< ReactLifeCyclePage/>} />
                        <Route path="react-usestate" element={< ReactUseStatePage/>} />
                                <Route path="react-events" element={<ReactEventsPage />} />
                                        <Route path="react-forms" element={<ReactFormsPage />} />
                                         <Route path="react-useeffect" element={<ReactUseEffectPage />} />
                                          <Route path="react-usequery" element={< ReactUseQueryPage/>} />
                                           <Route path="react-usecontext" element={< ReactUseContextPage/>} />
                                            <Route path="react-useMemo" element={< ReactUseMemoPage/>} />
                                             <Route path="react-hooks" element={< ReactHooksPage/>} />
                            <Route path="react-keys" element={< ReactKeysPage/>} />     
                            <Route path="react-bootstrap" element={<ReactBootstrapPage />} /> 
                            <Route path="react-conditional-rendering" element={< ReactConditionalRenderingPage/>} /> 
                            <Route path="react-events" element={< ReactEventsPage/>} /> 
                            <Route path="react-forms" element={< ReactFormsPage/>} /> 
                            <Route path="react-lifecycle" element={< ReactLifeCyclePage/>} /> 
                            <Route path="react-lists" element={< ReactListsPage/>} /> 
                            <Route path="react-router" element={< ReactRoutePage/>} />    
                              <Route path="react-styling" element={<ReactStylingPage />} />    
                                <Route path="react-tailwind" element={<ReactTailwindCssPage />} />    
                                  <Route path="react-usecallback" element={< ReactUseCallbackPage/>} />    
                                    <Route path="react-useref" element={< ReactUseRefPage/>} />    
                                      <Route path="react-css" element={< ReactCSSPage/>} />    
                                       
                                        <Route path="react-forwardref" element={< ReactForwardRefPage/>} />  
                                         <Route path="react-hooks" element={<ReactHooksPage />} />  
                                          <Route path="react-HOC" element={<ReactHOCPage/>} />  
                                           <Route path="react-Sass" element={< ReactSassPage/>} />                */}
{/* 
<Route path="/React" element={<ReactLayout />}>
  {reactRoutes.map((route, index) => (
    <Route
      key={index}
      path={route.path}
      element={route.element}
      index={route.path === ""}
    />
  ))}
</Route>


</Route> */}

<Route path="/React" element={<ReactLayout />}>
  
  <Route index element={<ReactIntroPage />} />

  {reactRoutes.map((route, index) => (
    <Route key={index} path={route.path} element={route.element} />
  ))}

</Route>

{/* Next.js */}
<Route path="/next.js" >
  <Route index element={<NextJsIntroPage/>} />
</Route>

{/* go lang */}
<Route path="/Go-lang" >
  <Route index element={<GoLangIntroPage/>} />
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




{/* Node.js */}
<Route path="/node.js" >
  <Route index element={<NodejsIntroPage />} />
</Route>

{/* Express.js */}
{/* <Route path="/expressjs" >
  <Route path="introduction-to-expressjs" element={<JavaScriptIntroPage />} />
</Route> */}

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
<Route path="/django" >
  <Route index element={<DjangoIntroPage/>} />
</Route>

{/* Flask */}
<Route path="/flask" >
  <Route index element={<FlaskIntroPage />} />
</Route>

{/* PHP */}
<Route path="/php" >
  <Route index element={<PHPIntroPage />} />
</Route>

{/* Laravel */}
<Route path="/laravel" >
  <Route index element={<LaravelIntroPage />} />
</Route>

{/* Ruby on Rails */}
<Route path="/ruby">
  <Route index element={<RubyIntroPage />} />
</Route>

{/* SQL Basics */}
<Route path="/sql" >
  <Route index element={<SQLIntroPage />} />
</Route>

{/* MySQL */}
{/* <Route path="/mysql" >
  <Route path="introduction-to-mysql" element={</>} />
</Route> */}

{/* PostgreSQL */}
<Route path="/postgresql" >
  <Route index element={<PostgreSQLIntroPage/>} />
</Route>

{/* MongoDB */}
<Route path="/mongodb" >
  <Route index element={<MongoDBIntroPage />} />
</Route>

{/* Redis */}
<Route path="/redis" >
  <Route index element={<RedisIntroPage />} />
</Route>

{/* Firebase */}
<Route path="/firebase" >
  <Route index element={<FirebaseIntroPage />} />
</Route>


{/* React Native */}
<Route path="/react-native" >
  <Route index element={<ReactNativeIntroPage />} />
</Route>

{/* Flutter */}
<Route path="/flutter" >
  <Route index element={<FlutterIntroPage/>} />
</Route>
 {/* C language  */}
<Route path="/C" >
  <Route index element={<CLanguageIntroPage/>} />
</Route>

 {/* c sharp language  */}
<Route path="/C-sharp" >
  <Route index element={<CSharpIntroPage/>} />
</Route>
{/* c++  */}
<Route path="/C++" >
  <Route index element={<CppIntroPage/>} />
</Route>
{/* Android (Java) */}
<Route path="/android-(java)" >
  <Route index element={<AndroidJava />} />
</Route>

{/* flutter  */}
<Route path="/flutter" >
  <Route index element={<FlutterIntroPage/>} />
</Route>

{/* Kotlin */}
<Route path="/kotlin" >
  <Route index element={<KotlinIntroPage/>} />
</Route>

{/* Android Kotlin */}
<Route path="/Android-(kotlin)" >
  <Route index element={<AndroidKotlin/>} />
</Route>
{/* rust language */}
<Route path="/rust" >
  <Route index element={<RustIntroPage/>} />
</Route>

{/* iOS (Swift) */}
<Route path="/ios-(swift)" >
  <Route index element={<IOSSwiftIntroPage />} />
</Route>


{/* Git */}
<Route path="/git" >
  <Route index element={<GitIntroPage />} />
</Route>
{/* Git hub */}
<Route path="/github" >
  <Route index element={<GithubIntroPage/>} />
</Route>

{/* loopback node js frame work */}
<Route path="/loopback" >
  <Route index element={<LoopBackIntroPage />} />
</Route>

{/* Docker */}
<Route path="/docker" >
  <Route index element={<DockerIntroPage/>} />
</Route>

{/* Kubernetes */}
<Route path="/kubernetes" >
  <Route index element={<KubernetesIntroPage />} />
</Route>

{/* AWS */}
<Route path="/aws" >
  <Route index element={<AWSIntroPage />} />
</Route>

{/* Azure */}
{/* <Route path="/azure" >
  <Route path="introduction-to-azure" element={</>} />
</Route> */}

{/* Google Cloud */}
<Route path="/google-cloud" >
  <Route index element={<GoogleCloudIntroPage />} />
</Route>

{/* CI/CD */}
<Route path="/ci/cd" >
  <Route index element={<CICDIntroPage/>} />
</Route>

{/* Linux Basics */}
<Route path="/linux" >
  <Route index element={<LinuxIntroPage />} />
</Route>

{/* Nginx */}
<Route path="/nginx" >
  <Route index element={<NginxIntroPage/>} />
</Route>

{/* Data Structures */}
<Route path="/DSA-with-java" >
  <Route index element={<DSAWithJavaIntroPage />} />
</Route>



{/* Design Patterns */}
{/* <Route path="/design-patterns" >
  <Route path="introduction-to-design-patterns" element={</>} />
</Route> */}

{/* Operating Systems */}
<Route path="/operating-systems" >
  <Route index element={<OperatingSystemIntroPage />} />
</Route>

{/* Computer Networks */}
<Route path="/network-security" >
  <Route index element={<NetworkSecurityIntroPage/>} />
</Route>

{/* cyber security  */}
<Route path="/cyber-security" >
  <Route index element={<CyberSecurityIntroPage />} />
</Route>

{/* ethical hacking */}
<Route path="/ethical-hacking" >
  <Route index element={<EthicalHackingPage />} />
</Route>
{/* Database Design */}
<Route path="/DBMS" >
  <Route index element={<DBMSIntroPage/>} />
</Route>

{/* data science  */}
<Route path="/data-science" >
  <Route index element={<DataScienceTutorialPage />} />
</Route>

<Route path="/leetcode" element={<LeetCodePanel/>}/>
         {/* Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>

    {/* Floating AI button — global, outside Routes */}
    <AIAskButton />
  </BrowserRouter>
);

export default App;