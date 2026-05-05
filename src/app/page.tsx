const phone = "054-242-3921";
const phoneHref = "tel:0542423921";
const whatsappHref =
  "https://wa.me/972542423921?text=%D7%94%D7%99%D7%99%20%D7%90%D7%9C%D7%95%D7%9F%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%A2%D7%9C%20%D7%A9%D7%99%D7%A2%D7%95%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99";

const subjects = [
  {
    title: "מתמטיקה",
    tag: "יסודי, חטיבה ותיכון",
    description:
      "סגירת פערים, חיזוק יסודות, הכנה למבחנים ולבגרות, עם הסברים פשוטים והרבה תרגול ממוקד.",
  },
  {
    title: "אנגלית",
    tag: "קריאה, כתיבה ודיבור",
    description:
      "שיפור ביטחון בשפה, הרחבת אוצר מילים, דקדוק, הבנת הנקרא והכנה לבחינות בצורה רגועה ומעשית.",
  },
  {
    title: "תכנות",
    tag: "Python, JavaScript ו-Web",
    description:
      "לימוד מהבסיס, פתרון תרגילים, חשיבה אלגוריתמית והכנה לפרויקטים או לבגרות במדעי המחשב.",
  },
];

const processSteps = [
  "מבינים איפה התלמיד נמצא ומה המטרה הקרובה.",
  "בונים תוכנית קצרה וברורה לשיפור אמיתי.",
  "מתרגלים יחד, מקבלים משוב, ומתקדמים משיעור לשיעור.",
];

const benefits = [
  "שיעורים אישיים אונליין או פרונטליים לפי הצורך",
  "קצב לימוד שמותאם לתלמיד ולא להפך",
  "מעקב אחרי התקדמות וחומרי תרגול בין שיעורים",
  "הכנה ממוקדת למבחנים, עבודות ובגרויות",
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar" aria-label="ניווט ראשי">
        <a className="brand" href="#top" aria-label="אלון פרץ - דף הבית">
          <span className="brand-mark">א</span>
          <span>
            <strong>אלון פרץ</strong>
            <small>מורה פרטי</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="קישורי דף">
          <a href="#subjects">מקצועות</a>
          <a href="#method">איך זה עובד</a>
          <a href="#pricing">מחירים</a>
          <a href="#contact">יצירת קשר</a>
        </nav>
      </header>

      <section id="top" className="hero section-band">
        <div className="hero-copy">
          <p className="eyebrow">שיעורים פרטיים במתמטיקה, אנגלית ותכנות</p>
          <h1>לימוד אישי שמחזיר ביטחון ומוביל לתוצאות.</h1>
          <p className="lead">
            אני עוזר לתלמידים להבין את החומר באמת, לסגור פערים בלי לחץ,
            ולהגיע מוכנים יותר למבחנים, עבודות ובגרויות.
          </p>

          <div className="hero-actions">
            <a className="button primary" href={whatsappHref} target="_blank" rel="noreferrer">
              שליחת הודעה ב-WhatsApp
            </a>
            <a className="button secondary" href={phoneHref}>
              {phone}
            </a>
          </div>

          <dl className="trust-strip" aria-label="פרטים חשובים">
            <div>
              <dt>מקצועות</dt>
              <dd>3</dd>
            </div>
            <div>
              <dt>משך שיעור</dt>
              <dd>60 דק׳</dd>
            </div>
            <div>
              <dt>למידה</dt>
              <dd>אישי / קבוצה</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual" aria-label="כרטיס שיעור לדוגמה">
          <div className="lesson-card">
            <div className="lesson-card-top">
              <span>שיעור לדוגמה</span>
              <strong>60 דקות</strong>
            </div>
            <h2>מתחילים ממה שלא ברור, ומסיימים עם תוכנית להמשך.</h2>
            <div className="lesson-list">
              <p>אבחון קצר של הפערים</p>
              <p>הסבר פשוט בגובה העיניים</p>
              <p>תרגול מונחה עד שמרגישים ביטחון</p>
            </div>
            <div className="lesson-card-bottom">
              <span>יחיד</span>
              <strong>120 ₪ לשעה</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section-band about">
        <div className="section-heading">
          <p className="eyebrow">למה ללמוד איתי</p>
          <h2>שיעור טוב מתחיל בהבנה של התלמיד.</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <div className="benefit-item" key={benefit}>
              <span aria-hidden="true">✓</span>
              <p>{benefit}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="subjects" className="section-band subjects">
        <div className="section-heading">
          <p className="eyebrow">מה אפשר ללמוד</p>
          <h2>מקצועות שמקבלים יחס אישי ולא עוד הסבר כללי.</h2>
        </div>

        <div className="subject-grid">
          {subjects.map((subject) => (
            <article className="subject-card" key={subject.title}>
              <p className="subject-tag">{subject.tag}</p>
              <h3>{subject.title}</h3>
              <p>{subject.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="method" className="section-band method">
        <div className="section-heading">
          <p className="eyebrow">איך זה עובד</p>
          <h2>פשוט להתחיל, קל להתמיד.</h2>
        </div>
        <div className="steps">
          {processSteps.map((step, index) => (
            <div className="step" key={step}>
              <span>{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="section-band pricing">
        <div className="section-heading">
          <p className="eyebrow">מחירון</p>
          <h2>שקוף, ברור, בלי הפתעות.</h2>
        </div>

        <div className="price-grid">
          <article className="price-card">
            <p className="subject-tag">שיעור פרטי ליחיד</p>
            <h3>120 ₪</h3>
            <p>שעה מלאה של שיעור אישי, בקצב של התלמיד ועם מיקוד במה שהכי חשוב עכשיו.</p>
            <a className="button secondary" href={whatsappHref} target="_blank" rel="noreferrer">
              קביעת שיעור
            </a>
          </article>

          <article className="price-card featured">
            <p className="subject-tag">קבוצה של 2-4 תלמידים</p>
            <h3>180 ₪</h3>
            <p>שעה קבוצתית קטנה עם יחס אישי, תרגול משותף וחלוקת עלות נוחה בין המשתתפים.</p>
            <a className="button primary" href={whatsappHref} target="_blank" rel="noreferrer">
              להתחלת תהליך
            </a>
          </article>
        </div>
      </section>

      <section id="contact" className="section-band contact">
        <div className="contact-panel">
          <div>
            <p className="eyebrow">בואו נקבע שיעור</p>
            <h2>שלחו לי הודעה קצרה, ונמצא יחד את הדרך הכי נכונה להתחיל.</h2>
          </div>
          <div className="contact-actions">
            <a className="button primary" href={whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a className="button secondary" href={phoneHref}>
              {phone}
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 אלון פרץ. שיעורים פרטיים במתמטיקה, אנגלית ותכנות.</p>
      </footer>
    </main>
  );
}
