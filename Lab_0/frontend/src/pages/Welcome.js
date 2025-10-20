import React from 'react';
import { Link } from 'react-router-dom';

// Replace these URLs with your real project links
const GITHUB_URL = 'https://github.com/TryHackBox';
const TELEGRAM_URL = 'https://t.me/TryHackBox';

const Welcome = () => {
  return (
    <main className="welcome-page" dir="rtl" style={{fontFamily: 'Tahoma, system-ui, sans-serif'}}>
      <section className="welcome-card" style={{maxWidth: 920, margin: '2rem auto', padding: '2rem', boxShadow: '0 6px 20px rgba(0,0,0,0.08)', borderRadius: 12, background: '#fff'}}>
        <header style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <img src="/Logo.png" alt="Logo" style={{width: 84, height: 84, objectFit: 'contain'}} />
          <div>
            <h1 style={{margin: 0, fontSize: 28}}>آموزش امنیت وب — تغییر HTML</h1>
            <p style={{margin: '6px 0 0', color: '#555'}}>یاد بگیریم چگونه تغییرات روی HTML می‌تواند به حملات XSS منجر شود و چطور از آن جلوگیری کنیم.</p>
            <p style={{margin: '6px 0 0', color: '#777', fontSize: 13}}>تهیه‌شده توسط تیم TryHackBox — نویسنده: The Chaos</p>
          </div>
        </header>

        <hr style={{margin: '1.25rem 0', borderColor: '#eee'}} />

        <section style={{display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap'}}>
          <div style={{flex: '1 1 360px'}}>
            <h2 style={{marginTop: 0}}>شروع سریع</h2>
            <p style={{color: '#444'}}>با دنبال کردن آموزش قدم‌به‌قدم، نمونه‌های عملی و تمرین‌های کوچک، مفاهیم پایه و حملات XSS را به صورت ایمن یاد می‌گیرید.</p>

            <div style={{display: 'flex', gap: 12, marginTop: 18}}>
              <Link to="/explain" className="primary-cta" style={{display:'inline-block', padding: '10px 18px', background: '#2563eb', color: '#fff', borderRadius: 8, textDecoration: 'none'}}>شروع آموزش</Link>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="secondary-cta" style={{display:'inline-block', padding: '10px 14px', background: '#111827', color: '#fff', borderRadius: 8, textDecoration: 'none'}}>گیت‌هاب</a>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="secondary-cta" style={{display:'inline-block', padding: '10px 14px', background: '#0088cc', color: '#fff', borderRadius: 8, textDecoration: 'none'}}>تلگرام</a>
            </div>
          </div>

          <aside style={{width: 260, padding: 14, borderRadius: 8, background: '#f8fafc'}}>
            <h3 style={{margin: '0 0 8px'}}>آمار و منابع</h3>
            <ul style={{margin: 0, padding: '0 0 0 16px', color: '#555'}}>
              <li>تمرین‌های تعاملی</li>
              <li>مثال‌های واقعی و تحلیل‌ها</li>
              <li>پشتیبانی در کانال تلگرام</li>
            </ul>
          </aside>
        </section>

        <footer style={{marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12}}>
          <small style={{color: '#666'}}>نسخه آزمایشی — برای اطلاعات بیشتر روی گیت‌هاب کلیک کنید.</small>
          <div style={{display: 'flex', gap: 8}}>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" style={{color: '#2563eb', textDecoration: 'none'}}>مشاهده کد</a>
            <span style={{color: '#ccc'}}>·</span>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" style={{color: '#0088cc', textDecoration: 'none'}}>پیوستن به کانال</a>
          </div>
        </footer>
      </section>
    </main>
  );
};

export default Welcome;