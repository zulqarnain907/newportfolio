
import { useState } from "react";

import { skillsForSidebar } from "../../data/portfolio";
import JavaScriptIntroPage from "./Programming/javascript/jsIntro";

const SelectToLearn = () => {
  const urlSkill = "React";
  

  const [isOpenNav, setIsOpenNav] = useState(true);

  const selectedSkillTopics =
    skillsForSidebar.find((skill) => skill.name === urlSkill)?.Topics || [];
const selectedTopic = skillsForSidebar.find((skill) => skill.name === urlSkill)?.name || [];
  return (
    <div className="bg-white flex flex-col min-h-screen w-screen">
      
      {/* NAVBAR */}
      <div className="mb-10">
        {/* <CodingNav isOpenNav={isOpenNav} setIsOpenNav={setIsOpenNav} /> */}
      </div>

      {/* MAIN CONTENT */}
      <div className="flex mt-20 min-h-screen text-black">

        {/* SIDEBAR */}
        {isOpenNav && (
          <div className="lg:w-72 sm:w-20 border-r border-gray-300">
            <div>{selectedTopic}</div>
            {selectedSkillTopics.map((topic, index) => (
              <div
                key={index}
                className="p-4 border-b border-gray-200 hover:bg-gray-100 cursor-pointer"
              >
                {topic}
              </div>
            ))}
          </div>
        )}

        {/* CONTENT AREA */}
        <div className="flex-1 p-">
          <JavaScriptIntroPage/>
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-auto">
        {/* <Footer /> */}
      </div>

    </div>
  );
};

export default SelectToLearn;
