// Portada: «Tu país». Pone las cifras del país elegido (o recordado) o, sin país, las de la UE. El valor de los
// selectores [data-focus-select] y su memoria los lleva main.ts, que tiene que importarse antes.
const pick = document.querySelector<HTMLSelectElement>("[data-region-pick]");
const json = document.getElementById("region-data");

if (pick && json) {
  const data: Record<string, { name: string; href: string; figs: ({ v: string; n: string } | null)[] }> = JSON.parse(json.textContent ?? "{}");
  const items = [...document.querySelectorAll<HTMLElement>("[data-region-figs] li")];
  const link = document.querySelector<HTMLAnchorElement>("[data-region-link]")!;
  const show = (code: string) => {
    const own = data[code];
    items.forEach((li, i) => {
      const value = li.querySelector<HTMLElement>("[data-v]")!;
      const fig = own?.figs[i];
      value.textContent = own ? fig?.v ?? json.dataset.none! : value.dataset.v!;
      li.querySelector<HTMLElement>("[data-note]")!.textContent = fig?.n ?? "";
    });
    link.href = own?.href ?? link.dataset.href!;
    link.textContent = own ? link.dataset.one!.replace("{name}", own.name) : link.dataset.all!;
  };
  show(pick.value);
  document.addEventListener("change", (e) => {
    const sel = e.target as HTMLSelectElement;
    if (sel.matches?.("select[data-focus-select]")) show(sel.value);
  });
}
