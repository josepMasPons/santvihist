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
export default function Autor03b() {
  
  const [media, setMedia] = useState([]);
  const [obra, setObra] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [progresPercent, setProgresPercent] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
   
  const [modDocs, setModDocs] = useState(false);
  const [malta, setMalta] = useState(false);
  const [baixa, setBaixa] = useState(false);
  const [missatge, setMissatge] = useState('');
  const [logEliminacio, setLogEliminacio] = useState([]);
  const [fitxer, setFitxer] = useState('');
  const passWord = localStorage.getItem('PassWord');
     
 
  const c02 = localStorage.getItem('Proces011');
  const c03 = localStorage.getItem('Proces012');
  const a02 = localStorage.getItem('ProcesA02');
  const a03 = localStorage.getItem('ProcesA03');
  const a04 = localStorage.getItem('ProcesA04');
  const a05 = localStorage.getItem('ProcesA05');
  const a06 = localStorage.getItem('ProcesA06');
 
  const c00 = localStorage.getItem('Proces000');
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
        } catch (err) {
        console.error("Error llistant subcarpetes:", err);
        setError("Error carregant les carpetes");
      }
    };
    fetchAllMedia();
  }, []);
  function VeureFotos(index) {
    if(modDocs === false) {
      localStorage.setItem('Proces025', media[index].carpeta);
      localStorage.setItem('Programa', '/Pantalla04');
      navigate('/Pantalla04');
      return;
    }
    localStorage.setItem('Proces025', media[index].carpeta);
    setBaixa(true);
  }

  function Sacabat() {
    localStorage.setItem('Programa', '/Autor03');
    navigate('/Autor03');
  }

  function Manten() {
    localStorage.setItem('Proces000', c00); 
    localStorage.setItem('ProcesA02', a02); 
    localStorage.setItem('Programa', '/AuMantenO');
    navigate('/AuMantenO');
  }

  function AltaD() {
    setMalta(true);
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
      if (window.confirm("Estàs segur que vols eliminar aquesta obra?")) 
        {
          try {
            const docRef = doc(db,'SantviObres',  'santviobr_'+c00+'_0'+a02);
            console.log('docref....', 'SantviObres',  'santviobr_'+c00+'_0'+a02);
            await deleteDoc(docRef);   
            alert('Registre eliminat correctament');
            localStorage.setItem('Programa', '/Autor03');
            navigate('/Autor03');
          } catch (error) {
            console.error('Error eliminant registre:', error);
            alert('Error eliminant el registre');
          }
        }
      };
    const fileInputRef = useRef(null);

