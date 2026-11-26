const nomes = ["Vitor", "Dayany", "Alayde", "Luiz", "Nami", "Leia", "Branca"];

export default function Home() {
  return (
    <ul
      style={{
        minHeight: "100vh",
        margin: 0,
        padding: 0,
        listStyle: "none",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
        fontSize: "3rem",
        textTransform: "uppercase",
      }}
    >
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
