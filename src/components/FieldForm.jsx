import { useState } from "react";
import FieldCard from "./FieldCard";

function FieldForm({ formSchema, setFormSchema }) {
  const [label, setLabel] = useState("");
  const [type, setType] = useState("text");
  const [required, setRequired] = useState(false);
  const [option, setOption] = useState("");
  const [options, setOptions] = useState([]);

  // Add Dropdown Option
  function handleAddOption() {
    if (option.trim() === "") return;

    setOptions([...options, option]);
    setOption("");
  }

  // Remove Dropdown Option
  function handleRemoveOption(index) {
    const updatedOptions = options.filter((_, i) => i !== index);
    setOptions(updatedOptions);
  }

  // Add New Field
  function handleAddField() {
    if (label.trim() === "") {
      alert("Please enter field label");
      return;
    }

    const newField = {
      id: Date.now(),
      label,
      type,
      required,
      options: type === "dropdown" ? options : [],
    };

    setFormSchema([...formSchema, newField]);

    // Reset Form
    setLabel("");
    setType("text");
    setRequired(false);
    setOption("");
    setOptions([]);
  }

  // Delete Field
  function handleDelete(id) {
    const updated = formSchema.filter((field) => field.id !== id);
    setFormSchema(updated);
  }

  // Move Up
  function moveUp(index) {
    if (index === 0) return;

    const updated = [...formSchema];

    [updated[index], updated[index - 1]] = [
      updated[index - 1],
      updated[index],
    ];

    setFormSchema(updated);
  }

  function moveDown(index) {
    if (index === formSchema.length - 1) return;

    const updated = [...formSchema];

    [updated[index], updated[index + 1]] = [
      updated[index + 1],
      updated[index],
    ];

    setFormSchema(updated);
  }

  return (
    <div className="container">

      <h3>Create New Field</h3>

      {/* Label */}
      <div className="mb-3">
        <label>Field Label</label>

        <input
          type="text"
          className="form-control"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
      </div>

      {/* Type */}
      <div className="mb-3">
        <label>Field Type</label>

        <select
          className="form-select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="text">Text</option>
          <option value="number">Number</option>
          <option value="dropdown">Dropdown</option>
          <option value="checkbox">Checkbox</option>
        </select>
      </div>

      {/* Required */}
      <div className="form-check mb-3">
        <input
          type="checkbox"
          className="form-check-input"
          checked={required}
          onChange={(e) => setRequired(e.target.checked)}
        />

        <label className="form-check-label">
          Required
        </label>
      </div>

      {/* Dropdown Options */}
      {type === "dropdown" && (
        <>
          <div className="d-flex gap-2 mb-3">
            <input
              type="text"
              className="form-control"
              value={option}
              placeholder="Enter option"
              onChange={(e) => setOption(e.target.value)}
            />

            <button
              className="btn btn-primary"
              onClick={handleAddOption}
            >
              Add Option
            </button>
          </div>

          <ul className="list-group mb-3">
            {options.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between"
              >
                {item}

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleRemoveOption(index)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <button
        className="btn btn-success mb-4"
        onClick={handleAddField}
      >
        Add Field
      </button>
    </div>
  );
}

export default FieldForm;