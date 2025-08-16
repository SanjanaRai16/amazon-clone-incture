export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="form-control"
      placeholder="Search products..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
