import JavaScriptIntroPage from "./jsIntro";
import ConsoleAndOutputPage from "./jstutorial/jsbasics/ConsoleAndOutputPage";
import FirstProgram from "./jstutorial/jsbasics/FirstProgram";
import JSOutputTutorialPage from "./jstutorial/jsbasics/JSOutputPage";
import JavascriptSetupPage from "./jstutorial/jsbasics/SSetupPage";

import WhyJSPage from "./WhyJSIntroPage";

export const javascriptRoutes = [
  { path: "/javascript/js-introduction", element: <JavaScriptIntroPage/> },
      { path: "/javascript/what-is-javascript", element: <WhyJSPage/> },
       { path: "/javascript/js-setup-&-environment", element: <JavascriptSetupPage/> },
       {path : "/javascript/how-js-works-(browser-+-engine)", element : <JSOutputTutorialPage/>},
            {path : "/javascript/first-program", element : <FirstProgram/>},
                 {path : "/javascript/console-&-output", element : <ConsoleAndOutputPage/>}
  ];