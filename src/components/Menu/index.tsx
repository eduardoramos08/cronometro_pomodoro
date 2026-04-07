import { HistoryIcon, HouseIcon, MoonIcon, SettingsIcon, SunIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import styles from './styles.module.css'

type avaliableThemes = 'dark' | 'light';

export function Menu() {
  const [theme, setTheme] = useState<avaliableThemes>(() => {
    const storageTheme = localStorage.getItem('theme') as avaliableThemes;
    return storageTheme || 'dark';
  });

  function handleThemeChange(
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  ) {
    event.preventDefault();
    setTheme(prevTheme => 
      prevTheme === 'dark' ? 'light' : 'dark'
    );
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <nav className={styles.menu}>
      
      <a 
        className={styles.menuLink} 
        href="#" 
        aria-label='Ir para home'
        title='Ir para home'
      >
        <HouseIcon/>
      </a>

      <a 
        className={styles.menuLink} 
        href="#" 
        aria-label='Ir para historico'
        title='Ir para historico'
      >
        <HistoryIcon/>
      </a>

      <a 
        className={styles.menuLink} 
        href="#"
        aria-label='Configurações'
        title='Configurações'
      >
        <SettingsIcon />
      </a>

      <a
        className={styles.menuLink}
        href="#"
        aria-label="Mudar tema"
        title="Mudar tema"
        onClick={handleThemeChange}
      >
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </a>

    </nav>
  )
}