import styles from './styles.module.css'

type HeadingProps = {
    children: React.ReactNode;
}

export function Heading({ children }: HeadingProps) {
    return (
        <div className={styles.heading}>
            <h1 className={styles.content}>
                {children}
            </h1>
        </div>
    )
}