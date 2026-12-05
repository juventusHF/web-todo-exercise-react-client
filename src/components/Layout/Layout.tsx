import {NavLink, Outlet} from "react-router";
import styles from "./Layout.module.css";

export function Layout() {
  return (
    <div className={styles.layout}>
      <nav className={styles.nav}>
        <h2 className={styles.navTitle}>Navigation</h2>
        <NavLink to="create" className={({isActive}) => isActive ? styles.linkActive : styles.link}>Create</NavLink>
        <NavLink to="list" className={({isActive}) => isActive ? styles.linkActive : styles.link}>List</NavLink>
      </nav>
      <main className={styles.content}>
        <h1 className={styles.title}>Todos</h1>
        <Outlet/>
      </main>
    </div>
  );
}
