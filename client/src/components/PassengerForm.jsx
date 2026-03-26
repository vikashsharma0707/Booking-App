// client/src/components/PassengerForm.jsx
export default function PassengerForm({ passengers, onChange, onAdd, onRemove }) {
  return (
    <div className="passenger-form">
      <h3>Passenger Details</h3>
      {passengers.map((p, index) => (
        <div key={index} className="passenger-row">
          <h4>Passenger {index + 1}</h4>
          <input
            type="text"
            placeholder="Full Name"
            value={p.name}
            onChange={(e) => onChange(index, 'name', e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Age"
            value={p.age}
            onChange={(e) => onChange(index, 'age', e.target.value)}
            required
          />
          <select
            value={p.gender}
            onChange={(e) => onChange(index, 'gender', e.target.value)}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          {passengers.length > 1 && (
            <button onClick={() => onRemove(index)} className="remove-btn">
              Remove
            </button>
          )}
        </div>
      ))}

      <button onClick={onAdd} className="add-passenger-btn">
        + Add Passenger
      </button>
    </div>
  );
}