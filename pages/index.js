import styles from '@/styles/modules/Home.module.scss'
import Default from '@/components/layouts/Default'

export default function Home() {
  return (
    <>
      <Default>
        <main className={styles.main}>
          Homepage
        </main>
      </Default>
    </>
  )
}
