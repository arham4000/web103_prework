import './App.css'
import { Outlet, Link } from 'react-router'

function App() {

  return (
    <div className='page-container'>
      <div className='navigation-banner'>
        <h1>Creator Forum</h1>
        <button><Link to='/addCreator'>Add Creator</Link></button>
        <button><Link to='/'>Home</Link></button>
      </div>
      <div className='page-content'>
        <Outlet />
      </div>
    </div>
  )
}

export default App
