import styles from './styles.module.css'

type HeadingProps = {
    children: React.ReactNode;
}

export function Heading({ children }: HeadingProps) {
    return (
        <h1 className={styles.container}>
            <h1 className={styles.content}>
                {children}
            </h1>
        </h1>
    )
}