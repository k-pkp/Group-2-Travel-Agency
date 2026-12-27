import { BrowserRouter } from 'react-router-dom'
import ReactDOM from "react-dom/client"
import './index.css'
import App from './App.tsx'
import { installDemoApi } from './lib/demoApi'

// Serve API calls from built-in demo data when the Express backend is not running.
installDemoApi()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>,
)
