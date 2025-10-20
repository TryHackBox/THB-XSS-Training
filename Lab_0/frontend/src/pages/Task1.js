import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

const Task1 = ({ onFlagFound }) => {
  const [inputValue, setInputValue] = useState('');
  const [output, setOutput] = useState('');
  const [isModified, setIsModified] = useState(false);
  const [isFound, setIsFound] = useState(false);
  const [showFlag, setShowFlag] = useState(false);

  // Check if both objectives are completed
  const checkObjectives = useCallback(() => {
    const modifiedText = document.getElementById('modify-text');
    const findText = document.getElementById('find-text');
    
    if (modifiedText && findText) {
      const isModifiedComplete = modifiedText.textContent === 'Modified you';
      const isFoundComplete = findText.textContent === 'Found you';
      
      setIsModified(isModifiedComplete);
      setIsFound(isFoundComplete);
      
      if (isModifiedComplete && isFoundComplete && !showFlag) {
        setShowFlag(true);
        if (onFlagFound) {
          onFlagFound('X34V_mlnz');
        }
      }
    }
  }, [showFlag, onFlagFound]);

  // Check objectives when output changes
  useEffect(() => {
    if (output) {
      // Check after a short delay to allow DOM updates
      const timeoutId = setTimeout(() => {
        checkObjectives();
      }, 300);
      
      return () => clearTimeout(timeoutId);
    }
  }, [output, checkObjectives]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Set the output - this will render the user input as HTML
    setOutput(inputValue);
  };

  const handleReset = () => {
    // Reset all state
    setInputValue('');
    setOutput('');
    setShowFlag(false);
    setIsModified(false);
    setIsFound(false);
    
    // Reset DOM elements directly
    setTimeout(() => {
      const modifiedText = document.getElementById('modify-text');
      const findText = document.getElementById('find-text');
      
      if (modifiedText) {
        modifiedText.textContent = 'Modify me!';
      }
      if (findText) {
        findText.textContent = 'Find me!';
      }
    }, 0);
  };

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', padding: '2rem', 
                  boxShadow: '0 6px 20px rgba(0,0,0,0.08)', borderRadius: 12, 
                  background: '#fff', fontFamily: 'Tahoma, system-ui, sans-serif' }} dir="rtl">
      
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#dc2626', marginBottom: '0.5rem' }} id="find-text">Find me!</h1>
        <h2 style={{ color: '#2563eb', marginBottom: '1rem' }} id="modify-text">Modify me!</h2>
      </header>

      <div style={{ backgroundColor: '#f0f9ff', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3 style={{ margin: '0 0 1rem 0', color: '#0369a1' }}>🎨 ابزار نمایش متن رنگی</h3>
        <p style={{ margin: '0 0 1rem 0', color: '#475569', lineHeight: '1.6' }}>
          متن خود را وارد کنید تا به صورت رنگی در خروجی نمایش داده شود. از تگ‌های HTML برای تغییر رنگ و استایل متن استفاده کنید!
        </p>
        
        <form onSubmit={handleSubmit} style={{ marginBottom: '0' }}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="text-input" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
              متن را وارد کنید تا خروجی رنگی ببینید:
            </label>
            <textarea
              id="text-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder='مثال: <span style="color: red">متن قرمز</span>'
              style={{
                width: '100%',
                minHeight: '120px',
                padding: '12px',
                border: '2px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px',
                fontFamily: 'system-ui',
                resize: 'vertical'
              }}
            />
            <small style={{ color: '#6b7280', display: 'block', marginTop: '0.5rem' }}>
              می‌توانید از تگ‌های HTML مانند &lt;b&gt;, &lt;i&gt;, &lt;span style="color:..."&gt; استفاده کنید
            </small>
          </div>
          
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button
              type="submit"
              style={{
                padding: '10px 24px',
                backgroundColor: '#8b5cf6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              نمایش خروجی رنگی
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
              شروع مجدد
            </button>
          </div>
        </form>
      </div>

      {/* Output Container */}
      {output && (
        <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px', border: '2px dashed #cbd5e1' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#4f46e5', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>🎨</span> خروجی رنگی شما:
          </h3>
          <div
            id="output-container"
            dangerouslySetInnerHTML={{ __html: output }}
            style={{
              minHeight: '80px',
              padding: '1.5rem',
              backgroundColor: 'white',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              fontSize: '16px',
              lineHeight: '1.6'
            }}
          />
          <div style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#ecfdf5', borderRadius: '6px', border: '1px solid #a7f3d0' }}>
            <small style={{ color: '#065f46', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>💡</span>
              خروجی شما با موفقیت پردازش شد! برای تست بیشتر می‌توانید تگ‌های HTML مختلف را امتحان کنید.
            </small>
          </div>
        </div>
      )}

      {/* Hidden Objectives Section - Only show when user discovers it */}
      {(isModified || isFound) && (
        <div style={{ backgroundColor: '#fffbeb', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem', border: '2px solid #f59e0b' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#92400e', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>🎯</span> اهداف کشف شده:
          </h3>
          <ol style={{ margin: 0, paddingRight: '1.5rem', color: '#92400e', lineHeight: '1.8' }}>
            <li style={{ marginBottom: '0.5rem' }}>
              تغییر متن "Modify me!" به "Modified you"
              {isModified && <span style={{ color: '#10b981', marginRight: '0.5rem' }}> ✅</span>}
            </li>
            <li>
              تغییر متن "Find me!" به "Found you"
              {isFound && <span style={{ color: '#10b981', marginRight: '0.5rem' }}> ✅</span>}
            </li>
          </ol>
        </div>
      )}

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
            X34V_mlnz
          </p>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>
            شما ویژگی پنهان را کشف کردید! این یک آسیب‌پذیری XSS بود.
          </p>
        </div>
      )}

      {/* Back to Explain Page Button - Only shows when challenge is completed */}
      {showFlag && (
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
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

      {/* Examples Section */}
      <div style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 1rem 0', color: '#374151' }}>📝 مثال‌هایی برای تست:</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
            <p style={{ margin: '0 0 0.5rem 0', fontSize: '14px', color: '#6b7280' }}>متن ساده:</p>
            <code style={{ fontSize: '12px', color: '#059669' }}>سلام دنیا!</code>
          </div>
          <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
            <p style={{ margin: '0 0 0.5rem 0', fontSize: '14px', color: '#6b7280' }}>متن رنگی:</p>
            <code style={{ fontSize: '12px', color: '#059669' }}>{'<span style="color: blue">متن آبی</span>'}</code>
          </div>
          <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
            <p style={{ margin: '0 0 0.5rem 0', fontSize: '14px', color: '#6b7280' }}>متن bold:</p>
            <code style={{ fontSize: '12px', color: '#059669' }}>{'<b>متن پررنگ</b>'}</code>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Task1;