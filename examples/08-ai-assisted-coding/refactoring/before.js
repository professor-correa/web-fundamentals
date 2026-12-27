export function calc(d) {
  let r = []
  for (let i = 0; i < d.length; i++) {
    let s = 0
    for (let j = 0; j < d[i].n.length; j++) {
      s = s + d[i].n[j]
    }
    let m = s / d[i].n.length
    if (m >= 7) {
      r.push({ nome: d[i].nome, media: m, status: 'aprovado' })
    } else {
      if (m >= 5) {
        r.push({ nome: d[i].nome, media: m, status: 'recuperação' })
      } else {
        r.push({ nome: d[i].nome, media: m, status: 'reprovado' })
      }
    }
  }
  return r
}
