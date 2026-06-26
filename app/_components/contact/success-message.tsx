export default function SuccessMessage() {
  return (
    <div className="rounded-lg border border-green-500/30 bg-green-950/30 p-6 text-center">
      <h3 className="text-lg font-semibold text-green-200">¡Mensaje enviado con éxito!</h3>
      <p className="mt-2 text-sm text-green-300">
        Gracias por tu contacto. Nos comunicaremos pronto.
      </p>
    </div>
  );
}
