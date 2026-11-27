const nomes = ["Vitor", "Dayany", "Alayde", "Luiz", "Nami", "Leia", "Branca"];

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeContent: "center",
        textAlign: "center",
        font: "3rem sans-serif",
        textTransform: "uppercase",
      }}
    >
      {nomes.map((nome) => (
        <div key={nome}>{nome}</div>
      ))}
    </main>
  );
}
