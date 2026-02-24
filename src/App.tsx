import './App.css'

function App() {
  return (
    <div className="app-container">
      {/* Skip Navigation Link for accessibility */}
      <a href="#main-content" className="skip-link">Ana içeriğe atla</a>

      <header>
        <nav aria-label="Ana Navigasyon">
          <ul>
            <li><a href="#hakkimda">Hakkımda</a></li>
            <li><a href="#projeler">Projeler</a></li>
            <li><a href="#iletisim">İletişim</a></li>
          </ul>
        </nav>
      </header>

      <main id="main-content">
        <h1>Yusuf Kurnaz - Portfolyo</h1>

        <section id="hakkimda">
          <h2>Hakkımda</h2>
          <figure>
            <img src="https://via.placeholder.com/150" alt="Yusuf Kurnaz'ın profil fotoğrafı" />
            <figcaption>Yusuf Kurnaz - Bilgisayar Mühendisi Adayı</figcaption>
          </figure>
          <p>Web teknolojileri ve modern yazılım süreçleri üzerine çalışmalar yapıyorum.</p>
          <h3>Yetenekler</h3>
          <ul>
            <li>React & TypeScript</li>
            <li>Semantik HTML5 & CSS3</li>
            <li>Git & GitHub</li>
          </ul>
        </section>

        <section id="projeler">
          <h2>Projelerim</h2>
          <article>
            <h3>LAB-1: Ortam Kurulumu</h3>
            <p>Vite ve React kullanarak ilk modern web projesi altyapısını kurdum.</p>
          </article>
          <article>
            <h3>LAB-2: Semantik Web</h3>
            <p>Erişilebilirlik ve semantik HTML5 prensiplerini uyguladığım portfolyo çalışması.</p>
          </article>
        </section>

        <section id="iletisim">
          <h2>İletişim</h2>
          <form action="#" method="POST" noValidate>
            <fieldset>
              <legend>İletişim Formu</legend>

              <div className="form-group">
                <label htmlFor="name">Ad Soyad:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  aria-describedby="name-error"
                />
                <small id="name-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="email">E-posta:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  aria-describedby="email-error"
                />
                <small id="email-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="message">Mesajınız:</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  aria-describedby="message-error"
                ></textarea>
                <small id="message-error" className="error-msg" role="alert"></small>
              </div>

              <button type="submit">Gönder</button>
            </fieldset>
          </form>
        </section>
      </main>

      <footer>
        <p>&copy; 2025 Yusuf Kurnaz. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  )
}

export default App
