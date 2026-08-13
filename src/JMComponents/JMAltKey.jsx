// -------  Versió   per base de dades SANTVIFLIX -----------------
import React, { useEffect, useState } from 'react';
import { Form, Button, Container, Row, Col, Card} from "react-bootstrap";
import "./Global.css";
import { ref as refCar, listAll, getDownloadURL, uploadBytesResumable } from 'firebase/storage'; 
import 'react-lazy-load-image-component/src/effects/blur.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {storageCar, db } from '../firebaseLoc'; 
import { LazyLoadImage } from 'react-lazy-load-image-component';
import JMHeader from "./JMHeader_oldx";
import { doc, updateDoc, 
          getDoc, setDoc,
          getDocs, collection, 
          query, orderBy, 
          limit  } from 'firebase/firestore'; 
import { deleteObject } from 'firebase/storage'; 
import { useNavigate } from 'react-router-dom';
import { CgNotes } from 'react-icons/cg';

export default function JMAltaKey() {
  const navigate=useNavigate();
  const [data, setData] = useState([]);   
  const [file, setFile] = useState(null);
  const [media, setMedia] = useState({grup1: {fotos: []}});
  const [urlw, setUrlw] = useState('');  
  const [alta, setAlta] = useState(0);
  const [modificacio, setModificacio] = useState(0); 
  const [xclase, setXclase] = useState('');
  const [mcodi, setMcodi] = useState('');
  const [xcodi, setXcodi] = useState('');
  const [xmail, setXmail] = useState('');  
  const [xnotes, setXnotes] = useState('');  
  const [xpassword, setXpassword] = useState('');
  const [xroba, setXroba] = useState('No');  
  const [xmobiliari, setXmobiliari] = useState('No');  
  const [xtecnics, setXtecnics] = useState('No');  
  const [xtaller, setXtaller] = useState('No');
  const [xadmin, setXadmin] = useState('No');  
  const [xusu, setXusu] = useState('No');
  const [xcontra, setXcontra] = useState('');  
  const [ccontra, setCcontra] = useState('');   



  const [emailError, setEmailError] = useState("");
  const [elements, setElements] = useState([]);
 
  useEffect(() => {
     const fetchData = async () => {
       const linksCollection = collection(db, 'SantviHistK');
       try {
         const querySnapshot = await getDocs(linksCollection);
         const linksData = querySnapshot.docs.map(doc => ({
           codi: doc.data().codi,
           clase: doc.data().clase,
           mail: doc.data().mail,
           notes: doc.data().notes,
           nivell: doc.data().nivell,
           password: doc.data().password,
           contra: doc.data().contra,
           ...doc.data(),
         }));
         setData(linksData);
       } catch (error) {
         console.error('Error llegint santviHistK: ', error);
       }
     };
     fetchData();
     
  }, [modificacio, alta]);

  useEffect(() => {
      const fetchAllMediaI = async () => {
        try {
          const colRef = collection(db, 'SantviHistK');
          const q = query(colRef, orderBy("codi", 'desc'), limit(1));
          const querySnapshot = await getDocs(q);
    
          let lastC00 = 0;
          querySnapshot.forEach((doc) => {
            lastC00 = doc.data().codi;
          });
    
          // Incrementar l'últim valor de c00 i actualitzar l'estat
          setMcodi(lastC00 + 1);
          console.log('num. posible alta - '+ (lastC00 + 1))    
        } catch (error) {
          console.error('Error en obtenir l\'últim c00:', error);
        }
      };    
      fetchAllMediaI(); 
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
  const validateEmail = (valor) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(valor);
  };
  const checkIfEmailExists = (xmail) => {
    return data.some(item => item.mail === xmail);
  };

  const handleSubmit = (event) => {
    setModificacio(0);
    setAlta(0);
    event.preventDefault();
    console.log('Entrat e-mail - ' + xmail);
    
    if (validateEmail(xmail)) {
      const userExists = checkIfEmailExists(xmail);
      
      if (userExists) {
        const userData = data.find(item => item.mail === xmail);
        if (userData) {
          const user = {
            xmail: userData.mail,
            xcodi: userData.codi,
            xnotes: userData.notes, 
            xclase: userData.clase,
            xpassword: userData.password,
            xcontra: userData.contra
          };
          console.log('Usuari trobat - ' + user.xmail + ' - ' + 
                      user.xnotes + '  - ' + user.xclase);

          setXcontra(user.xcontra);
          setCcontra(user.xcontra);
          setXmail(user.xmail);
          setXcodi(user.xcodi);
          setXclase(user.xclase);
          setXnotes(user.xnotes);
          setXpassword(user.xpassword.padEnd(15,0).substring(0,15));
          console.log('contrasenya - '+ user.xcontra)
          if (user.xpassword.charAt(0) === 'X') {setXroba('Si')};
          if (user.xpassword.charAt(1) === 'X') {setXmobiliari('Si')};
          if (user.xpassword.charAt(2) === 'X') {setXtecnics('Si')};
          if (user.xpassword.charAt(3) === 'X') {setXtaller('Si')};
          if (user.xpassword.charAt(11) === 'X') {setXadmin('Si')};
          if (user.xpassword.charAt(12) === 'X') {setXusu('Si')};
          setModificacio(1);
      
        }
      } else {        
          setXcodi(mcodi);
          inicialitzar(); 
          setAlta(1);
        //setEmailError('E-mail desconegut');
      }
    } else {
      setEmailError('El correu no és vàlid');
    }
  };
  
   
  const inicialitzar = () => { 
    setXclase('');
    setXnotes('');
    setXpassword('000000000000000');
    setXroba('No');
    setXmobiliari('No');
    setXtecnics('No');
    setXtaller('No');
    setXadmin('No');
    setXusu('No');
    //setXcodi('');
    //setXclase('');
    //setXnotes('');
    //setXmail('');  
    
   };
  const canviContra = (e) => {
     const checked = e.target.checked;
     if (checked) {
         setXcontra("");    
     } else {
         setXcontra(ccontra);
     }
  };
  const canviClase = (event) => {
    setXclase(event.target.value); 
  }; 
    
  const canviNotes = (event) => {
    setXnotes(event.target.value); 
  };
  const canviAdmin = (event) => {
    setXadmin(event.target.value);   
    setXpassword((prevPassword) => {
      let camp = '1'; 
      let camp2 = prevPassword.charAt(11);       
      if (event.target.value === 'Si') {
        camp = 'X';
        camp2 = 'X';
      }   
      return prevPassword.substring(0,11) + camp + prevPassword.substring(12,12) + camp2 + prevPassword.substring(13);
    });  
  };
  const modiDoc = async () => {
    const docRef = doc(db, 'SantviHistK', 'santviHK_'+ xcodi);  
        try {
          await updateDoc(docRef, {
            codi : xcodi,
            clase: xclase,
            notes: xnotes,
            password: xpassword,
            contra: xcontra           
          });         
          if (xpassword.charAt(0) === 'X') {setXroba('Si')};
          if (xpassword.charAt(1) === 'X') {setXmobiliari('Si')};
          if (xpassword.charAt(2) === 'X') {setXtecnics('Si')};
          if (xpassword.charAt(3) === 'X') {setXtaller('Si')};
          if (xpassword.charAt(11) === 'X') {setXadmin('Si')};
          if (xpassword.charAt(12) === 'X') {setXusu('Si')};
         
          setModificacio(0);
          console.log('actualització  correcta.');
        } catch (error) {
          console.error('Error en actualització: ', error);
        }   
  };
  const altaDoc = async () => {
    const docRef = doc(db, 'SantviHistK', 'santviHK_' + xcodi);
    try {
    // Verificar si el document ja existeix
    const docSnapshot = await getDoc(docRef);
    if (docSnapshot.exists()) {
      console.error('El document ja existeix.');
      return;
    }
    console.log('com queda la password (ALTA) - '+ xpassword.padEnd(15,0).substring(0,15))
    await setDoc(docRef, {
      clase:    xclase,
      codi:     xcodi,  
      mail:     xmail,               
      notes:    xnotes, 
      password: xpassword.padEnd(15,0).substring(0,15)     
    });
    setAlta(0);
    console.log('Document creat correctament.' + localStorage.getItem('M_ident2'));
    } catch (error) {
    console.error('Error en crear el document:', error);
    }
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
                <span className="brand-title2">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                Gestió de Permisos
                </span>
    </div>
     <Container className="mt-4">
       <Row className="justify-content-center">
         <Col md={6}>
           <Card>
             <Card.Body classname='p-1'>

               <Form onSubmit={handleSubmit}>
                  <Form.Group controlId="formBasicEmail">
                    <Form.Label>Correu electrònic</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Introdueix e-mail "
                      value={xmail}                    
                      onChange={(event) => {
                        setXmail(event.target.value);
                        setEmailError(''); 
                      }}                   
                      required
                    />
                   {emailError && 
                      <div 
                        className="text-danger">{emailError}
                      </div>
                   }
                  </Form.Group>  
                </Form>
                <div className="P03-cap2AK ">
                 <div className="P03-lin1AK">
                 <div className="contenidor-flexAK">
                      <div className="nom-text-radiosAK">Codi :</div>                      
                         <textarea
                          className="Icustom-textareaAK"
                          value={xcodi}
                          rows="1"
                         />
                        <br />                    
                      </div>
                    </div>
                  <div className="contenidor-flexAK">
                    <div className="nom-text-radiosAK">Clase :</div>                 
                         <textarea
                          className="Icustom-textareaAK"
                          value={xclase}
                          onChange={canviClase}                         
                          rows="1"
                         />
                      <br />
                    </div>
                    <div className="contenidor-flexAK">
                      <div className="nom-text-radiosAK">Nom :</div>                   
                         <textarea
                           className="Icustom-textareaAK"
                           value={xnotes}
                           onChange={canviNotes}
                           rows="1"
                         />
                        <br />
                   </div>
                   
                <div className="P03-cap2AK">
                 <div className="P03-lin1AK">
                    <div className="contenidor-flex-radiosAK">
                      <div className="nom-text-radiosAK">Administrador </div>     
                      <div className="Icustom-radiosAK">
                         <label>
                           <input
                              type="radio"                              
                              value="Si"
                              checked={xadmin === "Si"}
                              onChange={canviAdmin}
                           />
                              Sí
                         </label>
                         <label>
                            <input
                              type="radio"                             
                              value='No'
                              checked={xadmin === "No"}
                              onChange={canviAdmin}
                            />
                               No
                         </label>
                      </div>
                    </div>
                 
                  <div className="contenidor-flex-radiosAK">
                      <div className="nom-text-radiosAK">Inic. Contrasenya </div>     
                      <div className="Icustom-radiosAK">
                         <label>
                           <input
                               type="checkbox"                          
                              checked={xcontra === ""}
                              onChange={canviContra}
                           />                          
                         </label>
                         </div>
                    </div>
                   </div>   
                 </div>
                 </div>           
               <div className="d-flex gap-2 menys-espaiAK">
                 <Button className="mt-3 custom-logout-btn small-buttonAK" 
                     variant="light"
                     type='button'                                    
                     onClick={Sacabat}>
                     <i className="fas fa-sign-out-alt">
                     </i>  
                         Enrere
                 </Button> 
        
                 {alta === 1 && (
                  <Button className="mt-3 custom-logout-btn small-buttonAK" 
                         variant="light"
                         type='button'                                    
                         onClick={altaDoc}>
                         <i className="fas fa-sign-out-alt">
                         </i>  
                             Confirma Alta
                  </Button> 
                 )}
                 {modificacio === 1 && (
                  <Button className="mt-3 custom-logout-btn small-buttonAK" 
                         variant="light"
                         type='button'                                    
                         onClick={modiDoc}>
                         <i className="fas fa-sign-out-alt">
                         </i>  
                             Confirma Modificacions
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
   