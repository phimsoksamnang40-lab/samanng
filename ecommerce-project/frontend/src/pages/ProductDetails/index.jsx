import React, { useEffect, useState } from 'react';
import { useProductStore } from '../../store/productStore';
import { useCartStore } from '../../store/cartStore';
import { Star, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import axios from 'axios';

export default function ProductDetails({ productId, onNavigate }) {
  const { selectedProduct, loading, error, fetchProductById } = useProductStore();
  const { addToCart } = useCartStore();
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewMsg, setReviewMsg] = useState('');

  useEffect(() => {
    fetchProductById(productId);
  }, [productId, fetchProductById]);

  useEffect(() => {
    if (selectedProduct && selectedProduct.variants?.length > 0) {
      setSelectedVariant(selectedProduct.variants[0]);
    }
  }, [selectedProduct]);

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', padding: '120px 0' }}>Loading details...</div>;
  }

  if (error || !selectedProduct) {
    return <div className="container" style={{ textAlign: 'center', padding: '120px 0', color: 'red' }}>Error: {error || 'Product not found.'}</div>;
  }

  const handleAddToCart = () => {
    if (!selectedVariant) return;
    addToCart(selectedProduct.id, selectedVariant.id, quantity);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/reviews', {
        productId: selectedProduct.id,
        rating: reviewForm.rating,
        comment: reviewForm.comment
      });
      setReviewMsg('Thank you for your feedback!');
      setReviewForm({ rating: 5, comment: '' });
      fetchProductById(selectedProduct.id); // Reload product details & reviews
    } catch (err) {
      setReviewMsg(err.response?.data?.error || 'Failed to submit review.');
    }
  };

  const activeImgUrl = selectedProduct.images?.[0]?.imageUrl || 'https://via.placeholder.com/600';

  return (
    <div className="container" style={{ paddingTop: '64px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '64px', marginBottom: '84px' }}>
        {/* Product Media Column */}
        <div>
          <img 
            src={activeImgUrl} 
            alt={selectedProduct.name} 
            style={{
              width: '100%',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
              objectFit: 'cover',
              maxHeight: '600px',
              background: '#181d28'
            }}
          />
        </div>

        {/* Product Details Actions Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h1 style={{ fontSize: '38px', fontFamily: 'var(--font-display)', marginBottom: '12px' }}>{selectedProduct.name}</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>SKU: {selectedProduct.sku}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
                ))}
              </div>
              <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>({selectedProduct.reviews?.length || 0} customer reviews)</span>
            </div>
          </div>

          <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--accent-gold)' }}>
            ${Number(selectedVariant?.price || selectedProduct.price).toFixed(2)}
          </div>

          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>{selectedProduct.description}</p>

          {/* Variants Selectors */}
          {selectedProduct.variants?.length > 0 && (
            <div>
              <h4 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '12px' }}>Select Variant</h4>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {selectedProduct.variants.map(variant => (
                  <button 
                    key={variant.id} 
                    onClick={() => setSelectedVariant(variant)}
                    style={{
                      padding: '10px 20px',
                      borderRadius: '8px',
                      background: selectedVariant?.id === variant.id ? 'var(--accent-gold)' : 'var(--bg-tertiary)',
                      color: selectedVariant?.id === variant.id ? '#000' : 'var(--text-primary)',
                      border: 'none',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    {variant.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity selector & Add to Cart button */}
          <div style={{ display: 'flex', gap: '16px', marginTop: '16px', alignItems: 'center' }}>
            <input 
              type="number" 
              value={quantity} 
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="form-input" 
              style={{ width: '80px', height: '48px', textAlign: 'center' }}
            />
            <button onClick={handleAddToCart} className="btn-primary" style={{ flexGrow: 1, height: '48px', justifyContent: 'center' }}>
              Add to Bag
            </button>
          </div>

          {/* Trust badges */}
          <div style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '24px',
            marginTop: '24px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            fontSize: '13px',
            color: 'var(--text-secondary)',
            textAlign: 'center'
          }}>
            <div><ShieldCheck size={20} color="var(--accent-gold)" style={{ margin: '0 auto 8px auto' }} /><p>Secure Checkout</p></div>
            <div><Truck size={20} color="var(--accent-gold)" style={{ margin: '0 auto 8px auto' }} /><p>Express Shipping</p></div>
            <div><RefreshCw size={20} color="var(--accent-gold)" style={{ margin: '0 auto 8px auto' }} /><p>Easy Returns</p></div>
          </div>
        </div>
      </div>

      {/* Reviews Tab */}
      <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '64px' }}>
        <h2 style={{ fontSize: '28px', fontFamily: 'var(--font-display)', marginBottom: '32px' }}>Reviews & Ratings</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px' }}>
          
          {/* Reviews List */}
          <div>
            {selectedProduct.reviews?.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>This product hasn't been reviewed yet.</p>
            ) : (
              selectedProduct.reviews?.map(rev => (
                <div key={rev.id} className="glass-card" style={{ marginBottom: '20px', padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <h4 style={{ fontSize: '15px' }}>{rev.User?.name || 'Anonymous'}</h4>
                    <div style={{ display: 'flex' }}>
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} size={14} fill="var(--accent-gold)" color="var(--accent-gold)" />
                      ))}
                    </div>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{rev.comment}</p>
                </div>
              ))
            )}
          </div>

          {/* Leave a review form */}
          <div>
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Write a Review</h3>
              {reviewMsg && <p style={{ color: 'var(--accent-gold)', marginBottom: '16px' }}>{reviewMsg}</p>}
              <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Rating</label>
                  <select 
                    className="form-input" 
                    value={reviewForm.rating} 
                    onChange={(e) => setReviewForm(prev => ({ ...prev, rating: Number(e.target.value) }))}
                  >
                    {[5, 4, 3, 2, 1].map(n => (
                      <option key={n} value={n}>{n} Stars</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Your Feedback</label>
                  <textarea 
                    rows={4} 
                    className="form-input" 
                    required 
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>Submit Review</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
