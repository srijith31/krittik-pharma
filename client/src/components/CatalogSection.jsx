import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_LUXURY, FadeUp, LineReveal } from './MotionPrimitives';

export default function CatalogSection({
  category,
  title,
  columns,
  limit,
  grayBg = false,
  formatSno,
}) {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [data, setData] = useState({
    items: [],
    totalPages: 1,
    totalItems: 0,
    page: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setQuery(searchInput.trim());
    }, 220);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    if (query) params.set('q', query);

    fetch(`/api/products/${category}?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load catalog');
        return res.json();
      })
      .then((json) => {
        if (active) {
          setData({
            items: json.items || [],
            totalPages: json.totalPages || 1,
            totalItems: json.totalItems || 0,
            page: json.page || 1,
          });
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Error loading products');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [category, page, limit, query]);

  const handleDownloadPdf = () => {
    window.open(`/api/products/${category}/pdf`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id={category}
      className={grayBg ? 'catalogue-section-alt' : 'catalogue-page-wrap'}
      style={{ scrollMarginTop: '96px' }}
    >
      <div className="container">
        <div className="catalogue-header">
          <FadeUp>
            <span className="eyebrow">Krittik Pharma Catalogue</span>
            <h1 className="display-heading" style={{ fontSize: 'clamp(34px, 4vw, 50px)' }}>
              {title}
            </h1>
            <LineReveal className="editorial-line" style={{ marginTop: '14px' }} />
          </FadeUp>

          <FadeUp delay={0.1} style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, CAS no, or category..."
              aria-label={`Search ${title}`}
              style={{
                backgroundColor: 'var(--white)',
                border: '1px solid var(--sand)',
                borderRadius: '999px',
                padding: '11px 18px',
                fontSize: '13px',
                color: 'var(--dark-brown)',
                minWidth: '250px',
                outline: 'none',
              }}
            />
            <button type="button" className="btn-outline-dark" onClick={handleDownloadPdf}>
              <span>Download PDF</span>
              <span aria-hidden="true">↓</span>
            </button>
          </FadeUp>
        </div>

        <div
          style={{
            fontSize: '12.5px',
            color: 'var(--text-secondary)',
            marginBottom: '14px',
          }}
        >
          Showing <strong>{data.items.length}</strong> of <strong>{data.totalItems}</strong>{' '}
          products{query ? ` matching "${query}"` : ''}
        </div>

        <motion.div
          key={`${category}-${page}-${query}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_LUXURY }}
          className="catalogue-panel"
        >
          {loading ? (
            <div style={{ textAlign: 'center', padding: '36px', color: 'var(--text-secondary)' }}>
              Loading catalogue...
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: '36px', color: '#8c2f2f' }}>{error}</div>
          ) : data.items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '36px', color: 'var(--text-secondary)' }}>
              No matching products found.
            </div>
          ) : (
            <table className="catalogue-table">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col.key} style={col.width ? { width: col.width } : undefined}>
                      {col.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.items.map((row) => (
                  <tr key={row._id || `${row.sno}-${row.name}`}>
                    {columns.map((col) => (
                      <td key={col.key}>
                        {col.key === 'sno' && formatSno ? formatSno(row[col.key]) : row[col.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </motion.div>

        <div className="catalogue-pagination">
          <button
            type="button"
            className="page-nav-btn"
            disabled={data.page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ◀ Prev
          </button>
          <span>
            Page <strong>{data.page}</strong> of <strong>{data.totalPages}</strong>
          </span>
          <button
            type="button"
            className="page-nav-btn"
            disabled={data.page >= data.totalPages}
            onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
          >
            Next ▶
          </button>
        </div>
      </div>
    </section>
  );
}
