// Example: src/pages/javascript/ArrayMethods.tsx

import { TutorialSchema } from "../../../../components/TutorialSchema";


export default function JavaScriptArrayMethods() {
  return (
    <>
      {/* Add this schema to your page */}
      <TutorialSchema
        title="JavaScript Array Methods Tutorial"
        description="Complete guide to JavaScript array methods with examples"
        date="2024-01-15"
        tutorialPath="/javascript/array-methods"
        difficulty="Beginner"
      />

      {/* Rest of your page content */}
      <div className="tutorial-content">
        <h1>JavaScript Array Methods</h1>
        <p>Learn all array methods with examples...</p>
      </div>
    </>
  );
}