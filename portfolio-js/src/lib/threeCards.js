import * as THREE from "three";

export const CARD_ASPECT = 1.52;

/**
 * Shared pillowed 3D monolith card geometry (front + back closed surface)
 */
export function buildCardGeometry() {
  const segX = 28;
  const segY = 48;
  const BH = CARD_ASPECT;
  const CR = 0.045;

  const front = new THREE.PlaneGeometry(1, BH, segX, segY);
  const back = new THREE.PlaneGeometry(1, BH, segX, segY);

  const displace = (geo, sign) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);
      const ex = Math.abs(2 * u - 1);
      const ev = Math.min(v, 1 - v);

      // Clean, subtle bevelled card curvature without wavy top/bottom crimp glare
      const across = Math.pow(Math.max(0, 1 - Math.pow(ex, 3.2)), 0.5);
      const along = Math.pow(Math.min(1, Math.max(0, ev / 0.08)), 0.6);
      const z = 0.004 + 0.022 * across * along;

      pos.setZ(i, z * sign);
      if (sign < 0) {
        uv.setX(i, 1 - u);
      }
    }

    if (sign < 0 && geo.index) {
      const idx = geo.index.array;
      for (let i = 0; i < idx.length; i += 3) {
        const tmp = idx[i + 1];
        idx[i + 1] = idx[i + 2];
        idx[i + 2] = tmp;
      }
      geo.index.needsUpdate = true;
    }

    pos.needsUpdate = true;
    uv.needsUpdate = true;
    geo.computeVertexNormals();
  };

  displace(front, 1);
  displace(back, -1);

  return { front, back };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Sleek Monochrome Black & White 3D Front Card Texture
 */
export function buildFrontTexture(pillar, loadedImg) {
  const W = 720;
  const H = Math.round(W * CARD_ASPECT);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, W, H);
  roundRect(ctx, 8, 8, W - 16, H - 16, 44);
  ctx.clip();

  // Matte obsidian black card body (no milky white sheen overlay)
  ctx.fillStyle = "#0F0F0F";
  ctx.fillRect(0, 0, W, H);

  // Crisp 1.5px inner border
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 2;
  roundRect(ctx, 10, 10, W - 20, H - 20, 42);
  ctx.stroke();

  // Header brand + number
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.font = '700 24px "Plus Jakarta Sans", "Inter", sans-serif';
  ctx.textAlign = "left";
  ctx.fillText("ABU HURAIRAH", 52, 98);

  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.font = '500 22px "DM Mono", monospace';
  ctx.textAlign = "right";
  ctx.fillText(`// ${pillar.num}`, W - 52, 98);

  // Thin divider
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(52, 120, W - 104, 1.5);

  // Bold Title
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "left";
  ctx.font = '800 64px "Plus Jakarta Sans", "Inter", sans-serif';
  ctx.fillText(pillar.name, 50, 200);

  // Tagline
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = '500 20px "DM Mono", monospace';
  ctx.fillText(pillar.tagline, 52, 238);

  // Preview Image Window
  const imgX = 52;
  const imgY = 276;
  const imgW = W - 104;
  const imgH = 420;

  ctx.save();
  roundRect(ctx, imgX, imgY, imgW, imgH, 22);
  ctx.clip();
  ctx.fillStyle = "#141414";
  ctx.fillRect(imgX, imgY, imgW, imgH);

  if (loadedImg && loadedImg.complete && loadedImg.naturalWidth > 0) {
    const scale = Math.max(imgW / loadedImg.naturalWidth, imgH / loadedImg.naturalHeight);
    const dw = loadedImg.naturalWidth * scale;
    const dh = loadedImg.naturalHeight * scale;
    ctx.drawImage(
      loadedImg,
      imgX + (imgW - dw) / 2,
      imgY + (imgH - dh) / 2,
      dw,
      dh
    );
  } else {
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let gx = imgX; gx < imgX + imgW; gx += 36) {
      ctx.beginPath();
      ctx.moveTo(gx, imgY);
      ctx.lineTo(gx, imgY + imgH);
      ctx.stroke();
    }
    for (let gy = imgY; gy < imgY + imgH; gy += 36) {
      ctx.beginPath();
      ctx.moveTo(imgX, gy);
      ctx.lineTo(imgX + imgW, gy);
      ctx.stroke();
    }
  }
  ctx.restore();

  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 1.5;
  roundRect(ctx, imgX, imgY, imgW, imgH, 22);
  ctx.stroke();

  // Subtitle
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '600 26px "Plus Jakarta Sans", "Inter", sans-serif';
  ctx.textAlign = "left";
  ctx.fillText(pillar.subtitle, 52, 756);

  // Stack pills (white on black)
  let px = 52;
  const py = 790;
  ctx.font = '500 19px "DM Mono", monospace';
  pillar.stack.slice(0, 3).forEach((tech) => {
    const tw = ctx.measureText(tech).width + 30;
    if (px + tw < W - 52) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.10)";
      roundRect(ctx, px, py, tw, 40, 10);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.2)";
      ctx.lineWidth = 1;
      roundRect(ctx, px, py, tw, 40, 10);
      ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(tech, px + 15, py + 26);
      px += tw + 10;
    }
  });

  // Bottom bar: White pill badge
  ctx.fillStyle = "#FFFFFF";
  roundRect(ctx, 52, H - 140, W - 104, 68, 16);
  ctx.fill();

  ctx.fillStyle = "#525252";
  ctx.font = '500 20px "DM Mono", monospace';
  ctx.textAlign = "left";
  ctx.fillText(pillar.badge, 76, H - 99);

  ctx.fillStyle = "#0A0A0A";
  ctx.font = '800 24px "Plus Jakarta Sans", "Inter", sans-serif';
  ctx.textAlign = "right";
  ctx.fillText(pillar.metric, W - 76, H - 98);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function buildShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  g.addColorStop(0, "rgba(0, 0, 0, 0.28)");
  g.addColorStop(0.5, "rgba(0, 0, 0, 0.10)");
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
