import '../index.css'
import reactLogo  from '../assets/react.svg'

export default function NavComponents(){
    return (
        <>
            <nav>
            <img src={reactLogo} alt="The React Nav Logo" />
            <h3>ReactFacts</h3>
            </nav>
        </>
    );
}