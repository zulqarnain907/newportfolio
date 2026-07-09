import { useNavigate } from 'react-router-dom';
import { useLearnContext, pathToTopicName } from '../context/LearnContext';

export const useNavigateWithTopic = () => {
  const navigate = useNavigate();
  const { setSelectedTopic, setSelectedSkill } = useLearnContext();

  const navigateTo = (path: string, skill: string = 'React') => {
    const topicName = pathToTopicName(path);
    setSelectedSkill(skill);
    setSelectedTopic(topicName);
    navigate(path);
  };

  return navigateTo;
};
