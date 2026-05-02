import ArrayOperationsPage from "./dsaarrays/ArrayOperationsPage";
import ArrayRotationPage from "./dsaarrays/ArrayRotationPage";
import ArrayIntroPage from "./dsaarrays/DSAArrayPage";
import KadanesAlgorithmPage from "./dsaarrays/KadanesAlgorithmPage";
import MatrixProblemPage from "./dsaarrays/MatrixProblemsPage";
import MemoryRepresentationPage from "./dsaarrays/MemoryRepresentationPage";
import PrefixSumPage from "./dsaarrays/PrefixSumPage";
import SlidingWindowPage from "./dsaarrays/SlidingWindowPage";
import TwoDArrayPage from "./dsaarrays/TwoDArrayPage";
import TwoPointerTechniquePage from "./dsaarrays/TwoPointerTechniquePage";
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
                   {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                     {path :"memory-representation" , element:<MemoryRepresentationPage/>},
                      {path :"array-operations" , element:<ArrayOperationsPage/>},
                        {path :"prefix-sum" , element:<PrefixSumPage/>},
                        {path :"kadane’s-algorithm" , element:<KadanesAlgorithmPage/>},
                        {path :"sliding-window" , element:<SlidingWindowPage/>},
                        {path :"two-pointer-technique" , element:<TwoPointerTechniquePage/>},
                        {path :"matrix-problems" , element:<MatrixProblemPage/>},
                        {path :"2d-arrays" , element:<TwoDArrayPage/>},
                        {path :"array-rotation" , element:<ArrayRotationPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
                        // {path :"arrays-introduction" , element:<ArrayIntroPage/>},
]