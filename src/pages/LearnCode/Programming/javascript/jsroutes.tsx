import JavaScriptIntroPage from "./jsIntro";
import DataTypesPage from "./jstutorial/fundamentals/DataTypes";
import ExpressionsStatementsPage from "./jstutorial/fundamentals/ExpressionAndStatements";
import IFElse from "./jstutorial/fundamentals/Ifelse";
import OperatorsPage from "./jstutorial/fundamentals/Operators";
import TypeConversionPage from "./jstutorial/fundamentals/TypeConversion";
import VarLetConstPage from "./jstutorial/fundamentals/VarLetConst";
import ConsoleAndOutputPage from "./jstutorial/jsbasics/ConsoleAndOutputPage";
import FirstProgram from "./jstutorial/jsbasics/FirstProgram";
import JavascriptTutorialsHomePage from "./jstutorial/jsbasics/JavascriptHomePage";
import JSOutputTutorialPage from "./jstutorial/jsbasics/JSOutputPage";
import JavascriptSetupPage from "./jstutorial/jsbasics/SSetupPage";

import WhyJSPage from "./WhyJSIntroPage";

export const javascriptRoutes = [
    { path: "/javascript", element: <WhyJSPage/> },
  { path: "/javascript/js-introduction", element: <JavaScriptIntroPage/> },
      { path: "/javascript/what-is-javascript", element: <WhyJSPage/> },
       { path: "/javascript/js-setup-&-environment", element: <JavascriptSetupPage/> },
       {path : "/javascript/how-js-works-(browser-+-engine)", element : <JSOutputTutorialPage/>},
            {path : "/javascript/first-program", element : <FirstProgram/>},
                //  {path : "/javascript/console-&-output", element : <ConsoleAndOutputPage/>},
                  {path : "/javascript/variables-(var,-let,-const)", element : <VarLetConstPage/>},
                   {path : "/javascript/data-types", element : <DataTypesPage/>},
                     {path : "/javascript/type-conversion", element : <TypeConversionPage/>},
                      {path : "/javascript/operators", element : <OperatorsPage/>},
                     {path : "/javascript/expressions-&-statements", element : <ExpressionsStatementsPage/>},
                     {path : "/javascript/if-else", element : <IFElse/>},
                  
  ];