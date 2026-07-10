import JavaScriptIntroPage from "./jsIntro";
import DataTypesPage from "./jstutorial/fundamentals/DataTypes";
import ExpressionsStatementsPage from "./jstutorial/fundamentals/ExpressionAndStatements";
import IFElse from "./jstutorial/fundamentals/Ifelse";
import OperatorsPage from "./jstutorial/fundamentals/Operators";
import TypeConversionPage from "./jstutorial/fundamentals/TypeConversion";
import VarLetConstPage from "./jstutorial/fundamentals/VarLetConst";
// import ConsoleAndOutputPage from "./jstutorial/jsbasics/ConsoleAndOutputPage";
import FirstProgram from "./jstutorial/jsbasics/FirstProgram";
// import JavascriptTutorialsHomePage from "./jstutorial/jsbasics/JavascriptHomePage";
import JSOutputTutorialPage from "./jstutorial/jsbasics/JSOutputPage";
import JavascriptSetupPage from "./jstutorial/jsbasics/SSetupPage";
import WhyJSPage from "./WhyJSIntroPage";

// Control Flow Section
import SwitchPage from "./jstutorial/fundamentals/Switch";
import TruthyFalsyPage from "./jstutorial/fundamentals/TruthyFalsy";
import LoopsPage from "./jstutorial/fundamentals/Loops";
import BreakContinuePage from "./jstutorial/fundamentals/BreakContinue";

// Functions Section
import FunctionBasicsPage from "./jstutorial/fundamentals/FunctionBasics";
import ParametersArgumentsPage from "./jstutorial/fundamentals/ParametersArguments";
import ReturnValuesPage from "./jstutorial/fundamentals/ReturnValues";
import FunctionExpressionsPage from "./jstutorial/fundamentals/FunctionExpressions";
import ArrowFunctionsPage from "./jstutorial/fundamentals/ArrowFunctions";
import DefaultParametersPage from "./jstutorial/fundamentals/DefaultParameters";
import RestParametersPage from "./jstutorial/fundamentals/RestParameters";
import SpreadOperatorPage from "./jstutorial/fundamentals/SpreadOperator";

// Execution & Scope Section
import ExecutionContextPage from "./jstutorial/scope/ExecutionContext";
import CallStackPage from "./jstutorial/scope/CallStack";
import HoistingPage from "./jstutorial/scope/Hoisting";
import ScopePage from "./jstutorial/scope/Scope";
import ClosuresPage from "./jstutorial/scope/Closures";

// Objects & Arrays Section
import ObjectsBasicsPage from "./jstutorial/objectsarrays/ObjectsBasics";
import ObjectMethodsPage from "./jstutorial/objectsarrays/ObjectMethods";
import ThisKeywordPage from "./jstutorial/objectsarrays/ThisKeyword";
import ArraysBasicsPage from "./jstutorial/objectsarrays/ArraysBasics";
import ArrayMethodsPage from "./jstutorial/objectsarrays/ArrayMethods";
import DestructuringPage from "./jstutorial/objectsarrays/Destructuring";
import OptionalChainingPage from "./jstutorial/objectsarrays/OptionalChaining";

// Advanced JavaScript Concepts
import ShallowDeepCopyPage from "./jstutorial/advanced/ShallowDeepCopy";
import PassByValueReferencePage from "./jstutorial/advanced/PassByValueReference";
import DebounceThrottlePage from "./jstutorial/advanced/DebounceThrottle";
import MemoizationPage from "./jstutorial/advanced/Memoization";
import CurryingPage from "./jstutorial/advanced/Currying";

// DOM Manipulation Section
import DOMIntroductionPage from "./jstutorial/dom/DOMIntroduction";
import SelectingElementsPage from "./jstutorial/dom/SelectingElements";
import ChangingContentPage from "./jstutorial/dom/ChangingContent";
import StylesClassesPage from "./jstutorial/dom/StylesClasses";
import EventsPage from "./jstutorial/dom/Events";
import EventDelegationPage from "./jstutorial/dom/EventDelegation";
import FormsHandlingPage from "./jstutorial/dom/FormsHandling";

// OOP Section
import ObjectsVsClassesPage from "./jstutorial/oop/ObjectsVsClasses";
import ConstructorFunctionsPage from "./jstutorial/oop/ConstructorFunctions";
import ClassesPage from "./jstutorial/oop/Classes";
import InheritancePage from "./jstutorial/oop/Inheritance";
import PrototypePage from "./jstutorial/oop/Prototype";
import EncapsulationPage from "./jstutorial/oop/Encapsulation";

