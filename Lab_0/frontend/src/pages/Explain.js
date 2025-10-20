import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

// Replace these URLs with your real project links
const GITHUB_URL = 'https://github.com/TryHackBox';
const TELEGRAM_URL = 'https://t.me/TryHackBox';

// Celebration Component
const Celebration = ({ onClose }) => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      animation: 'fadeIn 0.5s ease-in'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '3rem',
        borderRadius: '20px',
        textAlign: 'center',
        color: 'white',
        maxWidth: '500px',
        margin: '2rem',
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        animation: 'scaleIn 0.5s ease-out'
      }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
        <h2 style={{ margin: '0 0 1rem 0', fontSize: '2.5rem' }}> تبریک! </h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', lineHeight: '1.6' }}>
          شما با موفقیت تمام چالش‌های XSS را کامل کردید!
        </p>
        
        <div style={{ 
          backgroundColor: 'rgba(255,255,255,0.2)', 
          padding: '1.5rem', 
          borderRadius: '12px',
          marginBottom: '2rem'
        }}>
          <h3 style={{ margin: '0 0 1rem 0' }}>دستاوردهای شما:</h3>
          <ul style={{ textAlign: 'right', margin: 0, padding: '0 1rem' }}>
            <li>✅  تسلط برحمله Modifying Html</li>
            <li>✅ درک محل رخداد این آسیب پذیری</li>
            <li>✅ توانایی پیدا کردن آسیب‌پذیری‌ها</li>
          </ul>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={onClose}
            style={{
              padding: '12px 24px',
              backgroundColor: 'white',
              color: '#667eea',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            ادامـه دادن
          </button>
          
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '12px 24px',
              backgroundColor: 'transparent',
              color: 'white',
              border: '2px solid white',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'white';
              e.target.style.color = '#667eea';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = 'white';
            }}
          >
            پروژه‌های بیشتر
          </a>
        </div>

        <p style={{ marginTop: '2rem', fontSize: '0.9rem', opacity: 0.8 }}>
          این تنها شروع راه شما در دنیای امنیت سایبری است!
        </p>
      </div>

      {/* Confetti Animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          @keyframes scaleIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
          
          .confetti {
            position: absolute;
            width: 10px;
            height: 10px;
            background: #ff0000;
            animation: confettiFall 5s linear infinite;
          }
          
          @keyframes confettiFall {
            0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
          }
        `}
      </style>
    </div>
  );
};

const Explain = () => {
  const [submittedFlags, setSubmittedFlags] = useState([]);
  const [progress, setProgress] = useState(0);
  const [flagInputs, setFlagInputs] = useState({});
  const [showCelebration, setShowCelebration] = useState(false);
  const [allFlagsCompleted, setAllFlagsCompleted] = useState(false);

  useEffect(() => {
    // Fetch progress on component mount
    axios.get('http://localhost:5000/api/flags/progress')
      .then(response => {
        const flags = response.data.submittedFlags;
        setSubmittedFlags(flags);
        setProgress((flags.length / 5) * 100);
        checkAllFlagsCompleted(flags);
      });
  }, []);

  const checkAllFlagsCompleted = (flags) => {
    const completed = flags.length === 5;
    setAllFlagsCompleted(completed);
    if (completed && !showCelebration) {
      setShowCelebration(true);
    }
  };

  const handleSubmitFlag = (flagNumber, value) => {
    if (!value || !value.trim()) return;
    
    axios.post('http://localhost:5000/api/flags/submit', { flagNumber, value })
      .then(response => {
        if (response.data.success) {
          const newFlags = response.data.submittedFlags;
          setSubmittedFlags(newFlags);
          setProgress((newFlags.length / 5) * 100);
          checkAllFlagsCompleted(newFlags);
          alert(`پرچم ${flagNumber} با موفقیت ثبت شد!`);
        } else {
          alert(response.data.message);
        }
      })
      .catch(() => {
        alert('خطا در ارتباط با سرور');
      });
  };

  const handleReset = () => {
    if (window.confirm('آیا از ریست کردن تمام پیشرفت‌ها مطمئن هستید؟')) {
      axios.post('http://localhost:5000/api/flags/reset')
        .then(() => {
          setSubmittedFlags([]);
          setProgress(0);
          setFlagInputs({});
          setAllFlagsCompleted(false);
          setShowCelebration(false);
          alert('پیشرفت‌ها با موفقیت ریست شدند');
        })
        .catch(() => {
          alert('خطا در ارتباط با سرور');
        });
    }
  };

  const handleInputChange = (flagNumber, value) => {
    setFlagInputs(prev => ({
      ...prev,
      [flagNumber]: value
    }));
  };

  const closeCelebration = () => {
    setShowCelebration(false);
  };

  return (
    <main className="explain-page" dir="rtl" style={{fontFamily: 'Tahoma, system-ui, sans-serif', position: 'relative'}}>
      {/* Celebration Modal */}
      {showCelebration && <Celebration onClose={closeCelebration} />}

      <section className="explain-card" style={{maxWidth: 920, margin: '2rem auto', padding: '2rem', boxShadow: '0 6px 20px rgba(0,0,0,0.08)', borderRadius: 12, background: '#fff'}}>
        <header style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <img src="/Logo.png" alt="Logo" style={{width: 84, height: 84, objectFit: 'contain'}} />
          <div>
            <h1 style={{margin: 0, fontSize: 28}}>آموزش امنیت وب — حل چالش مفهومی</h1>
            <p style={{margin: '6px 0 0', color: '#555'}}>یافتن نقاط آسیب پذیر در یک سایت واقعی (چهار نقطه)</p>
            <p style={{margin: '6px 0 0', color: '#777', fontSize: 13}}>تهیه‌شده توسط تیم TryHackBox — نویسنده: The Chaos</p>
          </div>
        </header>

        <hr style={{margin: '1.25rem 0', borderColor: '#eee'}} />

        {/* Progress Section with Celebration Indicator */}
        <section style={{marginBottom: '2rem'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem'}}>
            <h3 style={{margin: 0, color: '#1e293b'}}>پیشرفت شما</h3>
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              {allFlagsCompleted && (
                <span style={{
                  backgroundColor: '#10b981',
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  🏆 کامل شده!
                </span>
              )}
              <span style={{color: '#2563eb', fontWeight: 'bold'}}>{submittedFlags.length}/5 پرچم</span>
            </div>
          </div>
          <div style={{width: '100%', height: '12px', backgroundColor: '#f1f5f9', borderRadius: '6px', overflow: 'hidden'}}>
            <div 
              style={{
                width: `${progress}%`,
                height: '100%',
                backgroundColor: allFlagsCompleted ? '#10b981' : '#2563eb',
                borderRadius: '6px',
                transition: 'width 0.3s ease, background-color 0.3s ease'
              }}
            />
          </div>
          {allFlagsCompleted && (
            <p style={{
              textAlign: 'center',
              color: '#10b981',
              fontWeight: 'bold',
              margin: '8px 0 0 0',
              fontSize: '14px'
            }}>
              🎉 شما تمام چالش‌ها را کامل کردید! 
              <button 
                onClick={() => setShowCelebration(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#2563eb',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  marginRight: '4px'
                }}
              >
                نمایش جشن
              </button>
            </p>
          )}
        </section>

        <section style={{display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap'}}>
          <div style={{flex: '1 1 360px'}}>
            {/* Step 1: Conceptual Challenge */}
            <div style={{marginBottom: '2rem'}}>
              <h2 style={{marginTop: 0, color: '#1e293b'}}>۱. ابتدا حل یک چالش مفهومی</h2>
              <p style={{color: '#475569', lineHeight: '1.6', marginBottom: '1rem'}}>
                در این بخش، شما با مفاهیم پایه‌ای XSS و نحوه تغییر HTML برای اجرای کدهای مخرب آشنا می‌شوید. 
                چالش‌های مفهومی به شما کمک می‌کنند تا درک بهتری از مکانیزم حملات داشته باشید.
              </p>
              
              <div style={{backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                  <h4 style={{margin: 0, color: '#dc2626'}}>پرچم ۱: تزریق اسکریپت ساده</h4>
                  <Link 
                    to="/task1" 
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#10b981',
                      color: '#fff',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}
                  >
                    رفتن به چالش
                  </Link>
                </div>
                <p style={{margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem'}}>
                  یک فرم ورودی داریم که محتوای وارد شده را مستقیماً در صفحه نمایش می‌دهد. 
                </p>
                <div style={{display: 'flex', gap: '8px'}}>
                  <input
                    type="text"
                    placeholder="پرچم ۱ را وارد کنید..."
                    value={flagInputs[1] || ''}
                    onChange={(e) => handleInputChange(1, e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      border: submittedFlags.includes(1) ? '2px solid #10b981' : '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                  <button
                    onClick={() => handleSubmitFlag(1, flagInputs[1])}
                    disabled={submittedFlags.includes(1)}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: submittedFlags.includes(1) ? '#10b981' : '#2563eb',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: submittedFlags.includes(1) ? 'default' : 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    {submittedFlags.includes(1) ? '✅' : 'ارسال'}
                  </button>
                </div>
              </div>
            </div>

            {/* Step 2: Finding Vulnerabilities */}
            <div>
              <h2 style={{marginTop: 0, color: '#1e293b'}}>۲. یافتن نقاط آسیب پذیر</h2>
              <p style={{color: '#475569', lineHeight: '1.6', marginBottom: '1rem'}}>
                در این مرحله، باید چهار نقطه آسیب‌پذیر مختلف را در یک وب‌سایت نمونه پیدا کنید. 
                هر نقطه آسیب‌پذیر یک پرچم (Flag) دارد که پس از پیدا کردن آن می‌توانید ارسال کنید.
              </p>

              {/* Flag 2 */}
              <div style={{backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '1rem'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                  <h4 style={{margin: 0, color: '#dc2626'}}>پرچم 2: نقطه آسیب‌پذیر 1</h4>
                  <Link 
                    to="/Signup" 
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#10b981',
                      color: '#fff',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}
                  >
                    رفتن به چالش
                  </Link>
                </div>
                <p style={{margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem'}}>
                  در فرم ثبت نام
                </p>
                <div style={{display: 'flex', gap: '8px'}}>
                  <input
                    type="text"
                    placeholder="پرچم ۲ را وارد کنید..."
                    value={flagInputs[2] || ''}
                    onChange={(e) => handleInputChange(2, e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      border: submittedFlags.includes(2) ? '2px solid #10b981' : '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                  <button
                    onClick={() => handleSubmitFlag(2, flagInputs[2])}
                    disabled={submittedFlags.includes(2)}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: submittedFlags.includes(2) ? '#10b981' : '#2563eb',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: submittedFlags.includes(2) ? 'default' : 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    {submittedFlags.includes(2) ? '✅' : 'ارسال'}
                  </button>
                </div>
              </div>

              {/* Flag 3 */}
              <div style={{backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '1rem'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                  <h4 style={{margin: 0, color: '#dc2626'}}>پرچم 3: نقطه آسیب‌پذیر 2</h4>
                  <Link 
                    to="/DavidDash" 
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#10b981',
                      color: '#fff',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}
                  >
                    رفتن به چالش
                  </Link>
                </div>
                <p style={{margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem'}}>
                  در فرم به روزرسانی حساب کاربری
                </p>
                <div style={{display: 'flex', gap: '8px'}}>
                  <input
                    type="text"
                    placeholder="پرچم ۳ را وارد کنید..."
                    value={flagInputs[3] || ''}
                    onChange={(e) => handleInputChange(3, e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      border: submittedFlags.includes(3) ? '2px solid #10b981' : '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                  <button
                    onClick={() => handleSubmitFlag(3, flagInputs[3])}
                    disabled={submittedFlags.includes(3)}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: submittedFlags.includes(3) ? '#10b981' : '#2563eb',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: submittedFlags.includes(3) ? 'default' : 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    {submittedFlags.includes(3) ? '✅' : 'ارسال'}
                  </button>
                </div>
              </div>

              {/* Flag 4 */}
              <div style={{backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '1rem'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                  <h4 style={{margin: 0, color: '#dc2626'}}>پرچم 4: نقطه آسیب‌پذیر 3</h4>
                  <Link 
                    to="/Home" 
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#10b981',
                      color: '#fff',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}
                  >
                    رفتن به چالش
                  </Link>
                </div>
                <p style={{margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem'}}>
                  در فیلد جستجوی محصولات
                </p>
                <div style={{display: 'flex', gap: '8px'}}>
                  <input
                    type="text"
                    placeholder="پرچم ۴ را وارد کنید..."
                    value={flagInputs[4] || ''}
                    onChange={(e) => handleInputChange(4, e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      border: submittedFlags.includes(4) ? '2px solid #10b981' : '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                  <button
                    onClick={() => handleSubmitFlag(4, flagInputs[4])}
                    disabled={submittedFlags.includes(4)}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: submittedFlags.includes(4) ? '#10b981' : '#2563eb',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: submittedFlags.includes(4) ? 'default' : 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    {submittedFlags.includes(4) ? '✅' : 'ارسال'}
                  </button>
                </div>  
              </div>

              {/* Flag 5 */}
              <div style={{backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                  <h4 style={{margin: 0, color: '#dc2626'}}>پرچم 5: نقطه آسیب‌پذیر 4</h4>
                  <Link 
                    to="/Login" 
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#10b981',
                      color: '#fff',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}
                  >
                    رفتن به چالش
                  </Link>
                </div>
                <p style={{margin: '0 0 1rem 0', color: '#475569', fontSize: '0.9rem'}}>
                  در فرم به روزرسانی حساب کاربری
                </p>
                <div style={{display: 'flex', gap: '8px'}}>
                  <input
                    type="text"
                    placeholder="پرچم ۵ را وارد کنید..."
                    value={flagInputs[5] || ''}
                    onChange={(e) => handleInputChange(5, e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      border: submittedFlags.includes(5) ? '2px solid #10b981' : '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                  />
                  <button
                    onClick={() => handleSubmitFlag(5, flagInputs[5])}
                    disabled={submittedFlags.includes(5)}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: submittedFlags.includes(5) ? '#10b981' : '#2563eb',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: submittedFlags.includes(5) ? 'default' : 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    {submittedFlags.includes(5) ? '✅' : 'ارسال'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <aside style={{width: 260, padding: '1.5rem', borderRadius: '8px', background: '#f8fafc'}}>
            <h3 style={{margin: '0 0 12px', color: '#1e293b'}}>ابزارها و راهنما</h3>
            
            {/* Hint Button */}
            {submittedFlags.length >= 2 && (
              <div style={{marginBottom: '1rem'}}>
                <button 
                  onClick={() => alert('in comments')}
                  style={{
                    width: '100%',
                    padding: '10px 16px',
                    backgroundColor: '#f59e0b',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}
                >
                  دریافت راهنما
                </button>
                <p style={{margin: '8px 0 0', color: '#64748b', fontSize: '0.8rem', textAlign: 'center'}}>
                  اگر گیر کردی به راهنما سر بزن
                </p>
              </div>
            )}

            <div style={{marginBottom: '1.5rem'}}>
              <h4 style={{margin: '0 0 8px', fontSize: '1rem'}}>وضعیت پرچم‌ها</h4>
              <ul style={{margin: 0, padding: '0 0 0 16px', color: '#555'}}>
                {[1, 2, 3, 4, 5].map(flag => (
                  <li key={flag} style={{color: submittedFlags.includes(flag) ? '#10b981' : '#ef4444', fontSize: '0.9rem'}}>
                    پرچم {flag}: {submittedFlags.includes(flag) ? '✅ حل شده' : '❌ حل نشده'}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
              {allFlagsCompleted && (
                <button 
                  onClick={() => setShowCelebration(true)}
                  style={{
                    padding: '10px 16px',
                    backgroundColor: '#8b5cf6',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}
                >
                  🎉 جشن موفقیت
                </button>
              )}
              
              <button 
                onClick={handleReset}
                style={{
                  padding: '10px 16px',
                  backgroundColor: '#ef4444',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                ریست پیشرفت
              </button>
            </div>
          </aside>
        </section>

        <footer style={{marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12}}>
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

export default Explain;