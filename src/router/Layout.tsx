import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import styles from "./Layout.module.css";

export default function Layout() {
  return (
    <div className={styles.shell}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
