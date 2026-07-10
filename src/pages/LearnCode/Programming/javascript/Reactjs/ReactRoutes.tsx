import ClassComponentsPage from "./React-Intermediate/ClassComponentsPage";
import FunctionalComponentsPage from "./React-Intermediate/FunctionalComponents";
import ReactBootstrapPage from "./React-Intermediate/ReactBootstrapPage";
import ReactComponentsPage from "./React-Intermediate/ReactComponentsPage";
import ReactConditionalRenderingPage from "./React-Intermediate/ReactConditionalRenderingPage";
import ReactCSSPage from "./React-Intermediate/ReactCSSPage";
import ReactES6Page from "./React-Intermediate/ReactES6";
import ReactEventsPage from "./React-Intermediate/ReactEventsPage";
import ReactForwardRefPage from "./React-Intermediate/ReactFordwardRefPage";
import ReactFormsPage from "./React-Intermediate/ReactFormsPAge";
import ReactGettingStartedPage from "./React-Intermediate/ReactGettingStarted";
import ReactHOCPage from "./React-Intermediate/ReactHOCPage";
import ReactHomePage from "./React-Intermediate/ReactHomePage";
import ReactHooksPage from "./React-Intermediate/ReactHooksPage";
import ReactIntroPage from "./React-Intermediate/ReactIntroPage";
import ReactJSXPage from "./React-Intermediate/ReactJSXPage";
import ReactKeysPage from "./React-Intermediate/ReactKeysPage";
import ReactLifeCyclePage from "./React-Intermediate/ReactLifeCyclePage";
import ReactListsPage from "./React-Intermediate/ReactListsPage";
import ReactPropsPage from "./React-Intermediate/ReactProps";
import ReactRenderHtmlPage from "./React-Intermediate/ReactRenderHtml";
import ReactRoutePage from "./React-Intermediate/ReactRouterPage";
import ReactSassPage from "./React-Intermediate/ReactSassPage";
import ReactStatePage from "./React-Intermediate/ReactStatePage";
import ReactStylingPage from "./React-Intermediate/ReactStylingPage";
import ReactTailwindCssPage from "./React-Intermediate/ReactTailwindCssPage";
import ReactUseCallbackPage from "./React-Intermediate/ReactUseCallBackPage";
import ReactUseContextPage from "./React-Intermediate/ReactUseContextPage";
import ReactUseEffectPage from "./React-Intermediate/ReactUseEffectPage";
import ReactUseMemoPage from "./React-Intermediate/ReactUseMemoPage";
import ReactUseQueryPage from "./React-Intermediate/ReactUseQueryPage";
import ReactUseRefPage from "./React-Intermediate/ReactUseRefPage";
import ReactUseStatePage from "./React-Intermediate/ReactUseStatePage";
import ReactInterviewQuestions from "./react-interview/React.Interview";
import ReactCodeSplittingPage from "./ReactAdvance/ReactCodeSplittingPage";
import ReactContextAPIPage from "./ReactAdvance/ReactContextAPIPage";
import ReactCustomHooksPage from "./ReactAdvance/ReactCustomHooksPage";
import ReactErrorBoundariesPage from "./ReactAdvance/ReactErrorBoundariesPage";
import ReactLazyLoadingPage from "./ReactAdvance/ReactLazyLoadingPage";
import ReactPerformancePage from "./ReactAdvance/ReactPerformancePage";
import ReactSuspensePage from "./ReactAdvance/ReactSuspansePage";
import ReactAxiosPage from "./reactEcosystem/ReactAxiosPage";
import ReactDeploymentTutorialPage from "./reactEcosystem/ReactDeployementPage";
import ReactJestTutorialPage from "./reactEcosystem/ReactJestTutorialPage";
import ReactReduxPage from "./reactEcosystem/ReactReduxPage";

import ReactToolkitTutorilPage from "./reactEcosystem/ReactToolkitPage";
import ReactCalculatorAppProjectPage from "./reactprojects/ReactCalcultorAppProjectPage";
import ReactToDoAppProjectTutorialPage from "./reactprojects/TodoAppProjectPage";
import WeatherAppProjectPage from "./reactprojects/WeatherAppProjectPage";

export const reactRoutes = [
  // { path: "", element: <ReactIntroPage/> }, /
  { path: "", element: <ReactHomePage /> },
  { path: "react-introduction", element: <ReactIntroPage /> },
  { path: "react-es6", element: <ReactES6Page /> },
  
  { path: "react-getting-started", element: <ReactGettingStartedPage /> },
  { path: "react-render-html", element: <ReactRenderHtmlPage /> },
  { path: "react-jsx", element: <ReactJSXPage /> },
  { path: "react-components", element: <ReactComponentsPage/> },
  { path: "react-class-components", element: <ClassComponentsPage /> },
  { path: "react-function-components", element: <FunctionalComponentsPage/> },
  { path: "react-props", element: <ReactPropsPage /> },
  { path: "react-state", element: <ReactStatePage /> },
  { path: "react-lifecycle", element: <ReactLifeCyclePage /> },
  { path: "react-usestate", element: <ReactUseStatePage /> },
  { path: "react-events", element: <ReactEventsPage /> },
  { path: "react-forms", element: <ReactFormsPage /> },
  { path: "react-useeffect", element: <ReactUseEffectPage /> },
  { path: "react-usequery", element: <ReactUseQueryPage /> },
  { path: "react-usecontext", element: <ReactUseContextPage /> },
  { path: "react-usememo", element: <ReactUseMemoPage /> },
  { path: "react-hooks", element: <ReactHooksPage /> },
  { path: "react-keys", element: <ReactKeysPage /> },
  { path: "react-bootstrap", element: <ReactBootstrapPage /> },
  { path: "react-conditional-rendering", element: <ReactConditionalRenderingPage /> },
  { path: "react-lists", element: <ReactListsPage/> },
  { path: "react-router", element: <ReactRoutePage /> },
  { path: "react-styling", element: <ReactStylingPage /> },
  { path: "react-tailwind", element: <ReactTailwindCssPage/> },
  { path: "react-usecallback", element: <ReactUseCallbackPage/> },
  { path: "react-useref", element: <ReactUseRefPage/> },
  { path: "react-css", element: <ReactCSSPage/> },
  { path: "react-forwardref", element: <ReactForwardRefPage /> },
  { path: "react-hoc", element: <ReactHOCPage /> },
  { path: "react-sass", element: <ReactSassPage/> },
  {path : "react-performance", element: <ReactPerformancePage/>},
   { path: "react-error-boundaries", element: <ReactErrorBoundariesPage/> },
    { path: "react-suspense", element: <ReactSuspensePage/> },
     { path: "react-lazy-loading", element: <ReactLazyLoadingPage/> },
      { path: "react-code-splitting", element: <ReactCodeSplittingPage/> },
       { path: "react-custom-hooks", element: <ReactCustomHooksPage/> },
       {path: "react-context-api", element: <ReactContextAPIPage/> },
         {path: "react-axios", element: <ReactAxiosPage/> },
          {path: "react-redux", element: <ReactReduxPage/> },
           {path: "react-toolkit", element: <ReactToolkitTutorilPage/> },
          {path: "react-jest", element: <ReactJestTutorialPage/> },
          {path: "react-deployment", element: <ReactDeploymentTutorialPage/> },
          {path: "react-todo-app", element: <ReactToDoAppProjectTutorialPage/> },
          {path: "react-weather-app", element: <WeatherAppProjectPage/> },
          {path: "react-calculator", element: <ReactCalculatorAppProjectPage/> },
          {path: "react-interview-questions", element: <ReactInterviewQuestions/> },
];