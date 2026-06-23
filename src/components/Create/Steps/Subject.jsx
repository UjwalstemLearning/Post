import { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import styles from './Steps.module.css'


const Subject = () => {
  const { draftPost, setDraftPost, errors } = useOutletContext();

  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState(null);


  function handleSubjectClick(item) {
  setDraftPost((prev) => ({
    ...prev,
    subject: item
  }));
}

  const subject = [
    "History", "Geography", "Science", "Maths", "Economics", "Technology"
  ]

  return (
    <div className={styles.step}>

      <div className={styles.heading}>
        <h2>Select Subject</h2>
      </div>

      <div className={styles.subBut}>
        {subject.map((item, index) => (
          <button
            key={index}
            onClick={() => handleSubjectClick(item)}
            className={draftPost.subject === item ? styles.selected : ""}
          >
            {item}
          </button>
        ))}
      </div>

       {errors.subject && <p className={styles.error}>{errors.subject}</p>}

    </div>
  )
}

export default Subject