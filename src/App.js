import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useEffect, useState } from "react";
import { Button} from 'react-bootstrap';
import { useNavigate , useLocation} from 'react-router-dom';
import Versio  from "./JMGlobal/Versio";
 
function App() {
  
  const [missatge,setMissatge] = useState('');
  const location = useLocation();
  const [nom, setNom] = useState(localStorage.getItem('PassNom'));
  const [niv, setNiv] = useState(Number(localStorage.getItem('PassNiv')));
  const [mail, setMail] = useState(localStorage.getItem('PassMail'));
  console.log('App.js inici - '+ mail + nom + niv)  
  const navigate = useNavigate();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const email = params.get('email');
    if (email) {
      setMissatge(email)
      localStorage.setItem('Param', email);
     //console.log(' paràmetre - ' + email)

    } else {
      setMissatge('X');
      localStorage.setItem('Param', 'X');
     //console.log (' no he trobat cap paràmetre');
    }
    Proces();
  }, [location]);
   
  const Proces = () => {
    navigate('/JMLogin')
  };
  return (
    <div>
      <Versio/>      
    </div>
     );
}
export default App;