import { HistoryIcon, HouseIcon, SettingsIcon, SunIcon } from 'lucide-react'
import { use, useEffect, useState } from 'react'
import styles from './styles.module.css'

type avaliableThemes = 'dark' | 'light';

export function Menu() {
  const [theme, setTheme] = useState<avaliableThemes>('light');

  function handleThemeChange(
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  ) {
    event.preventDefault();
    setTheme(prevTheme =>{
      const nextTheme = prevTheme === 'dark' ? 'light' : 'dark';
      return nextTheme;
    });
  }

  useEffect(() => {
      document.documentElement.setAttribute('data-theme', theme);
    return () => {
      console.log('O componente esta atualizado', Date.now());
    }
  }, [theme]);

  return (
    <div className={styles.menu}>
      <h1>{theme}</h1>

      <a className={styles.menuLink} href="#">
        <HistoryIcon />
      </a>

      <a className={styles.menuLink} href="#">
        <HouseIcon />
      </a>

      <a className={styles.menuLink} href="#">
        <SettingsIcon />
      </a>

      <a
        className={styles.menuLink}
        href="#"
        aria-label="Mudar tema"
        title="Mudar tema"
        onClick={handleThemeChange}
      >
        <SunIcon />
      </a>
    </div>
  )
}