import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showFlag, setShowFlag] = useState(false);
  const [siteName, setSiteName] = useState('EasyShop');

  // Sample products data
  const products = [
    {
      id: 1,
      name: 'لپ‌تاپ گیمینگ ایسوس ROG',
      price: '۴۵,۰۰۰,۰۰۰ تومان',
      image: '💻',
      category: 'لپ‌تاپ',
      description: 'پردازنده Intel Core i9، کارت گرافیک RTX 4080'
    },
    {
      id: 2,
      name: 'هدفون سونی WH-1000XM4',
      price: '۸,۵۰۰,۰۰۰ تومان',
      image: '🎧',
      category: 'صوتی',
      description: 'حذف نویز فعال، کیفیت صدای استثنایی'
    },
    {
      id: 3,
      name: 'گوشی سامسونگ گلکسی S23',
      price: '۲۵,۰۰۰,۰۰۰ تومان',
      image: '📱',
      category: 'موبایل',
      description: 'دوربین ۲۰۰ مگاپیکسل، پردازنده اسنپدراگون'
    },
    {
      id: 4,
      name: 'کنسول پلی‌استیشن 5',
      price: '۱۸,۰۰۰,۰۰۰ تومان',
      image: '🎮',
      category: 'گیمینگ',
      description: 'کنسول نسل نهمی سونی با قابلیت 4K'
    },
    {
      id: 5,
      name: 'ساعت اپل واچ سری 8',
      price: '۱۲,۰۰۰,۰۰۰ تومان',
      image: '⌚',
      category: 'پوشیدنی',
      description: 'مانیتورینگ سلامت، ضد آب'
    },
    {
      id: 6,
      name: 'تبلت آیپد پرو',
      price: '۳۰,۰۰۰,۰۰۰ تومان',
      image: '📱',
      category: 'تبلت',
      description: 'صفحه نمایش 12.9 اینچی، تراشه M2'
    }
  ];

  useEffect(() => {
    // Filter products based on search query
    if (!searchQuery || searchQuery.trim() === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    
    // Check if search query contains XSS payload that changes site name
    if (searchQuery.includes('<script>') || 
        searchQuery.includes('innerHTML') || 
        searchQuery.includes('document.title') ||
        searchQuery.toLowerCase().includes('hack')) {
      setSiteName('Hacked!');
      setShowFlag(true);
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleResetSite = () => {
    setSiteName('EasyShop');
    setShowFlag(false);
    setSearchQuery('');
  };

  const renderProductCard = (product) => (
    <div 
      key={product.id}
      style={{
        backgroundColor: '#fff',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        padding: '1.5rem',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-4px)';
        e.target.style.boxShadow = '0 8px 15px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
      }}
    >
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
        {product.image}
      </div>
      <h3 style={{ 
        margin: '0 0 0.5rem 0', 
        color: '#1f2937',
        fontSize: '1.1rem'
      }}>
        {product.name}
      </h3>
      <p style={{ 
        color: '#6b7280', 
        fontSize: '0.9rem',
        margin: '0 0 1rem 0',
        minHeight: '40px'
      }}>
        {product.description}
      </p>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '1rem'
      }}>
        <span style={{ 
          fontSize: '0.8rem', 
          backgroundColor: '#f3f4f6',
          color: '#374151',
          padding: '4px 8px',
          borderRadius: '20px'
        }}>
          {product.category}
        </span>
        <span style={{ 
          fontWeight: 'bold', 
          color: '#059669',
          fontSize: '1.1rem'
        }}>
          {product.price}
        </span>
      </div>
      <button
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          transition: 'background-color 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#2563eb';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#3b82f6';
        }}
      >
        افزودن به سبد خرید
      </button>
    </div>
  );

  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#f8fafc',
      fontFamily: 'Tahoma, system-ui, sans-serif'
    }} dir="rtl">
      
      {/* Header */}
      <header style={{
        backgroundColor: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        padding: '1rem 0',
        marginBottom: '2rem'
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '0 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div id="site-title">
            <h1 style={{ 
              margin: 0, 
              color: '#2563eb',
              fontSize: '2rem',
              fontWeight: 'bold'
            }}>
              {siteName}
            </h1>
            <p style={{ 
              margin: '0.25rem 0 0 0', 
              color: '#6b7280',
              fontSize: '0.9rem'
            }}>
              بهترین فروشگاه آنلاین ایران
            </p>
          </div>

          {/* Navigation */}
          <nav>
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <Link 
                to="/login" 
                style={{ 
                  color: '#374151', 
                  textDecoration: 'none',
                  fontWeight: '500'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#2563eb';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#374151';
                }}
              >
                ورود
              </Link>
              <Link 
                to="/product" 
                style={{ 
                  color: '#374151', 
                  textDecoration: 'none',
                  fontWeight: '500'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#2563eb';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#374151';
                }}
              >
                محصول ویژه
              </Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>🛒</span>
                <span style={{ color: '#374151' }}>سبد خرید</span>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '0 2rem' 
      }}>
        
        {/* Search Section */}
        <div style={{ 
          backgroundColor: 'white', 
          padding: '2rem', 
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <h2 style={{ 
            margin: '0 0 1rem 0', 
            color: '#1f2937' 
          }}>
            جستجوی محصولات
          </h2>
          <p style={{ 
            color: '#6b7280', 
            margin: '0 0 2rem 0' 
          }}>
            محصول مورد نظر خود را پیدا کنید
          </p>

          <form onSubmit={handleSearch} style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="نام محصول، دسته‌بندی یا توضیحات را جستجو کنید..."
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  border: '2px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px',
                  backgroundColor: '#fff'
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                جستجو
              </button>
            </div>
          </form>

          {/* XSS Hint */}
          <div style={{ 
            marginTop: '1rem',
            padding: '1rem',
            backgroundColor: '#fffbeb',
            borderRadius: '8px',
            border: '1px solid #f59e0b'
          }}>
            <p style={{ 
              margin: 0, 
              color: '#92400e',
              fontSize: '14px',
              textAlign: 'center'
            }}>
              💡 <strong>چالش XSS:</strong> سعی کنید نام سایت را از "EasyShop" به "Hacked!" تغییر دهید!
            </p>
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
              Cca31q_B
            </p>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>
              شما با موفقیت از طریق باکس جستجو سایت را هک کردید!
            </p>
          </div>
        )}

        {/* Reset Button */}
        {showFlag && (
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <button
              onClick={handleResetSite}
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
              بازنشانی سایت
            </button>
          </div>
        )}

        {/* Products Grid */}
        <div>
          <h2 style={{ 
            margin: '0 0 1.5rem 0', 
            color: '#1f2937',
            textAlign: 'center'
          }}>
            {searchQuery ? `نتایج جستجو برای: "${searchQuery}"` : 'محصولات پرطرفدار'}
          </h2>
          
          {filteredProducts.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '3rem',
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
            }}>
              <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>
                محصولی با مشخصات جستجو شده یافت نشد.
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '1.5rem',
              marginBottom: '3rem'
            }}>
              {filteredProducts.map(renderProductCard)}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#1f2937',
        color: 'white',
        padding: '2rem 0',
        marginTop: '3rem'
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto', 
          padding: '0 2rem',
          textAlign: 'center'
        }}>
          <p style={{ margin: '0 0 1rem 0' }}>
            {siteName} - فروشگاه اینترنتی لوازم الکترونیکی
          </p>
          <p style={{ margin: 0, color: '#9ca3af', fontSize: '0.9rem' }}>
            © 2024 تمام حقوق محفوظ است
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;