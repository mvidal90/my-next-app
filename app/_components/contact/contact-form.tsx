"use client";

import { FormEvent, useState } from "react";
import FormInput from "./form-input";
import FormTextarea from "./form-textarea";
import SuccessMessage from "./success-message";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validate = () => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Por favor ingresa un email válido";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "El asunto es requerido";
    }

    if (!formData.message.trim()) {
      newErrors.message = "El mensaje es requerido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);

    // Simular delay de envío
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsLoading(false);

    // Ocultar mensaje de éxito después de 4 segundos
    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {isSubmitted ? (
        <SuccessMessage />
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2">
            <FormInput
              label="Nombre"
              type="text"
              placeholder="Tu nombre completo"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={errors.name}
              disabled={isLoading}
            />
            <FormInput
              label="Email"
              type="email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              error={errors.email}
              disabled={isLoading}
            />
          </div>

          <FormInput
            label="Asunto"
            type="text"
            placeholder="¿Sobre qué quieres hablar?"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            error={errors.subject}
            disabled={isLoading}
          />

          <FormTextarea
            label="Mensaje"
            placeholder="Escribe tu mensaje aquí..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            error={errors.message}
            disabled={isLoading}
          />

          <button
            type="submit"
            disabled={isLoading}
            className="rounded-lg bg-violet-500 px-6 py-3 font-semibold text-white transition hover:bg-violet-400 disabled:bg-slate-600 disabled:cursor-not-allowed"
          >
            {isLoading ? "Enviando..." : "Enviar mensaje"}
          </button>
        </>
      )}
    </form>
  );
}
