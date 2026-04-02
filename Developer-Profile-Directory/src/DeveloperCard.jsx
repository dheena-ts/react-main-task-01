import './index.css'


function DeveloperCard({name, role, company, experience}){
    return(
        <div className="devCard">
            <h2>{name}</h2>
            <p>Role: {role}</p>
            <p>Company: {company}</p>
            <p>Experience: {experience}</p>
        </div>
    )
}

export default DeveloperCard;