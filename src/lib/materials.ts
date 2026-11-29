// Tecidos que o cliente pode escolher para cada item.
// Para mudar a lista, edite aqui. No banco o campo é texto livre,
// então pedidos antigos continuam exibindo o valor gravado.
export const MATERIALS = [
  "dry_fit",
  "poliester",
  "algodao",
  "helanca",
  "pv",
  "a_definir",
] as const;

export type Material = (typeof MATERIALS)[number];

export const MATERIAL_LABEL: Record<Material, string> = {
  dry_fit: "Dry-fit",
  poliester: "Poliéster",
  algodao: "Algodão",
  helanca: "Helanca",
  pv: "Poliviscose (PV)",
  a_definir: "Não sei, quero indicação do consultor",
};

/** Rótulo curto para listas (carrinho, pedidos). */
export const getMaterialLabel = (material: string) =>
  material === "a_definir"
    ? "A definir com o consultor"
    : (MATERIAL_LABEL[material as Material] ?? material);
