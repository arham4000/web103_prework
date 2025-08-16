import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ShowCreators from './pages/ShowCreators.jsx'
import ViewCreator from './pages/ViewCreator.jsx'
import AddCreator from './pages/AddCreator.jsx'
import EditCreator from './pages/EditCreator.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={App}>
          <Route index Component={ShowCreators}/>
          <Route path='viewCreator/:id' Component={ViewCreator}/>
          <Route path='addCreator' Component={AddCreator}/>
          <Route path='/edit/:id' Component={EditCreator}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
