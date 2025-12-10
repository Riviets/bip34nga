import {
  Admin,
  Resource,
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
  defaultDarkTheme,
} from "react-admin";
import dataProvider from "../services/admin/dataProvider";
import ProtectedRoute from "../components/ProtectedRoute";

// Список продуктів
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

// Форма для редагування та створення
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

// Редагування продукту
const ProductEdit = () => (
  <Edit>
    <ProductForm />
  </Edit>
);

// Створення продукту
const ProductCreate = () => (
  <Create>
    <ProductForm />
  </Create>
);

const AdminPage = () => {
  return (
    <ProtectedRoute>
      <Admin
        basename="/admin"
        dataProvider={dataProvider}
        theme={defaultDarkTheme}
      >
        <Resource
          name="products"
          list={ProductList}
          edit={ProductEdit}
          create={ProductCreate}
        />
      </Admin>
    </ProtectedRoute>
  );
};

export default AdminPage;