async function uploadFiles() {
  const storage = getStorage();
  const fileInput = fileInputRef.current;
  if (!fileInput || fileInput.files.length === 0) {
    alert('No has seleccionat cap carpeta ni arxiu');
    return;
  }
  //console.log('pasat punt 1');
  const files = Array.from(fileInput.files);
  const total = files.length;
  let pujat = 0;
 
  setIsUploading(true);   
  setProgresPercent(0);   
  //  console.log('pasat punt 2');
  for (const file of files) {
    let fileToUpload = file;

    // ✅ Si és una imatge JPG/JPEG, comprimim abans de pujar
   //!!! si es modifiquen els paràmetres fer-ho tambè a JMAltaReg.jsx
    if (file.type === 'image/jpeg' || file.type === 'image/jpg') {
      try {
        const options = {
        maxSizeMB: 2,                 // en lloc de 1 MB podrien ser 2 MB
        maxWidthOrHeight: 1920,       // permet una resolució més gran
        initialQuality: 0.8,          // comença al 80% de qualitat
        useWebWorker: true

        //const options =  { primer
        //  maxSizeMB: 1,               límit màxim: 1 MB
        //  maxWidthOrHeight: 1024,     màxim de 1024px d'amplada/alçada
         
        };
        const compressedFile = await imageCompression(file, options);
        console.log(`🗜️ Comprimida: ${file.name} de ${Math.round(file.size/1024)}KB 
                                a ${Math.round(compressedFile.size/1024)}KB`);
        fileToUpload = compressedFile;
      } catch (err) {
        console.error(`❌ Error en comprimir la imatge ${file.name}:`, err);
        // Continua amb el fitxer original si falla la compressió
      }
    }
    
    //const filePath = `santviAutor/${c00}/autor/${file.webkitRelativePath || file.name}`;
    const filePath = `santviAutor/${c00}/${c02}/${file.webkitRelativePath || file.name}`;
    const storageRef = ref(storage, filePath);

    try {
      const snapshot = await uploadBytes(storageRef, fileToUpload);
      pujat++;
      
      const percent = Math.round((pujat / total) * 100);
      setProgresPercent(percent);

      //console.log(`✅ Pujat (${pujat}/${total} - ${percent}%): 
      //                       ${snapshot.metadata.name}`);
      setProgresPercent(percent);
      if (pujat === total) {
        setIsUploading(false);
        setProgresPercent(100);
        localStorage.setItem('Proces000', c00);
        localStorage.setItem('Programa', '/JMManten');
        alert("✅ Fi de la pujada!");
        navigate('/JMManten');
      }
    } catch (error) {
      console.error(`❌ Error al pujar el fitxer ${file.name}:`, error);
    }
  }
 }
  const handleFileChange = (e) => {
        const fileList = e.target.files;
        if (fileList.length > 0) {
          setFitxer(fileList);
        }
      }; 
  function Docums() {
    setModDocs(true);
  }

  return (
    <div className="Pantalla03">
      <JMHeader />
      <Container className='mt-5'>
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
                            {modDocs ===  false && (
                            <Form.Label className="mt-0" style={{ width: '450px' }}>
                              <div className='cap303A3'>
                                <div className='nom-text3xA3 bg-success-subtle'>                                
                                  <span  className="text-center fs-5 fw-bold">{a03}</span>
                                </div> 
                                 <div className='nom-text3xA3' data-label="Notes :">                                
                                  <span className='Separa-cams1P3'>{a04}</span>
                                </div> 
                                 <div className='nom-text3xA3' data-label="links :"> 
                                  <a href={a05} target="_blank" rel="noopener noreferrer">
                                          {a05}</a>                                  
                                </div> 
                                 <div className='nom-text3xA3' data-label="Fet a centre :">                                
                                  <span className='Separa-cams1P3'>{a06}</span>
                                </div>                          
                              </div>
                            </Form.Label>
                            )}
                          </Form.Group>  
   
                     <div className="d-flex justify-content-center mt-1 gap-3">
                       <div>
                          <Button variant="warning" size="sm" 
                              className="mb-2" onClick={Sacabat}>
                          Enrere
                          </Button>
                    </div>
                    {passWord.charAt(11) === 'X' && modDocs === false && (
                    <>
                      <Button variant="primary" size="sm" className="mb-2" 
                                                    onClick={Manten}>
                                                     Modif. reg.
                      </Button>
                    
                    </>
                    )}
                    {passWord.charAt(11) === 'X' && (
                      <Button variant="danger" size="sm" className="mb-2" 
                                               onClick={Baixa}>
                                                🗑️ Eliminar reg.
                      </Button>   
                    )}
                    {modDocs === true && malta === false && (
                      <>
                      <div>
                        <Button variant="primary" size="sm" className="mb-2" 
                                                    onClick={AltaD}>
                                                     Alta carpeta Docs.
                        </Button>
            </div>
           </>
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
          
                    {malta === true && (
                      <>
                      <div> 
                       <Form.Group controlId="formFileMultiple" className="mb-3">
                           <Form.Control
                            type="file"
                            ref={fileInputRef}
                            multiple
                            webkitdirectory="true"
                            directory=""
                            onChange={handleFileChange}
                            style={{ border: '1px solid #ced4da', padding: '8px' }}
                            />
                       </Form.Group>
                       <div className="d-flex justify-content-end">
                          { fitxer !== '' && (
                          <Button
                              variant="primary"
                              onClick={uploadFiles}
                              className="mt-2"
                              style={{ padding: '6px 20px', fontWeight: 'bold' }}
                            >
                              📁 Pujar Arxius
                          </Button>
                       
                          )}
                       </div>
                          {isUploading && (
                           <div style={{ marginTop: '1rem' }}>
                              <label>Pujant arxius.(Esperi).. {progresPercent}%</label>
                              <progress value={progresPercent} max="100" style={{ width: '100%' }} />
                            </div>
                            )}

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
