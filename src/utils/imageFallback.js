const PLACEHOLDER = "/House-Staff/img/no_foto.jpg";

export function initImageFallback() {
  document.addEventListener(
    "error",
    (e) => {
      const target = e.target;
      if (!(target instanceof HTMLImageElement)) return;

      // защита от зацикливания: если сама заглушка не загрузится
      if (target.dataset.fallbackApplied === "1") return;
      target.dataset.fallbackApplied = "1";

      target.src = PLACEHOLDER;
    },
    true // capture: true — обязательно, иначе error от img не поймать
  );
}

export { PLACEHOLDER };