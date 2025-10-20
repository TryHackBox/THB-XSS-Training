import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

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
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      username: formData.username?.trim() || '',
      password: formData.password
    }, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000
    });

    setMessage('✅ ورود موفقیت‌آمیز بود!');
    setFormData({ username: '', password: '' });
    localStorage.setItem('user', JSON.stringify(response.data.user));
    console.log('Login successful:', response.data);

    // Redirect based on username
    setTimeout(() => {
      if (formData.username?.trim().toLowerCase() === 'mike') {
        window.location.href = '/ProductPage';
      } else {
        window.location.href = '/DavidDash';
      }
    }, 1500);

  } catch (error) {
    // ... error handling remains the same
  } finally {
    setLoading(false);
  }
};

  const handleReset = () => {
    setFormData({ username: '', password: '' });
    setMessage('');
  };

  return (
    <div style={{ maxWidth: 500, margin: '2rem auto', padding: '2rem', 
                  boxShadow: '0 6px 20px rgba(0,0,0,0.08)', borderRadius: 12, 
                  background: '#fff', fontFamily: 'Tahoma, system-ui, sans-serif' }} dir="rtl">
      
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#2563eb', marginBottom: '0.5rem' }}>ورود به حساب کاربری</h1>
        <p style={{ color: '#6b7280', marginBottom: '1rem' }}>لطفا اطلاعات حساب خود را وارد کنید</p>
      </header>

      {/* Login Form */}
      <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3 style={{ margin: '0 0 1rem 0', color: '#374151', textAlign: 'center' }}>📝 فرم ورود</h3>
        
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
              placeholder="نام کاربری خود را وارد کنید"
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '16px',
                backgroundColor: '#fff',
                transition: 'border-color 0.3s ease'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#3b82f6';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
              }}
              required
              maxLength="50"
              pattern="[a-zA-Z0-9_]+"
              title="فقط حروف انگلیسی، اعداد و underline مجاز است"
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
              رمز عبور:
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="رمز عبور خود را وارد کنید"
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '16px',
                backgroundColor: '#fff',
                transition: 'border-color 0.3s ease'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#3b82f6';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db';
              }}
              required
              minLength="6"
              maxLength="100"
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '12px 32px',
                backgroundColor: loading ? '#9ca3af' : '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                transition: 'all 0.3s ease',
                opacity: loading ? 0.7 : 1
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.backgroundColor = '#059669';
                  e.target.style.transform = 'translateY(-2px)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.backgroundColor = '#10b981';
                  e.target.style.transform = 'translateY(0)';
                }
              }}
            >
              {loading ? 'در حال ورود...' : 'ورود به حساب'}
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

      {/* Test Credentials Info */}
      <div style={{ 
        backgroundColor: '#f0f9ff', 
        padding: '1rem', 
        borderRadius: '8px', 
        marginBottom: '1.5rem',
        border: '2px solid #bae6fd'
      }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#0369a1', textAlign: 'center' }}>🔐 اطلاعات تست</h4>
        <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '14px' }}>
  <div style={{ textAlign: 'center' }}>
    <div style={{ fontWeight: 'bold', color: '#374151' }}>david</div>
    <div style={{ color: '#6b7280' }}>رمز: 123456</div>
    <div style={{ color: '#6b7280' }}>برای پرچم 3</div>
  </div>
  <div style={{ textAlign: 'center' }}>
    <div style={{ fontWeight: 'bold', color: '#374151' }}>mike</div>
    <div style={{ color: '#6b7280' }}>رمز: abcd123</div>
    <div style={{ color: '#6b7280' }}>برای پرچم 5</div>
  </div>
</div>
      </div>

      {/* Additional Links */}
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <p style={{ color: '#6b7280', margin: '0 0 1rem 0' }}>
          حساب کاربری ندارید؟{' '}
          <Link 
            to="/signup" 
            style={{ 
              color: '#2563eb', 
              textDecoration: 'none',
              fontWeight: 'bold'
            }}
            onMouseEnter={(e) => {
              e.target.style.textDecoration = 'underline';
            }}
            onMouseLeave={(e) => {
              e.target.style.textDecoration = 'none';
            }}
          >
            ثبت نام کنید
          </Link>
        </p>
        
        <Link 
          to="/forgot-password" 
          style={{ 
            color: '#6b7280', 
            textDecoration: 'none',
            fontSize: '14px'
          }}
          onMouseEnter={(e) => {
            e.target.style.textDecoration = 'underline';
            e.target.style.color = '#374151';
          }}
          onMouseLeave={(e) => {
            e.target.style.textDecoration = 'none';
            e.target.style.color = '#6b7280';
          }}
        >
          رمز عبور خود را فراموش کرده‌اید؟
        </Link>
      </div>

      {/* Back to Home Button */}
      <div style={{ textAlign: 'center', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
        <Link 
          to="/explain"
          style={{
            display: 'inline-block',
            padding: '10px 20px',
            backgroundColor: '#6b7280',
            color: 'white',
            borderRadius: '6px',
            textDecoration: 'none',
            fontSize: '14px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#4b5563';
            e.target.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#6b7280';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          ← بازگشت به صفحه اصلی
        </Link>
      </div>
    </div>
  );
};

export default Login;