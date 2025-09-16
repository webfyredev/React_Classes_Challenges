import '../index.css'
import articleImage from '../images/bg.jpg'
import articleIcon from '../images/marker.jpg'

function ContactsComponents(){
    return (
        <>
            <article>
                <img src={articleImage} alt="bg-marker" />
                <div className="article-content">
                    <div className="article-content-heads">
                        <img src={articleIcon} />
                        <span>Japan</span>
                        <a href="https://www.gogglemaps.com">View on goggle maps</a>
                    </div>
                    <h3>Mount Fuji</h3>
                    <h5>12 Jan 2021 - 24 Jan 2021</h5>
                    <p>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nihil, ipsum!
                    </p>
                </div>
            </article>
        </>
    );
}
export default ContactsComponents;