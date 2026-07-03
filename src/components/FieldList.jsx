import React from "react";

function FieldList({ formSchema, setFormSchema }) {

  // Delete Field
  const handleDelete = (id) => {
    const updatedFields = formSchema.filter((field) => field.id !== id);
    setFormSchema(updatedFields);
  };

  // Move Field Up
  const moveUp = (index) => {
    if (index === 0) return;

    const updatedFields = [...formSchema];

    [updatedFields[index], updatedFields[index - 1]] = [
      updatedFields[index - 1],
      updatedFields[index],
    ];

    setFormSchema(updatedFields);
  };

  // Move Field Down
  const moveDown = (index) => {
    if (index === formSchema.length - 1) return;

    const updatedFields = [...formSchema];

    [updatedFields[index], updatedFields[index + 1]] = [
      updatedFields[index + 1],
      updatedFields[index],
    ];

    setFormSchema(updatedFields);
  };

  return (
    <div className="mt-4">
      <h3>Added Fields</h3>

      {formSchema.length === 0 ? (
        <p>No fields added yet.</p>
      ) : (
        formSchema.map((field, index) => (
          <div
            key={field.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
            }}
          >
            <p>
              <strong>Label:</strong> {field.label}
            </p>

            <p>
              <strong>Type:</strong> {field.type}
            </p>

            <p>
              <strong>Required:</strong>{" "}
              {field.required ? "Yes" : "No"}
            </p>

            {field.type === "dropdown" && (
              <div>
                <strong>Options:</strong>
                <ul>
                  {field.options.map((option, i) => (
                    <li key={i}>{option}</li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={() => moveUp(index)}
              disabled={index === 0}
            >
              ↑ Up
            </button>

            <button
              onClick={() => moveDown(index)}
              disabled={index === formSchema.length - 1}
              style={{ marginLeft: "10px" }}
            >
              ↓ Down
            </button>

            <button
              onClick={() => handleDelete(field.id)}
              style={{
                marginLeft: "10px",
                background: "red",
                color: "white",
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default FieldList;