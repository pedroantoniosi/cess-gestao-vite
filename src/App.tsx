import AppRoutes from "@/routes";
import ScrollManager from "@/routes/ScrollManager";

export default function App() {
  return (
    <>
      <ScrollManager />
      <AppRoutes />
    </>
  );
}
