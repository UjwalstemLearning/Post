import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom';
import styles from './Mobile.module.css'
import backButton from '../../assets/img/backBut.png';
import Post from '../Post/Post'
import image from '../../assets/img/image.png'
import option1 from '../../assets/img/option1.png'
import option2 from '../../assets/img/option2.png'
import option3 from '../../assets/img/option3.png'
import option4 from '../../assets/img/option4.png'
import { hydratePosts } from '../../Services/Store'


const Mobile = () => {

    const { setTopAction } = useOutletContext();
    const [selectedOption, setSelectedOption] = useState(null);
    const [showExplanation, setShowExplanation] = useState(false);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        setPosts(hydratePosts());
    }, []);

    const options = [
        {
            option: 'A',
            text: 'Face him in open battle with full army.',
            isCorrect: false,
            image: option1,
            reason: 'This is wrong because Afzal Khan had a powerful army. Fighting him directly would put Shivaji Maharaj at a disadvantage.'
        },
        {
            option: 'B',
            text: 'Send a peace proposal and then attack.',
            isCorrect: false,
            image: option2,
            reason: 'This is wrong because it depends on deception without a strong defensive plan. It could also give Afzal Khan more time to prepare.'
        },
        {
            option: 'C',
            text: 'Meet him personally and use strategy.',
            isCorrect: true,
            image: option3,
            reason: 'This is correct because Shivaji Maharaj used strategy, terrain, preparation, and timing instead of fighting a stronger army directly.'
        },
        {
            option: 'D',
            text: 'Escape to another fort and regroup.',
            isCorrect: false,
            image: option4,
            reason: 'This is wrong because escaping would give Afzal Khan control and reduce morale. A strategic response was better than retreating.'
        }
    ];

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

    function handleDummyExplanationBack() {
  setShowExplanation(false);
  setSelectedOption(null);
}

useEffect(() => {
  if (!showExplanation) {
    setTopAction(null);
    return;
  }

  setTopAction(
    <button onClick={handleDummyExplanationBack} className={styles.back}>
      <img src={backButton} alt="Back" />
    </button>
  );

  return () => {
    setTopAction(null);
  };
}, [showExplanation, setTopAction]);



    return (
        <>



            <div className={styles.gamified}>


                <div className={styles.post}>

                    {!showExplanation ? (
                        <>
                            <div className={styles.questionCont}>

                                <div className={styles.coverImg}>
                                    <span>History</span>
                                    <img src={image} alt='cover' />
                                </div>

                                <div className={styles.question}>
                                    <div>
                                        Afzal Khan, a powerful general of Bijapur Sultanate, is advancing towards Pratapgad to capture Shivaji Maharaj.
                                    </div>

                                    <div>
                                        You are <span>Shivaji</span>. What is your plan?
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

                                    <img src={selectedAnswer.image} alt='cover' />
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

                {posts.map((post) => (
                    <Post key={post.id} post={post} setTopAction={setTopAction} />
                ))}



            </div>



        </>
    )
}

export default Mobile