import React, { useEffect, useState } from 'react';
import { Form, Button, Container, Row, Col, Card} from "react-bootstrap";
import "./Global.css";
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {storageCar, db } from '../firebaseLoc'; 
import JMHeader from "./JMHeader";
import { doc, updateDoc, 
          getDoc, setDoc,
          getDocs, collection,          
          limit  } from 'firebase/firestore'; 
import { useNavigate } from 'react-router-dom';

export default function JMContra() {
  const navigate=useNavigate();
  const [modificacio, setModificacio] = useState(0);
  const [modificacioV, setModificacioV] = useState(0);  
  const [sinocontra, setSinocontra] = useState('S');
  const [ocontra, setOcontra] = useState('');
   const [ccontra, setCcontra] = useState('');
  const [xcodi, setXcodi] = useState('');
  const [xclase, setXclase] = useState('');
  const [xmail, setXmail] = useState(''); 
  const [cmail, setCmail] = useState(localStorage.getItem('PassMail'));   
  const [xnotes, setXnotes] = useState(''); 
  const [xcontra, setXcontra] = useState('') 
  const [xpassword, setXpassword] = useState('');
  const [contraError, setContraError] = useState ('');

useEffect(() => {
  const fetchData = async () => {
    try {
      const linksCollection = collection(db, 'SantviHistK');
      const querySnapshot = await getDocs(linksCollection);
      let foundUser = null;
      querySnapshot.forEach((doc) => {
        const docData = doc.data();
        if (docData.mail === cmail) {
          foundUser = docData;
        }
      });

      if (foundUser) {
        console.log('Mail: ' + cmail + ' | Contra: ' + foundUser.contra);
        setXclase(foundUser.clase);
        setXcodi(foundUser.codi);
        setXmail(foundUser.mail);
        setXnotes(foundUser.notes);
        setXpassword(foundUser.password);       
        const contraValue = foundUser.contra ?? '';
        setXcontra(contraValue);
        setCcontra(contraValue);        
      } else {
        console.log('Usuari no trobat amb aquest mail.');
      }
    } catch (error) {
      console.error('Error en llegir dades:', error);
    }
  };

  if (cmail) fetchData();

}, [cmail]);
useEffect(() => {
  const ModificV = async () => {
     const trimmedContra = (ccontra || '').trim(); 
     if (trimmedContra === '') { 
        setSinocontra('N');   
        setModificacioV(1); 
        return; 
     } 
        setSinocontra('S');   
        setModificacioV(0); 
  }
   ModificV();

}, [ccontra]);

  useEffect(() => {
      const anularReturn = (event) => {
         event.preventDefault();
         if (window.history.state && 
             window.history.state.preventExit) {
              navigate(0);
          }
      } 
      window.history.pushState({preventExit: true},'');
      window.addEventListener('popstate',anularReturn);
      return () => {
         window.removeEventListener('popstate',anularReturn);
         window.history.replaceState(null,'');
      }
  }, [navigate]);
  const VContra = (event) => {
    setContraError('');
    const trimmedContra = (ccontra || '').trim(); 
    if (trimmedContra === '') {    
      setModificacioV(1);
      return;
    }
    if (ccontra != event.target.value) {
      setContraError('* les passwords Antigues no coincideixen *');
      setModificacioV(0);
      return;
    }
    setModificacioV(1);
  }; 
  const OContra = (event) => {
    if (modificacioV === 0) {
      setContraError('*Pendent confirmar contrasenya antiga *');     
      return;
    }
    setContraError(''); 
    setOcontra(event.target.value); 
  }; 
    
  const NContra = (event) => {
     if (modificacioV === 0) {
      setContraError('*Pendent confirmar contrasenya antiga *');     
      return;
    }
    setContraError('');
    if (ocontra != event.target.value) {
      setContraError('* les passwords no coincideixen *');
      setModificacio(0);
      return;
    }
    setModificacio(1);
    setXcontra(ocontra);
  };
  
 
  const modiDoc = async () => {
    const docRef = doc(db, 'SantviHistK', 'santviHK_'+ xcodi);  
        try {
          await updateDoc(docRef, {
            codi : xcodi,
            clase: xclase,
            notes: xnotes,
            mail:  xmail,
            password: xpassword,
            contra: xcontra          
          });         
        console.log('actualització  correcta.');
        } catch (error) {
          console.error('Error en actualització: ', error);
        }
    localStorage.setItem('Programa', '/Pantalla02');
    navigate('/Pantalla02');   
  };
  
  function Sacabat() {    
    localStorage.setItem('Programa', '/Pantalla02');
    navigate('/Pantalla02');
  } 
  
  return ( 
    <>    
     <JMHeader />    
     <div>    
     <div className="inventari-requadreAK">
                <span className="brand-titleLO">              
                Canvi de Password   
                </span>
    </div>
     <div className="inventari-requadreAK">
                <span className="brand-titleLO">
                
                e-mail :&nbsp;&nbsp;  {cmail}  
                </span>
    </div>
     <Container className="mt-4">
  <Row className="justify-content-center">
    <Col md={6}>
      <Card>
        <Card.Body className="p-3">

          <Form> 
             {/*  
            <Form.Group className="mb-3 d-flex align-items-center">
              <Form.Label className="me-3 mb-0" style={{ minWidth: "140px" }}>
                Password antiga:
              </Form.Label>
              <Form.Control
                type="text"
                value={ccontra}
                readOnly
                plaintext
              />
            </Form.Group> 
               */}
              {sinocontra === 'S' && (  
             <Form.Group className="mb-3 d-flex align-items-center">
              <Form.Label className="me-3 mb-0" style={{ minWidth: "140px" }}>
                Password Antiga:
              </Form.Label>
              <Form.Control
                type="password"
                onChange={VContra}
                placeholder="Introdueix la contrasenya Antiga"
              />
            </Form.Group>
              )}         
            <Form.Group className="mb-3 d-flex align-items-center">
              <Form.Label className="me-3 mb-0" style={{ minWidth: "140px" }}>
                Nova password:
              </Form.Label>
              <Form.Control
                type="password"
                onChange={OContra}
                placeholder="Introdueix la nova contrasenya"
              />
            </Form.Group>
        
            <Form.Group className="mb-3 d-flex align-items-center">
              <Form.Label className="me-3 mb-0" style={{ minWidth: "140px" }}>
                Repetir password:
              </Form.Label>
              <Form.Control
                type="password"
                onChange={NContra}
                placeholder="Repeteix la nova contrasenya"
              />
               </Form.Group>
            
              {contraError && (
                  <div className="text-danger mt-1 fw-bold">{contraError}</div>
              )}
           
          </Form>       
          <div className="d-flex gap-2 justify-content-end">
            <Button
              className="custom-logout-btn btn-sm"
              variant="secondary"
              type="button"
              onClick={Sacabat}
            >
              <i className="fas fa-arrow-left"></i> Enrere
            </Button>
            {modificacio === 1 && (
              <Button
                className="custom-logout-btn btn-sm"
                variant="primary"
                type="button"
                onClick={modiDoc}
              >
               <i className="fas fa-check"></i> Acceptar
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>
    </Col>
  </Row>
</Container>

  </div>
 </>
 );
};
   