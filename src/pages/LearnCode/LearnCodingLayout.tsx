
import { skillsForSidebar } from "../../data/portfolio";
import JavaScriptIntroPage from "./Programming/javascript/jsIntro";
import { useLearnContext } from "../../context/LearnContext";

const SelectToLearn = () => {
  const { selectedSkill, selectedTopic, setSelectedSkill, setSelectedTopic } = useLearnContext();
  
  // Default to React if no skill is selected
  const currentSkill = selectedSkill || "React";

  // const [isOpenNav, setIsOpenNav] = useState(true);

  const selectedSkillTopics =
    skillsForSidebar.find((skill) => skill.name === currentSkill)?.Topics || [];
  const skillName = skillsForSidebar.find((skill) => skill.name === currentSkill)?.name || [];
  
  const handleTopicClick = (topic: string) => {
    setSelectedSkill(currentSkill);
    setSelectedTopic(topic);
  };
  return (
    <div className="bg-white flex flex-col min-h-screen w-screen">
      
      {/* NAVBAR */}
      <div className="mb-10">
        {/* <CodingNav isOpenNav={isOpenNav} setIsOpenNav={setIsOpenNav} /> */}
      </div>

      {/* MAIN CONTENT */}
      <div className="flex mt-20 min-h-screen text-black">

        {/* SIDEBAR */}
        {/* {isOpenNav && ( */}
          <div className="lg:w-72 sm:w-20 border-r border-gray-300">
            <div className="font-bold text-lg p-4 border-b border-gray-300">{skillName}</div>
            {selectedSkillTopics.map((topic, index) => (
              <div
                key={index}
                onClick={() => handleTopicClick(topic)}
                className={`p-4 border-b border-gray-200 hover:bg-gray-100 cursor-pointer transition-colors ${
                  selectedTopic === topic ? 'bg-blue-100 border-l-4 border-blue-500' : ''
                }`}
              >
                {topic}
              </div>
            ))}
          </div>
        {/* )} */}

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
