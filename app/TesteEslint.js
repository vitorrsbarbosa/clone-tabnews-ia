import { useState } from "react";

export default function TesteEslint({ ativo }) {
  if (ativo) {
    const [contador] = useState(0);
    return <p>{contador}</p>;
  }
  return null;
}
