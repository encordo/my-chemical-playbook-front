import lpImage from '../assets/my_chemical_playbook_plus.jpg';
function LandingPage(){

    return(
        <div style={{textAlign:"center"}}>
            <img src={lpImage} alt="My Chemical Playbook" style={{width:"80%" ,height:"80%"}}/>
        </div>
        
    );
}

export default LandingPage;