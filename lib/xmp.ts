const XMP_NAMESPACE = "http://ns.adobe.com/xap/1.0/\0";
const DIGITAL_SOURCE =
  "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia";

export type XmpMeta = {
  description: string;
  credit?: string;
};

function xmlEscape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function buildXmpPacket(meta: XmpMeta) {
  const credit = meta.credit ?? "RawCam Demo · trainedAlgorithmicMedia";
  const description = xmlEscape(meta.description);
  return `<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="RawCam Demo 1.0">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about=""
    xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"
    xmlns:dc="http://purl.org/dc/elements/1.1/"
    xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
    xmlns:xmp="http://ns.adobe.com/xap/1.0/">
   <Iptc4xmpExt:DigitalSourceType>${DIGITAL_SOURCE}</Iptc4xmpExt:DigitalSourceType>
   <dc:description>
    <rdf:Alt>
     <rdf:li xml:lang="x-default">${description}</rdf:li>
    </rdf:Alt>
   </dc:description>
   <dc:rights>
    <rdf:Alt>
     <rdf:li xml:lang="x-default">AI-generated preset from the RawCam demo. Not a camera photograph.</rdf:li>
    </rdf:Alt>
   </dc:rights>
   <photoshop:Credit>${xmlEscape(credit)}</photoshop:Credit>
   <xmp:CreatorTool>RawCam Demo</xmp:CreatorTool>
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>`;
}

function concat(parts: Uint8Array[]) {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

function read16(data: Uint8Array, offset: number) {
  return (data[offset] << 8) | data[offset + 1];
}

/** Drop EXIF, XMP, IPTC and comments. Keep the compressed image itself. */
export function stripImageMetadata(jpeg: Uint8Array) {
  if (jpeg.length < 4 || jpeg[0] !== 0xff || jpeg[1] !== 0xd8) {
    throw new Error("不是 JPEG，无法清除 EXIF");
  }
  const chunks: Uint8Array[] = [jpeg.slice(0, 2)];
  let i = 2;
  while (i < jpeg.length - 1) {
    if (jpeg[i] !== 0xff) {
      chunks.push(jpeg.slice(i));
      break;
    }
    const markerStart = i;
    i += 1;
    while (jpeg[i] === 0xff) i += 1;
    const marker = jpeg[i];
    i += 1;
    if (marker === 0xd9) {
      chunks.push(jpeg.slice(markerStart));
      break;
    }
    const standalone = marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8);
    if (standalone) {
      chunks.push(jpeg.slice(markerStart, i));
      continue;
    }
    if (i + 1 >= jpeg.length) break;
    const length = read16(jpeg, i);
    const next = i + length;
    if (marker === 0xda) {
      chunks.push(jpeg.slice(markerStart));
      break;
    }
    const drop =
      (marker >= 0xe1 && marker <= 0xef) || marker === 0xfe || marker === 0xe0;
    if (!drop) chunks.push(jpeg.slice(markerStart, next));
    i = next;
  }
  return concat(chunks);
}

export function injectXmp(jpeg: Uint8Array, meta: XmpMeta) {
  const stripped = stripImageMetadata(jpeg);
  const packet = new TextEncoder().encode(buildXmpPacket(meta));
  const header = new TextEncoder().encode(XMP_NAMESPACE);
  const payload = concat([header, packet]);
  const segmentLength = payload.length + 2;
  if (segmentLength > 0xffff) throw new Error("XMP 过长");
  const app1 = new Uint8Array(4 + payload.length);
  app1[0] = 0xff;
  app1[1] = 0xe1;
  app1[2] = (segmentLength >> 8) & 0xff;
  app1[3] = segmentLength & 0xff;
  app1.set(payload, 4);
  return concat([stripped.slice(0, 2), app1, stripped.slice(2)]);
}

export const DIGITAL_SOURCE_TYPE = DIGITAL_SOURCE;
