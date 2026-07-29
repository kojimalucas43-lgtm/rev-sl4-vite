import s from './App.module.css'

function App() {

  return (
    <>
      <nav>
        <a href='#s1'>Home</a>
        <a href='#s2'>Sobre</a>
        <a href='#s3'>Produtos</a>
      </nav>

      <main>
          <section id='s1'>
            <h1>Empresa Legal</h1>
          </section>

          <section id='s2'>
            <div className={s.left}>
              <img src='' alt=''></img>
            </div>
            <div className={s.right}>
              <h2>subtitle</h2>
              <p>Lorem ipsum</p>
            </div>
          </section>
            
          <section id='s3'>
            <div className={s.card}>
              <img src='' alt=''></img>
              <div className={s.cardTexts}>
                <h3>Card</h3>
                <p>LOrem Ipsum</p>
              </div>
            </div>

            <div className={s.card}>
              <img src='' alt=''></img>
              <div className={s.cardTexts}>
                <h3>Card</h3>
                <p>LOrem Ipsum</p>
              </div>
            </div>

            <div className={s.card}>
              <img src='' alt=''></img>
              <div className={s.cardTexts}>
                <h3>Card</h3>
                <p>LOrem Ipsum</p>
              </div>
            </div>
          </section>
      </main>

      <footer>
        <a href=''></a>
        <a href=''></a>
        <a href=''></a>
      </footer>
    </>
  )
}

export default App
