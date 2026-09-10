import { readFileSync } from 'node:fs';

export interface PngDimensions {
  width: number;
  height: number;
}

const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

export function readPngDimensions(filePath: string | undefined): PngDimensions | undefined {
  if (!filePath) {
    return undefined;
  }

  let header: Buffer;
  try {
    header = readFileSync(filePath).subarray(0, 24);
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return undefined;
    }
    throw error;
  }

  if (header.length < 24 || !header.subarray(0, 8).equals(pngSignature)) {
    return undefined;
  }

  return {
    width: header.readUInt32BE(16),
    height: header.readUInt32BE(20),
  };
}
