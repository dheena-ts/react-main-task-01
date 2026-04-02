import Layout from './Layout'
import './index.css'
import { ThemeProvider } from './ThemeContext'
import FruitList from './FruitList'

export default function App(){
  return (
    <div className='container'>
      <ThemeProvider>
      <Layout/>
      <FruitList/>
    </ThemeProvider>
    </div>
    
  )
}