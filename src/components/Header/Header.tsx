import { useState } from "react";
import { Link } from "react-router";
import styles from "./Header.module.css";
import logo from "../../../public/assets/logo.png";

export default function Header() {
  const [isBurgerOpen, setIsBurgerOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className={styles.headerWrapper}>
      <div className={styles.header}>
        {/* Логотип и навигация сайта */}
        <div className={styles.navigationWrapper}>
          <Link to="/" className={styles.logo}>
            <img src={logo} alt="logo" />
          </Link>

          <nav
            className={`${styles.navigation} ${isBurgerOpen ? styles.navigationMobileOpen : ""}`}
          >
            <ul className={styles.navigationList}>
              <li className={styles.navigationItem}>
                <Link to="/questions">База вопросов</Link>
              </li>
              <li className={styles.navigationItem}>Тренажер</li>
              <li className={styles.navigationItem}>Материалы</li>
            </ul>

            {/* Меню подготовки с анимированной стрелочкой */}
            <div
              className={styles.dropdown}
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span
                className={`${styles.arrow} ${isDropdownOpen ? styles.arrowOpen : ""}`}
              >
                {">"}
              </span>
              <span>Подготовка</span>

              {isDropdownOpen && (
                <ul className={styles.dropdownMenu}>
                  <li className={styles.navigationItem}>
                    <Link to="/collections">Коллекции</Link>
                  </li>
                  <li className={styles.navigationItem}>Собеседования</li>
                </ul>
              )}
            </div>
          </nav>
        </div>

        {/* Секция кнопок авторизации */}
        <div className={styles.authenticationWrapper}>
          <button className={styles.enter}>Вход</button>
          <button className={styles.registration}>Регистрация</button>

          <button
            className={styles.burger}
            onClick={() => setIsBurgerOpen(!isBurgerOpen)}
            aria-label="Открыть меню"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </div>
  );
}
