import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import styles from './Steps.module.css'

const Scennario = () => {

  const { draftPost, setDraftPost, errors } = useOutletContext();
  const [previewImage, setPreviewImage] = useState(null);

  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setDraftPost((prev) => ({
        ...prev,
        scenarioImage: reader.result
      }));
    };

    reader.readAsDataURL(file);
  }

  return (
    <>
      <div className={styles.step}>

        <div>
          <div className={styles.heading}>
            <h2>Scenario</h2>
          </div>

          <textarea
            name="scenario"
            placeholder="Your Scenario"
            className={styles.textarea}
            value={draftPost.scenario}
            onChange={(e) =>
              setDraftPost((prev) => ({
                ...prev,
                scenario: e.target.value
              }))
            }
          />

          {errors.scenario && <p className={styles.error}>{errors.scenario}</p>}
        </div>


        <label className={styles.uploadBox}>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className={styles.fileInput}
          />

          {draftPost.scenarioImage ? (
            <img
              src={draftPost.scenarioImage}
              alt="Scenario preview"
              className={styles.previewImage}
            />
          ) : (
            <span>Upload scenario image</span>
          )}
        </label>

        {errors.scenarioImage && <p className={styles.error}>{errors.scenarioImage}</p>}

        <div>
          <div className={styles.heading}>
            <h2>Make Student Play As</h2>
          </div>

          <input
            type="text"
            placeholder="Character Name/Profession"
            className={styles.input}
            value={draftPost.character}
            onChange={(e) =>
              setDraftPost((prev) => ({
                ...prev,
                character: e.target.value
              }))
            }
          />
          {errors.character && <p className={styles.error}>{errors.character}</p>}
        </div>


      </div>
    </>
  )
}

export default Scennario