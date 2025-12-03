import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import App from './App.jsx'
import Form from './pages/Form.jsx'
import NotFound from './pages/NotFound.jsx'
import SignIn from './pages/SignIn.jsx'
import CompanyInfo from './pages/CompanyInfo.jsx'
import RegisterCompany from './components/RegisterCompany.jsx'
import FormInvoice from './components/FormInvoice.jsx'

const routes = createBrowserRouter([
  {
    path: '/',
    element: <App/>
  },
  {
    path: '/sign-up',
    element: <Form/>
  },
  {
    path: '/notfound',
    element: <NotFound/>
  },
  {
    path: 'sign-in',
    element: <SignIn/>
  },
  {
    path: '/dashboardCompany',
    element: <CompanyInfo/>,
    children: [
      {
        path: 'companyform', 
        element: <RegisterCompany />,
      }
    ],
  },
  {
    path: '/register-invoice',
    element: <FormInvoice/>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes}/>
  </StrictMode>,
)
