import styles from "./ContactStyles.module.css";
import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [feedback, setFeedback] = useState({ message: "", type: "" });

  const validateField = (fieldName, value) => {
    let error = "";
    switch (fieldName) {
      case 'name':
        if (!value.trim()) error = 'Nome é obrigatório';
        else if (value.trim().length < 2) error = 'Nome deve ter pelo menos 2 caracteres';
        break;
      case 'email': {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) error = 'Email é obrigatório';
        else if (!emailRegex.test(value)) error = 'Email inválido';
        break;
      }
      case 'message':
        if (!value.trim()) error = 'Mensagem é obrigatória';
        else if (value.trim().length < 10) error = 'Mensagem deve ter pelo menos 10 caracteres';
        break;
      default:
        break;
    }
    setErrors(prev => ({ ...prev, [fieldName]: error }));
    return error === "";
  };

  const handleBlur = (fieldName) => {
    setTouched(prev => ({ ...prev, [fieldName]: true }));
    validateField(fieldName, eval(fieldName));
  };

  const handleChange = (fieldName, value) => {
    switch (fieldName) {
      case 'name':
        setName(value);
        break;
      case 'email':
        setEmail(value);
        break;
      case 'message':
        setMessage(value);
        break;
      default:
        break;
    }
    if (touched[fieldName]) validateField(fieldName, value);
  };

  function sendEmail(e) {
    e.preventDefault();

    // Validação de todos os campos
    const isNameValid = validateField('name', name);
    const isEmailValid = validateField('email', email);
    const isMessageValid = validateField('message', message);

    setTouched({ name: true, email: true, message: true });

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      setFeedback({ message: "Por favor, corrija os erros antes de enviar.", type: "error" });
      return;
    }

    setIsLoading(true);
    setFeedback({ message: "", type: "" });

    const templateParams = {
      from_name: name,
      email: email,
      message: message,
    };

    emailjs
      .send(
        "service_m37gaub",
        "template_uoi137j",
        templateParams,
        "Uc9FXNwxh88dcZuUi"
      )
      .then(
        () => {
          setName("");
          setEmail("");
          setMessage("");
          setTouched({});
          setFeedback({ message: "Mensagem enviada com sucesso!", type: "success" });
        },
        () => {
          setFeedback({ message: "Erro ao enviar mensagem. Tente novamente.", type: "error" });
        }
      )
      .finally(() => {
        setIsLoading(false);
        setTimeout(() => setFeedback({ message: "", type: "" }), 5000);
      });
  }

  return (
    <section id="contact" className={styles.container}>
      <h1 className="sectionTitle">
        <span className={styles.titleAccent}>&lt;</span>
        Contato
        <span className={styles.titleAccent}>/&gt;</span>
      </h1>

      {feedback.message && (
        <div className={`${styles.feedback} ${styles[feedback.type]}`} role="alert">
          {feedback.message}
        </div>
      )}

      <form onSubmit={sendEmail} noValidate>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            Nome *
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Seu nome completo"
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            value={name}
            required
            aria-describedby="name-error"
            disabled={isLoading}
          />
          {touched.name && errors.name && (
            <span id="name-error" className={styles.error}>{errors.name}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            Email *
          </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="seu.email@exemplo.com"
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            value={email}
            required
            aria-describedby="email-error"
            disabled={isLoading}
          />
          {touched.email && errors.email && (
            <span id="email-error" className={styles.error}>{errors.email}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="message" className={styles.label}>
            Mensagem *
          </label>
          <textarea
            name="message"
            id="message"
            placeholder="Conte-me sobre seu projeto ou como posso ajudá-lo..."
            onChange={(e) => handleChange('message', e.target.value)}
            onBlur={() => handleBlur('message')}
            value={message}
            required
            rows="5"
            aria-describedby="message-error"
            disabled={isLoading}
          ></textarea>
          {touched.message && errors.message && (
            <span id="message-error" className={styles.error}>{errors.message}</span>
          )}
        </div>

        <button
          className={`${styles.hover} ${styles.btn}`}
          type="submit"
          disabled={isLoading}
          aria-describedby="submit-status"
        >
          {isLoading ? "Enviando..." : "Enviar Mensagem"}
        </button>
      </form>
    </section>
  );
}

export default Contact;