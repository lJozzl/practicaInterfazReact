
 
export function Container({
    tipo = 'row',
    color = 'gray',
    align = '',
    justify = '',
    className = '',
    width = '',
    height = '',
    children
}) {
    const estilos = {
        display: 'flex',
        flexDirection: tipo,
        backgroundColor: color,
        alignItems: align || undefined,
        justifyContent: justify || undefined,
        width: width,
        height: height
    };

    return (
        <div className={className} style={estilos}>
            {children}
        </div>
    );
}

export function Section({className = "",children}){
    return(     
        <section className={`section ${className}`.trim()}>
            {children}
        </section>
    );
}

export function Item ({as, children}){
    
}