export default function SpiceCard({ spice, onAdd }) {
  return (
    <div style={{ marginBottom: "2rem" }}>
      <h2>{spice.name}</h2>
      <img src={spice.image} alt={spice.name} />
      <p>{spice.description}</p>
      <p>Price: ₹{spice.price}</p>
      <button onClick={() => onAdd(spice)}>Add to Cart</button>
    </div>
  );
}