// Async JavaScript Section
import SyncVsAsyncPage from "./jstutorial/async/SyncVsAsync";
import CallbacksPage from "./jstutorial/async/Callbacks";
import PromisesPage from "./jstutorial/async/Promises";
import AsyncAwaitPage from "./jstutorial/async/AsyncAwait";
import AsyncErrorHandlingPage from "./jstutorial/async/ErrorHandling";
import EventLoopPage from "./jstutorial/async/EventLoop";

// Web APIs Section
import FetchAPIPage from "./jstutorial/webapis/FetchAPI";
import JsonHandlingPage from "./jstutorial/webapis/JsonHandling";
import LocalStoragePage from "./jstutorial/webapis/LocalStorage";
import SessionStoragePage from "./jstutorial/webapis/SessionStorage";
import CookiesPage from "./jstutorial/webapis/Cookies";
import GeolocationAPIPage from "./jstutorial/webapis/GeolocationAPI";

// Modules & Tooling Section
import ESModulesPage from "./jstutorial/modules/ESModules";
import StrictModePage from "./jstutorial/modules/StrictMode";
import BundlersIntroPage from "./jstutorial/modules/BundlersIntro";
import NPMBasicsPage from "./jstutorial/modules/NPMBasics";

// Error Handling & Debugging Section
import TryCatchPage from "./jstutorial/errorhandling/TryCatch";
import ThrowErrorsPage from "./jstutorial/errorhandling/ThrowErrors";
import DebuggingBrowserPage from "./jstutorial/errorhandling/DebuggingBrowser";
import CommonJSErrorsPage from "./jstutorial/errorhandling/CommonJSErrors";

// Interview Preparation Section
import TopInterviewQuestionsPage from "./jstutorial/interview/TopInterviewQuestions";
import HoistingDeepDivePage from "./jstutorial/interview/HoistingDeepDive";
import ClosuresQuestionsPage from "./jstutorial/interview/ClosuresQuestions";

