import './navbar.css'
import { Container, Section } from '../primitives/container';
import { NavLink } from 'react-router-dom';

export function Navbar({secciones = []}) {
  return (
    <Container>
        <Section>
            <ul className="lista">
                {
                    secciones.map((titulo, i)=>{
                        return (
                            <li key={i} className="lista__item">
                                <NavLink to={`/${titulo}`}>{titulo}</NavLink>
                            </li>
                        );
                    })
                }
            </ul>
        </Section>
    </Container>
  )
}
