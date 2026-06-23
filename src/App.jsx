import React, { useState, useEffect } from 'react'
import styles from './App.module.css'
import { Outlet } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Mobile from './components/Mobile/Mobile'

const App = () => {

  const navigate = useNavigate();

  const [bottomAction, setBottomAction] = useState(null);
  const [topAction, setTopAction] = useState(null);

  const defaultBottomAction = {
    label: '+',
    className: styles.plus,
    onClick: () => navigate('/create')
  };

  const activeBottomAction = bottomAction || defaultBottomAction;

 

  return (
    <>
      <div className={styles.container}>
        <div className={styles.mobile}>
          <div className={styles.screen}>

           <div className={styles.topNav}>
  {/* {topAction || 'JL'} */}
              
              <div>{topAction}</div>
              <h1>JL</h1>
</div>

            <div className={styles.gamified}>
              <Outlet context={{ setBottomAction, setTopAction }} />
            </div>

            <div className={styles.bottomNav}>
              <button
                onClick={activeBottomAction.onClick}
                className={activeBottomAction.className}
              >
                {activeBottomAction.label}
              </button>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default App