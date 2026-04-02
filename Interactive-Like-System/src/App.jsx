import './App.css'
import Post from './Post'
import PostClass from './PostClass'

function App() {

  return (
    <div className='container'>
      <h1>Interactive Like System</h1>

      <Post title="Post from functional component"/>

      <PostClass title='Post from class component'/>
    </div>
  )
}

export default App
