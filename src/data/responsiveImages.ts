import controle from "../assets/controle.webp";
import controle1x from "../assets/responsive/controle-1x.webp";
import controle2x from "../assets/responsive/controle-2x.webp";
import fonebluetooth from "../assets/fonebluetooth.webp";
import fonebluetooth1x from "../assets/responsive/fonebluetooth-1x.webp";
import fonebluetooth2x from "../assets/responsive/fonebluetooth-2x.webp";
import fonegamer from "../assets/fonegamer.webp";
import fonegamer1x from "../assets/responsive/fonegamer-1x.webp";
import headset from "../assets/headset.webp";
import headset1x from "../assets/responsive/headset-1x.webp";
import headset2x from "../assets/responsive/headset-2x.webp";
import microfone from "../assets/microfone.webp";
import microfone1x from "../assets/responsive/microfone-1x.webp";
import microfone2x from "../assets/responsive/microfone-2x.webp";
import monitor from "../assets/monitor.webp";
import monitor1x from "../assets/responsive/monitor-1x.webp";
import monitor2x from "../assets/responsive/monitor-2x.webp";
import mouse from "../assets/mouse.webp";
import mouse1x from "../assets/responsive/mouse-1x.webp";
import mouse2x from "../assets/responsive/mouse-2x.webp";
import mousegamer from "../assets/mousegamer.webp";
import mousegamer1x from "../assets/responsive/mousegamer-1x.webp";
import mousegamer2x from "../assets/responsive/mousegamer-2x.webp";
import suporte from "../assets/suporte.webp";
import suporte1x from "../assets/responsive/suporte-1x.webp";
import suporte2x from "../assets/responsive/suporte-2x.webp";
import teclado from "../assets/teclado.webp";
import teclado1x from "../assets/responsive/teclado-1x.webp";
import teclado2x from "../assets/responsive/teclado-2x.webp";
import webcam from "../assets/webcam.webp";
import webcam1x from "../assets/responsive/webcam-1x.webp";
import webcam2x from "../assets/responsive/webcam-2x.webp";

export interface ResponsiveImageMeta {
  srcSet: string;
  cardSizes: string;
  width: number;
  height: number;
}

function buildMeta(
  orig: string,
  origWidth: number,
  origHeight: number,
  w1: number,
  img1x: string,
  w2?: number,
  img2x?: string,
): ResponsiveImageMeta {
  const maxDim = Math.max(origWidth, origHeight);
  const desktopWidth = Math.round((origWidth * 224) / maxDim);
  const candidates = [`${img1x} ${w1}w`];
  if (w2 && img2x) {
    candidates.push(`${img2x} ${w2}w`);
  }
  candidates.push(`${orig} ${origWidth}w`);

  return {
    srcSet: candidates.join(", "),
    cardSizes: `(max-width: 639px) ${w1}px, ${desktopWidth}px`,
    width: origWidth,
    height: origHeight,
  };
}

const responsiveImageMap = new Map<string, ResponsiveImageMeta>([
  [controle, buildMeta(controle, 448, 448, 144, controle1x, 288, controle2x)],
  [fonebluetooth, buildMeta(fonebluetooth, 375, 448, 121, fonebluetooth1x, 242, fonebluetooth2x)],
  [fonegamer, buildMeta(fonegamer, 313, 349, 129, fonegamer1x)],
  [headset, buildMeta(headset, 448, 448, 144, headset1x, 288, headset2x)],
  [microfone, buildMeta(microfone, 448, 448, 144, microfone1x, 288, microfone2x)],
  [monitor, buildMeta(monitor, 448, 358, 144, monitor1x, 288, monitor2x)],
  [mouse, buildMeta(mouse, 448, 378, 144, mouse1x, 288, mouse2x)],
  [mousegamer, buildMeta(mousegamer, 339, 448, 109, mousegamer1x, 218, mousegamer2x)],
  [suporte, buildMeta(suporte, 448, 395, 144, suporte1x, 288, suporte2x)],
  [teclado, buildMeta(teclado, 335, 164, 144, teclado1x, 288, teclado2x)],
  [webcam, buildMeta(webcam, 448, 444, 144, webcam1x, 288, webcam2x)],
]);

export function getResponsiveImageMeta(src: string): ResponsiveImageMeta | undefined {
  return responsiveImageMap.get(src);
}
