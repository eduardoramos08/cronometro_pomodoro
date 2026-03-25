import { Copyright } from 'lucide-react'
import styles from './styles.module.css'

export function Footer(){
    return (
        <>
            <footer className={styles.footer}>
                <a href="">entenda como funciona a técnica pomodoro</a>
                <a href="">
                    Cronometro Pomodoro <Copyright/> {new Date().getFullYear()} - feito com o ❤️
                </a>
            </footer>
        </>
    )
}