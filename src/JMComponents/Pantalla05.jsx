// -------  Versió   per base de dades SANTVIFLIX -----------------
import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import './Global.css';
import JMHeader from "./JMHeader";
import { useNavigate } from "react-router-dom";
import { Navbar, Container,Row, Col, Card, Button } from "react-bootstrap"; 

function Pantalla05() {
  const navigate=useNavigate();
  const [passNom,   setPassNom]  = useState(localStorage.getItem('PassNom'));
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef(null);

  const handlePlay = () => setPlaying(true);
  const handlePause = () => setPlaying(false);

  let c01 = localStorage.getItem('Proces010');
  let c03 = localStorage.getItem('Proces012');
  let c99 = localStorage.getItem('Proces026');
  let c98 = localStorage.getItem('Proces027');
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
     
  function Sacabat() {    
      localStorage.setItem('Programa', '/Pantalla03');
      navigate('/Pantalla03');
  }  
  return (
    <>
    <JMHeader />
    <div className="center-contentP5">     
      <Container className='mt-5'>
       <Row className="justify-content-center">
        <Col md={6}>
          <Card>
           <Card.Header className="text-center fs-5 fw-bold">
                {c01}  -  {c03}
                <br></br>
                {c98}            
           <div className="d-flex justify-content-center mt-1">
                   <Button className="mt-1 custom-logout-btn small-buttonP5" 
                       variant="light"
                       onClick={Sacabat}>                                                          
                       <i className="fas fa-sign-out-alt"></i>  Enrere
                   </Button>
           </div>   
           </Card.Header>          
          </Card>
          </Col>
          </Row>                      
          <div className="Vvideo-containerP5">
              <ReactPlayer
                ref={playerRef}
                url={c99}
                playing={playing}
                controls={true}
                onPlay={handlePlay}
                onPause={handlePause}
                className="Vreact-playerP5"
                width="70%"
                height="70%"
              />
          </div>        
      </Container>     
    </div>
    </>
  );
}
export default Pantalla05;
