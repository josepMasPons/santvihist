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

export default function AuMantenO() {
  const [gravar, setGravar] = useState(0);
  const [media, setMedia] = useState([]);
  const [data, setData] = useState([]);
    const navigate=useNavigate();
 
  const [c00, setC01] = useState(localStorage.getItem('Proces000'));
  const [c02, setC02] = useState(localStorage.getItem('Proces012')); 
  const [c03, setC03] = useState(localStorage.getItem('Proces013'));
  const [a02, setA02] = useState(localStorage.getItem('ProcesA02')); 
  const [a03, setA03] = useState(localStorage.getItem('ProcesA03'));
  const [a04, setA04] = useState(localStorage.getItem('ProcesA04')); 
  const [a05, setA05] = useState(localStorage.getItem('ProcesA05'));
  const [a06, setA06] = useState(localStorage.getItem('ProcesA06')); 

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
  const fetchData = async () => {
    const linksCollection = collection(db, 'SantviObres');
    const querySnapshot = await getDocs(linksCollection);

    const linksData = querySnapshot.docs.map(doc => {
      const data = doc.data();

      return {
        ide: doc.id.match(/_(\d+)/),
        codi: data?.O01_codi || '',
        ordre: data?.O02_ordre,
        titol: data?.O03_Titol,
        desc: data?.O04_Desc,
        links: data?.O05_Links,
        centre: data?.O06_centre,
      };
    });

    setData(linksData);

    // 🔍 BUSCAR EL REGISTRE
    for (let x = 0; x < linksData.length; x++) {
      const item = linksData[x];

      if (item.codi == c00 && item.ordre == a02) {
        setA02(item.ordre || '');
        setA03(item.titol || '');
        setA04(item.desc || '');
        setA05(item.links || '');
        setA06(item.centre || '');
        break; // 👈 important! para quan el troba
      }
    }

    console.log('useeffect - ' + c00 + ' - ' + a02);
  };

  fetchData();
}, [c00, a02]);

const gravarDoc = async () => {
  if (!c00) {
    console.error('no s ha trobat  id del document');
    return;
  }

  const docRef = doc(db,'SantviObres',  'santviobr_'+c00+'_0'+a02);
  console.log('docref....', 'SantviObres',  'santviobr_'+c00+'_0'+a02);
  
  try {
    await setDoc(docRef, {
      O01_codi: c00,
      O02_ordre: a02,
      O03_Titol: a03,
      O04_Desc: a04,
      O05_Links: a05,
      O06_centre: a06,
      O07_linkc: ''
    }, { merge: true }); // 🔥 clau!

    console.log('registre actualitzat correctament');   
    
      localStorage.setItem('ProcesA02', a02);
      localStorage.setItem('ProcesA03', a03);
      localStorage.setItem('ProcesA04', a04);
      localStorage.setItem('ProcesA05', a05);
      localStorage.setItem('ProcesA06', a06);   
         
    setGravar(0);
    localStorage.setItem('Programa', '/Autor03');
    navigate('/Autor03');
  } catch (error) {
    console.error('error al actualitzar registre :', error);
  } 
   
 };
 

const Ma03 = (event) => {
  setGravar(1);
  setA03(event.target.value);
 }; 
const Ma04 = (event) => {
  setGravar(1);
  setA04(event.target.value); 
  event.target.style.height = "auto";
  event.target.style.height = event.target.scrollHeight + "px"; 
}; 
const Ma05 = (event) => {
  setGravar(1);
  setA05(event.target.value); 
  event.target.style.height = "auto";
  event.target.style.height = event.target.scrollHeight + "px"; 
}; 
const Ma06 = (event) => {
  setGravar(1);

  let valuex = event.target.value;

  // Normalitza majúscules/minúscules
  if (valuex.toLowerCase() === 'si') valuex = 'Si';
  if (valuex.toLowerCase() === 'no') valuex = 'No';

  // Permetre escriure progressivament
  if (
    valuex === "" ||
    "si".startsWith(valuex.toLowerCase()) ||
    "no".startsWith(valuex.toLowerCase())
  ) {
    setA06(valuex);
  }
};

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
                             {c02}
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
                    - Document  &nbsp;&nbsp;&nbsp;&nbsp; : &nbsp;{a02}
              </div>              
              <div className="P03-cap2MA">
              <div>
               <br></br> 
                                       
                 <div className="contenidor-flexMA">                      
                   <div className="nom-text2m1MA">Obra:
                   </div>                       
                   <input type="text"
                      className="Icustom-textarea1MA"
                      value={a03}
                      onChange={Ma03}
                                  
                   />                                    
                 </div>              
                          
                   </div> 
                   <br></br>                  
                   <div className="contenidor-flexMA">
                     <div className="nom-text2m1MA">Desc.:
                     </div>
                            
                       <textarea
                          className="Icustom-textarea1MA"                     
                          value={a04}
                          onChange={Ma04}
                          rows="8"
                       />
                     
                      </div>
                        <br></br>     
                      <div className="contenidor-flexMA">               
                        <div className="nom-text2m1MA">Links :
                      </div>     
                       <textarea
                        className="Icustom-textarea1MA"
                      
                        value={a05}
                        onChange={Ma05}
                        rows="3"
                />
              </div>
                 <br></br>    
              <div className="contenidor-flexMA">
                <div className="nom-text2m1MA">Fet al centre:
                </div>                  
               
                  <input type="text"
                        className="Icustom-textarea2MA"                        
                        value={a06}
                        onChange={Ma06}                      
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
    