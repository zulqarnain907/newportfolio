import JavaScriptIntroPage from "./jsIntro";
import JSOutputTutorialPage from "./jstutorial/jsbasics/JSOutputPage";
import JavascriptSetupPage from "./jstutorial/jsbasics/SSetupPage";

import WhyJSPage from "./WhyJSIntroPage";

export const javascriptRoutes = [
  { path: "/javascript/js-introduction", element: <JavaScriptIntroPage/> },
      { path: "/javascript/why-learn-javascript", element: <WhyJSPage/> },
       { path: "/javascript/js-setup", element: <JavascriptSetupPage/> },
       {path : "/javascript/js-output", element : <JSOutputTutorialPage/>}
  ];