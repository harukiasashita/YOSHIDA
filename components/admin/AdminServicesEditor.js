'use client';

import { useState } from 'react';
import { saveServicesToDb, deleteServiceFromDb, fetchServices } from '../../lib/servicesApi';
import { DEFAULT_SERVICES } from '../../lib/servicesStore';

const EMPTY_SERVICE = { id: '', name: '', price: '', duration: '', description: '', img: '', alt: '' };

function ServiceModal({ service, onSave, onClose }) {
  const [form, setForm] = useState({ ...service });
  const isNew = !service.id || service._isNew;

  const set = (field, val) => setForm((f) => ({ ...f, [field]: val }));

  const handleSave = () => {
    if (!form.name.trim() || !form.price.trim()) return;
    const id = isNew
      ? form.name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '') + '_' + Date.now()
      : form.id;
    onSave({ ...form, id });
  };

  return (
    <div className="admin-modal-overlay active" onClick={onClose}>
      <div className="admin-modal" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h3>{isNew ? 'メニューを追加' : 'メニューを編集'}</h3>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <label className="svc-label">
            <span>メニュー名（英語）<span style={{ color: '#d4736e' }}>*</span></span>
            <input className="svc-input" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="例: Aroma Treatment" />
          </label>
          <label className="svc-label">
            <span>料金<span style={{ color: '#d4736e' }}>*</span></span>
            <input className="svc-input" value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="例: ¥8,800〜" />
          </label>
          <label className="svc-label">
            <span>所要時間</span>
            <input className="svc-input" value={form.duration} onChange={(e) => set('duration', e.target.value)} placeholder="例: 60 min" />
          </label>
          <label className="svc-label">
            <span>説明文</span>
            <textarea className="svc-input svc-textarea" value={form.description} onChange={(e) => set('description', e.target.value)} rows={3} placeholder="メニューの説明を入力..." />
          </label>
          <label className="svc-label">
            <span>画像URL</span>
            <input className="svc-input" value={form.img} onChange={(e) => set('img', e.target.value)} placeholder="https://..." />
          </label>
          {form.img && (
            <img src={form.img} alt="preview" style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 6 }} />
          )}
          <label className="svc-label">
            <span>画像の代替テキスト</span>
            <input className="svc-input" value={form.alt} onChange={(e) => set('alt', e.target.value)} placeholder="例: アロマトリートメント" />
          </label>
        </div>
        <div className="modal-actions">
          <button className="modal-action-btn outline" onClick={onClose}>キャンセル</button>
          <button className="modal-action-btn primary" onClick={handleSave}>保存</button>
        </div>
      </div>
    </div>
  );
}

export default function AdminServicesEditor({ services, onServicesChange }) {
  const [editTarget, setEditTarget] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [saving, setSaving] = useState(false);

  const persist = async (next) => {
    setSaving(true);
    try {
      await saveServicesToDb(next);
      onServicesChange(next);
    } catch (e) {
      alert('保存に失敗しました: ' + e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleMove = (index, dir) => {
    const next = [...services];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    persist(next);
  };

  const handleSave = (updated) => {
    const next = editTarget?._isNew
      ? [...services, updated]
      : services.map((s) => (s.id === updated.id ? updated : s));
    persist(next);
    setEditTarget(null);
  };

  const handleDelete = async (id) => {
    setSaving(true);
    try {
      await deleteServiceFromDb(id);
      onServicesChange(services.filter((s) => s.id !== id));
    } catch (e) {
      alert('削除に失敗しました: ' + e.message);
    } finally {
      setSaving(false);
      setDeleteConfirm(null);
    }
  };

  const handleReset = () => {
    if (!window.confirm('デフォルトのメニューに戻しますか？現在の変更はすべて失われます。')) return;
    persist(DEFAULT_SERVICES);
  };

  return (
    <div className="view active">
      <div className="view-header">
        <h1>メニュー管理{saving && <span style={{ fontSize: '0.75rem', color: 'var(--clr-muted)', marginLeft: '0.75rem' }}>保存中...</span>}</h1>
        <div className="view-actions">
          <button className="action-btn btn-detail" onClick={handleReset} style={{ padding: '0.4rem 0.85rem' }}>
            デフォルトに戻す
          </button>
          <button
            className="modal-action-btn primary"
            style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
            onClick={() => setEditTarget({ ...EMPTY_SERVICE, _isNew: true })}
          >
            ＋ メニューを追加
          </button>
        </div>
      </div>

      <div className="svc-editor-list">
        {services.map((svc, i) => (
          <div key={svc.id} className="svc-editor-row">
            <div className="svc-editor-thumb">
              {svc.img
                ? <img src={svc.img} alt={svc.alt} />
                : <div className="svc-editor-thumb-placeholder" />}
            </div>
            <div className="svc-editor-info">
              <span className="svc-editor-name">{svc.name}</span>
              <span className="svc-editor-meta">{svc.price}　{svc.duration}</span>
              <span className="svc-editor-description">{svc.description}</span>
            </div>
            <div className="svc-editor-actions">
              <button className="svc-order-btn" onClick={() => handleMove(i, -1)} disabled={i === 0}>▲</button>
              <button className="svc-order-btn" onClick={() => handleMove(i, 1)} disabled={i === services.length - 1}>▼</button>
              <button className="action-btn btn-detail" onClick={() => setEditTarget(svc)}>編集</button>
              <button className="action-btn btn-cancel" onClick={() => setDeleteConfirm(svc.id)}>削除</button>
            </div>
          </div>
        ))}
        {services.length === 0 && (
          <p className="empty-state">メニューがありません。「＋ メニューを追加」から追加してください。</p>
        )}
      </div>

      {editTarget && (
        <ServiceModal
          service={editTarget}
          onSave={handleSave}
          onClose={() => setEditTarget(null)}
        />
      )}

      {deleteConfirm && (
        <div className="admin-modal-overlay active" onClick={() => setDeleteConfirm(null)}>
          <div className="admin-modal" style={{ maxWidth: 380 }} onClick={(e) => e.stopPropagation()}>
            <h3>メニューを削除</h3>
            <div className="modal-body">
              <p>このメニューを削除してもよいですか？</p>
            </div>
            <div className="modal-actions">
              <button className="modal-action-btn outline" onClick={() => setDeleteConfirm(null)}>キャンセル</button>
              <button className="modal-action-btn danger" onClick={() => handleDelete(deleteConfirm)}>削除する</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
