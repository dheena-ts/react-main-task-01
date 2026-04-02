import './index.css';

export default function Article({title, content}){
    return(
        <section className="article">
            <h2>{title}</h2>
            <p>{content}</p>
        </section>
    )
}