export const javascriptRoutes = [
  { path: "/javascript", element: <WhyJSPage/> },
  { path: "/javascript/js-introduction", element: <JavaScriptIntroPage/> },
  { path: "/javascript/what-is-javascript", element: <WhyJSPage/> },
  { path: "/javascript/js-setup-&-environment", element: <JavascriptSetupPage/> },
  {path : "/javascript/how-js-works-(browser-+-engine)", element : <JSOutputTutorialPage/>},
  {path : "/javascript/first-program", element : <FirstProgram/>},
  {path : "/javascript/variables-(var,-let,-const)", element : <VarLetConstPage/>},
  {path : "/javascript/data-types", element : <DataTypesPage/>},
  {path : "/javascript/type-conversion", element : <TypeConversionPage/>},
  {path : "/javascript/operators", element : <OperatorsPage/>},
  {path : "/javascript/expressions-&-statements", element : <ExpressionsStatementsPage/>},
  {path : "/javascript/if-else", element : <IFElse/>},
  
  // Control Flow
  {path : "/javascript/switch", element : <SwitchPage/>},
  {path : "/javascript/truthy-&-falsy-values", element : <TruthyFalsyPage/>},
  {path : "/javascript/loops-(for,-while,-do-while)", element : <LoopsPage/>},
  {path : "/javascript/break-&-continue", element : <BreakContinuePage/>},
  
  // Functions
  {path : "/javascript/function-basics", element : <FunctionBasicsPage/>},
  {path : "/javascript/parameters-&-arguments", element : <ParametersArgumentsPage/>},
  {path : "/javascript/return-values", element : <ReturnValuesPage/>},
  {path : "/javascript/function-expressions", element : <FunctionExpressionsPage/>},
  {path : "/javascript/arrow-functions", element : <ArrowFunctionsPage/>},
  {path : "/javascript/default-parameters", element : <DefaultParametersPage/>},
  {path : "/javascript/rest-parameters", element : <RestParametersPage/>},
  {path : "/javascript/spread-operator", element : <SpreadOperatorPage/>},
  
  // Execution & Scope
  {path : "/javascript/execution-context", element : <ExecutionContextPage/>},
  {path : "/javascript/call-stack", element : <CallStackPage/>},
  {path : "/javascript/hoisting", element : <HoistingPage/>},
  {path : "/javascript/scope-(global,-function,-block)", element : <ScopePage/>},
  {path : "/javascript/closures", element : <ClosuresPage/>},
  
  // Objects & Arrays
  {path : "/javascript/objects-basics", element : <ObjectsBasicsPage/>},
  {path : "/javascript/object-methods", element : <ObjectMethodsPage/>},
  {path : "/javascript/this-keyword-scenarios", element : <ThisKeywordPage/>},
  {path : "/javascript/arrays-basics", element : <ArraysBasicsPage/>},
  {path : "/javascript/array-methods-(map,-filter,-reduce)", element : <ArrayMethodsPage/>},
  {path : "/javascript/destructuring", element : <DestructuringPage/>},
  {path : "/javascript/optional-chaining", element : <OptionalChainingPage/>},
  
  // Advanced JavaScript Concepts
  {path : "/javascript/shallow-vs-deep-copy", element : <ShallowDeepCopyPage/>},
  {path : "/javascript/pass-by-value-vs-reference", element : <PassByValueReferencePage/>},
  {path : "/javascript/debounce-&-throttle", element : <DebounceThrottlePage/>},
  {path : "/javascript/memoization", element : <MemoizationPage/>},
  {path : "/javascript/currying", element : <CurryingPage/>},
  
  // DOM Manipulation
  {path : "/javascript/dom-introduction", element : <DOMIntroductionPage/>},
  {path : "/javascript/selecting-elements", element : <SelectingElementsPage/>},
  {path : "/javascript/changing-content", element : <ChangingContentPage/>},
  {path : "/javascript/styles-&-classes", element : <StylesClassesPage/>},
  {path : "/javascript/events", element : <EventsPage/>},
  {path : "/javascript/event-delegation", element : <EventDelegationPage/>},
  {path : "/javascript/forms-handling", element : <FormsHandlingPage/>},

  // OOP in JavaScript
  {path : "/javascript/objects-vs-classes", element : <ObjectsVsClassesPage/>},
  {path : "/javascript/constructor-functions", element : <ConstructorFunctionsPage/>},
  {path : "/javascript/classes", element : <ClassesPage/>},
  {path : "/javascript/inheritance", element : <InheritancePage/>},
  {path : "/javascript/prototype", element : <PrototypePage/>},
  {path : "/javascript/encapsulation", element : <EncapsulationPage/>},

  // Asynchronous JavaScript
  {path : "/javascript/synchronous-vs-asynchronous", element : <SyncVsAsyncPage/>},
  {path : "/javascript/callbacks", element : <CallbacksPage/>},
  {path : "/javascript/promises", element : <PromisesPage/>},
  {path : "/javascript/async/await", element : <AsyncAwaitPage/>},
  {path : "/javascript/error-handling-(try/catch)", element : <AsyncErrorHandlingPage/>},
  {path : "/javascript/event-loop-(deep-dive)", element : <EventLoopPage/>},

  // Web APIs
  {path : "/javascript/fetch-api", element : <FetchAPIPage/>},
  {path : "/javascript/json-handling", element : <JsonHandlingPage/>},
  {path : "/javascript/local-storage", element : <LocalStoragePage/>},
  {path : "/javascript/session-storage", element : <SessionStoragePage/>},
  {path : "/javascript/cookies", element : <CookiesPage/>},
  {path : "/javascript/geolocation-api", element : <GeolocationAPIPage/>},

  // Modules & Tooling
  {path : "/javascript/es-modules-(import/export)", element : <ESModulesPage/>},
  {path : "/javascript/strict-mode", element : <StrictModePage/>},
  {path : "/javascript/bundlers-(intro)", element : <BundlersIntroPage/>},
  {path : "/javascript/npm-basics", element : <NPMBasicsPage/>},

  // Error Handling & Debugging
  {path : "/javascript/try/catch", element : <TryCatchPage/>},
  {path : "/javascript/throw-errors", element : <ThrowErrorsPage/>},
  {path : "/javascript/debugging-in-browser", element : <DebuggingBrowserPage/>},
  {path : "/javascript/common-js-errors", element : <CommonJSErrorsPage/>},

  // Interview Preparation
  {path : "/javascript/top-interview-questions", element : <TopInterviewQuestionsPage/>},
  {path : "/javascript/hoisting-deep-dive", element : <HoistingDeepDivePage/>},
  {path : "/javascript/closures-questions", element : <ClosuresQuestionsPage/>},
];
