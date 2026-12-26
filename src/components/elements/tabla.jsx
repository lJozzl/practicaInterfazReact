import "./tablaE1.css";

export function Tabla({ titulo = "", api = [], crud = false }) {
  const columnas = api.length > 0 ? Object.keys(api[0]) : [];
  const mostrarCrud =
    crud === true ||
    (typeof crud === "string" && crud.toLowerCase() === "true");

  return (
    <table className="tabla">
      <caption className="tabla__caption">{titulo}</caption>
      <thead className="tabla__head">
        <tr className="tabla__row">
          {columnas.map((clave) => (
            <th className="tabla__th" scope="col" key={clave}>
              {clave}
            </th>
          ))}
          {mostrarCrud && (
            <th className="tabla__th tabla__actions" scope="col">
              Edit/Update
            </th>
          )}
        </tr>
      </thead>
      <tbody className="tabla__body">
        {api.map((fila, filaIndex) => (
          <tr className="tabla__row" key={filaIndex}>
            {Object.entries(fila).map(([clave, valor]) => (
              <td className="tabla__td" key={clave}>
                {valor}
              </td>
            ))}
            {mostrarCrud && (
              <td className="tabla__td tabla__actions">
                <button className="tabla__action" type="button">Editar</button>
                <button className="tabla__action" type="button">Eliminar</button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
      <tfoot className="tabla__foot">
        <tr className="tabla__row">
          <td
            className="tabla__td tabla__total"
            colSpan={
              crud
                ? Math.max(columnas.length, 1)
                : Math.max(columnas.length - 1, 1)
            }
          >
            Total de unidades
          </td>
          <td className="tabla__td tabla__total-count">11</td>
        </tr>
      </tfoot>
    </table>
  );
}
