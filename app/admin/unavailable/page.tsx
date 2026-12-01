export default function Unavailable() {
  return (
    <div className="auth"><div className="card"><div className="brand" style={{ border: 0, padding: 0 }}><b>DISCO SUNDAYS</b><div className="ttl">Website Control Center</div></div>
      <h1>Database not connected</h1>
      <p>The dashboard needs its database. In Vercel, install <b>Neon</b> from the Marketplace and connect it to the <b>disco-sundays-website</b> project (Production and Preview), then redeploy. The public website keeps working meanwhile.</p>
    </div></div>
  );
}
