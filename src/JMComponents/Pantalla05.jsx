import React, { useState, useRef } from 'react';
import ReactPlayer from 'react-player';
import './Global.css';
import JMHeader from "./JMHeader";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import Benrera from '../JMGlobal/Benrera';

function Pantalla05() {
  const navigate = useNavigate();

  const [passNom, setPassNom] = useState(localStorage.getItem('PassNom'));
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef(null);

  let c01 = localStorage.getItem('Proces010');
  let c03 = localStorage.getItem('Proces012');
  let c99 = localStorage.getItem('Proces026');
  let c98 = localStorage.getItem('Proces027');

  function Sacabat() {
    localStorage.setItem('Programa', '/Pantalla03');
    navigate('/Pantalla03');
  }

  Benrera(Sacabat);

  // Detectem si és un vídeo Bunny
  const esBunny = c99?.includes('iframe.mediadelivery.net');

  // Detectem si és Vimeo
  const esVimeo = c99?.includes('vimeo.com');

  return (
    <>
      <JMHeader />

      <div className="center-contentP5">

        <Container className="mt-5">

          <Row className="justify-content-center">
            <Col md={6}>

              <Card>

                <Card.Header className="text-center fs-5 fw-bold">

                  {c01} - {c03}

                  <br />

                  {c98}

                  <div className="d-flex justify-content-center mt-1">

                    <Button
                      className="mt-1 custom-logout-btn small-buttonP5"
                      variant="light"
                      onClick={Sacabat}
                    >
                      <i className="fas fa-sign-out-alt"></i>
                      &nbsp; Enrere
                    </Button>

                  </div>

                </Card.Header>

              </Card>

            </Col>
          </Row>


          <div className="Vvideo-containerP5">

            {/* VÍDEO BUNNY */}
            {esBunny && (
              <iframe
                src={c99}
                width="70%"
                height="70%"
                frameBorder="0"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                title="Video Bunny"
              />
            )}


            {/* VÍDEO VIMEO */}
            {esVimeo && (
              <ReactPlayer
                ref={playerRef}
                url={c99}
                playing={playing}
                controls={true}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                className="Vreact-playerP5"
                width="70%"
                height="70%"
              />
            )}

          </div>

        </Container>

      </div>
    </>
  );
}

export default Pantalla05;
