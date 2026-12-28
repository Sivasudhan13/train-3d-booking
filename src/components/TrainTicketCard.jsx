import React, { useMemo } from 'react';
import { COACHES, berthLabel } from '../constants';

export default function TrainTicketCard({ cur, sel, who, payMeta, price, onBookAnother }) {
  const coachName = COACHES[cur][0];
  const berths = [...sel].map((n) => berthLabel(cur, n)).join(', ');
  const pnr = useMemo(() => {
    const seed = (who.length * 137 + cur * 911 + sel.size * 53) % 9000;
    return `451-${2840000 + seed}`;
  }, [who, cur, sel.size]);

  const journeyDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }, []);

  const handleDownload = () => {
    const W = 1040;
    const H = 440;
    const canvas = document.createElement('canvas');
    canvas.width = W * 2;
    canvas.height = H * 2;
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);

    // Transparent background around notched ticket
    ctx.clearRect(0, 0, W, H);

    // Helper for notched train ticket silhouette
    const drawTicketShape = (x, y, w, h, r, notchX, notchR) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(notchX - notchR, y);
      ctx.arc(notchX, y, notchR, Math.PI, 0, true);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(notchX + notchR, y + h);
      ctx.arc(notchX, y + h, notchR, 0, Math.PI, true);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    const pad = 16;
    const tw = W - pad * 2;
    const th = H - pad * 2;
    const stubX = W - 260;

    // Soft drop shadow
    ctx.save();
    ctx.shadowColor = 'rgba(10, 10, 14, 0.22)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 10;
    drawTicketShape(pad, pad, tw, th, 22, stubX, 16);
    ctx.fillStyle = '#fcfaf4';
    ctx.fill();
    ctx.restore();

    // Clip to ticket silhouette
    ctx.save();
    drawTicketShape(pad, pad, tw, th, 22, stubX, 16);
    ctx.clip();

    // Top railway header band
    ctx.fillStyle = '#111113';
    ctx.fillRect(pad, pad, tw, 64);

    // Subtle red stripe
    ctx.fillStyle = '#d71921';
    ctx.fillRect(pad, pad + 64, tw, 4);

    // Header text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px "Space Grotesk", sans-serif';
    ctx.fillText('SOUTHERN RAILWAY  •  PAMBAN EXPRESS (16851)', pad + 26, pad + 38);
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '12px "Space Mono", monospace';
    ctx.fillText('ELECTRONIC RESERVATION SLIP (DEMO)', pad + 26, pad + 55);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px "Space Mono", monospace';
    ctx.fillText(`PNR: ${pnr}`, stubX + 24, pad + 42);

    // Watermark diagonal text
    ctx.save();
    ctx.translate(380, 260);
    ctx.rotate(-0.18);
    ctx.fillStyle = 'rgba(17, 17, 19, 0.04)';
    ctx.font = 'bold 48px "Space Grotesk", sans-serif';
    ctx.fillText('PAMBAN EXPRESS', -160, 0);
    ctx.restore();

    // Route Banner
    ctx.fillStyle = '#111113';
    ctx.font = 'bold 34px "Space Grotesk", sans-serif';
    ctx.fillText('MS', pad + 28, pad + 124);
    ctx.fillText('RMM', pad + 310, pad + 124);

    ctx.fillStyle = '#52525b';
    ctx.font = '13px "Inter", sans-serif';
    ctx.fillText('CHENNAI EGMORE', pad + 28, pad + 144);
    ctx.fillText('RAMESWARAM', pad + 310, pad + 144);

    // Arrow line between MS and RMM
    ctx.strokeStyle = '#d71921';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(pad + 96, pad + 114);
    ctx.lineTo(pad + 292, pad + 114);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#d71921';
    ctx.font = 'bold 12px "Space Mono", monospace';
    ctx.fillText('2.06 KM SEA BRIDGE', pad + 126, pad + 105);

    // Details Grid
    const infoY = pad + 195;
    const drawField = (label, val, fx, fy) => {
      ctx.fillStyle = '#71717a';
      ctx.font = '11px "Space Mono", monospace';
      ctx.fillText(label, fx, fy);
      ctx.fillStyle = '#111113';
      ctx.font = 'bold 17px "Inter", sans-serif';
      ctx.fillText(val, fx, fy + 22);
    };

    drawField('PASSENGER', who || 'Guest', pad + 28, infoY);
    drawField('COACH / CLASS', coachName, pad + 250, infoY);
    drawField('BERTH / SEAT', berths || 'Auto', pad + 455, infoY);

    drawField('JOURNEY DATE', journeyDate, pad + 28, infoY + 68);
    drawField('PHONE', payMeta?.phone || 'Demo User', pad + 250, infoY + 68);
    drawField('TOTAL FARE', `₹${price} (PAID DEMO)`, pad + 455, infoY + 68);

    // Perforated vertical tear line
    ctx.strokeStyle = '#a1a1aa';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(stubX, pad + 72);
    ctx.lineTo(stubX, pad + th - 12);
    ctx.stroke();
    ctx.setLineDash([]);

    // Right Stub Content
    ctx.fillStyle = '#71717a';
    ctx.font = '11px "Space Mono", monospace';
    ctx.fillText('BOARDING PASS', stubX + 24, pad + 104);
    ctx.fillStyle = '#111113';
    ctx.font = 'bold 20px "Space Grotesk", sans-serif';
    ctx.fillText('MS → RMM', stubX + 24, pad + 132);

    drawField('BERTH', berths || 'Auto', stubX + 24, pad + 168);
    drawField('FARE', `₹${price}`, stubX + 24, pad + 226);

    // Stamp
    ctx.save();
    ctx.translate(stubX + 120, pad + 220);
    ctx.rotate(-0.2);
    ctx.strokeStyle = '#d71921';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-42, -16, 84, 30);
    ctx.fillStyle = '#d71921';
    ctx.font = 'bold 13px "Space Mono", monospace';
    ctx.fillText('CONFIRMED', -36, 4);
    ctx.restore();

    // Barcode at bottom of stub
    for (let i = 0; i < 38; i++) {
      const bw = i % 3 === 0 ? 3 : 1.5;
      ctx.fillStyle = '#111113';
      ctx.fillRect(stubX + 24 + i * 5.2, pad + th - 66, bw, 36);
    }

    // Bottom footer bar
    ctx.fillStyle = '#f1f1f4';
    ctx.fillRect(pad, pad + th - 40, stubX - pad, 40);
    ctx.fillStyle = '#52525b';
    ctx.font = '11px "Space Mono", monospace';
    ctx.fillText('TTR VERIFIED • DEMO TICKET (NOT FOR ACTUAL RAIL TRAVEL)', pad + 28, pad + th - 16);

    ctx.restore();

    // Outer subtle border
    drawTicketShape(pad, pad, tw, th, 22, stubX, 16);
    ctx.strokeStyle = 'rgba(17, 17, 19, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const link = document.createElement('a');
    link.download = `pamban-express-ticket-${pnr}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="step-block">
      <div className="real-ticket-shell">
        <div className="real-ticket-main">
          <div className="real-ticket-header">
            <div>
              <strong>SOUTHERN RAILWAY • PAMBAN EXPRESS (16851)</strong>
              <span>ELECTRONIC RESERVATION SLIP (DEMO)</span>
            </div>
            <div className="real-ticket-pnr">PNR: {pnr}</div>
          </div>

          <div className="real-ticket-body">
            <div className="real-ticket-route">
              <div>
                <strong>MS</strong>
                <span>CHENNAI EGMORE</span>
              </div>
              <div className="real-route-line">
                <span>2.06 KM SEA BRIDGE</span>
                <i />
              </div>
              <div>
                <strong>RMM</strong>
                <span>RAMESWARAM</span>
              </div>
            </div>

            <div className="real-ticket-grid">
              <div>
                <label>PASSENGER</label>
                <span>{who}</span>
              </div>
              <div>
                <label>COACH / CLASS</label>
                <span>{coachName}</span>
              </div>
              <div>
                <label>BERTH / SEAT</label>
                <span>{berths}</span>
              </div>
              <div>
                <label>DATE</label>
                <span>{journeyDate}</span>
              </div>
              <div>
                <label>PHONE</label>
                <span>{payMeta?.phone || 'Demo User'}</span>
              </div>
              <div>
                <label>TOTAL FARE</label>
                <span>₹{price} (PAID)</span>
              </div>
            </div>
          </div>

          <div className="real-ticket-foot">
            TTR S. MURUGAN VERIFIED • DEMO TICKET (NO REAL PAYMENT)
          </div>
        </div>

        <div className="real-ticket-stub">
          <span className="stub-tag">BOARDING STUB</span>
          <strong className="stub-route">MS → RMM</strong>
          <div className="stub-meta">
            <span>BERTH: {berths}</span>
            <span>FARE: ₹{price}</span>
          </div>
          <div className="stub-stamp">CONFIRMED</div>
          <div className="stub-barcode" aria-hidden="true" />
        </div>
      </div>

      <div className="row" style={{ marginTop: 16 }}>
        <button type="button" className="go" onClick={handleDownload}>
          ⬇ Download Ticket (PNG)
        </button>
        <button type="button" onClick={onBookAnother}>
          Innoru ticket
        </button>
      </div>
    </div>
  );
}
