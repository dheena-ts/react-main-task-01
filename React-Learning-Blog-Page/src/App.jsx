import Article from "./Article"
import ComparisionTable from "./ComparisionTable"
import Footer from "./Footer"
import Navbar from "./Navbar"

function App() {
  const ComparisionData=[
    {Feature: 'Core Nature', React: 'Library', Angular: 'Framework' },
    {Feature: 'Corporate Backing',React: 'Meta',Angular: 'Google' },
    {Feature: 'Language',React: 'JavaScript & JSX',Angular: 'TypeScript ' }
  ]
  return (
    <>
      <Navbar/>
      <Article
      title='What is React?'
      content=' React is a JavaScript library created by Meta (formerly Facebook) for building dynamic and interactive user interfaces. 
      It focuses on the "View" layer in the MVC architecture.'
      />


      <Article
      title='React Versions'
      content='The latest stable version is React 19, which introduced features like optimistic state updates.
       Provide a link to the official React Release History for a complete list of versions like 18.0.0 and 17.0.0.'
      />

      <Article
      title='Features of React'
      content='The key features such as JSX (JavaScript XML), component-based architecture, one-way data binding, and a declarative UI approach.'
      />


      <Article
      title='Virtual DOM vs Real DOM'
      content='The Virtual DOM is a lightweight memory representation of the actual DOM. React uses a diffing algorithm to compare it 
      with the previous version and only updates changed nodes in the Real DOM, which significantly boosts performance.'
      />

      <Article
      title='SPA vs MPA'
      content='Single Page Applications (SPAs), which update content dynamically without full page reloads, with 
      Multi-Page Applications (MPAs), where every new page triggers a server request for a complete HTML file.'
      />

      <Article
      title='React vs Angular (Pros & Cons)'
      content='React Pros: Smaller learning curve, massive community support, and flexibility with third-party libraries.
      React Cons: Fast-paced environment requiring constant learning and lack of built-in features like official routing (requires React Router).
      Angular Pros: Full-featured framework with built-in tools (routing, forms) and two-way data binding.
      Angular Cons: Steeper learning curve due to complexity and TypeScript requirements.'
      />

      <ComparisionTable data={ComparisionData}/>

      <Footer/>

    </>
  )
}

export default App
