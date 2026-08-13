import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { Navbar, Container, Row, Nav, Col, Card, Button } from "react-bootstrap";
import { collection, getDocs } from 'firebase/firestore';
import JMHeader from "./JMHeader";
import "./Global.css";
import {db } from "../firebaseLoc";

function Pantalla02b() { 
  const navigate=useNavigate(); 
  const [passNom, setPassNom] = useState(localStorage.getItem('PassNom'));
  const [anyx, setAnyx] = useState(localStorage.getItem('Proces051') || '');
  const [paraulax, setParaulax] = useState(localStorage.getItem('Proces052') || '');
  const [data, setData] = useState([]);
  const [filaSel, setFilaSel] = useState(null);
  const removeAccents = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  const [itemsPerPage, setItemsPerPage] = useState(1500);
  const currentItems=data.slice(0, itemsPerPage);
  //const [currentItems, setCurrentItems] = useState([data.slice(0, itemsPerPage)]);
   // Calcular els registres actuals
 
  const emptyRows = itemsPerPage - currentItems.length;
  const paddedItems = [...currentItems, ...Array(emptyRows).fill({ temp: '.', nom: ' ', codi: 'empty' })];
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
    const fetchData = async () => {
      const linksCollection = collection(db, 'SantviHist');      
      try {
         
        const querySnapshot = await getDocs(linksCollection);
        const linksData = querySnapshot.docs.map(doc => ({
          id: doc.id, 
          codi: doc.data().c00_codi,
          temp: doc.data().c01_temp,
          obrac: doc.data().c02_obrac,
          nom: doc.data().c03_nom,
          ubic: doc.data().c04_ubic,
          notes: doc.data().c05_notes,
          nvimeo1: doc.data().c06_nvimeo1,
          url1: doc.data().c07_url1,
          nvimeo2: doc.data().c08_nvimeo2,
          url2: doc.data().c09_url2,
          nvimeo3: doc.data().c10_nvimeo3,
          url3: doc.data().c11_url3,
          nvimeo4: doc.data().c12_nvimeo4,
          url4: doc.data().c13_url4,
          director: doc.data().c14_director,
          dates: doc.data().c15_dates,
          repres: doc.data().c16_repres,
          espect: doc.data().c17_espect,
          presi: doc.data().c18_presi,
          preu: doc.data().c19_preu,
          aforo: doc.data().c20_aforo,
          res: doc.data().c21_res,
          ...doc.data()
        }));

        // Filtra els registres aquí abans de guardar-los a l'estat.
        //console.log('1**** anyx + paraulax' + anyx + ' --- '+ paraulax);
        const filteredData = linksData.filter(item => 
          ((item.temp).includes(anyx.trim()) ||
                anyx === '' || anyx === null || anyx.trim() === 'null') &&
          (removeAccents(item.nom.trim().toLowerCase()).includes(removeAccents(paraulax.toLowerCase())) || 
           removeAccents(item.codi.trim().toLowerCase()).includes(removeAccents(paraulax.toLowerCase())) ||
           removeAccents(item.ubic.trim().toLowerCase()).includes(removeAccents(paraulax.toLowerCase())) ||
           removeAccents(item.notes.trim().toLowerCase()).includes(removeAccents(paraulax.toLowerCase())) ||
           removeAccents(item.obrac.trim().toLowerCase()).includes(removeAccents(paraulax.toLowerCase())) ||
           removeAccents(item.director.trim().toLowerCase()).includes(removeAccents(paraulax.toLowerCase())) ||
          paraulax === '' || paraulax === null || paraulax.trim() === 'null')
        );
       // console.log('2**** anyx + paraulax' + anyx + ' --- '+ paraulax);
        setData(filteredData);
        setItemsPerPage(paddedItems.length);
      // console.log("Total elements:", paddedItems.length, paddedItems);
      //setData(linksData);
      } catch (error) {
        console.error('Error llegint documents: ', error);
      }      
      let c00 = localStorage.getItem('Proces024');
    };
  fetchData();
  }, [anyx, paraulax]); 
  const handleCellClick = (index) => {  
      setFilaSel(index);
      const numero = parseInt(data[index]?.id.split('_')[1],10);   
      console.log('id ...... '+ numero) ;
      localStorage.setItem('Proces099', numero);  
      localStorage.setItem('Proces000', data[index]?.codi || '');      
      localStorage.setItem('Proces010', data[index]?.temp || '');
      localStorage.setItem('Proces011', data[index]?.obrac || '');
      localStorage.setItem('Proces012', data[index]?.nom || '');
      localStorage.setItem('Proces013', data[index]?.ubic || '');
      localStorage.setItem('Proces014', data[index]?.notes || '');
      localStorage.setItem('Proces015', data[index]?.nvimeo1 || '');
      localStorage.setItem('Proces016', data[index]?.url1 || '');  
      localStorage.setItem('Proces017', data[index]?.nvimeo2 || '');
      localStorage.setItem('Proces018', data[index]?.url2 || ''); 
      localStorage.setItem('Proces019', data[index]?.nvimeo3 || ''); 
      localStorage.setItem('Proces020', data[index]?.url3 || ''); 
      localStorage.setItem('Proces021', data[index]?.nvimeo4 || ''); 
      localStorage.setItem('Proces022', data[index]?.url4 || ''); 

      localStorage.setItem('Proces114', data[index]?.director || ''); 
      localStorage.setItem('Proces115', data[index]?.dates || ''); 
      localStorage.setItem('Proces116', data[index]?.repres || ''); 
      localStorage.setItem('Proces117', data[index]?.espect || ''); 
      localStorage.setItem('Proces118', data[index]?.presi || ''); 
      localStorage.setItem('Proces119', data[index]?.preu || ''); 
      localStorage.setItem('Proces120', data[index]?.aforo || ''); 

      localStorage.setItem('Proces023', data[index]?.res || ''); 
      localStorage.setItem('Proces024', 'Proces02');
      localStorage.setItem('c00_ident', 'M'); 
      localStorage.setItem('Programa', '/Pantalla03');              
      navigate('/Pantalla03')} 
  function Sacabat() {  
     if (localStorage.getItem('PassMail') === 'invitat@cpsv.com') 
      {
        localStorage.setItem('Programa', '/JMLogin');
        navigate('/JMLogin');
      }  else {
        localStorage.setItem('Programa', '/Pantalla02');
        navigate('/Pantalla02');
      }
  }      
   
  return (
    <>
    <JMHeader />  
    <div className="center-contentP2">
      <Container className="mt-5">          
       <Row className="justify-content-center">
        <Col md={8}> {/* Fent la taula més ampla */}
         <Card>
           <Card.Header className="text-center fs-5 fw-bold">
          Registres seleccionats
        </Card.Header>
        <Card.Body>
         <div className="table-responsiveP2">
          <table className="BtablaP2">
             <thead>
                <tr>
                  <th className="BTablaP2-temp">Temporada</th>
                  <th className="BTablaP2-nomx">Obra</th>
                </tr>
             </thead>
        <tbody>
  {paddedItems
    .map((item, originalIndex) => ({ ...item, originalIndex })) 
    .filter(item => item.codi && item.codi !== 'empty')
    .sort((a, b) => b.temp.localeCompare(a.temp))
    .map((item) => (
      <tr key={item.originalIndex}
          onClick={() => handleCellClick(item.originalIndex)}
          style={{
            backgroundColor: filaSel === item.originalIndex ? 'yellow' : 'transparent',
            cursor: 'pointer'
          }}>
        <td className="BTablaP2-temp">{item.temp}</td>
        <td className="BTablaP2-nom">{item.nom}</td>
      </tr>
    ))}
</tbody>

          </table>
         </div>
        </Card.Body>
         <div className="d-flex justify-content-center mt-3">
             <Button className="mb-2" 
                     variant="warning"
                     size='sm'
                      onClick={Sacabat}>                                      
                  Enrere
              </Button>
             
         </div>   
      </Card>
    </Col>
  </Row>
</Container>

    </div>
   </> 
  );
}
export default Pantalla02b;