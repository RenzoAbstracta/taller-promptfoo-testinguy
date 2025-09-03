export function normalize(s: string): string {
return s
.toLowerCase()
.normalize('NFD')
// remove diacritics
.replace(/[\u0300-\u036f]/g, '')
// normalize punctuation spacing
.replace(/\s+/g, ' ')
.trim()
}