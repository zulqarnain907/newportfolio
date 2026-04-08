import { useParams } from "react-router-dom";
import ReactGettingStartedPage from "./ReactGettingStarted";
import ReactES6Page from "./ReactES6";

const ReactTopicPage = () => {
  const { topic } = useParams();

  const renderContent = () => {
    switch (topic) {
      case "introduction":
        return <h1>React Introduction</h1>;

      case "react-getting-started":
        return (
          <>
           <ReactGettingStartedPage/>
          </>
        );

      case "react-es6":
        return (
          <>
           <ReactES6Page/>
          </>
        );

      case "props":
        return (
          <>
            <h1>React Props</h1>
            <p>Props are used to pass data between components.</p>
          </>
        );

      default:
        return <h1>Topic Not Found</h1>;
    }
  };

  return (
    <div>
      {renderContent()}
    </div>
  );
};

export default ReactTopicPage;