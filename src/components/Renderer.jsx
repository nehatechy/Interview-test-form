import { useState } from "react";

function FormRenderer({ formSchema }) {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  // Handle Input Change
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field.id]: value,
    }));

    // Remove error while typing
    setErrors((prev) => ({
      ...prev,
      [field.id]: "",
    }));
  };

  // Validate Form
  const validateForm = () => {
    let newErrors = {};

    formSchema.forEach((field) => {
      if (field.required) {
        const value = formData[field.id];

        if (
          value === undefined ||
          value === "" ||
          value === false
        ) {
          newErrors[field.id] = `${field.label} is required`;
        }
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setSubmittedData(formData);
    }
  };

  return (
    <div className="container mt-4">

      <h3>Preview Form</h3>

      {formSchema.length === 0 ? (
        <p>No fields available.</p>
      ) : (
        <form onSubmit={handleSubmit}>

          {formSchema.map((field) => (
            <div key={field.id} className="mb-3">

              <label className="form-label">
                {field.label}

                {field.required && (
                  <span className="text-danger"> *</span>
                )}
              </label>

              {/* Text */}

              {field.type === "text" && (
                <input
                  type="text"
                  className="form-control"
                  value={formData[field.id] || ""}
                  onChange={(e) =>
                    handleChange(field, e.target.value)
                  }
                />
              )}

              {/* Number */}

              {field.type === "number" && (
                <input
                  type="number"
                  className="form-control"
                  value={formData[field.id] || ""}
                  onChange={(e) =>
                    handleChange(field, e.target.value)
                  }
                />
              )}

              {/* Dropdown */}

              {field.type === "dropdown" && (
                <select
                  className="form-select"
                  value={formData[field.id] || ""}
                  onChange={(e) =>
                    handleChange(field, e.target.value)
                  }
                >
                  <option value="">Select</option>

                  {field.options.map((option, index) => (
                    <option key={index} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              )}

              {/* Checkbox */}

              {field.type === "checkbox" && (
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={formData[field.id] || false}
                    onChange={(e) =>
                      handleChange(field, e.target.checked)
                    }
                  />
                </div>
              )}

              {/* Error */}

              {errors[field.id] && (
                <p className="text-danger mt-1">
                  {errors[field.id]}
                </p>
              )}

            </div>
          ))}

          <button className="btn btn-primary" type="submit">
            Submit
          </button>

        </form>
      )}

      {/* JSON Output */}

      {submittedData && (
        <div className="mt-4">

          <h4>Submitted JSON</h4>

          <pre
            style={{
              background: "#f4f4f4",
              padding: "15px",
              borderRadius: "5px",
            }}
          >
            {JSON.stringify(submittedData, null, 2)}
          </pre>

        </div>
      )}

    </div>
  );
}

export default FormRenderer;