import { useState, useEffect, useCallback } from 'react';
import styles from './Create.module.css';
import { Outlet, useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import { hydrateDraft, saveDraft, publishPost } from '../../Services/Store';
import backButton from '../../assets/img/backBut.png';

const steps = [
  '/create/subject',
  '/create/scenario',
  '/create/options'
];

const Create = () => {
  
  const navigate = useNavigate();
  const location = useLocation();
  const [errors, setErrors] = useState({});

  const { setBottomAction, setTopAction } = useOutletContext();

  const [draftPost, setDraftPost] = useState(hydrateDraft);

  const currentStepIndex = steps.indexOf(location.pathname);
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === steps.length - 1;

  useEffect(() => {
  saveDraft(draftPost);
}, [draftPost]);

  const handleBack = useCallback(() => {
  if (isFirstStep) {
    navigate('/');
    return;
  }

  navigate(steps[currentStepIndex - 1]);
}, [isFirstStep, navigate, currentStepIndex]);

  useEffect(() => {
  setTopAction(
    <button onClick={handleBack} className={styles.back}>
      <img src={backButton} alt="Back" />
    </button>
  );

  return () => {
    setTopAction(null);
  };
}, [setTopAction, handleBack]);


function validateCurrentStep() {
  const nextErrors = {};

  if (currentStepIndex === 0) {
    if (!draftPost.subject) {
      nextErrors.subject = 'Please select a subject';
    }
  }

  if (currentStepIndex === 1) {
    if (!draftPost.scenario.trim()) {
      nextErrors.scenario = 'Please enter a scenario';
    }

    if (!draftPost.scenarioImage) {
      nextErrors.scenarioImage = 'Please upload a scenario image';
    }

    if (!draftPost.character.trim()) {
      nextErrors.character = 'Please enter a character';
    }
  }

  if (currentStepIndex === 2) {
    draftPost.options.forEach((option, index) => {
      if (!option.text.trim()) {
        nextErrors[`optionText${index}`] = `Option ${index + 1} is required`;
      }

      if (!option.reason.trim()) {
        nextErrors[`optionReason${index}`] = `Explanation for option ${index + 1} is required`;
      }

      if (!option.image) {
        nextErrors[`optionImage${index}`] = `Image for option ${index + 1} is required`;
      }
    });

    const hasCorrectOption = draftPost.options.some((option) => option.isCorrect);

    if (!hasCorrectOption) {
      nextErrors.correctOption = 'Please select the correct option';
    }
  }

  setErrors(nextErrors);

  return Object.keys(nextErrors).length === 0;
}


  const handleNext = useCallback(() => {

    if (!validateCurrentStep()) return;

  if (isLastStep) {
    publishPost(draftPost);
    navigate("/");
    return;
  }

  navigate(steps[currentStepIndex + 1]);
}, [isLastStep, draftPost, navigate, currentStepIndex]);


useEffect(() => {
  setBottomAction({
    label: isLastStep ? 'Post' : 'Next',
    className: isLastStep ? styles.publish : styles.next,
    onClick: handleNext
  });

  return () => {
    setBottomAction(null);
  };
}, [setBottomAction, isLastStep, handleNext]);



  return (
    <>

      <div className={styles.container}>
        
        <Outlet context={{ draftPost, setDraftPost, errors, setErrors }} />
      
      </div>

    </>
  );
};

export default Create;