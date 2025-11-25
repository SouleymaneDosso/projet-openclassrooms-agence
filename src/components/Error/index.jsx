import React from 'react';

// ErrorPage.jsx
// Usage: import ErrorPage from './ErrorPage';
// Replace YOUR_PHONE_NUMBER with your WhatsApp number in international format (no + or spaces). Example: 33612345678 for +33 6 12 34 56 78

export default function ErrorPage({ whatsappNumber = "2250712150062", onHomeClick }) {
  const waLink = whatsappNumber && whatsappNumber !== "2250712150062"
    ? `https://wa.me/${whatsappNumber}`
    : 'https://wa.me/';

  return (
    <div className="error-root">
      <style>{`
        :root{
          --bg-1: #0f172a; /* dark navy */
          --bg-2: #0ea5a4; /* teal */
          --accent: #06b6d4; /* cyan */
          --card: rgba(255,255,255,0.04);
          --glass: rgba(255,255,255,0.06);
          --muted: rgba(255,255,255,0.7);
        }
        .error-root{
          min-height:100vh;
          display:flex;
          align-items:center;
          justify-content:center;
          padding:40px 20px;
          background: radial-gradient(1200px 600px at 10% 10%, rgba(14,165,164,0.12), transparent),
                      linear-gradient(180deg, var(--bg-1) 0%, #071029 100%);
          color: #fff;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        }
        .card{
          width:100%;
          max-width:980px;
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border-radius:16px;
          padding:36px;
          box-shadow: 0 10px 30px rgba(2,6,23,0.6), inset 0 1px 0 rgba(255,255,255,0.02);
          display:grid;
          grid-template-columns: 1fr 360px;
          gap:28px;
          align-items:center;
          overflow:hidden;
        }
        .left{
          padding-right:10px;
        }
        .eyebrow{
          display:inline-block;
          background: linear-gradient(90deg, rgba(6,182,212,0.12), rgba(14,165,164,0.08));
          color:var(--accent);
          padding:6px 10px;
          border-radius:999px;
          font-weight:600;
          font-size:13px;
          margin-bottom:14px;
        }
        h1{
          font-size:28px;
          margin:0 0 12px 0;
          line-height:1.05;
        }
        p.lead{
          color:var(--muted);
          margin:0 0 20px 0;
          font-size:15px;
        }
        .actions{
          display:flex;
          gap:12px;
          align-items:center;
        }
        .btn-primary{
          background: linear-gradient(90deg, var(--bg-2), var(--accent));
          color:#04202a;
          border:none;
          padding:12px 16px;
          border-radius:10px;
          font-weight:700;
          cursor:pointer;
          box-shadow: 0 8px 20px rgba(6,182,212,0.12);
        }
        .btn-ghost{
          background:transparent;
          color:var(--muted);
          padding:10px 14px;
          border-radius:10px;
          border:1px solid rgba(255,255,255,0.04);
          cursor:pointer;
        }
        .right{
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border-radius:12px;
          padding:18px;
          display:flex;
          flex-direction:column;
          gap:12px;
          align-items:center;
          justify-content:center;
        }
        .illustration{
          width:120px;height:120px;border-radius:16px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01));
        }
        .muted-small{color:var(--muted);font-size:13px}
        .whatsapp-cta{
          display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:linear-gradient(90deg,#25D366,#128C7E);color:#052018;text-decoration:none;font-weight:700;box-shadow:0 6px 18px rgba(18,140,126,0.18);
        }
        .wa-icon{width:22px;height:22px}
        .floating-wa{
          position:fixed;right:22px;bottom:22px;border-radius:999px;z-index:60;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(2,6,23,0.5);
        }
        /* responsive */
        @media (max-width:880px){
          .card{grid-template-columns:1fr; padding:24px}
          .right{order:-1}
        }
        /* small subtle animation */
        .pulse{animation: pulse 2.2s infinite}
        @keyframes pulse{0%{transform:scale(1)}50%{transform:scale(1.03)}100%{transform:scale(1)} }
      `}</style>

      <div className="card" role="alert">
        <div className="left">
          <span className="eyebrow">Erreur 404</span>
          <h1>Oups — Cette page n'existe pas 🙈</h1>
          <p className="lead">Désolé, on dirait que la page que vous cherchez a été déplacée ou n'existe plus. Pas de panique — on peut revenir en arrière ou je peux t'aider directement via WhatsApp.</p>

          <div className="actions">
            <button className="btn-primary" onClick={() => { if (onHomeClick) onHomeClick(); else window.location.href = '/'; }}>Retour à l'accueil</button>
            <a className="btn-ghost" href={waLink} target="_blank" rel="noopener noreferrer">Contact rapide</a>
          </div>
        </div>

        <div className="right">
          <div className="illustration pulse" aria-hidden>
            <svg width="68" height="68" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 2.21.72 4.252 1.94 5.92L3 22l4.32-0.94A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2Z" stroke="#06b6d4" strokeWidth="1.2"/>
              <path d="M9.3 8.7c.9-.9 2.4-.9 3.3 0 .9.9.9 2.4 0 3.3L8 16l-1.6-3.6c-.9-.9-.9-2.4 0-3.3Z" fill="#06b6d4" opacity="0.14"/>
            </svg>
          </div>

          <div style={{textAlign:'center'}}>
            <div className="muted-small">Besoin d'aide maintenant ?</div>
            <a className="whatsapp-cta" href={waLink} target="_blank" rel="noopener noreferrer">
              <svg className="wa-icon" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg" aria-hidden focusable="false">
                <path fill="#fff" d="M380.9 97.1C339-15.4 255.6-1.9 207.5 17.3 149.4 40.4 96.4 94.5 69.6 156.6c-27.5 63.1-20.9 134.8 19.7 193.2L32 480l137.7-58.3c53.8 30.5 116.5 32.4 171.9 5.6 65.5-31.5 111.3-97.6 115.9-171.7 7.4-115.9-48.4-217.4-96.6-256.7zM224 392c-45.9 0-90.8-13.9-129.1-40.1L80 364l-9.9-33.6C41.2 295.4 32 245 32 192 32 99.3 99.3 32 192 32c59.5 0 112.5 35 137.6 88.1C345.8 169.2 321.8 262.6 224 392z"/>
              </svg>
              <span style={{marginLeft:6}}>Message sur WhatsApp</span>
            </a>
            <div className="muted-small" style={{marginTop:8}}>Ou ajoute : <strong>{whatsappNumber === 'YOUR_PHONE_NUMBER' ? 'votre numéro' : whatsappNumber}</strong></div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <a className="floating-wa" href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Contact WhatsApp">
        <div className="whatsapp-cta" style={{borderRadius:999,padding:'12px 14px'}}>
          <svg className="wa-icon" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg" aria-hidden focusable="false">
            <path fill="#fff" d="M380.9 97.1C339-15.4 255.6-1.9 207.5 17.3 149.4 40.4 96.4 94.5 69.6 156.6c-27.5 63.1-20.9 134.8 19.7 193.2L32 480l137.7-58.3c53.8 30.5 116.5 32.4 171.9 5.6 65.5-31.5 111.3-97.6 115.9-171.7 7.4-115.9-48.4-217.4-96.6-256.7zM224 392c-45.9 0-90.8-13.9-129.1-40.1L80 364l-9.9-33.6C41.2 295.4 32 245 32 192 32 99.3 99.3 32 192 32c59.5 0 112.5 35 137.6 88.1C345.8 169.2 321.8 262.6 224 392z"/>
          </svg>
        </div>
      </a>
    </div>
  );
}
