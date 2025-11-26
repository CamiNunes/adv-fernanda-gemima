// app/page.tsx
"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Script from "next/script";

const WHATSAPP_NUMBER = "5511995076511";
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export default function HomePage() {
  const [status, setStatus] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [assunto, setAssunto] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const assuntoLabelMap: Record<string, string> = {
      empresarial: "Consulta Empresarial",
      eleitoral: "Consulta Eleitoral",
      trabalhista: "Consulta Trabalhista",
      outro: "Outro",
    };

    const assuntoLabel = assuntoLabelMap[assunto] ?? "Contato pelo site";

    const textoWhatsApp = `Olá, Dra. Fernanda! Meu nome é ${nome}.
Assunto: ${assuntoLabel}
Mensagem: ${mensagem}

E-mail: ${email}
Telefone: ${telefone}`;

    const url = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(textoWhatsApp)}`;

    window.open(url, "_blank");
    setStatus("Redirecionando para o WhatsApp...");
  };

  const heroMessage =
    "Olá, Dra. Fernanda! Gostaria de obter informações sobre atendimento jurídico.";
  const heroWhatsUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    heroMessage
  )}`;

  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "Dra. Fernanda Gemima",
    url: "/",
    image: "/logo-fernanda.png",
    telephone: "+55 11 99507-6511",
    areaServed: "Cabreúva/SP e Online",
    sameAs: ["https://instagram.com/fernandagemima.adv"],
  };

  return (
    <main className="page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <Image
              src="/logo-fernanda.jpg"
              alt="Logomarca da Dra. Fernanda Gemima"
              className="hero-logo"
              width={150}
              height={150}
              priority
              sizes="(max-width: 980px) 150px, 150px"
            />
          </div>

          <div className="hero-center">
            <h1 className="hero-name-main">FERNANDA GEMIMA</h1>
            <p className="hero-tagline">ADVOCACIA E CONSULTORIA JURÍDICA</p>
            <p className="hero-subtitle">
              Estratégia e prevenção no mundo jurídico online e presencial.
            </p>

            <div className="hero-cta-group">
              <a
                href="#contato"
                className="btn-primary"
                aria-label="Enviar dados pelo formulário de contato"
              >
                Enviar dados pelo formulário
              </a>
              <a
                href={heroWhatsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                aria-label="Falar com a Dra. Fernanda pelo WhatsApp"
              >
                Falar pelo WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-right">
            <ul className="hero-contact-list">
              <li>
                <span className="hero-contact-label">OAB:</span> 540052
              </li>
              <li>
                <span className="hero-contact-label">WhatsApp:</span>{" "}
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-contact-link"
                  aria-label="Abrir WhatsApp para contato"
                >
                  (11) 99507-6511
                </a>
              </li>
              <li>
                <span className="hero-contact-label">Instagram:</span>{" "}
                <a
                  href="https://instagram.com/fernandagemima.adv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-contact-link"
                  aria-label="Visitar Instagram @fernandagemima.adv"
                >
                  @fernandagemima.adv
                </a>
              </li>
              <li>
                <span className="hero-contact-label">Atendimento:</span>{" "}
                Cabreúva/SP e Online
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section className="section section-light" id="sobre">
        <div className="container">
          <h2>Sobre a profissional</h2>
          <p>
            A <strong>Dra. Fernanda Gemima</strong> é uma advogada em início de
            carreira que alia estudo contínuo, atenção aos detalhes e
            compromisso com a ética para oferecer um atendimento próximo e
            humanizado.
          </p>
          <p>
            O objetivo é proporcionar segurança jurídica, clareza nas
            informações e agilidade nas soluções, tanto para pessoas físicas
            quanto para empresas.
          </p>
          <p>
            Atendimentos podem ser realizados de forma{" "}
            <strong>online</strong> ou <strong>presencial</strong>, conforme a
            necessidade de cada cliente.
          </p>
        </div>
      </section>

      {/* ÁREAS DE ATUAÇÃO */}
      <section className="section section-soft" id="areas">
        <div className="container">
          <h2>Áreas de atuação</h2>
          <div className="cards">
            <div className="card">
              <h3>Direito Empresarial</h3>
              <p>
                Consultoria e assessoria para empresas, com foco em prevenção de
                conflitos e segurança nas relações comerciais.
              </p>
              <ul>
                <li>Elaboração e revisão de contratos</li>
                <li>Consultoria preventiva</li>
                <li>Orientação em questões societárias</li>
              </ul>
            </div>

            <div className="card">
              <h3>Direito Eleitoral</h3>
              <p>
                Apoio jurídico para pré-candidatos, candidatos e campanhas, com
                foco em conformidade legal e transparência.
              </p>
              <ul>
                <li>Consultoria para campanhas</li>
                <li>Prestação de contas eleitorais</li>
                <li>Defesa em representações eleitorais</li>
              </ul>
            </div>

            <div className="card">
              <h3>Direito Trabalhista</h3>
              <p>
                Atuação na defesa de direitos de trabalhadores e empregadores,
                buscando soluções equilibradas e seguras.
              </p>
              <ul>
                <li>Reclamações trabalhistas</li>
                <li>Acordos e rescisões</li>
                <li>Consultoria preventiva para empresas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COMO POSSO AJUDAR */}
      <section className="section section-highlight">
        <div className="container center">
          <h2>Como posso ajudar você ou sua empresa?</h2>
          <p>
            Cada situação é única. Compartilhe seu caso e iremos avaliar juntos
            a melhor estratégia jurídica, seja para prevenir problemas ou para
            resolver conflitos já existentes.
          </p>
        </div>
      </section>

      {/* CONTATO */}
      <section className="section section-light" id="contato">
        <div className="container contact-grid">
          <div>
            <h2>Envie seus dados</h2>
            <p className="contact-intro">
              Preencha o formulário ao lado e você será direcionado(a) para o
              WhatsApp com a mensagem já montada para agilizar o atendimento.
            </p>

            <div className="contact-banner">
              <div className="contact-banner-content">
                <div className="contact-banner-main">
                  <Image
                    src="/logo-fernanda.jpg"
                    alt="Logomarca da Dra. Fernanda Gemima"
                    className="contact-banner-logo"
                    width={90}
                    height={90}
                    sizes="(max-width: 640px) 72px, 90px"
                  />
                  <div>
                    <h3 className="contact-banner-name">FERNANDA GEMIMA</h3>
                    <p className="contact-banner-tagline">
                      ADVOCACIA E CONSULTORIA JURÍDICA
                    </p>
                  </div>
                </div>

                <ul className="contact-banner-list">
                  <li className="contact-banner-item">
                    <span className="contact-banner-icon" aria-hidden="true">⚖️</span>
                    <span className="contact-banner-label">OAB/SP:</span> 540052
                  </li>
                  <li className="contact-banner-item">
                    <span className="contact-banner-icon" aria-hidden="true">💬</span>
                    <span className="contact-banner-label">WhatsApp:</span>
                    <a
                      href={WHATSAPP_BASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-banner-chip"
                      aria-label="Abrir WhatsApp para contato"
                    >
                      (11) 99507-6511
                    </a>
                  </li>
                  <li className="contact-banner-item">
                    <span className="contact-banner-icon" aria-hidden="true">📷</span>
                    <span className="contact-banner-label">Instagram:</span>
                    <a
                      href="https://instagram.com/fernandagemima.adv"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-banner-link"
                      aria-label="Visitar Instagram @fernandagemima.adv"
                    >
                      @fernandagemima.adv
                    </a>
                  </li>
                  <li className="contact-banner-item">
                    <span className="contact-banner-icon" aria-hidden="true">📍</span>
                    <span className="contact-banner-label">Atendimento:</span>
                    Cabreúva/SP e Online
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="field">
                <label htmlFor="nome">Nome completo</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  placeholder="Seu nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="email">E-mail</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="seuemail@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="telefone">Telefone / WhatsApp</label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  placeholder="(11) 99999-9999"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="assunto">Assunto</label>
                <select
                  id="assunto"
                  name="assunto"
                  value={assunto}
                  onChange={(e) => setAssunto(e.target.value)}
                  required
                >
                  <option value="">Selecione</option>
                  <option value="empresarial">Consulta Empresarial</option>
                  <option value="eleitoral">Consulta Eleitoral</option>
                  <option value="trabalhista">Consulta Trabalhista</option>
                  <option value="outro">Outro</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="mensagem">Mensagem</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={4}
                  placeholder="Descreva brevemente sua situação..."
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-primary btn-full">
                Enviar e abrir WhatsApp
              </button>

              {status && <p className="status-message">{status}</p>}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <p>
            &copy; {new Date().getFullYear()} Dra. Fernanda Gemima – OAB/SP
            540052. Todos os direitos reservados.
          </p>
          <p className="footer-sub">
            Estratégia e prevenção no mundo jurídico online e presencial.
          </p>
        </div>
      </footer>

      {/* JSON-LD SEO */}
      <Script
        id="schema-org"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaOrg),
        }}
      />
    </main>
  );
}
