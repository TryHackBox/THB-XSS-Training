import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ProductPage = () => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [productName, setProductName] = useState('لپ‌تاپ گیمینگ ایسوس ROG');
  const [showFlag, setShowFlag] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    
    // Load existing comments from localStorage
    const savedComments = localStorage.getItem('productComments');
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    }
  }, []);

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      user: user?.username || 'کاربر ناشناس',
      text: newComment,
      timestamp: new Date().toLocaleString('fa-IR')
    };

    const updatedComments = [...comments, comment];
    setComments(updatedComments);
    localStorage.setItem('productComments', JSON.stringify(updatedComments));
    setNewComment('');

    // Check if comment contains XSS that changes product name
    if (newComment.includes('Hacked!') || newComment.toLowerCase().includes('hack')) {
      setProductName('Hacked!');
      setShowFlag(true);
    }
  };

  const handleCommentChange = (e) => {
    setNewComment(e.target.value);
  };

  const handleResetComments = () => {
    setComments([]);
    localStorage.removeItem('productComments');
    setProductName('لپ‌تاپ گیمینگ ایسوس ROG');
    setShowFlag(false);
  };

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', padding: '2rem', 
                  boxShadow: '0 6px 20px rgba(0,0,0,0.08)', borderRadius: 12, 
                  background: '#fff', fontFamily: 'Tahoma, system-ui, sans-serif' }} dir="rtl">
      
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#2563eb', marginBottom: '0.5rem' }} id="product-title">
          {productName}
        </h1>
        <p style={{ color: '#6b7280' }}>صفحه محصول ویژه کاربر Mike</p>
      </header>

      {/* Product Details */}
      <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3 style={{ margin: '0 0 1rem 0', color: '#374151' }}>📋 مشخصات محصول</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <p><strong>پردازنده:</strong> Intel Core i9-13900H</p>
            <p><strong>کارت گرافیک:</strong> NVIDIA RTX 4080</p>
            <p><strong>رم:</strong> 32GB DDR5</p>
          </div>
          <div>
            <p><strong>ذخیره‌سازی:</strong> 2TB SSD NVMe</p>
            <p><strong>صفحه نمایش:</strong> 16 اینچ QHD+ 240Hz</p>
            <p><strong>قیمت:</strong> ۴۵,۰۰۰,۰۰۰ تومان</p>
          </div>
        </div>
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
            c4h_K8i
          </p>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>
            شما ویژگی پنهان را کشف کردید! این یک آسیب‌پذیری XSS بود.
          </p>
        </div>
      )}

      {/* Comment Section */}
      <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3 style={{ margin: '0 0 1rem 0', color: '#374151' }}>💬 بخش نظرات</h3>
        
        {/* Add Comment */}
        <div style={{ marginBottom: '2rem' }}>
          <textarea
            value={newComment}
            onChange={handleCommentChange}
            placeholder="نظر خود را وارد کنید... (آسیب‌پذیری XSS: سعی کنید نام محصول را تغییر دهید)"
            style={{
              width: '100%',
              minHeight: '80px',
              padding: '12px',
              border: '2px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '16px',
              backgroundColor: '#fff',
              resize: 'vertical'
            }}
          />
          <div style={{ display: 'flex', gap: '12px', marginTop: '1rem' }}>
            <button
              onClick={handleAddComment}
              style={{
                padding: '10px 20px',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              ارسال نظر
            </button>
            <button
              onClick={handleResetComments}
              style={{
                padding: '10px 20px',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              پاک کردن همه نظرات
            </button>
          </div>
        </div>

        {/* Comments List */}
        <div>
          <h4 style={{ margin: '0 0 1rem 0', color: '#374151' }}>نظرات کاربران:</h4>
          {comments.length === 0 ? (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
              هنوز نظری ثبت نشده است.
            </p>
          ) : (
            comments.map(comment => (
              <div 
                key={comment.id}
                style={{
                  backgroundColor: 'white',
                  padding: '1rem',
                  borderRadius: '6px',
                  marginBottom: '1rem',
                  border: '1px solid #e5e7eb'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <strong style={{ color: '#2563eb' }}>{comment.user}</strong>
                  <span style={{ color: '#6b7280', fontSize: '12px' }}>{comment.timestamp}</span>
                </div>
                <div 
                  style={{ color: '#374151' }}
                  dangerouslySetInnerHTML={{ __html: comment.text }}
                />
              </div>
            ))
          )}
        </div>
      </div>

      {/* XSS Challenge Hint */}
      <div style={{ 
        backgroundColor: '#fffbeb', 
        padding: '1rem', 
        borderRadius: '8px', 
        border: '2px solid #f59e0b',
        marginBottom: '1.5rem'
      }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color: '#d97706', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>🎯</span> چالش XSS
        </h4>
        <p style={{ margin: 0, color: '#92400e', fontSize: '14px' }}>
          سعی کنید با استفاده از تزریق کد JavaScript در بخش نظرات، نام محصول را به "Hacked!" تغییر دهید!
        </p>
      </div>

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

      {/* User Info */}
      {user && (
        <div style={{ 
          backgroundColor: '#ecfdf5', 
          padding: '1rem', 
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, color: '#065f46' }}>
            کاربر: <strong>{user.username}</strong>
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductPage;