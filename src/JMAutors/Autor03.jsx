import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from "react-router-dom";
import { ref as refCar, listAll, getDownloadURL, getStorage, ref, deleteObject, uploadBytes } from 'firebase/storage'; 
import { Navbar, Container, Nav, Row, Col, Card, Form, Button } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import { storageCar, db } from '../firebaseLoc';
import JMHeader from "../JMComponents/JMHeader";
import "./Autor02.css";
import { collection, deleteDoc, where, writeBatch, doc, limit, query, getDocs } from 'firebase/firestore';
import imageCompression from 'browser-image-compression';
import { SiAiqfome } from 'react-icons/si';
export default function Pantalla03() {
  
  const [media, setMedia] = useState([]);
  const [obra, setObra] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [progresPercent, setProgresPercent] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [filaSel, setFilaSel] = useState(null);

  
  const [siDocs, setSiDocs] = useState(false);
  const [siObres, setSiObres] = useState(false);
  
 
  const [baixa, setBaixa] = useState(false);
  const [missatge, setMissatge] = useState('');
  const [logEliminacio, setLogEliminacio] = useState([]);
  const [fitxer, setFitxer] = useState('');
  const passWord = localStorage.getItem('PassWord');
  const passNom = localStorage.getItem('PassNom');
  const passTip = localStorage.getItem('PassTip');
  const passMail = localStorage.getItem('PassMail');
  const [genere, setGenere] = useState('');
    
  const c01 = localStorage.getItem('Proces010');
  const c02 = localStorage.getItem('Proces011');
  const c03 = localStorage.getItem('Proces012');
  const c04 = localStorage.getItem('Proces013');
  const c05 = localStorage.getItem('Proces014');
  const c06 = localStorage.getItem('Proces015');
  const c07 = localStorage.getItem('Proces016');
  const c08 = localStorage.getItem('Proces017');
  const c15 = localStorage.getItem('Proces115');
  //const c99 = localStorage.getItem('Proces099');
  const c00 = localStorage.getItem('Proces000');
  const primerP = localStorage.getItem('c00_ident');
  const [data, setData] = useState([]);
  const [primer, setPrimer]             = useState(null);
  const [siAlta, setSiAlta]             = useState(0);

  const [itemsPerPage, setItemsPerPage] = useState(50);
  const currentItems=obra.slice(0, itemsPerPage);
  const emptyRows = itemsPerPage - currentItems.length;
  const paddedItems = 
    [...currentItems, ...Array(emptyRows).fill({ ordre: '.', titol: ' ', centre: 'empty' })];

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
      setError(`Error accedint a ${refPath}`);
      return { fotos: [], videos: [], nvideo: '', carpeta: refPath.split('/').pop() };
    }
  };
 useEffect(() => { 
      if (c04 === 'D') {setGenere('Dona')}
      else             {setGenere('Home')}
 }, [c04]);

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
        const anyDocs = grups.some(grup => grup.fotos && grup.fotos.length > 0);
        setSiDocs(anyDocs);
      } catch (err) {
        console.error("Error llistant subcarpetes:", err);
        setError("Error carregant les carpetes");
      }
    };

    if (primerP === 'M') {
      localStorage.setItem('c00_ident', 'A');
    }

    const obtenirPrimer = async () => {
      try {
        const linksCollection = collection(db, 'SantviLog');
        const primerRegistre = query(linksCollection, limit(1));
        const querySnapshot = await getDocs(primerRegistre);
        if (!querySnapshot.empty) {
          const primerDoc = querySnapshot.docs[0];
          setPrimer(primerDoc.data().C00_ident);
        } else {
          setPrimer('99000');
        }
      } catch (err) {
        console.error("Error carregant primer log:", err);
        setPrimer('99000');
      }
    };

    obtenirPrimer();
    fetchAllMedia();
  }, []);

useEffect(() => {
  const fetchAllObres = async () => {
    console.log("Entrant a fetchAllObres", c00);
    try {
      const q = query(
        collection(db, "SantviObres"),
        where("O01_codi", "==", c00)
      );
      console.log("Query creada");
      const querySnapshot = await getDocs(q);
      console.log("Docs trobats:", querySnapshot.size);
      const obresx = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ordre: doc.data().O02_ordre || "",
        titol: doc.data().O03_Titol || "",
        desc: doc.data().O04_Desc || "",
        links: doc.data().O05_Links || "",
        centre: doc.data().O06_centre || ""
      }));
      console.log("Obres:", obresx);
      setObra(obresx);

      setSiObres(obresx.length > 0);
      const nouOrdre = querySnapshot.size + 1;
      setSiAlta(nouOrdre);

    } catch (err) {
      console.error("Error llegint SantviObres:", err);
      setError("Error carregant les obres");
    }
  };
  if (c00) {
    fetchAllObres();
  }

}, [c00]);

  useEffect(() => {
    if (primer !== null) {
      const ident = localStorage.getItem('c00_ident');
      if (ident === 'A') {
        localStorage.setItem('c00_ident', 'F');
        const csvCollection = collection(db, 'SantviLog');
        const batch = writeBatch(db);
        const newDocRef = doc(csvCollection, `SantviDoc_${primer}`);
        const data = new Date();
        const dataFormatejada = `${data.getHours()}:${data.getMinutes()} ${data.getDate()}/${data.getMonth() + 1}/${data.getFullYear()}`;
        batch.set(newDocRef, {
          C00_ident: primer,
          C01_mail: passMail,
          C02_usuari: passNom,
          C03_clase: passTip,
          C04_temporada: c01,
          C05_obra: c03,
          C06_inici: dataFormatejada,
          C07_final: '',
          C08_notes: c08
        });
        batch.commit();
      }
    }
  }, [primer]);
  
  const handleCellClick = (index) => {  
     
      setFilaSel(index);
      const numero = parseInt(obra[index]?.id.split('_')[1],10);   
      //console.log('id ...... '+ numero, index) ;
      localStorage.setItem('ProcesA99', numero); 
       
      localStorage.setItem('ProcesA02', obra[index]?.ordre || '');      
      localStorage.setItem('ProcesA03', obra[index]?.titol || '');
      localStorage.setItem('ProcesA04', obra[index]?.desc || '');
      localStorage.setItem('ProcesA05', obra[index]?.links || '');
      localStorage.setItem('ProcesA06', obra[index]?.centre || '');
      localStorage.setItem('Programa', '/Autor03b');              
      navigate('/Autor03b')
     
      }   
  function Sacabat() {
    localStorage.setItem('Programa', '/Autor02b');
    navigate('/Autor02b');
  }

  function Manten() {
    localStorage.setItem('Proces000', c00); 
    localStorage.setItem('Programa', '/AuMantenA');
    navigate('/AuMantenA');
  }

  function AltaD() {
   
    setFitxer('');
  }
 
async function BaixaC() {
  const storage = getStorage();
  const carpetaX = localStorage.getItem('Proces025');
  const c01 = localStorage.getItem('Proces010');
  const c02 = localStorage.getItem('Proces011');
  const basePath = `santviAutor/${c01}/${c02}/${carpetaX}/`;

  function afegirAlLog(miss) {
    setLogEliminacio(prev => [...prev, miss]);
  }

  if (!carpetaX) {
    alert('❌ Cap carpeta seleccionada.');
    return;
  }

  if (!window.confirm(`Estàs segur que vols eliminar la carpeta i tot el seu contingut?\n\n${basePath}`)) {
    return;
  }

  setMissatge('🗑️ Eliminant fitxers i subcarpetes...');
  setLogEliminacio([]);

  const carpetaRef = ref(storage, basePath);

  try {
    const result = await listAll(carpetaRef);

    const deletePromises = [];

    // Eliminar fitxers
    result.items.forEach((itemRef) => {
      const p = deleteObject(itemRef)
        .then(() => afegirAlLog(`✅ Eliminat: ${itemRef.fullPath}`))
        .catch((error) => afegirAlLog(`❌ Error eliminant: ${itemRef.fullPath} - ${error.message}`));
      deletePromises.push(p);
    });

    // Eliminar subcarpetes (recursivament si cal)
    result.prefixes.forEach((subfolderRef) => {
      const p = eliminaRecursivament(subfolderRef);
      deletePromises.push(p);
    });

    await Promise.all(deletePromises);

    setMissatge('✅ Eliminació completada!');
  } catch (error) {
    console.error("Error general en la baixa:", error);
    setMissatge(`❌ Error en eliminar carpeta: ${error.message}`);
  }
}

// Funció auxiliar per eliminar subcarpetes recursivament
async function eliminaRecursivament(folderRef) {
  const result = await listAll(folderRef);

  const deletePromises = [];

  result.items.forEach((itemRef) => {
    const p = deleteObject(itemRef)
      .then(() => setLogEliminacio(prev => [...prev, `✅ Eliminat: ${itemRef.fullPath}`]))
      .catch((error) => setLogEliminacio(prev => [...prev, `❌ Error eliminant: ${itemRef.fullPath} - ${error.message}`]));
    deletePromises.push(p);
  });

  result.prefixes.forEach((subfolderRef) => {
    const p = eliminaRecursivament(subfolderRef);
    deletePromises.push(p);
  });

  await Promise.all(deletePromises);
}

async function Baixa() {  
      if (window.confirm("Estàs segur que vols eliminar aquest registre?")) 
        {
          try {
             const docRef = doc(db,'SantviAutor',  'santviaut_'+c00);
             await deleteDoc(docRef);   
            alert('Registre eliminat correctament');
             localStorage.setItem('Programa', '/Autor02b');
             navigate('/Autor02b');
          } catch (error) {
            console.error('Error eliminant registre:', error);
            alert('Error eliminant el registre');
          }
        }
      };
    const fileInputRef = useRef(null);


  function Docums() {
    //***************** pendent ************* 
    //trobar el numero ultim A02
     const siAltaStr = String(siAlta).padStart(2, '0');
      localStorage.setItem('Proces000', c00); 
      localStorage.setItem('ProcesA02', siAltaStr);
      localStorage.setItem('ProcesA03',  '');
      localStorage.setItem('ProcesA04',  '');
      localStorage.setItem('ProcesA05',  '');
      localStorage.setItem('ProcesA06',  '');
      localStorage.setItem('ProcesA07',  '');
      localStorage.setItem('Programa', '/AuMantenO');
    navigate('/AuMantenO');

  }

  return (
    <div className="Pantalla03">
      <JMHeader />
      <Container className='mt-0'>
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
                        <Form>
                          <Form.Group className="d-flex align-items-center">                           
                            <Form.Label className="me-2" style={{ width: '450px' }}>
                              <div className='cap303P3'>
                                <div className='nom-text3xP3' data-label="Num. ordre :">
                                
                                  <span className='Separa-cams1P3'>{c00}</span>
                                </div>
                               
                                <div className='nom-text3xP3' data-label="Gènere :">
                                  <span className='Separa-cams1P3'>{genere}</span>
                                </div>
                                <div className='nom-text3xP3' data-label="Notes:">
                                  <span className='Separa-cams1P3'>{c05}</span>
                                </div>
                               <div className='nom-text3xP3' data-label="Dates:">
                                  <span className='Separa-cams1P3'>{c15}</span>
                               </div> 
                                         
                              </div>
                            </Form.Label>
                           
                     </Form.Group>  
               <Container className="mt-0">          
                 <Row className="justify-content-center">
                    <Col md={12}>  
                       <Card>
                         <Card.Header className="text-center fs-5 fw-bold bg-success-subtle">
                             Obres 
                          </Card.Header>
                     <Card.Body>
                     <div className="table-responsiveA2">
                      <table className="BtablaA2">
                        <thead>
                          <tr>                 
                             <th className="BTablaA2-temp">Ordre</th>
                             <th className="BTablaA2-nomx">Tìtol</th>
                            <th className="BTablaA2-temp">Fet al centre</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paddedItems 
                           .map((item, originalIndex) => ({ ...item, originalIndex })) 
                           .filter(item => item.titol && item.titol.trim() !== "")                             
                            .map((item) => (
                            <tr key={item.originalIndex}
                                onClick={() => handleCellClick(item.originalIndex)}
                                style={{
                                backgroundColor: filaSel === item.originalIndex ? 'yellow' : 'transparent',
                                cursor: 'pointer'
                                }}>       
                                <td className="BTablaA2-temp">{item.ordre}</td>
                                <td className="BTablaA2-nom">{item.titol}</td>
                                <td className="BTablaA2-temp">{item.centre}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                </Card.Body>            
              </Card>
             </Col>
           </Row>
          </Container>
           <div className="d-flex justify-content-center mt-1 gap-3">
                       <div>
                          <Button variant="warning" size="sm" 
                              className="mb-2" onClick={Sacabat}>
                          Enrere
                          </Button>
                    </div>
                    {passWord.charAt(11) === 'X'  && (
                    <>
                      <Button variant="primary" size="sm" className="mb-2" 
                                                    onClick={Manten}>
                                                     Modificar Autor
                      </Button>
                      <Button variant="primary" size="sm" className="mb-2" 
                                                    onClick={Docums}>
                                                     Alta obra
                      </Button>
                    </>
                    )}
                    {siDocs === false  && passWord.charAt(11) === 'X' && (
                      <Button variant="danger" size="sm" className="mb-2" 
                                               onClick={Baixa}>
                                                🗑️ Eliminar reg.
                      </Button>   
                    )}
                 
                    {baixa === true && (
                      <>
                      <div>
                        <Button variant="primary" size="sm" className="mb-2" 
                                                    onClick={BaixaC}>
                                                     Anula carpeta
                        </Button>
                      </div>
                      </>
                    )} 
          
             
                 </div>  
                  {missatge && (
                      <div className="alert alert-info mt-3 text-center">
                                    {missatge}
                      </div>
                  )}
                      
                </Form>
              </Card.Body>
            </Card>
          </Col>
         </Row>
         </Container>
    </div>
  );
}
