// -------  Versió   per base de dades SANTVIFLIX -----------------
import React from 'react';
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../firebaseLoc";
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { Navbar, Container, Row, Col, Card, Button } from "react-bootstrap";
import JMHeader from "./JMHeader";
import './Global.css';

function Visites() {
  const navigate = useNavigate();
  let Program = 'Visites';
  const [passNom, setPassNom] = useState(localStorage.getItem('PassNom'));
  const [anyx, setAnyx] = useState(localStorage.getItem('Proces051') || '');
  const [paraulax, setParaulax] = useState(localStorage.getItem('Proces052') || '');
  const [data, setData] = useState([]);
  const [filaSel, setFilaSel] = useState(null);

  // Evitar sortida amb el botó enrere
  useEffect(() => {
    const anularReturn = (event) => {
      event.preventDefault();
      if (window.history.state && window.history.state.preventExit) {
        navigate(0);
      }
    };
    window.history.pushState({ preventExit: true }, '');
    window.addEventListener('popstate', anularReturn);
    return () => {
      window.removeEventListener('popstate', anularReturn);
      window.history.replaceState(null, '');
    };
  }, [navigate]);

  // Fetch de dades per mostrar fins a 50 registres
  useEffect(() => {
    const fetchData = async () => {
      const linksCollection = collection(db, 'SantviLog');
      try {
        // Recupera màxim 50 registres
        const querySnapshot = await getDocs(query(linksCollection, limit(50)));
        const linksData = querySnapshot.docs.map(doc => ({
          ident: doc.data().C00_ident,
          mail: doc.data().C01_mail,
          usuari: doc.data().C02_usuari,
          clase: doc.data().C03_clase,
          temporada: doc.data().C04_temporada,
          obra: doc.data().C05_obra,
          inici: doc.data().C06_inici,
          final: doc.data().C07_final,
          notes: doc.data().C08_notes,
          ...doc.data()
        }));
        setData(linksData);
      } catch (error) {
        console.error('Error llegint documents: ', error);
      }
    };
    fetchData();
  }, [anyx, paraulax]);
  function Sacabat() {    
    localStorage.setItem('Programa', '/Pantalla02');
    navigate('/Pantalla02');
}  

  return (
    <>
      <JMHeader /> 
      <div >
        <Container className='mt-0'>
          <Navbar className="SVNavbarVI shadow justify-content-center mt-0 py-1">
            <Navbar.Brand href="/">
              <span className="brand-title3VI">usuari : {passNom}</span>
            </Navbar.Brand>
          </Navbar>
          <br />
          <Row className='justify-content-center'>
            <Col md={8}>
              <Card.Header className='text-centerVI fs-5 fw-bold'>
                Relació de visites al programa (Max. últims 50)
              </Card.Header>
              <Card.Body>
                <div className='table-responsiveVI'>
                  <table className='BtablaVI'>
                    <thead>
                      <tr>
                        <th className='BTabla-tempVI'>Soci</th>
                        <th className='BTabla-tempVI'>Temp.</th>
                        <th className='BTabla-tempVI'>Obra</th>
                        <th className='BTabla-tempVI'>Data</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((item, index) => (
                        <tr key={index}
                          style={{
                            backgroundColor: filaSel === index ? 'yellow' : 'transparent',
                            cursor: 'pointer'
                          }}>
                          <td className="VTabla-nom1VI">{item.usuari}</td>
                          <td className="VTabla-tempVI">{item.temporada}</td>
                          <td className="VTabla-nom2VI">{item.obra}</td>
                          <td className="VTabla-nom1VI">{item.inici}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className='mt-3 text-center'>
                    <Button className="mt-1 custom-logout-btn small-buttonP4" 
                            variant="light"
                            onClick={Sacabat}>                                      
                            <i className="fas fa-sign-out-alt"></i>  Enrere
                    </Button>
                </div>
              </Card.Body>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default Visites;
