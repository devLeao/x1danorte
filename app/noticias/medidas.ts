import { readFileSync } from "node:fs";
import { join } from "node:path";

export type Medida = { largura: number; altura: number; retrato: boolean };

const cache = new Map<string, Medida>();

/**
 * Lê o tamanho real de uma imagem de /public na hora do build (só no servidor).
 * É isso que permite mostrar a foto inteira, sem cortar cabeça de ninguém:
 * quem decide a proporção é o arquivo, não o CSS.
 */
export function medirImagem(src: string): Medida {
  const emCache = cache.get(src);
  if (emCache) return emCache;

  // Se a leitura falhar, trata como paisagem 3x2 — nunca quebra a página.
  let medida: Medida = { largura: 1200, altura: 800, retrato: false };

  try {
    const buffer = readFileSync(join(process.cwd(), "public", src.replace(/^\//, "")));
    const tamanho = src.toLowerCase().endsWith(".png") ? lerPng(buffer) : lerJpeg(buffer);
    if (tamanho.largura && tamanho.altura) {
      medida = {
        largura: tamanho.largura,
        altura: tamanho.altura,
        retrato: tamanho.altura > tamanho.largura,
      };
    }
  } catch {
    // Mantém o fallback.
  }

  cache.set(src, medida);
  return medida;
}

type Tamanho = { largura?: number; altura?: number };

/** Dimensões de um PNG ficam sempre no chunk IHDR, logo no começo. */
function lerPng(buffer: Buffer): Tamanho {
  return { largura: buffer.readUInt32BE(16), altura: buffer.readUInt32BE(20) };
}

/** Em JPEG, as dimensões ficam no marcador SOF; é preciso pular os segmentos. */
function lerJpeg(buffer: Buffer): Tamanho {
  let i = 2;
  while (i + 9 < buffer.length) {
    if (buffer[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marcador = buffer[i + 1];
    const ehSOF =
      marcador >= 0xc0 && marcador <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marcador);
    if (ehSOF) {
      return { altura: buffer.readUInt16BE(i + 5), largura: buffer.readUInt16BE(i + 7) };
    }
    i += 2 + buffer.readUInt16BE(i + 2);
  }
  return {};
}
