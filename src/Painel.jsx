export default function Painel({ senha }) {
  return (
    <div className="painel">
      <h1>Painel</h1>

      <div className="senhaGrande">
        {senha || "A000"}
      </div>
    </div>
  );
}