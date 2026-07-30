import s from './App.module.css'

import card01 from '/01.png'
import card02 from '/02.png'
import card03 from '/03.png'
import card04 from '/04.png'
import rede01 from '/instagram.png'
import rede02 from '/github.png'
import rede03 from '/linkedin.png'


import banner from '/05.png'

function App() {

  return (
    <>
      <nav>
        <a href='#s1'>Home</a>
        <a href='#s2'>Sobre</a>
        <a href='#s3'>Produtos</a>
      </nav>

      <main>
          <section id='s1' className={s.s1}>
            <h1>Empresa Legal</h1>
          </section>

          <section id='s2' className={s.s2}>
            <div className={s.left}>
              <img width={400} src={banner} alt=''></img>
            </div>
            <div className={s.right}>
              <h2>subtitle</h2>
              <p>Lorem ipsum</p>
            </div>
          </section>
            
          <section id='s3' className={s.s3}>
            <div className={s.card}>
              <img width={400} src={card01} alt=''></img>
              <div className={s.cardTexts}>
                <h3>Card</h3>
                <p>LOrem Ipsum</p>
              </div>
            </div>

            <div className={s.card}>
              <img width={400}  src={card02} alt=''></img>
              <div className={s.cardTexts}>
                <h3>Card</h3>
                <p>LOrem Ipsum</p>
              </div>
            </div>

            <div className={s.card}>
              <img width={400}  src={card04} alt=''></img>
              <div className={s.cardTexts}>
                <h3>Card</h3>
                <p>LOrem Ipsum</p>
              </div>
            </div>

            <div className={s.card}>
              <img width={400}  src={card03} alt=''></img>
              <div className={s.cardTexts}>
                <h3>Card</h3>
                <p>LOrem Ipsum</p>
              </div>
            </div>
          </section>
      </main>

      <footer>
        <a href='www.instagram.com'><img width={40} src={rede01}></img></a>
        <a href='www.github.com'><img width={40} src={rede02}></img></a>
        <a href='www.linkedin.com'><img width={40} src={rede03}></img></a>
      </footer>
    </>
  )
}

export default App
