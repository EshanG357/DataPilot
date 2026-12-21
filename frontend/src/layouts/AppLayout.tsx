
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

interface AppLayoutProps {
  children: any;
}

export default function AppLayout(props: AppLayoutProps) {
  return (
    <div class="app-shell">
      <Sidebar />

      <div class="main-area">
        <Header />

        <main class="page-content">
          {props.children}
        </main>
      </div>
    </div>
  );
}
