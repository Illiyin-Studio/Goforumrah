import styles from '@/styles/modules/Home.module.scss'
import Default from '@/components/layouts/Default'

export default function Home() {
  return (
    <>
      <Default>
        <main className={styles.main}>
          Homepage

          <div className="dropdown">
            <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
              Dropdown button
            </button>
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Action</a></li>
              <li><a className="dropdown-item" href="#">Another action</a></li>
              <li><a className="dropdown-item" href="#">Something else here</a></li>
            </ul>
          </div>
        </main>
      </Default>
    </>
  )
}
