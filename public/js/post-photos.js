/* Selección local: nada se sube o elimina hasta enviar el formulario. */
(() => {
  const editor = document.querySelector('[data-photo-editor]');
  if (!editor) return;
  const input = editor.querySelector('input[type=file]');
  const preview = editor.querySelector('[data-new-photos]');
  const status = editor.querySelector('[data-photo-status]');
  let files = [], urls = [];
  const kept = () => [...editor.querySelectorAll('[data-saved-photo] input')].filter(c => !c.checked).length;
  function sync() {
    const transfer = new DataTransfer();
    files.forEach(file => transfer.items.add(file));
    input.files = transfer.files;
    urls.forEach(url => URL.revokeObjectURL(url)); urls = [];
    preview.replaceChildren();
    files.forEach((file, index) => {
      const tile = document.createElement('figure'); tile.className = 'photo-tile';
      const img = document.createElement('img'); img.alt = `Nueva foto ${index + 1}`;
      img.src = URL.createObjectURL(file); urls.push(img.src);
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'photo-remove';
      remove.textContent = '×'; remove.setAttribute('aria-label', `Quitar nueva foto ${index + 1}`);
      remove.addEventListener('click', () => { files.splice(index, 1); sync(); });
      const caption = document.createElement('figcaption'); caption.textContent = file.name;
      tile.append(img, remove, caption); preview.append(tile);
    });
    const count = kept() + files.length;
    input.setCustomValidity(count > 5 ? 'Puedes guardar hasta 5 fotos.' : '');
    status.textContent = `${count} de 5 fotos seleccionadas. Los cambios se aplican al guardar.`;
  }
  input.addEventListener('change', () => {
    const incoming = [...input.files];
    if (incoming.some(f => f.size > 5 * 1024 * 1024 || !['image/jpeg','image/png','image/webp'].includes(f.type)) || kept() + files.length + incoming.length > 5) {
      sync(); status.textContent = 'No se han añadido esas imágenes. Admite hasta 5 fotos JPG, PNG o WebP, de 5 MB cada una.'; return;
    }
    files.push(...incoming); sync();
  });
  editor.querySelectorAll('[data-saved-photo] input').forEach(c => c.addEventListener('change', sync));
  editor.closest('form').addEventListener('submit', event => {
    if (kept() + files.length > 5) { event.preventDefault(); status.textContent = 'Quita alguna foto: el máximo es 5.'; input.focus(); }
  });
  window.addEventListener('pagehide', () => urls.forEach(url => URL.revokeObjectURL(url)));
  sync();
})();
