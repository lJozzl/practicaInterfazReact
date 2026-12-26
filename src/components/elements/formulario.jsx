import "./formulario.css";
import { useId } from "react";

export function Formulario({ campos = [], children }) {
  return (
    <form className="form">
      <h1 className="tituloPrincipal">Formulario</h1>
      {campos.map((campo, indiceCampo) =>
        Object.entries(campo).map(([tipo, nombre], indiceEntrada) => {
          const id = `campo-${indiceCampo}-${indiceEntrada}`;
          return (
            <div
              className="form__grupo"
              key={`${indiceCampo}-${indiceEntrada}-${tipo}`}
            >
              <label className="form__titulo" htmlFor={id}>
                {nombre}
              </label>
              <input
                id={id}
                className="form__input"
                type={tipo}
                name={nombre}
              />
            </div>
          );
        }),
      )}
      {children}
      <button className="submitButton" type="submit">
        Submit
      </button>
    </form>
  );
}

export function ComboBox({ titulo = "", comand, comp = {} }) {
  const id = useId();
  return (
    <div className="combo__grupo">
      <label className="combo__titulo form__titulo" htmlFor={id}>
        {titulo}
      </label>
      <select
        className="combo__select"
        id={id}
        name={titulo}
        required
        defaultValue=""
      >
        <option value="" disabled>
          {comand}
        </option>
        {Object.entries(comp).map(([clave, valor]) => (
          <option key={clave} value={clave}>
            {valor}
          </option>
        ))}
      </select>
    </div>
  );
}

export function MutipleSelect({
  titulo = "",
  comand = "",
  comp = [],
  name = "opciones",
}) {
  const idBase = useId();

  return (
    <>
      <fieldset className="multiple__grupo">
        <label className="comand">{comand}</label>
        {comp.map((valor, indice) => {
          const opcion = Array.isArray(valor) ? valor[0] : valor;
          const id = `${idBase}-${indice}`;
          return (
            <div className="multiple__opcion" key={`${opcion}-${indice}`}>
              <input
                className="multiple__input"
                type="radio"
                id={id}
                name={name}
                value={opcion}
              />
              <label className="multiple__label" htmlFor={id}>
                {opcion}
              </label>
            </div>
          );
        })}
      </fieldset>
    </>
  );
}
export function EspacioDeText({titulo="", rows= "4", cols = "40", comand =""}) {
  const id = useId();

  return (
    <div className="textarea__grupo">
      <label htmlFor={id} className="textarea__titulo form__titulo">{titulo}</label>
      <textarea
        className="textarea"
        id={id}
        name="mensaje"
        rows={rows}
        cols={cols}
        placeholder={comand}
      ></textarea>
    </div>
  );
}
