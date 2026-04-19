import JavaScriptIntroPage from "./jsIntro";

import WhyJSPage from "./WhyJSIntroPage";

export const javascriptRoutes = [
  { path: "", element: <JavaScriptIntroPage/> },
      { path: "/javascript/why-learn-javascript", element: <WhyJSPage/> },
    //    { path: "/javascript/js-output", element: <JSOutputPage/> },
    //    {path : "/javascript/js-syntax", element : <JSSyntaxPage/>}
  ];