// -------  Versió   per base de dades SANTVIFLIX -----------------
import React, { useEffect, useState } from 'react';
import { Form, Button, Container, Navbar,  Row, Col, Card} from "react-bootstrap";
import { ref as refCar, listAll, getDownloadURL,uploadBytes } from 'firebase/storage'; 
import "./Autor02.css";
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {storageCar, db } from '../firebaseLoc'; 
import JMHeader from "../JMComponents/JMHeader";
import { doc, updateDoc,setDoc,          
         getDocs, collection} from 'firebase/firestore'; 
import { useNavigate } from 'react-router-dom';  

export default function AuMantenA() {
  const [gravar, setGravar] = useState(0);
  const [media, setMedia] = useState([]);
  const [genere, setGenere] = useState('H');
  const [data, setData] = useState([]);
    const navigate=useNavigate();
 
  const [c00, setC01] = useState(localStorage.getItem('Proces000'));
  const [c02, setC02] = useState(localStorage.getItem(''));
  const [c03, setC03] = useState(localStorage.getItem(''));
  const [c04, setC04] = useState(localStorage.getItem(''));
  const [c05, setC05] = useState(localStorage.getItem(''));
  const [c15, setC15] = useState(localStorage.getItem(''));
  const fetchMedia = async (refPath) => {
     try {
       const storageRef = refCar(storageCar, refPath);
       const resultat = await listAll(storageRef);
       const urls = await Promise.all(resultat.items.map(async itemRef => {
         try {
           const url = await getDownloadURL(itemRef);
           return { url, name: itemRef.name };
         } catch (error) {
           console.error("Error descarregant:", itemRef.name, error);
           return null;
         }
       }));
          const validUrls = urls.filter(Boolean);
      const fotos = validUrls.filter(item => /\.(jpe?g|png|pdf)$/i.test(item.name));
      const videos = validUrls.filter(item => /\.mp4$/i.test(item.name));
      const nvideo = videos.length > 0 ? videos[0].url : '';
      return { fotos, videos, nvideo };
    } catch (err) {
      console.error("Error accedint a la carpeta:", refPath, err);
      return { fotos: [], videos: [], nvideo: '', carpeta: refPath.split('/').pop() };
    }
  };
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
   useEffect(() => {
    const fetchAllMedia = async () => {
       const basePath = `santviAutor/${c00}/`;
       //console.log('basePath = ',basePath);
      try {
        const baseRef = refCar(storageCar, basePath);
        const result = await listAll(baseRef);
        const grups = await Promise.all(result.prefixes.map(async subRef => {
          const path = `${basePath}${subRef.name}`;
          const mediaData = await fetchMedia(path);
          return { carpeta: subRef.name, ...mediaData };
        }));
        setMedia(grups);
     } catch (err) {
        console.error("Error llistant subcarpetes:", err);
      
      }
    };
    fetchAllMedia();
  }, []);
   useEffect(() => { 
        if (c04 === 'D') {setGenere('Dona')}
        else             {setGenere('Home')}
   }, [c04]);
useEffect(() => {
  const fetchData = async () => {
    try {
      const linksCollection = collection(db, 'SantviAutor');      
      const querySnapshot = await getDocs(linksCollection);

      const linksData = querySnapshot.docs.map(doc => ({
        id: doc.id, 
        codi: doc.data().c00_codi,  
        obra: doc.data().c02_obra,     
        nom: doc.data().c03_nom,
        hd: doc.data().c04_ubic,
        notes: doc.data().c05_notes,
        dates: doc.data().c15_dates,
        res: doc.data().c21_res,
        ...doc.data()
      }));

      
      const selectedItem = linksData.find(item => 
        item.codi && c00 && item.codi.toString() === c00
      );
       setC02(selectedItem.obra)
       setC03(selectedItem.nom)
       setC04(selectedItem.hd)
       setC05(selectedItem.notes)
       setC15(selectedItem.dates) 
      // Si no troba cap, pots decidir què fer:
      setData(selectedItem ? [selectedItem] : []);


    } catch (error) {
      console.error('Error llegint documents: ', error);
    }
  };
  fetchData();
}, [c00]);

const gravarDoc = async () => {
  if (c02 === '' || c02 === null) {
    setC02(c03);
  }
  if (!c00) {
    console.error('no s ha trobat  id del document');
    return;
  }
 
  const docRef = doc(db,'SantviAutor',  'santviaut_'+c00);
  console.log('docref....', 'SantviAutor',  'santviaut_'+c00);
  
  try {
    await setDoc(docRef, {
      c00_codi: c00,
      c01_temp: c00,
      c02_obra: c02,
      c03_nom: c03,
      c04_ubic: c04,
      c05_notes: c05,
      c14_director: '',
      c15_dates: c15,
      c21_res: ''
    }, { merge: true });

    console.log('registre actualitzat correctament');  
     const c01 = localStorage.getItem('Proces010');
     localStorage.setItem('Proces011', c02); 
     localStorage.setItem('Proces012', c03); 
     localStorage.setItem('Proces013', c04); 
     localStorage.setItem('Proces014', c05); 
     localStorage.setItem('Proces115', c15); 
    
    setGravar(0);

  } catch (error) {
    console.error('error al actualitzar registre :', error);
  } 
   localStorage.setItem('Programa', '/Autor03');
    navigate('/Autor03');
 };
 

const Ma03 = (event) => {
  setGravar(1);
  setC03(event.target.value);
 }; 
const Ma04 = (event) => {
  setGravar(1);  
  let valuex = event.target.value;

  // Normalitza majúscules/minúscules
  if (valuex.toLowerCase() === 'h') valuex = 'H';
  if (valuex.toLowerCase() === 'd') valuex = 'D';

  // Permetre escriure progressivament
  if (valuex === "" ||
    "h".startsWith(valuex.toLowerCase()) ||
    "d".startsWith(valuex.toLowerCase())
  ) {
  setC04(valuex); 
   }; 
  }
const Ma05 = (event) => {
  setGravar(1);
  event.target.style.height = "auto";
  event.target.style.height = event.target.scrollHeight + "px";
  setC05(event.target.value); 
}; 
const Ma15 = (event) => {
  setGravar(1);
  setC15(event.target.value);
 }; 
function imatge() {  
  
} 
function Sacabat() {  
  //localStorage.setItem('c00_ident', 'F'); 
  localStorage.setItem('Proces099', c00);      
  localStorage.setItem('Programa', '/Autor03');
  navigate('/Autor03');
} 
return (
  <div className="Pantalla03">
  <JMHeader/>
    <div>
      <Container className="mt-5">
        <Row className="justify-content-center">
          <Col md={6}>
           <Card>
             <Card.Header className="text-center fs-5 fw-bold bg-success-subtle">
                             {c03}
                  {(() => {
                    const grupAutor = media.find(grup => grup.carpeta === "autor");
                    const primerDoc = grupAutor?.fotos?.[0];
                      return (
                       <div className="d-flex justify-content-center mt-4">
                         {primerDoc && (
                             <img
                                  src={primerDoc.url}
                                  alt={primerDoc.name}
                                  style={{
                                    maxWidth: '300px',
                                    maxHeight: '200px',
                                    objectFit: 'cover',
                                    borderRadius: '4px'
                                  }}
                              />
                            )}
                             </div>
                            );
                          })()}
                   
                      </Card.Header>
              <Card.Body>                 
              <div
                  className="nom-textcapMA"
                  style={{
                    fontSize: '15px',
                    fontWeight: 'bold',
                    marginRight: '15px',
                  }}
                 >
                Num.Ordre :&nbsp;{c00} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  
              </div>              
              <div className="P03-cap2MA">
              <div>
               <br></br> 
                 <div className="contenidor-flexMA">                      
                   <div className="nom-text2m1MA">Nom autor/a:
                   </div>                       
                   <input type="text"
                      className="Icustom-textarea1MA"
                      value={c03}
                      onChange={Ma03}
                                  
                   />                                    
                 </div>                      
                 <div className="contenidor-flexMA">                      
                   <div className="nom-text2m1MA">Gènere:
                   </div>                       
                   <input type="text"
                      className="Icustom-textarea0MA"
                      value={c04}
                      onChange={Ma04}
                                  
                   />  
                   <div>{genere}</div>                                  
                 </div>              
                          
                   </div> 
                   <br></br>                  
                   <div className="contenidor-flexMA">
                     <div className="nom-text2m1MA">Notes :
                     </div>
                            
                       <textarea
                          className="Icustom-textarea1MA"                     
                          value={c05}
                          onChange={Ma05}
                          rows="8"
                       />
                     
                      </div>
                        <br></br>     
                      <div className="contenidor-flexMA">               
                        <div className="nom-text2m1MA">Dates:
                      </div>     
                       <input type="text"
                      className="Icustom-textarea1MA"
                      value={c15}
                      onChange={Ma15}
                      />
              </div>
             
                <br></br> 
             </div> 
             <div className='boto-containerMA'>                          
               <Button className="mb-2" 
                          variant="warning"
                          size='sm'
                          onClick={Sacabat}>                                      
                        Enrere
               </Button> 
               <Button className="mb-2" 
                           variant="primary"
                           size='sm'
                           onClick={imatge}>                                      
                        Incorporar/Canviar Imatge autor
                </Button>                
               {gravar === 1 && ( 
                  <Button className="mb-2" 
                           variant="primary"
                           size='sm'
                           onClick={gravarDoc}>                                      
                         Gravar registre
                  </Button>                  
                )}   
                </div>
           </Card.Body>
         </Card>
        </Col>
       </Row>
      </Container>       
    </div>
  </div>  
);
}; 
    