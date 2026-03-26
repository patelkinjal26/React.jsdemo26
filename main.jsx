import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App no1="10" no2="20" do="sum">Sum Example</App>
    <App no1="10" no2="20" do="mul">Multiplication Example</App>
    <App no1="99"  do="sum">Sum Example</App>
  </StrictMode>,
)
