import { useState, useEffect } from 'react'
import backButton from '../../assets/img/backBut.png'
import styles from './Post.module.css'
import image from '../../assets/img/image.png'
import option1 from '../../assets/img/option1.png'
import option2 from '../../assets/img/option2.png'
import option3 from '../../assets/img/option3.png'
import option4 from '../../assets/img/option4.png'

const Post = ({ post, setTopAction }) => {

    const [selectedOption, setSelectedOption] = useState(null);
    const [showExplanation, setShowExplanation] = useState(false);

    const options = post.options;

    const correctAnswerIndex = options.findIndex((item) => item.isCorrect);

    const selectedAnswer = options[selectedOption];
    const correctAnswer = options.find((item) => item.isCorrect);

    function getOptionClass(index) {
        if (selectedOption === null) return "";

        const isCorrect = index === correctAnswerIndex;
        const isSelected = index === selectedOption;

        if (isCorrect) return styles.correct;
        if (isSelected && !isCorrect) return styles.wrong;

        return styles.disabled;
    }



    function handleOptionClick(index) {
        setSelectedOption(index);

        setTimeout(() => {
            setShowExplanation(true);
        }, 2000);
    }

    function handleExplanationBack() {
  setShowExplanation(false);
  setSelectedOption(null);
}

useEffect(() => {
  if (!showExplanation) {
    setTopAction(null);
    return;
  }

  setTopAction(
    <button onClick={handleExplanationBack} className={styles.back}>
      <img src={backButton} alt="Back" />
    </button>
  );

  return () => {
    setTopAction(null);
  };
}, [showExplanation, setTopAction]);



    return (
        <>

            <div className={styles.post}>

                {!showExplanation ? (
                    <>
                        <div className={styles.questionCont}>

                            <div className={styles.coverImg}>
                                <span>{post.subject}</span>
                                <img src={post.scenarioImage} alt='cover' />
                            </div>

                            <div className={styles.question}>
                                <div>
                                    {post.scenario}                                </div>

                                <div>
                                    You are <span>{post.character}</span>. What is your plan?
                                </div>

                            </div>



                        </div>

                        <div className={styles.answerCont}>
                            {options.map((item, index) => (
                                <button
                                    key={item.option}
                                    onClick={() => handleOptionClick(index)}
                                    className={getOptionClass(index)}
                                    disabled={selectedOption !== null}
                                >
                                    <span>{item.option}</span>
                                    <p>
                                        {item.text}
                                    </p>
                                </button>
                            ))}

                        </div>
                    </>
                ) : (
                    <>
                        <div className={styles.explanationCont}>

                            <div className={styles.coverImg}>

                                <img src={selectedAnswer?.image} alt='cover' />
                            </div>
                            <div className={styles.explanation}>
                                <h3>
                                    {selectedAnswer.isCorrect ? 'Correct Answer' : 'Wrong Answer'}
                                </h3>

                                <p>{selectedAnswer.reason}</p>

                                {!selectedAnswer.isCorrect && (
                                    <>
                                        <h4>Correct option: {correctAnswer.option}</h4>
                                        <p>{correctAnswer.reason}</p>
                                    </>
                                )}
                            </div>

                        </div>
                    </>
                )}




            </div>

        </>
    )
}

export default Post