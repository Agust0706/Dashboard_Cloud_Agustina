const baseDeDatosCloud = [
    { nombre: "Amazon EC2", tipo: "IaaS", estado: "Activo", costo: 35.00 },
    { nombre: "Google Drive Enterprise", tipo: "SaaS", estado: "Activo", costo: 12.50 },
    { nombre: "Heroku App Server", tipo: "PaaS", estado: "Inactivo", costo: 0.00 },
    { nombre: "Azure Virtual Machines", tipo: "IaaS", estado: "Activo", costo: 40.00 }
];

const cargarServicios = () => {
    const contenedorServicios = document.getElementById("contenedor-servicios");
    contenedorServicios.innerHTML = "";

    baseDeDatosCloud.forEach(servicio=> {
        if (servicio.estado == "Activo") {
            estadoo="activo";
        } else {
            estadoo="inactivo";
        }

        const tarjetas=`
         <div class="card">
        <h3>${servicio.nombre}</h3>
        <p>Tipo: ${servicio.tipo}</p>
        <p>Estado: <span class="${estadoo}">${servicio.estado}</span></p>
        <p>Costo: ${servicio.costo.toFixed(2)}</p>
        </div>
        `;
       
        contenedorServicios.innerHTML += tarjetas;
    })
}
