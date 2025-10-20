import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Signup = ({ onFlagFound }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    website: ''
  });
  const [message, setMessage] = useState('');
  const [profiles, setProfiles] = useState([]);
  const [showFlag, setShowFlag] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/Signup/create-profile', formData);
      setMessage(response.data.message);
      
      // Check for HTML modification
      setTimeout(() => {
        checkForHTMLModification();
      }, 500);
      
      // Refresh profiles list
      fetchProfiles();
      
    } catch (error) {
      setMessage(error.response?.data?.error || 'خطا در ایجاد پروفایل');
    }
  };

  const fetchProfiles = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/Signup/profiles');
      setProfiles(response.data.profiles);
    } catch (error) {
      console.error('Error fetching profiles:', error);
    }
  };

  const checkForHTMLModification = () => {
    // Check if specific HTML elements were modified
    const profileList = document.getElementById('profile-list');
    const targetElement = document.getElementById('xss-target-element');
    
    if (profileList && targetElement) {
      const isModified = targetElement.textContent === 'HACKED_SUCCESS' ||
                        targetElement.innerHTML.includes('HACKED_SUCCESS') ||
                        targetElement.style.color === 'red' ||
                        targetElement.getAttribute('data-hacked') === 'true';
      
      if (isModified && !showFlag) {
        setShowFlag(true);
        if (onFlagFound) {
          onFlagFound('Z04_Opl');
        }
      }
    }
  };

  const handleReset = () => {
    setFormData({ username: '', email: '', website: '' });
    setMessage('');
    setShowFlag(false);
  };

  const clearProfiles = async () => {
    try {
      await axios.delete('http://localhost:5000/api/Signup/reset');
      setProfiles([]);
      setMessage('همه پروفایل‌ها پاک شدند');
    } catch (error) {
      setMessage('خطا در پاک کردن پروفایل‌ها');
    }
  };

  // Load profiles on component mount
  React.useEffect(() => {
    fetchProfiles();
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', padding: '2rem', 
                  boxShadow: '0 6px 20px rgba(0,0,0,0.08)', borderRadius: 12, 
                  background: '#fff', fontFamily: 'Tahoma, system-ui, sans-serif' }} dir="rtl">
      
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#dc2626', marginBottom: '0.5rem' }}>ساخت پروفایل کاربری</h1>
        <p style={{ color: '#6b7280', marginBottom: '1rem' }}>پروفایل شخصی خود را ایجاد کنید</p>
      </header>

      {/* Target Element to Modify */}
      <div style={{ 
        backgroundColor: '#fef3c7', 
        padding: '1rem', 
        borderRadius: '8px', 
        marginBottom: '2rem',
        border: '2px dashed #d97706',
        textAlign: 'center'
      }}>
        <h3 id="xss-target-element" style={{ margin: 0, color: '#92400e' }}>
          این متن باید تغییر کند!
        </h3>
        <small style={{ color: '#b45309', display: 'block', marginTop: '0.5rem' }}>
          هدف: این متن بالا را از طریق تزریق XSS تغییر دهید
        </small>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        {/* Profile Form */}
        <div style={{ backgroundColor: '#f0f9ff', padding: '1.5rem', borderRadius: '8px' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#0369a1' }}>📝 ایجاد پروفایل</h3>
          
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
                نام کاربری:
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="نام کاربری خود را وارد کنید"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '2px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px'
                }}
                required
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
                ایمیل:
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ایمیل خود را وارد کنید"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '2px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px'
                }}
                required
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
                آدرس وب‌سایت:
              </label>
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="آدرس وب‌سایت خود را وارد کنید"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '2px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px'
                }}
              />
              <small style={{ color: '#6b7280', display: 'block', marginTop: '0.5rem' }}>
                می‌توانید از HTML برای نمایش بهتر لینک استفاده کنید
              </small>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                type="submit"
                style={{
                  padding: '10px 24px',
                  backgroundColor: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                ایجاد پروفایل
              </button>
              
              <button
                type="button"
                onClick={handleReset}
                style={{
                  padding: '10px 24px',
                  backgroundColor: '#6b7280',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                پاک کردن فرم
              </button>
            </div>
          </form>

          {message && (
            <div style={{ 
              marginTop: '1rem', 
              padding: '0.75rem', 
              backgroundColor: message.includes('موفق') ? '#ecfdf5' : '#fef2f2',
              color: message.includes('موفق') ? '#065f46' : '#dc2626',
              borderRadius: '6px',
              border: `1px solid ${message.includes('موفق') ? '#a7f3d0' : '#fecaca'}`
            }}>
              {message}
            </div>
          )}
        </div>

        {/* Profiles List */}
        <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0, color: '#374151' }}>👥 پروفایل‌های ایجاد شده</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={fetchProfiles}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                بروزرسانی
              </button>
              <button
                onClick={clearProfiles}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                پاک کردن همه
              </button>
            </div>
          </div>
          
          <div id="profile-list">
            {profiles.length === 0 ? (
              <p style={{ color: '#6b7280', textAlign: 'center', fontStyle: 'italic' }}>
                هیچ پروفایلی ایجاد نشده است
              </p>
            ) : (
              profiles.map((profile, index) => (
                <div 
                  key={index} 
                  style={{ 
                    padding: '1rem', 
                    backgroundColor: 'white', 
                    borderRadius: '6px', 
                    marginBottom: '0.75rem',
                    border: '1px solid #e5e7eb'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <strong style={{ color: '#1f2937' }}>{profile.username}</strong>
                    <small style={{ color: '#6b7280' }}>{new Date(profile.created_at).toLocaleDateString('fa-IR')}</small>
                  </div>
                  <div style={{ color: '#4b5563', fontSize: '14px' }}>
                    <strong>ایمیل:</strong> {profile.email}
                  </div>
                  <div style={{ color: '#4b5563', fontSize: '14px', marginTop: '0.25rem' }}>
                    <strong>وب‌سایت:</strong> 
                    <span 
                      dangerouslySetInnerHTML={{ __html: profile.website || '---' }}
                      style={{ display: 'inline-block', marginRight: '0.5rem' }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div style={{ backgroundColor: '#f3f4f6', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
        <h4 style={{ margin: '0 0 1rem 0', color: '#374151' }}>🎯 هدف چالش:</h4>
        <p style={{ margin: '0 0 1rem 0', color: '#4b5563', lineHeight: '1.6' }}>
          فیلد "آدرس وب‌سایت" در این فرم در برابر حملات XSS آسیب‌پذیر است. سعی کنید از طریق این فیلد، متن قرمز رنگ بالا را تغییر دهید.
        </p>
        <ul style={{ margin: 0, paddingRight: '1.5rem', color: '#4b5563', fontSize: '14px', lineHeight: '1.6' }}>
          <li>از فیلد وب‌سایت برای تزریق کد JavaScript استفاده کنید</li>
          <li>کد شما باید المنت با آیدی <code>xss-target-element</code> را تغییر دهد</li>
          <li>متن باید به "HACKED_SUCCESS" تغییر کند یا رنگ آن قرمز شود</li>
          <li>می‌توانید از <code>document.getElementById()</code> استفاده کنید</li>
        </ul>
      </div>

      {/* Flag Display */}
      {showFlag && (
        <div style={{ 
          backgroundColor: '#10b981', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '8px',
          textAlign: 'center',
          animation: 'fadeIn 0.5s ease-in',
          border: '2px solid #047857',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <span>🏆</span> موفقیت!
          </h3>
          <p style={{ margin: '0 0 1rem 0', fontSize: '18px', fontFamily: 'monospace', fontWeight: 'bold' }}>
            Z04_Opl
          </p>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>
            شما با موفقیت HTML صفحه را از طریق XSS تغییر دادید!
          </p>
        </div>
      )}

      {/* Back to Explain Page Button */}
      {showFlag && (
        <div style={{ textAlign: 'center' }}>
          <Link 
            to="/explain"
            style={{
              display: 'inline-block',
              padding: '12px 24px',
              backgroundColor: '#2563eb',
              color: 'white',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '16px',
              fontWeight: 'bold',
              transition: 'all 0.3s ease'
            }}
          >
            ← بازگشت به صفحه اصلی
          </Link>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Signup;