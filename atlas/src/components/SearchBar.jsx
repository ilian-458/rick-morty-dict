
export default function SearchBar({ id, label, value, onChange, placeholder }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id} type="search" autoComplete="off" placeholder={placeholder}
        value={value} onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
