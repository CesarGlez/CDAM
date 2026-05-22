import type { ImageMetadata } from "astro";

import imgSlide1 from "../assets/images/gallery-1.png";
import imgSlide2 from "../assets/images/gallery-2.png";
import imgSlide3 from "../assets/images/gallery-3.png";
import imgSlide4 from "../assets/images/gallery-4.png";
import aboutImg from "../assets/images/about.png";
import instructorsImg from "../assets/images/instructors.png";

export interface Slide {
    slug: string;
    title: string;
    description: string;
    image: ImageMetadata;
    full_info: string[];
    gallery: ImageMetadata[];
}

export const slides: Slide[] = [
    {
        slug: "danza-contemporanea",
        title: "Danza Contemporánea",
        description:
            "Explora la libertad del movimiento y la técnica moderna en nuestra clase de danza contemporánea.",
        image: imgSlide1,
        full_info: [
            "La Danza Contemporánea es una disciplina que busca expresar una idea, un sentimiento o una emoción a través del movimiento corporal libre e interpretativo. En CDAM, nos enfocamos en romper las estructuras tradicionales del ballet y explorar la conexión profunda entre la respiración, el peso corporal y el espacio.",
            "Nuestras clases integran técnicas de suelo (release y flying low), improvisación y secuencias coreográficas dinámicas. Aprenderás a transitar con fluidez por diferentes niveles de energía, desarrollando fuerza, flexibilidad y una gran conciencia espacial que potenciará tu expresión individual.",
            "No necesitas experiencia previa. Esta clase está abierta a todos los niveles, desde principiantes hasta bailarines avanzados que desean perfeccionar su técnica."
        ],
        gallery: [imgSlide1, imgSlide2, imgSlide3, imgSlide4],
    },
    {
        slug: "clase-avanzada",
        title: "Clase Avanzada",
        description:
            "Taller de coreografía y creación artística para bailarines experimentados que buscan desafiar sus límites.",
        image: imgSlide2,
        full_info: [
            "La Clase Avanzada está diseñada específicamente para bailarines experimentados que desean desafiar sus límites técnicos y expandir su vocabulario de movimiento. Nos adentramos en secuencias coreográficas complejas que exigen un alto nivel de agilidad, coordinación y madurez escénica.",
            "A través de talleres de improvisación guiada y composición, los estudiantes aprenden a crear sus propias piezas y a conectar con otros intérpretes en un ambiente de colaboración creativa. Esta clase es el espacio ideal para perfeccionar tu técnica y desarrollar un estilo artístico propio."
        ],
        gallery: [imgSlide2, imgSlide3, imgSlide4, aboutImg],
    },
    {
        slug: "clase-profesional",
        title: "Clase Profesional",
        description:
            "Formación de alto rendimiento enfocada en la técnica rigurosa y la preparación para la escena profesional.",
        image: imgSlide3,
        full_info: [
            "La Clase Profesional representa la cúspide de nuestra formación en CDAM. Está orientada a bailarines que aspiran a la escena profesional o que ya forman parte de ella. El enfoque es de alto rendimiento, trabajando intensivamente en la fuerza física, la precisión técnica y la proyección escénica.",
            "Las sesiones incluyen un riguroso entrenamiento físico, estudio detallado de repertorios contemporáneos y sesiones de retroalimentación profesional. Te preparamos para audiciones, festivales y proyectos escénicos de gran envergadura, guiado por instructores de renombre internacional."
        ],
        gallery: [imgSlide3, imgSlide4, instructorsImg, imgSlide1],
    },
];
