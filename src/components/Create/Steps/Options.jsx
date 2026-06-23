import { useOutletContext } from 'react-router-dom';
import styles from './Steps.module.css';

const optionLabels = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];

const Options = () => {
  const { draftPost, setDraftPost, errors } = useOutletContext();

  function updateOption(index, field, value) {
    setDraftPost((prev) => {
      const updatedOptions = [...prev.options];

      updatedOptions[index] = {
        ...updatedOptions[index],
        [field]: value
      };

      return {
        ...prev,
        options: updatedOptions
      };
    });
  }

  function handleImageUpload(e, optionIndex) {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      updateOption(optionIndex, 'image', reader.result);
    };

    reader.readAsDataURL(file);
  }

  function handleCorrectOption(index) {
    setDraftPost((prev) => ({
      ...prev,
      options: prev.options.map((option, optionIndex) => ({
        ...option,
        isCorrect: optionIndex === index
      }))
    }));
  }

  return (
    <div className={styles.step}>
      <div className={styles.heading}>
        <h2>Create Options</h2>
      </div>

      <div className={styles.option}>
        {draftPost.options.map((option, index) => (
          <div className={styles.optionPart} key={option.option}>
            <h3>{optionLabels[index]}</h3>

            <input
              type="text"
              placeholder={`Give ${optionLabels[index]} for the scenario`}
              className={styles.input}
              value={option.text}
              onChange={(e) => updateOption(index, 'text', e.target.value)}
            />

            {errors[`optionText${index}`] && (
  <p className={styles.error}>{errors[`optionText${index}`]}</p>
)}

            <textarea
              name={`option${index + 1}`}
              placeholder={`What happens if selected ${optionLabels[index]}`}
              className={styles.textarea}
              value={option.reason}
              onChange={(e) => updateOption(index, 'reason', e.target.value)}
            />

            {errors[`optionReason${index}`] && (
  <p className={styles.error}>{errors[`optionReason${index}`]}</p>
)}

            <label className={styles.uploadBox}>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, index)}
                className={styles.fileInput}
              />

              {option.image ? (
                <img
                  src={option.image}
                  alt={`${optionLabels[index]} preview`}
                  className={styles.previewImage}
                />
              ) : (
                <span>image related to the option</span>
              )}
            </label>
            {errors[`optionImage${index}`] && (
  <p className={styles.error}>{errors[`optionImage${index}`]}</p>
)}
          </div>
        ))}
      </div>

      <div className={styles.rightOption}>
        <h3>Select Correct Option</h3>

        <div className={styles.rightOptionGrid}>
          {optionLabels.map((item, index) => (
            <label
              key={item}
              className={`${styles.rightOptionBox} ${
                draftPost.options[index].isCorrect ? styles.selectedRightOption : ''
              }`}
            >
              <input
                type="checkbox"
                checked={draftPost.options[index].isCorrect}
                onChange={() => handleCorrectOption(index)}
              />

              <span>{item}</span>
            </label>
          ))}

        </div>
                {errors.correctOption && <p className={styles.error}>{errors.correctOption}</p>}

      </div>
    </div>
  );
};

export default Options;
