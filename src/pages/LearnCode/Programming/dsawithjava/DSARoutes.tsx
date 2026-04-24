import AlgorithmBasicsPage from "./dsabasics/AlgorithBasicsPage";
import AmortizedAnalysisPage from "./dsabasics/AmortizedAnalysisPage";
import BestWorstAndAverageCasePage from "./dsabasics/BestWorstAndAverageCasePage";
import BigOOmegaThetaPage from "./dsabasics/BigOOmegaThetaPage";
import ComplexityAnalysisPage from "./dsabasics/ComplexityAnalysis";
import TypesOfDataStructuresPage from "./dsabasics/DataStructuresTypes";
import DSAWithJavaIntroPage from "./dsabasics/DSAWithJavaIntroPage";
import SpaceComplexityPage from "./dsabasics/SpaceComplexityPage";
import TimeComplexityPage from "./dsabasics/TimeComplexityPage";
import WhyLearnDSAPage from "./dsabasics/WhyDSAPage";

export const DSAtRoutes = [
    { path: "Introduction-to-DSA", element: <DSAWithJavaIntroPage/> }, 
    { path: "why-learn-dsa", element: <WhyLearnDSAPage/> }, 
     { path: "types-of-data-structures", element: <TypesOfDataStructuresPage/> }, 
       { path: "algorithms-basics", element: <AlgorithmBasicsPage/> }, 
          { path: "space-complexity", element: <SpaceComplexityPage/> }, 
             { path: "complexity-analysis", element: <ComplexityAnalysisPage/> }, 
              { path: "time-complexity", element: <TimeComplexityPage/> }, 
                { path: "big-o,-omega,-theta", element: <BigOOmegaThetaPage/> }, 
                 { path: "best,-worst,-average-case", element: <BestWorstAndAverageCasePage/> }, 
                   { path: "amortized-analysis", element: <AmortizedAnalysisPage/> }, 
]