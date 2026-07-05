export default function FormField({ label, placeholder, full, type = "text", value, onChange, name, required }) {
  return (
    <div className="form-field" style={{ gridColumn: full ? "1 / -1" : "auto" }}>
      <label>
        {label}
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
        />
      </label>
    </div>
  );
}
