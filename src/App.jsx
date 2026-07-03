import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import TabsComponent from "./components/Tabs";

function App() {
  // Main State
  const [formSchema, setFormSchema] = useState([]);

  // Load form schema from localStorage
  useEffect(() => {
    const savedSchema = localStorage.getItem("formSchema");

    if (savedSchema) {
      setFormSchema(JSON.parse(savedSchema));
    }
  }, []);

  // Save schema whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "formSchema",
      JSON.stringify(formSchema)
    );
  }, [formSchema]);

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        Dynamic Form Builder
      </h2>

      <TabsComponent
        formSchema={formSchema}
        setFormSchema={setFormSchema}
      />

    </div>
  );
}

export default App;