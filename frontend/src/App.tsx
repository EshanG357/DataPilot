
import { Router } from "./app/router";
import AppLayout from "./layouts/AppLayout";

export default function App() {
  return (
    <Router>
      {(props) => (
        <AppLayout>
          {props.children}
        </AppLayout>
      )}
    </Router>
  );
}
