const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Escapa o texto e troca {{trecho}} por <span class="hl">trecho</span>. */
export function hl(text: string, cls = 'hl') {
  return escape(text).replace(/\{\{(.+?)\}\}/g, `<span class="${cls}">$1</span>`)
}

/** Remove as marcações {{ }} (para atributos, títulos de página etc.). */
export function plain(text: string) {
  return text.replace(/\{\{(.+?)\}\}/g, '$1')
}
