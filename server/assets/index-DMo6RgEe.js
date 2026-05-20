import { P as reactExports, H as jsxRuntimeExports } from "./server-Uu_1RTAz.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function Index() {
  const audioRef = reactExports.useRef(null);
  const [surpresaAberta, setSurpresaAberta] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.7;
    const tryPlay = () => {
      audio.play().catch(() => {
      });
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
  const mensagens = [`Hoje não é Dia das Mães… mas um único dia é pequeno demais para tudo o que tu representa na minha vida e do nosso filho.`, `Amor, tu é a mulher mais forte que eu tive a sorte de conhecer.
A mais dedicada.
A mais guerreira.
A melhor mãe do mundo.`, `Eu vejo a tua força mesmo quando tu acha que ninguém vê.
Teu amor em cada detalhe, tua dedicação em cada esforço diário.`, `A melhor coisa que aconteceu na minha vida foi te conhecer.
Tu mudou minha vida, meu coração, meu jeito de enxergar amor, força e família.`, `Obrigado por existir.
Eu te amo pra todo o sempre. ❤️`];
  const fotos = ["/imagens/foto1.jpg", "/imagens/foto2.jpg", "/imagens/foto3.jpg", "/imagens/foto4.jpg"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "love-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("audio", { ref: audioRef, src: "/audio/musica.mp3", loop: true, autoPlay: true, preload: "auto" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "love-header", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Pra melhor mãe desse mundo todo ❤️" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "love-content", children: [
      mensagens.map((msg, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "love-block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "love-card", children: msg.split("\n").map((linha, j) => /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: linha }, j)) }),
        fotos[i] && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "love-photo-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: fotos[i], alt: `Lembrança ${i + 1}`, className: "love-photo" }) })
      ] }, i)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "love-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Uma das minhas lembranças mais felizes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "love-button-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "love-button", onClick: () => setSurpresaAberta((v) => !v), "aria-expanded": surpresaAberta, children: "Clica aqui ❤️" }) }),
        surpresaAberta && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "love-surprise", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "love-video-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsx("video", { controls: true, playsInline: true, className: "love-video", children: /* @__PURE__ */ jsxRuntimeExports.jsx("source", { src: "/videos/video.mp4", type: "video/mp4" }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            "Se eu pudesse escolher mil vezes,",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            " em mil vidas diferentes,",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            " eu ainda escolheria te encontrar."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            "Tu é o meu amor,",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            " minha admiração diária,",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            " e minha família."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Obrigado por me salvar." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "love-footer", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "❤️" }) })
  ] });
}
export {
  Index as component
};
