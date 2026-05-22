import {

    initializeApp

} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

    getDatabase,
    ref,
    onChildAdded

} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


//  TU FIREBASE

const firebaseConfig = {

    databaseURL:
    "https://mapatiemporeal-318c8-default-rtdb.firebaseio.com/"
};


// INICIAR FIREBASE

const app =
    initializeApp(firebaseConfig);

const database =
    getDatabase(app);


// 🔥 MAPBOX TOKEN

mapboxgl.accessToken =
'pk.eyJ1Ijoibm1pZ3VlbCIsImEiOiJjbXBlM2s4MnQwMDY5MnJvZGJmMHhldzFoIn0.0YWsPuK6IpTukoLRHZI2zw';


// CREAR MAPA

const map =
    new mapboxgl.Map({

        container: 'map',

        style:
        'mapbox://styles/mapbox/streets-v12',

        center: [-68.1193, -16.4897],

        zoom: 14
    });


// MARCADOR

let marcador;
let historial = [];


// LEER FIREBASE

const ubicacionesRef =
    ref(database, "ubicaciones");


onChildAdded(

    ubicacionesRef,

    (snapshot) => {

        const datos =
            snapshot.val();

        const lat =
            datos.latitud;

        const lng =
            datos.longitud;

        const hora =
         new Date(datos.hora)
        .toLocaleTimeString();

        historial.unshift({

        hora,
        lat,
        lng
    });

if(historial.length > 25){

    historial.pop();
}


        //  PANEL

        document.getElementById(
            "info"
        ).innerHTML = `

            <b>Hora:</b> ${hora}<br>

            <b>Latitud:</b> ${lat}<br>

            <b>Longitud:</b> ${lng}
        `;
const tabla =
    document.getElementById(
        "tablaHistorial"
    );

tabla.innerHTML = "";

historial.forEach((item)=>{

    tabla.innerHTML += `

        <tr>

            <td>${item.hora}</td>

            <td>${item.lat}</td>

            <td>${item.lng}</td>

        </tr>
    `;
});


        //  MOVER MAPA

        map.flyTo({

            center: [lng, lat],

            zoom: 17
        });


        //  ELIMINAR MARCADOR VIEJO

        if (marcador) {

            marcador.remove();
        }


        // NUEVO MARCADOR

        marcador =
            new mapboxgl.Marker({

                color: "#0D1B2A"

            })

            .setLngLat([lng, lat])

            .addTo(map);
    }
);