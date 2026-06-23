import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import App from '../App';
import Mobile from '../components/Mobile/Mobile';
import Create from '../components/Create/Create';
import Subject from '../components/Create/Steps/Subject';
import Scennario from '../components/Create/Steps/Scennario';
// import Character from '../components/Create/Steps/Character';
import Options from '../components/Create/Steps/Options';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
        {
      index: true,
      element: <Mobile />
    },
      {
        path: 'create',
        element: <Create />,
        children: [
          {
            index: true,
            element: <Navigate to="subject" replace />
          },
          {
            path: 'subject',
            element: <Subject />
          },
          {
            path: 'scenario',
            element: <Scennario />
          },
          {
            path: 'options',
            element: <Options />
          }
        ]
      }
    ]
  }
]);

const Approuter = () => {
  return <RouterProvider router={router} />;
};

export default Approuter;