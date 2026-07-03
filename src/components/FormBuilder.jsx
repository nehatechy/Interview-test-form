import FieldForm from "./FieldForm";
import FieldList from "./FieldList";

function FormBuilder({ formSchema, setFormSchema }) {
  return (
    <div className="container">

      <FieldForm
        formSchema={formSchema}
        setFormSchema={setFormSchema}
      />

      <hr />

      <FieldList
        formSchema={formSchema}
        setFormSchema={setFormSchema}
      />

    </div>
  );
}

export default FormBuilder;