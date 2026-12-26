import { Container, Section } from "../primitives/container";
import { Navbar } from "../elements/navbar"
import { Tarjeta } from "../elements/tarjeta";
import { Formulario, ComboBox, MutipleSelect, EspacioDeText } from "../elements/formulario";
import { Tabla } from "../elements/tabla";
import './vista1.css'

export function Vista1(){
    const sec = ["Inicio", "Galeria", "Monitoreo", "Musicas"];
    const camposForm = [{text: "Comida"},{text: "Nombre"}, {text: "Apellido"}, {number: "Carnet identidad"}]
    const combo = {
    bo: "Bolivia",
    ar: "Argentina",
    br: "Brasil",
    cl: "Chile"
    }

    const gender = ["Masculino", "Femenino"];

const api = [
    {
        id: 1,
        nombre: "Matias",
        apellido: "Quispe",
        ci: 76843,
        telefono: 1764
    },
    {
        id: 2,
        nombre: "Juan",
        apellido: "Fernandez",
        ci: 8574,
        telefono: 8652
    },
    {
        id: 3,
        nombre: "Maria",
        apellido: "Silo",
        ci: 6574,
        telefono: 4233
    }
]


    return (
        <Container tipo="column" color="tomato">
            <Section>
                <Navbar secciones={sec} />
            </Section>
            <Section>
                 <Container tipo = "row" color = "#636363">
                   <Section className = "seccion_t1">
                      <Tarjeta/>
                   </Section>

                   <Section className = "seccion_t1">
                      <Formulario campos = {camposForm}>
                        <ComboBox titulo="lalalala" comand={"Ingrese su pais"} comp={combo} ></ComboBox>
                        <MutipleSelect titulo = "titulo" comand = "Genero" comp={gender}></MutipleSelect>
                        <EspacioDeText titulo="Comentario" comand="Ingrese un comentario" ></EspacioDeText>
                      </Formulario>

                   </Section>
                 </Container>
                <Container>
                    <Section>
                        <Tabla titulo="Tabla lalala" api = {api} crud = {false}></Tabla>
                    </Section>    
                </Container>
            </Section>
        </Container>
    );
}
// {titulo="", rows= "4", cols = "40", comand =""}

                //     <Section className = "seccion_t1">
                //       <Formulario campos = {camposForm}/>
                //    </Section>