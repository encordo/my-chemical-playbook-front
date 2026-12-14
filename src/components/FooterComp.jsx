import imgLinkedin from '../assets/linkedin.jpg';
import imgGithub from '../assets/github.png';

function FooterComp() {

    return (
        <footer className="footerClass">
            <p>Eneko Córdoba García © 2026</p>
            <div className="socialMedia">
                <a href="https://es.linkedin.com/in/eneko-c%C3%B3rdoba-garc%C3%ADa-71750756" target="_blank" rel="noopener noreferrer">
                    <img src={imgLinkedin} alt="Linkedin" />
                </a>
                <a href="https://github.com/encordo" target="_blank" rel="noopener noreferrer">
                    <img src={imgGithub} alt="GitHub" />
                </a>
            </div >
        </footer >
    )
}

export default FooterComp;