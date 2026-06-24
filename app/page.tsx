export default function Home() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="brand">RepairJoy</div>
        <a className="button button-secondary" href="#booking">
          แจ้งซ่อมทันที
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">ระบบรับซ่อมอุปกรณ์ไอทีออนไลน์</span>
          <h1>ส่งเรื่องซ่อมง่าย จัดการได้ผ่านมือถือภายในไม่กี่คลิก</h1>
          <p className="hero-text">
            บริการครบทั้งคอมพิวเตอร์ โน้ตบุ๊ก มือถือ และแท็บเล็ต พร้อมรับ-ส่งถึงบ้าน ติดตามสถานะงานซ่อมได้ทันที
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#booking">
              แจ้งซ่อมทันที
            </a>
            <a className="button button-secondary" href="#status">
              ตรวจสถานะคำสั่งซ่อม
            </a>
          </div>
        </div>

        <aside className="hero-card">
          <p className="hero-card-title">บริการที่ตอบโจทย์</p>
          <ul className="hero-card-list">
            <li>จัดซ่อมไว ภายใน 24 ชั่วโมง</li>
            <li>ประเมินราคาฟรี ไม่มีค่าใช้จ่ายเพิ่มเติม</li>
            <li>ช่างมืออาชีพพร้อมบริการถึงที่</li>
          </ul>
        </aside>
      </section>

      <section className="summary-grid">
        <article className="summary-card">
          <p className="info-tag">เชื่อถือได้</p>
          <h2>บริการสะดวก ง่ายทุกขั้นตอน</h2>
          <p>ออกแบบมาเพื่อผู้ใช้งานมือถือโดยเฉพาะ ให้คุณแจ้งซ่อมและติดตามงานได้โดยไม่ซับซ้อน.</p>
        </article>
        <article className="summary-card">
          <p className="info-tag">ปลอดภัย</p>
          <h2>ข้อมูลเป็นส่วนตัว</h2>
          <p>ระบบจัดเก็บข้อมูลและสถานะงานซ่อมอย่างปลอดภัย ให้คุณมั่นใจได้ทุกครั้งที่ใช้งาน.</p>
        </article>
      </section>

      <section className="info-block">
        <div className="info-grid">
          <article>
            <p className="info-tag">บริการ</p>
            <h2>รวมบริการซ่อมครบทุกอุปกรณ์</h2>
            <p>คอมพิวเตอร์ โน้ตบุ๊ก แท็บเล็ต และมือถือ พร้อมแก้ปัญหาไวรัส แบตเตอรี่ พอร์ตชาร์จ และหน้าจอแตก.</p>
          </article>
          <article>
            <p className="info-tag">ขั้นตอน</p>
            <h2>ใช้งานง่ายใน 3 ขั้นตอน</h2>
            <ul className="step-list">
              <li>1. กรอกแบบฟอร์มแจ้งซ่อม</li>
              <li>2. นัดรับอุปกรณ์หรือส่งมอบด้วยตัวเอง</li>
              <li>3. ติดตามสถานะและรับอุปกรณ์คืน</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="cards" id="booking">
        <div className="card">
          <span className="card-icon">🖥️</span>
          <h3>ซ่อมคอมพิวเตอร์</h3>
          <p>ตรวจเช็คฮาร์ดแวร์ แก้ปัญหาเครื่องบู๊ตไม่ขึ้น และติดตั้งระบบ Windows ใหม่.</p>
        </div>
        <div className="card">
          <span className="card-icon">📱</span>
          <h3>ซ่อมมือถือ</h3>
          <p>เปลี่ยนหน้าจอ แบตเตอรี่ เสียงไม่ดัง และแก้ปัญหาซอฟต์แวร์ได้รวดเร็ว.</p>
        </div>
        <div className="card">
          <span className="card-icon">🔧</span>
          <h3>บริการถึงบ้าน</h3>
          <p>รับอุปกรณ์ถึงที่บ้านหรือออฟฟิศ พร้อมทีมช่างมืออาชีพที่พร้อมดูแล.</p>
        </div>
      </section>

      <section className="cta-banner" id="status">
        <div>
          <p className="cta-eyebrow">พร้อมช่วยเหลือทุกเวลา</p>
          <h2>ส่งเรื่องซ่อมวันนี้ รับบริการเร็วขึ้น</h2>
        </div>
        <a className="button button-primary" href="#booking">
          เริ่มแจ้งซ่อม
        </a>
      </section>

      <section className="profile-section">
        <div className="profile-card">
          <div className="profile-header">
            <div>
              <p className="profile-role">ผู้พัฒนาเว็บ</p>
              <h2>นายพงษ์เพชร</h2>
              <p className="profile-degree">ระดับ ปวส.1</p>
            </div>
          </div>
          <p className="profile-bio">
            นักพัฒนาที่มีความชำนาญด้านดนตรี พร้อมสร้างเว็บที่ใช้งานง่าย ดีไซน์สวย และตอบโจทย์การใช้งานบนมือถือ.
          </p>
          <div className="profile-tags">
            <span>ผู้เชี่ยวชาญด้านดนตรี</span>
            <span>ออกแบบ UI/UX</span>
            <span>เว็บมือถือเป็นหลัก</span>
          </div>
        </div>
      </section>
    </main>
  );
}
