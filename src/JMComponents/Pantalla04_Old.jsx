import React, { useState, useEffect } from 'react';
import { ref as refCar, listAll, getDownloadURL } from 'firebase/storage';
import { Navbar, Container, Nav, Row, Col, Card, Form, Button } from "react-bootstrap";
import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { storageCar } from '../firebaseLoc';
import fotoPdf from './logopdf.png';
import { useNavigate } from "react-router-dom";
import JMHeader from "./JMHeader";
import "./Global.css";

const pdfPlaceholder = fotoPdf;

function Pantalla04({ canviarPantalla }) {
  const navigate = useNavigate();
  const [passNom, setPassNom] = useState(localStorage.getItem('PassNom'));
  const [showPantalla01, setShowPantalla01] = useState(1);
  const [elements, setElements] = useState([]);
  const [index, setIndex] = useState(0);
  const [pCompleta, setpCompleta] = useState(false);
  const [urlw, setUrlw] = useState('');
  const [temps, setTemps] = useState(10000); // Ajusta l'interval de transició a 10 segons

  const togglePantallaCompleta = () => {
    setpCompleta(!pCompleta);
  };

  const getLocalStorageItem = (key) => localStorage.getItem(key);

  let c01 = getLocalStorageItem('Proces010');
  let c02 = getLocalStorageItem('Proces011');
  let c03 = getLocalStorageItem('Proces012');
  const c99 = getLocalStorageItem('Proces025');

  // useEffect per anular el botó "enrere" mòbil *********************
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
  // useEffect per anular el botó "enrere" mòbil *********************

  useEffect(() => {
    const fetchElements = async () => {
      try {
        const storageRef = refCar(storageCar, 'santviHist/' + c01 + '/' + c02 + '/' + c99);
        const resultat = await listAll(storageRef);
        const elements = await Promise.all(resultat.items.map(async (itemRef) => {
          const url = await getDownloadURL(itemRef);
          const ext = itemRef.name.split('.').pop().toLowerCase();
          return { name: itemRef.name, url: url, type: ext };
        }));

        setElements(elements);
      } catch (error) {
        console.error('Error:', error);
      }
    };
    fetchElements();
  }, [c01, c02]);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
    setUrlw(elements[selectedIndex].url);
  };

  const handleThumbnailClick = (selectedIndex) => {
    handleSelect(selectedIndex);
    setShowPantalla01(2);
  };

  const handleThumbnailClickPdf = (selectedIndex) => {
    handleSelect(selectedIndex);
    localStorage.setItem('Programa', '/Pantalla06');
    navigate('/Pantalla06');
  };

  const quadricula = () => {
    if (showPantalla01 === 2) {
      setShowPantalla01(1);
    } else {
      localStorage.setItem('Programa', '/Pantalla03');
      navigate('/Pantalla03');
    }
  };

  return (
    <>
      <JMHeader />
      <div>
        <div className="M4TextP4">{c01} / {c03}
          <div className="d-flex justify-content-center mt-1">
            <Button className="mt-1 custom-logout-btn small-buttonP4"
              variant="light"
              onClick={quadricula}>
              <i className="fas fa-sign-out-alt"></i>  Enrere
            </Button>
          </div>
        </div>
        <br />
        <div className="M4P4">
          {showPantalla01 === 1 && (
            <div className="M4thumbnail-containerP4">
              {elements.map((element, idx) => (
                <LazyLoadImage
                  key={idx}
                  src={element.type === 'pdf' ? pdfPlaceholder : element.url}
                  className="M4thumbnail-imageP4"
                  onClick={element.type === 'pdf' ?
                    () => handleThumbnailClickPdf(idx)
                    : () => handleThumbnailClick(idx)}
                  alt={`Miniatura ${idx}`}
                  effect="blur"
                />
              ))}
            </div>
          )}
          {showPantalla01 === 2 && (
            <div>
              {elements.length > 0 ? (
                <div>
                  {pCompleta ? (
                    <div>
                      {elements[index].type === 'pdf' ? (
                        <img
                          src={pdfPlaceholder}
                          className="imatge-a-pantalla-completaP4"
                          onClick={togglePantallaCompleta}
                        />
                      ) : (
                        <img
                          src={urlw}
                          className="imatge-a-pantalla-completaP4"
                          onClick={togglePantallaCompleta}
                        />
                      )}
                    </div>
                  ) : (
                    <Carousel
                      activeIndex={index}
                      interval={temps}
                      onSelect={handleSelect}
                      controls={true}
                      indicators={false}
                      fade={true}
                      nextIcon={<span aria-hidden="true" />}
                      prevIcon={<span aria-hidden="true" />}
                    >
                      {elements.map((element, idx) => (
                        <Carousel.Item key={idx}>
                          {element.type === 'pdf' ? (
                            <LazyLoadImage
                              src={pdfPlaceholder}
                              className="carrousel-imatgeP4"
                              alt={`Imatge ${idx}`}
                              effect="blur"
                            />
                          ) : (
                            <LazyLoadImage
                              src={element.url}
                              className="carrousel-imatgeP4"
                              onClick={togglePantallaCompleta}
                              alt={`Imatge ${idx}`}
                              effect="blur"
                            />
                          )}
                          <h3>{idx + 1}</h3>
                        </Carousel.Item>
                      ))}
                    </Carousel>
                  )}
                </div>
              ) : (
                <p>Carregant...</p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Pantalla04;

