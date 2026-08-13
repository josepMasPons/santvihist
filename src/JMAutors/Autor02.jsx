// -------  Versió   per base de dades SANTVIFLIX -----------------
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {db } from "../firebaseLoc";
import { Navbar, Container, Row, Col,Nav, Card, Form, Button } from "react-bootstrap";
import { collection, getDocs } from 'firebase/firestore';
import logo01 from "../Imatges/f01.jpg";
import logo02 from "../Imatges/f02.jpg";
import logo03 from "../Imatges/f03.jpg";
import logo04 from "../Imatges/f04.jpg";
import logo05 from "../Imatges/f05.jpg";
import logo06 from "../Imatges/f06.jpg";
import logo07 from "../Imatges/f07.jpg";
import logo08 from "../Imatges/f08.jpg";
import logo09 from "../Imatges/f09.jpg";
import logo10 from "../Imatges/f10.jpg";
import logo11 from "../Imatges/f11.jpg";
import logo12 from "../Imatges/f12.jpg";
import JMHeader from "../JMComponents/JMHeader";
import "./Autor02.css";

function Pantalla02() {
  const navigate=useNavigate();
  const [santvi,setSantvi]    = useState(localStorage.getItem("Param"));
  const [directe, setDirecte] = useState(localStorage.getItem('PassNiv'));
  const [passNom, setPassNom] = useState(localStorage.getItem('PassNom'));
  const [passWord, setPassWord] = useState(localStorage.getItem('PassWord'));  
  const [text1, setText1] = useState(localStorage.getItem('Proces051') || '');
  const [text2, setText2] = useState(localStorage.getItem('Proces052') || '');
  const [logoR, setLogoR] = useState('');
  const [nextCodi, setNextCodi] = useState(null);
  // useEffect per dirigir auto màticament al invitats
  useEffect(() => {
    const fetchData = async () => {
        const linksCollection = collection(db, 'SantviAutor');      
        try {
            const querySnapshot = await getDocs(linksCollection);
            const linksData = querySnapshot.docs.map(doc => ({
               id: doc.id, 
             codi: doc.data().c00_codi,
                  ...doc.data()
             }));
             // Treure tots els codis (assegura't que són números)
             const codis = linksData
                .map(item => Number(item.codi))
                .filter(c => !isNaN(c));

              // Trobar el màxim
              const maxCodi = codis.length > 0 ? Math.max(...codis) : 0;
            // Següent codi
              setNextCodi(maxCodi + 1);

           } catch (error) {
             console.error("Error carregant dades:", error);
          }
        };

        fetchData();
      }, []);

   useEffect(() => {
      if (localStorage.getItem('PassMail') === 'invitat@cpsv.com') 
      {      
         localStorage.setItem('Proces051', '');
         localStorage.setItem('Proces052', directe);
         localStorage.setItem('Programa', '/Pantalla02b');    
         navigate('/Pantalla02B');
      }       
      }, [directe]);
  // useEffect per anular buto retorn mòbil *********************
   useEffect(() => {
    const anularReturn = (event) => {
      event.preventDefault();
    // 1.- evita que el butó enrera et tregui de l'aplicació
      if (window.history.state && window.history.state.preventExit) {
          navigate(0);
      }
    }
    // 2.- afageix un estat al historial per no surtir directament
    window.history.pushState({preventExit: true},'');
    // 3.- Gestiona events del butó enrera
    window.addEventListener('popstate',anularReturn);
    // 4.- Neteja 
    return () => {
        window.removeEventListener('popstate',anularReturn);
        window.history.replaceState(null,'');
    }
   }, [navigate]);
 // useEffect per anular buto retorn mòbil *********************

  function Validar() {    
    localStorage.setItem('Proces051', text1);
    localStorage.setItem('Proces052', text2);     
   localStorage.setItem('Programa', '/Autor02b');    
    navigate('/Autor02B');
  } 
   function Paraula0(event) {    
    setText1(event.target.value);        
  } 
  function Paraula1(event) {    
    setText2(event.target.value);        
  } 
  function Sacabat() {     
    localStorage.setItem('Programa', '/JMLogin');
    if (santvi === 'X') {     
       navigate('/JMLogin');
    } else { 
       localStorage.setItem('Param', 'X');   
       window.location.href = 'https://www.santviflix.cat';
       return null; 
      }
     }
  
  function AltaReg() {  
    
     localStorage.setItem('Proces000', nextCodi); 
   
     localStorage.setItem('Proces011', ''); 
     localStorage.setItem('Proces012', ''); 
     localStorage.setItem('Proces013', ''); 
     localStorage.setItem('Proces014', ''); 
     localStorage.setItem('Proces115', ''); 
      
    localStorage.setItem('Programa', '/AuMantenA');
    navigate('/AuMantenA');
  } 
 
  return (
    <>
    <JMHeader />  
    <div className="center-contentA2">      
         
          <Row className="justify-content-center">
            <Col md={20}>
              <Card>
                <Card.Header className="text-center fs-5 fw-bold bg-success-subtle">Seleccionar AUTOR/A</Card.Header>
                <Card.Body>
                  <Form>
                  <Form.Group controlId="formBasicText" className="d-flex align-items-center">
                      <Form.Label className="me-2" style={{ width: '160px' }}>Gènere</Form.Label>
                      <Form.Control
                        type="text"
                          placeholder="Home / Dona"
                            value={text1}
                              onChange={Paraula0}                  
                      />
                   </Form.Group>    
                   <Form.Group controlId="formBasicText" className="d-flex align-items-center">
                      <Form.Label className="me-2" style={{ width: '160px' }}>Triar Autor/a</Form.Label>
                      <Form.Control
                        type="text"
                          placeholder="autor/a"
                            value={text2}
                              onChange={Paraula1}                  
                      />
                   </Form.Group>                                   
                      <div className="d-flex justify-content-center gap-3">
                                 <Button className="mb-2" 
                                        variant="warning"
                                        size='sm'
                                        onClick={Sacabat}>                                      
                                        Enrere
                                 </Button>
                               
                                  <Button className="mb-2" 
                                        variant="primary"
                                        size='sm'
                                        onClick={Validar}>                             
                                    Validar
                                 </Button>  
                                    <Button className="mb-2" 
                                        variant="primary"
                                        size='sm'
                                        onClick={AltaReg}>                             
                                    Alta Autor/a
                                 </Button>                                    
                                                     
                      </div>   
                   </Form>
                 </Card.Body>   
              </Card>
            </Col>
          </Row>
      </div>
      </>
  );
}
export default Pantalla02;
