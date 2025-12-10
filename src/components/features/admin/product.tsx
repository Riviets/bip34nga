import {
  List,
  Datagrid,
  TextField,
  NumberField,
  BooleanField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  NumberInput,
  BooleanInput,
} from "react-admin";

const ProductList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="name" />
      <NumberField
        source="price"
        options={{ style: "currency", currency: "USD" }}
      />
      <NumberField source="bonusRate" />
      <NumberField source="maxBonusPaymentPercent" />
      <TextField source="description" />
      <NumberField source="rating" />
      <BooleanField source="isInStock" />
    </Datagrid>
  </List>
);

const ProductForm = () => (
  <SimpleForm>
    <TextInput source="name" required fullWidth />
    <NumberInput source="price" required />
    <NumberInput source="bonusRate" defaultValue={0} step={0.01} />
    <NumberInput source="maxBonusPaymentPercent" defaultValue={0} step={0.01} />
    <TextInput source="description" multiline rows={4} fullWidth />
    <NumberInput source="rating" defaultValue={0} />
    <BooleanInput source="isInStock" defaultValue={true} />
    <TextInput source="imageUrl" fullWidth />
  </SimpleForm>
);

const ProductEdit = () => (
  <Edit>
    <ProductForm />
  </Edit>
);

const ProductCreate = () => (
  <Create>
    <ProductForm />
  </Create>
);

export { ProductList, ProductForm, ProductEdit, ProductCreate };
