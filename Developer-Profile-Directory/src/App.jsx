// import './App.css'
import './index.css'
import DeveloperCard from './DeveloperCard'

function App() {
  const developers =[
    {name:"Dheena", role:"Developer", company:"Mitrahsoft", experience:"3 years"},
    {name:"Kiran", role:"Software Developer", company:"Google", experience:"2 years"},
    {name:"Kavin", role:"Front end developer", company:"Mitrahsoft", experience:"5 years"},
    {name:"Naveen", role:"Back end Developer", company:"Microsoft", experience:"4 years"},
    {name:"Dharshan", role:"Developer", company:"Microsoft", experience:"4 years"},
    {name:"Dharun", role:"Software Developer", company:"Microsoft", experience:"4 years"},
    {name:"Agilan", role:"UI/UX", company:"Microsoft", experience:"4 years"},
    {name:"Siva", role:"Data base", company:"Microsoft", experience:"4 years"}
  ]

  return (
    <div className='app'>
      <h1>Developer Card</h1>
      <div className='cardGrid'>
        {developers.map((dev, index)=>(
          <DeveloperCard
          key={index}
          name={dev.name}
          role={dev.role}
          company={dev.company}
          experience={dev.experience}
          />
        ))}
      </div>
    </div>
  )
}

export default App
