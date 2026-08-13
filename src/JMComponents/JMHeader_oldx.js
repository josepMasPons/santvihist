import { Container, Navbar, Nav } from "react-bootstrap";
import logoSV from "../../src/SantviflixIcono.ico";
import { Link, useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import "./Global.css";

function JMHeader() {
  const [usuari, setUsuari] = useState(localStorage.getItem("PassMail") || "");
  const [nom, setNom] = useState(localStorage.getItem("PassNom") || "");
  const [nivell, setNivell] = useState(Number(localStorage.getItem("PassNiv")) || 0);
  const [programa, setPrograma] = useState(localStorage.getItem('Programa'));
  useEffect(() => {
    setUsuari(localStorage.getItem("PassMail"));
    setNom(localStorage.getItem("PassNom"));
    setNivell(Number(localStorage.getItem("PassNiv")));
    setPrograma(localStorage.getItem('Programa'));
  }, []);

  return (
    <>
    {/*  inici HeADER  ------------------  */}
    <div className="main-contentHE">
      <Navbar className="SVNavbarHE shadow mb-0" 
      variant="light" fixed="top" expand="lg">
        <Container className="px-4 d-flex justify-content-between align-items-center">
          
          {/* 🔹 Zona esquerra: Logo + Títol + Subtítol */}
          <Navbar.Brand className="d-flex align-items-center">
            <img alt="" src={logoSV} width="50" height="50" className="d-inline-block align-top me-2" />
            
            {/* 🔹 Text en dues línies */}
            <div className="d-flex flex-column">
              <span className="brand-titleHE">Teatre Sant Vicenç</span>
              <div className="d-flex gap-2">
                <span className="brand-title3HE">( SantviHist )</span>
                {nom && <span className="brand-title3HE">Soci: {nom}</span>}
              </div>
            </div>
          </Navbar.Brand>
          {/* 🔹 Menú de navegació */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav className="d-flex gap-3 align-items-center">
              <Nav.Link href="/JMCopyRight" className="border px-3 py-1 rounded small-textHE">
                CopyRight
              </Nav.Link>
              <Nav.Link href="/JMTermsConditions" className="border px-3 py-1 rounded small-textHE">
                Termes i condicions
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
          
        </Container>
      </Navbar>
    </div>
   
     {/*  FINAL HeADER  ------------------  */}
    </>
  );
}

export default JMHeader;
