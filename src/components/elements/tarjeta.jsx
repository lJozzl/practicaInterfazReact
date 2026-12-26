import { Container, Section } from "../primitives/container";
import viejo from "../../assets/viejo.jpg";
import "./tarjeta.css";

export function Tarjeta(){
    return (
      
            <Container className=" tarjeta " tipo="column" color="tomato" height="330px" width="200px">
                
                <Section className = "sec__titulo">
                    <h1 className = "mainTitle">Titulo</h1>
                </Section>
                <Section className = "sec__img" >
                    <img className="img" src={viejo} alt="Viejo Puto" />
                </Section>
                <Section className = "sec__datos">
                    <h3 className = "titulo___datos" title="">Nombre: </h3>
                    <label className = "dato">Jhonathan</label>
                    <h3 className = "titulo___datos">Apellido: </h3>
                    <label className = "dato">Macias</label>
                    <h3 className = "titulo___datos">Estado: </h3>
                    <label className = "dato">Viejo</label>
                </Section>
                
            </Container>

    );
}