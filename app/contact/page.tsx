import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contacto - Estelar Resto",
  description: "Un restaurante de comida gourmet con un toque estelar. Disfruta de nuestras deliciosos platos en un ambiente único y acogedor. ¡Ven y vive una experiencia culinaria fuera de este mundo!",
};


export default function Contact() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Contact</h1>
    </div>
  )
}
