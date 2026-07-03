import { useState } from "react";

function FieldCard({
  field,
  index,
  moveUp,
  moveDown,
  handleDelete,
  totalFields,
}) {
  return (
    <div className="card p-3 mt-3">
      <h5>{field.label}</h5>

      <p>
        <strong>Type:</strong> {field.type}
      </p>

      <p>
        <strong>Required:</strong>{" "}
        {field.required ? "Yes" : "No"}
      </p>

      {field.type === "dropdown" && (
        <>
          <strong>Options:</strong>

          <ul>
            {field.options.map((option, i) => (
              <li key={i}>{option}</li>
            ))}
          </ul>
        </>
      )}

      <button
        className="btn btn-secondary me-2"
        onClick={() => moveUp(index)}
        disabled={index === 0}
      >
        ↑ Up
      </button>

      <button
        className="btn btn-secondary me-2"
        onClick={() => moveDown(index)}
        disabled={index === totalFields - 1}
      >
        ↓ Down
      </button>

      <button
        className="btn btn-danger"
        onClick={() => handleDelete(field.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default FieldCard;


