import styles from './styles.module.css'

const HomeComponent = () => {
  return (
    <div className={`d-flex justify-content-center align-items-center ${styles.contentContainer}`}>
      <div className="text-center">
        <h1 className="display-4">Welcome to Tournament Software</h1>
        <p className="lead">Manage your tournament entries and view results easily.</p>
      </div>
    </div>
  )
}

export default HomeComponent