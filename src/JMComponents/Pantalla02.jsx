// -------  Versió   per base de dades SANTVIFLIX -----------------
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar, Container, Row, Col,Nav, Card, Form, Button } from "react-bootstrap";
 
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
import JMHeader from "./JMHeader";
import "./Global.css";

function Pantalla02() {
  const navigate=useNavigate();
  const [santvi,setSantvi]    = useState(localStorage.getItem("Param"));
  const [directe, setDirecte] = useState(localStorage.getItem('PassNiv'));
  const [passNom, setPassNom] = useState(localStorage.getItem('PassNom'));
  const [passWord, setPassWord] = useState(localStorage.getItem('PassWord'));  
  const [text1, setText1] = useState(localStorage.getItem('Proces051') || '');
  const [text2, setText2] = useState(localStorage.getItem('Proces052') || '');
  const [logoR, setLogoR] = useState('');
  // useEffect per dirigir auto màticament al invitats
  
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

  useEffect(() => {     
    const loadRandomImage = () => {
      const imatges = [logo01, logo02, logo03, logo04, logo05, logo06, logo07, logo08, logo09, logo10, logo11, logo12];
      const randomIndex = Math.floor(Math.random() * imatges.length);
      setLogoR(imatges[randomIndex]);
  
    };      
    loadRandomImage();  
  }, []);

  function Temporada(e) {    
    setText1(e.target.value);    
  }  

  function Validar() {         
    localStorage.setItem('Proces051', text1);
    localStorage.setItem('Proces052', text2);
    localStorage.setItem('Programa', '/Pantalla02b');    
    navigate('/Pantalla02B');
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
    localStorage.setItem('Programa', '/JMAltaReg');
    return '/JMAltaReg';
  } 
  const Visites = () => {       
    localStorage.setItem('Programa', '/Visites');
    return '/Visites';
  } 
  const Backup = () => {    
    localStorage.setItem('Programa', '/Backup');
    return '/Backup';
  }
  const AltKey = () => {
    localStorage.setItem('Programa', '/JMAltKey');
    return "/JMAltKey"; 
  }
   const Invit = () => {
    localStorage.setItem('Programa', '/JMInvit');
    return "/JMInvit"; 
  }
   const  Contra = ()  => {
    localStorage.setItem('Programa', '/JMContra');
    return '/JMContra';
 } 
   
   const  Autor = ()  => {
    localStorage.setItem('Programa', '/Autor02');
    return '/Autor02';
 } 
  return (
    <>
    <JMHeader />  
    <div className="center-contentP2">      
      <Navbar className="SVNavbarP2 shadow mb-2" 
              variant="light" expand="lg">
        <Container className="px-4">            
               <Navbar.Collapse id="basic-navbar-nav">
                  <Nav className="ml-auto d-flex gap-4"> 
                    {passWord.charAt(10) === 'X' && (           
                     <Nav.Link  href={Autor()}
                             className="border px-3 py-1 rounded">
                           Autors
                    </Nav.Link>
                    )}
                   {santvi === 'X' &&  (  
                    <Nav.Link  href={Contra()}
                             className="border px-3 py-1 rounded">
                           Canvi password
                    </Nav.Link>
                   )}
                  {passWord.charAt(11) === 'X' &&  (                      
                    <Nav.Link href={Visites()}
                             className="border px-3 py-1 rounded">
                           visites (Logs)
                    </Nav.Link>
                  )}
                    {passWord.charAt(10) === 'X' && (     
                     <div>
                     <Nav.Link href={Backup()} 
                             className="border px-3 py-1 rounded">
                           Backups
                     </Nav.Link>
                     </div>
                    )}
                    {passWord.charAt(11) === 'X' && (                      
                     <div>
                     <Nav.Link href={AltKey()} 
                             className="border px-3 py-1 rounded">
                           Permisos
                    </Nav.Link>
                    </div>
                    )}
                     {passWord.charAt(11) === 'X' && (                      
                     <div>
                     <Nav.Link href={Invit()} 
                             className="border px-3 py-1 rounded">
                           Invitats
                    </Nav.Link>
                    </div>
                    )}
                    {passWord.charAt(11) === 'X' && (                      
                     <div>
                     <Nav.Link href={AltaReg()} 
                             className="border px-3 py-1 rounded">
                           Alta registre
                     </Nav.Link>
                     </div>
                    )}

                  </Nav>
                </Navbar.Collapse>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
            </Container>
          </Navbar>        
          <Row className="justify-content-center">
            <Col md={20}>
              <Card>
                <Card.Header className="text-center fs-5 fw-bold">Seleccionar Registres</Card.Header>
                <Card.Body>
                  <Form>
                   <Form.Group controlId="formBasicText" className="d-flex align-items-center">
                   <Form.Label className="me-2" style={{ width: '160px' }}>Temporada</Form.Label>
                   <Form.Control
                        type="text"
                          placeholder="temporada"
                            value={text1}
                              onChange={Temporada}                  
                      />
                   </Form.Group>
                   <Form.Group controlId="formBasicText" className="d-flex align-items-center">
                      <Form.Label className="me-2" style={{ width: '160px' }}>paraula clau</Form.Label>
                      <Form.Control
                        type="text"
                          placeholder="paraula"
                            value={text2}
                              onChange={Paraula1}                  
                      />
                   </Form.Group>                                   
                      <div className="d-flex justify-content-center mt-3">
                                 <Button className="mb-2" 
                                        variant="warning"
                                        size='sm'
                                        onClick={Sacabat}>                                      
                                        Enrere
                                 </Button>
                                 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                  <Button className="mb-2" 
                                        variant="primary"
                                        size='sm'
                                        onClick={Validar}>                             
                                    Validar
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
