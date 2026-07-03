import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";

import FormBuilder from "./FormBuilder";
import FormRenderer from "./Renderer";

function TabsComponent({ formSchema, setFormSchema }) {
  return (
    <Tabs
      defaultActiveKey="builder"
      id="form-builder-tabs"
      className="mb-3"
    >
      <Tab eventKey="builder" title="Form Builder">
        <FormBuilder
          formSchema={formSchema}
          setFormSchema={setFormSchema}
        />
      </Tab>

      <Tab eventKey="preview" title="Preview">
        <FormRenderer formSchema={formSchema} />
      </Tab>
    </Tabs>
  );
}

export default TabsComponent;