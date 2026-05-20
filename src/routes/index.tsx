import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Para você, meu amor ❤️" },
      { name: "description", content: "Uma homenagem especial." },
    ],
  }),
});

function Index() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [surpresaAberta, setSurpresaAberta] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.7;
    const tryPlay = () => {
      audio.play().catch(() => {});
    };
    tryPlay();
    const onFirstInteract = () => {
      tryPlay();
      window.removeEventListener("click", onFirstInteract);
      window.removeEventListener("touchstart", onFirstInteract);
      window.removeEventListener("keydown", onFirstInteract);
    };
    window.addEventListener("click", onFirstInteract);
    window.addEventListener("touchstart", onFirstInteract);
    window.addEventListener("keydown", onFirstInteract);
    return () => {
      window.removeEventListener("click", onFirstInteract);
      window.removeEventListener("touchstart", onFirstInteract);
      window.removeEventListener("keydown", onFirstInteract);
    };
  }, []);

  const mensagens = [
    `Hoje não é Dia das Mães… mas um único dia é pequeno demais para tudo o que tu representa na minha vida e do nosso filho.`,
    `Amor, tu é a mulher mais forte que eu tive a sorte de conhecer.\nA mais dedicada.\nA mais guerreira.\nA melhor mãe do mundo.`,
    `Eu vejo a tua força mesmo quando tu acha que ninguém vê.\nTeu amor em cada detalhe, tua dedicação em cada esforço diário.`,
    `A melhor coisa que aconteceu na minha vida foi te conhecer.\nTu mudou minha vida, meu coração, meu jeito de enxergar amor, força e família.`,
    `Obrigado por existir.\nEu te amo pra todo o sempre. ❤️`,
  ];

  const fotos = [
    "/imagens/foto1.jpg",
    "/imagens/foto2.jpg",
    "/imagens/foto3.jpg",
    "/imagens/foto4.jpg",
  ];

  return (
    <main className="love-page">
      <audio ref={audioRef} src="/audio/musica.mp3" loop autoPlay preload="auto" />

      <header className="love-header">
        <h1>Pra melhor mãe desse mundo todo ❤️</h1>
        
      </header>

      <section className="love-content">
        {mensagens.map((msg, i) => (
          <div key={i} className="love-block">
            <div className="love-card">
              {msg.split("\n").map((linha, j) => (
                <p key={j}>{linha}</p>
              ))}
            </div>
            {fotos[i] && (
              <div className="love-photo-wrap">
                <img src={fotos[i]} alt={`Lembrança ${i + 1}`} className="love-photo" />
              </div>
            )}
          </div>
        ))}

        <div className="love-card">
          <h2>Uma das minhas lembranças mais felizes</h2>
          <div className="love-button-wrap">
            <button
              className="love-button"
              onClick={() => setSurpresaAberta((v) => !v)}
              aria-expanded={surpresaAberta}
            >
              Clica aqui ❤️
            </button>
          </div>

          {surpresaAberta && (
            <div className="love-surprise">
              <div className="love-video-wrap">
                <video controls playsInline className="love-video">
                  <source src="/videos/video.mp4" type="video/mp4" />
                </video>
              </div>

              <p>
                Se eu pudesse escolher mil vezes,
                <br /> em mil vidas diferentes,
                <br /> eu ainda escolheria te encontrar.
              </p>
              <p>
                Tu é o meu amor,
                <br /> minha admiração diária,
                <br /> e minha família.
              </p>
              <p>Obrigado por me salvar.</p>
            </div>
          )}
        </div>
      </section>

      <footer className="love-footer">
        <p>❤️</p>
      </footer>
    </main>
  );
}
