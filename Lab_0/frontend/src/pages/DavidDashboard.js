import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const DavidDashboard = ({ onFlagFound }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    bio: '',
    website: ''
  });
  const [originalData, setOriginalData] = useState({
    username: '',
    email: '',
    bio: '',
    website: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showFlag, setShowFlag] = useState(false);
  const [isModified, setIsModified] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    const initialData = {
      username: parsedUser.username || '',
      email: parsedUser.email || '',
      bio: parsedUser.bio || '',
      website: parsedUser.website || ''
    };
    setFormData(initialData);
    setOriginalData(initialData);

    // Fetch latest user data
    fetchUserData(parsedUser.id);
  }, [navigate]);

  // Check for HTML modification on component update
  useEffect(() => {
    checkForModification();
  }, [user]);

  const checkForModification = () => {
    // Check if any user data contains HTML tags (indicating XSS success)
    if (user) {
      const hasHTMLTags = 
        (user.bio && /<[^>]*>/.test(user.bio)) ||
        (user.website && /<[^>]*>/.test(user.website));
      
      if (hasHTMLTags && !isModified) {
        setIsModified(true);
        setShowFlag(true);
        if (onFlagFound) {
          onFlagFound('Nf_a12lk');
        }
        
        // Store flag in localStorage to persist across refreshes
        localStorage.setItem('xss_flag_1', 'Nf_a12lk');
      }
    }
  };

  // Check for existing flag on component mount
  useEffect(() => {
    const existingFlag = localStorage.getItem('xss_flag_1');
    if (existingFlag) {
      setShowFlag(true);
      setIsModified(true);
    }
  }, []);

  const fetchUserData = async (userId) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/user/${userId}`);
      setUser(response.data.user);
      const userData = {
        username: response.data.user.username || '',
        email: response.data.user.email || '',
        bio: response.data.user.bio || '',
        website: response.data.user.website || ''
      };
      setFormData(userData);
      setOriginalData(userData);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.put(`http://localhost:5000/api/user/${user.id}`, formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      setMessage('✅ اطلاعات با موفقیت به‌روزرسانی شد!');
      
      // Update local storage
      const updatedUser = { ...user, ...response.data.user };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));

      // Check for XSS after update
      setTimeout(() => {
        checkForModification();
      }, 500);

    } catch (error) {
      if (error.response) {
        setMessage(`❌ ${error.response.data.error || 'خطا در به‌روزرسانی اطلاعات'}`);
      } else {
        setMessage('❌ خطا در ارتباط با سرور');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(originalData);
    setMessage('');
  };

  const handleResetProfile = async () => {
    if (!window.confirm('آیا مطمئن هستید که می‌خواهید پروفایل را به حالت اولیه بازنشانی کنید؟')) {
      return;
    }

    try {
      setLoading(true);
      const response = await axios.put(`http://localhost:5000/api/user/${user.id}/reset`);
      
      setMessage('✅ پروفایل با موفقیت بازنشانی شد!');
      
      // Update local state
      const resetData = {
        username: response.data.user.username,
        email: response.data.user.email,
        bio: response.data.user.bio || '',
        website: response.data.user.website || ''
      };
      
      setFormData(resetData);
      setOriginalData(resetData);
      
      const updatedUser = { ...user, ...response.data.user };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));

      // Reset flag state
      setShowFlag(false);
      setIsModified(false);
      localStorage.removeItem('xss_flag_1');

    } catch (error) {
      setMessage('❌ خطا در بازنشانی پروفایل');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('xss_flag_1');
    navigate('/login');
  };

  const handleResetFlag = () => {
    setShowFlag(false);
    setIsModified(false);
    localStorage.removeItem('xss_flag_1');
  };

  // VULNERABLE: Directly rendering user data without sanitization
  const renderUserInfo = () => {
    if (!user) return null;

    return `
      <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
        <h3 style="color: #374151; margin-bottom: 0.5rem;">👤 اطلاعات کاربری فعلی</h3>
        <p><strong>نام کاربری:</strong> ${user.username}</p>
        <p><strong>ایمیل:</strong> ${user.email}</p>
        <p><strong>بیوگرافی:</strong> ${user.bio || 'تعریف نشده'}</p>
        <p><strong>وبسایت:</strong> ${user.website || 'تعریف نشده'}</p>
        <p style="color: #6b7280; font-size: 12px; margin-top: 0.5rem;">
          آخرین به‌روزرسانی: ${new Date().toLocaleString('fa-IR')}
        </p>
      </div>
    `;
  };

  if (!user) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>در حال بارگذاری...</div>;
  }

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', padding: '2rem', 
                  boxShadow: '0 6px 20px rgba(0,0,0,0.08)', borderRadius: 12, 
                  background: '#fff', fontFamily: 'Tahoma, system-ui, sans-serif' }} dir="rtl">
      
      <header style={{ textAlign: 'center', marginBottom: '2rem', borderBottom: '2px solid #e5e7eb', paddingBottom: '1rem' }}>
        <h1 style={{ color: '#2563eb', marginBottom: '0.5rem' }}>🎯 داشبورد کاربری دیوید</h1>
        <p style={{ color: '#6b7280', marginBottom: '1rem' }}>مدیریت اطلاعات حساب کاربری</p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', alignItems: 'center' }}>
          <span style={{ color: '#059669', fontWeight: 'bold' }}>خوش آمدید، {user.username}!</span>
          <button
            onClick={handleLogout}
            style={{
              padding: '8px 16px',
              backgroundColor: '#dc2626',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            خروج
          </button>
        </div>
      </header>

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
          marginBottom: '1.5rem',
          position: 'relative'
        }}>
          <button
            onClick={handleResetFlag}
            style={{
              position: 'absolute',
              left: '12px',
              top: '12px',
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: 'white',
              borderRadius: '4px',
              padding: '4px 8px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            ✕
          </button>
          <h3 style={{ margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <span>🏆</span> موفقیت!
          </h3>
          <p style={{ margin: '0 0 1rem 0', fontSize: '18px', fontFamily: 'monospace', fontWeight: 'bold' }}>
            Nf_a12lk
          </p>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>
            شما با موفقیت HTML صفحه را از طریق XSS تغییر دادید!
          </p>
        </div>
      )}

      {/* VULNERABLE SECTION: Direct HTML injection */}
      <div 
        dangerouslySetInnerHTML={{ __html: renderUserInfo() }}
        style={{ marginBottom: '2rem' }}
      />

      {/* Update Profile Form */}
      <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3 style={{ margin: '0 0 1rem 0', color: '#374151', textAlign: 'center' }}>✏️ ویرایش اطلاعات کاربری</h3>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
              نام کاربری:
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '16px',
                backgroundColor: '#fff'
              }}
              required
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
              ایمیل:
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '16px',
                backgroundColor: '#fff'
              }}
              required
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
              بیوگرافی:
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="درباره خودتان بنویسید..."
              rows="4"
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '16px',
                backgroundColor: '#fff',
                resize: 'vertical'
              }}
            />
            <small style={{ color: '#6b7280' }}>
              این فیلد در برابر حملات XSS آسیب‌پذیر است. سعی کنید تگ‌های HTML وارد کنید!
            </small>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
              وبسایت:
            </label>
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="https://example.com"
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '16px',
                backgroundColor: '#fff'
              }}
            />
            <small style={{ color: '#6b7280' }}>
              این فیلد در برابر حملات XSS آسیب‌پذیر است. سعی کنید تگ‌های HTML وارد کنید!
            </small>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '12px 24px',
                backgroundColor: loading ? '#9ca3af' : '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                minWidth: '120px'
              }}
            >
              {loading ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              style={{
                padding: '12px 24px',
                backgroundColor: '#6b7280',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                minWidth: '120px'
              }}
            >
              پاک کردن فرم
            </button>

            <button
              type="button"
              onClick={handleResetProfile}
              disabled={loading}
              style={{
                padding: '12px 24px',
                backgroundColor: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                minWidth: '120px'
              }}
            >
              بازنشانی پروفایل
            </button>
          </div>
        </form>

        {message && (
          <div style={{ 
            marginTop: '1.5rem', 
            padding: '1rem', 
            backgroundColor: message.includes('✅') ? '#ecfdf5' : '#fef2f2',
            color: message.includes('✅') ? '#065f46' : '#dc2626',
            borderRadius: '8px',
            border: `2px solid ${message.includes('✅') ? '#a7f3d0' : '#fecaca'}`,
            textAlign: 'center',
            fontWeight: 'bold'
          }}>
            {message}
          </div>
        )}
      </div>

      {/* Back to Explain Page Button */}
      {showFlag && (
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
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
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#1d4ed8';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#2563eb';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            ← بازگشت به صفحه اصلی
          </Link>
        </div>
      )}

      {/* XSS Training Info */}
      <div style={{ 
        backgroundColor: '#fffbeb', 
        padding: '1rem', 
        borderRadius: '8px', 
        border: '2px solid #fcd34d'
      }}>
        <h4 style={{ color: '#d97706', margin: '0 0 0.5rem 0' }}>⚠️ تمرین XSS - چالش ۱</h4>
        <p style={{ color: '#92400e', margin: '0 0 0.5rem 0', fontSize: '14px' }}>
          <strong>هدف:</strong> تغییر HTML صفحه از طریق XSS
        </p>
        <p style={{ color: '#92400e', margin: '0 0 0.5rem 0', fontSize: '14px' }}>
          <strong>روش:</strong> در فیلدهای بیوگرافی یا وبسایت، کد HTML یا JavaScript وارد کنید
        </p>
        <p style={{ color: '#92400e', margin: '0', fontSize: '14px' }}>
          <strong>مثال:</strong> <code>&lt;script&gt;alert('XSS')&lt;/script&gt;</code> یا <code>&lt;h1&gt;Hacked!&lt;/h1&gt;</code>
        </p>
      </div>

      {/* CSS Animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
};

export default DavidDashboard;