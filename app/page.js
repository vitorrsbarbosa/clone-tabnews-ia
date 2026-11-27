import Confete from "./Confete";

export const revalidate = 60;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeContent: "center",
        gap: "1.5rem",
        padding: "2rem",
        boxSizing: "border-box",
        textAlign: "center",
        fontFamily: "sans-serif",
        maxWidth: "48rem",
        margin: "0 auto",
      }}
    >
      <Confete />
      <p style={{ fontSize: "1.75rem", lineHeight: 1.4, margin: 0 }}>
        Estamos neste exato momento reconstruindo o Tabnews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p style={{ fontSize: "1.25rem", margin: 0 }}>
        {total === null
          ? "Não foi possível carregar o total de conteúdos publicados no TabNews."
          : `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews.`}
      </p>
      <a
        href="https://www.tabnews.com.br"
        style={{ fontSize: "1.125rem", color: "#0969da" }}
      >
        Acesse o site oficial do TabNews
      </a>
    </main>
  );
}
