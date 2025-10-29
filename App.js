import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';

const API_URL = 'https://6902333ab208b24affe56f00.mockapi.io/Food';

const DON_VI_OPTIONS = ['kg', 'gói', 'hộp', 'cái', 'lít', 'bó', 'vỉ'];
const DANH_MUC_OPTIONS = ['Rau xanh', 'Thịt cá', 'Đồ khô', 'Gia vị', 'Đồ uống', 'Trái cây', 'Đồ hộp'];

const AppStyles = () => {
  const css = `
    html, body {
      height: 100%;
      overflow-y: auto; /* ✅ Cho phép cuộn toàn trang */
    }

    .app-container {
      max-width: 48rem;
      margin: auto;
      padding: 1rem;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background-color: #f9fafb;
      min-height: 100vh;
      box-sizing: border-box;
      overflow-y: auto; /* ✅ Cho phép cuộn nội dung vượt khung */
    }

    .container {
      margin: auto;
    }

    .header {
      font-size: 1.875rem;
      font-weight: 700;
      text-align: center;
      margin-top: 1.5rem;
      margin-bottom: 1.5rem;
      color: #1f2937;
    }

    .form-container {
      background-color: #ffffff;
      padding: 1.5rem;
      border-radius: 0.5rem;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      margin-bottom: 2rem;
    }

    .form-title {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: #059669;
    }

    .input-label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      color: #374151;
      margin-bottom: 0.25rem;
    }

    .input-field, .select-field {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #d1d5db;
      border-radius: 0.375rem;
      margin-bottom: 1rem;
      box-sizing: border-box;
    }

    .input-field:focus, .select-field:focus {
      outline: none;
      border-color: #10b981;
      box-shadow: 0 0 0 2px #10b981;
    }

    .submit-button {
      width: 100%;
      background-color: #059669;
      color: #ffffff;
      padding: 0.75rem;
      border: none;
      border-radius: 0.375rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
    }

    .submit-button:hover { background-color: #047857; }
    .submit-button:disabled { background-color: #9ca3af; cursor: not-allowed; }

    .message-base {
      padding: 1rem;
      border-radius: 0.375rem;
      margin: 1rem 0;
      font-size: 0.875rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .message-error { background-color: #fee2e2; color: #991b1b; }
    .message-success { background-color: #d1fae5; color: #065f46; }
    .message-warning { background-color: #fef3c7; color: #92400e; }
    .message-dismiss-button {
      font-weight: 700;
      font-size: 1.25rem;
      border: none;
      background: none;
      cursor: pointer;
      padding: 0 0.5rem;
    }

    .list-container { list-style: none; padding: 0; margin: 0; }

    .list-item {
      background-color: #ffffff;
      padding: 1rem;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }

    .list-item-info {
      flex: 1 1 0%;
      min-width: 0;
      margin-right: 1rem;
      cursor: pointer;
    }

    .list-item-name {
      font-size: 1.125rem;
      font-weight: 500;
      color: #111827;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .list-item-price { font-size: 1rem; color: #065f46; }
    .list-item-category { font-size: 0.875rem; color: #6b7280; text-transform: capitalize; }

    .list-item-actions { flex-shrink: 0; margin-top: 0.5rem; }
    .button-edit, .button-delete, .button-save, .button-cancel {
      padding: 0.25rem 0.75rem;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      font-weight: 500;
      border: none;
      cursor: pointer;
      margin-left: 0.5rem;
    }

    .button-edit { background-color: #dbeafe; color: #1d4ed8; }
    .button-edit:hover { background-color: #bfdbfe; }
    .button-delete { background-color: #fee2e2; color: #b91c1c; }
    .button-delete:hover { background-color: #fecaca; }
    .loading-text, .empty-text { text-align: center; color: #6b7280; font-size: 1rem; padding: 1rem; }
    .edit-form-item { background-color: #fefce8; border: 1px solid #fde68a; }
    .edit-form { width: 100%; }
    .button-save { background-color: #059669; color: white; }
    .button-save:hover { background-color: #047857; }
    .button-cancel { background-color: #e5e7eb; color: #374151; }
    .button-cancel:hover { background-color: #d1d5db; }
    .confirm-delete-item { background-color: #fee2e2; animation: pulse 1s infinite; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .7; } }
    .confirm-delete-text { font-size: 1.125rem; font-weight: 500; color: #991b1b; }
    .button-delete-confirm { background-color: #dc2626; color: white; }
  `;
  return <style>{css}</style>;
};

const useStringState = (initialValue) => {
  const [value, setValue] = useState(String(initialValue));
  const setStringValue = (newValue) => setValue(String(newValue));
  return [value, setStringValue];
};

const MessageDisplay = ({ message, onDismiss }) => {
  if (!message) return null;
  const classes = {
    error: 'message-error',
    success: 'message-success',
    warning: 'message-warning',
  }[message.type] || 'message-warning';
  return (
    <div className={`message-base ${classes}`}>
      <p>{message.text}</p>
      <button onClick={onDismiss} className="message-dismiss-button">&times;</button>
    </div>
  );
};

const App = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [newName, setNewName] = useStringState('');
  const [newPrice, setNewPrice] = useStringState('');
  const [newUnit, setNewUnit] = useState('kg');
  const [newCategory, setNewCategory] = useState('Rau xanh');
  const [editingItem, setEditingItem] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const nameInputRef = useRef(null);
  const priceInputRef = useRef(null);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const fetchFoods = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL, { cache: 'no-cache' });
      if (!response.ok) throw new Error('Network error');
      const data = await response.json();
      setFoods(Array.isArray(data) ? data.sort((a, b) => a.id - b.id) : []);
    } catch {
      setMessage({ text: "Không thể tải dữ liệu.", type: "error" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchFoods(); }, [fetchFoods]);

  const addFood = useCallback(async (e) => {
    e.preventDefault();
    if (!newName || !newPrice) return setMessage({ text: "Vui lòng nhập đủ tên và giá.", type: "warning" });
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: 'POST', cache: 'no-cache',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenThucPham: newName,
          gia: parseFloat(newPrice),
          donVi: newUnit,
          danhMuc: newCategory,
        }),
      });
      if (!res.ok) throw new Error();
      await fetchFoods();
      setNewName(''); setNewPrice('');
      setMessage({ text: "Thêm thực phẩm thành công!", type: "success" });
    } catch {
      setMessage({ text: "Không thể thêm.", type: "error" });
    } finally {
      setLoading(false);
    }
  }, [newName, newPrice, newUnit, newCategory, fetchFoods]);

  const confirmDelete = useCallback(async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE', cache: 'no-cache' });
      if (!res.ok) throw new Error();
      await fetchFoods();
      setMessage({ text: "Đã xóa thành công.", type: "success" });
    } catch {
      setMessage({ text: "Không thể xóa.", type: "error" });
    } finally {
      setConfirmDeleteId(null);
      setLoading(false);
    }
  }, [fetchFoods]);

  const saveUpdate = useCallback(async (e) => {
    e.preventDefault();
    if (!editingItem) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/${editingItem.id}`, {
        method: 'PUT', cache: 'no-cache',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingItem),
      });
      if (!res.ok) throw new Error();
      await fetchFoods();
      setEditingItem(null);
      setMessage({ text: "Cập nhật thành công!", type: "success" });
    } catch {
      setMessage({ text: "Không thể cập nhật.", type: "error" });
    } finally {
      setLoading(false);
    }
  }, [editingItem, fetchFoods]);

  const handleEditChange = (f, v) => setEditingItem(p => ({ ...p, [f]: v }));

  const renderFoodItem = (item) => {
    const isEdit = editingItem?.id === item.id;
    const isDel = confirmDeleteId === item.id;

    if (isDel)
      return (
        <li key={item.id} className="list-item confirm-delete-item">
          <p className="confirm-delete-text">Xóa "{item.tenThucPham}"?</p>
          <div className="list-item-actions">
            <button className="button-delete button-delete-confirm" onClick={() => confirmDelete(item.id)}>Xóa</button>
            <button className="button-cancel" onClick={() => setConfirmDeleteId(null)}>Hủy</button>
          </div>
        </li>
      );

    if (isEdit)
      return (
        <li key={item.id} className="list-item edit-form-item">
          <form onSubmit={saveUpdate} className="edit-form">
            <input className="input-field" value={editingItem.tenThucPham} onChange={(e) => handleEditChange('tenThucPham', e.target.value)} />
            <input className="input-field" value={editingItem.gia} type="number" onChange={(e) => handleEditChange('gia', e.target.value)} />
            <select className="select-field" value={editingItem.donVi} onChange={(e) => handleEditChange('donVi', e.target.value)}>
              {DON_VI_OPTIONS.map(o => <option key={o}>{o}</option>)}
            </select>
            <select className="select-field" value={editingItem.danhMuc} onChange={(e) => handleEditChange('danhMuc', e.target.value)}>
              {DANH_MUC_OPTIONS.map(o => <option key={o}>{o}</option>)}
            </select>
            <button className="button-save" type="submit">Lưu</button>
            <button className="button-cancel" type="button" onClick={() => setEditingItem(null)}>Hủy</button>
          </form>
        </li>
      );

    return (
      <li key={item.id} className="list-item">
        <div className="list-item-info" onClick={() => setEditingItem(item)}>
          <p className="list-item-name">{item.tenThucPham || item.name}</p>
          <p className="list-item-price">{(item.gia || 0).toLocaleString('vi-VN')} VNĐ / {item.donVi}</p>
          <p className="list-item-category">{item.danhMuc}</p>
        </div>
        <div className="list-item-actions">
          <button className="button-edit" onClick={() => setEditingItem(item)}>Sửa</button>
          <button className="button-delete" onClick={() => setConfirmDeleteId(item.id)}>Xóa</button>
        </div>
      </li>
    );
  };

  return (
    <div className="app-container">
      <AppStyles />
      <div className="container">
        <h1 className="header">Food Manager App</h1>

        <form onSubmit={addFood} className="form-container">
          <h2 className="form-title">Thêm thực phẩm mới</h2>
          <label className="input-label">Tên thực phẩm</label>
          <input className="input-field" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <label className="input-label">Giá</label>
          <input className="input-field" type="number" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} />
          <label className="input-label">Đơn vị</label>
          <select className="select-field" value={newUnit} onChange={(e) => setNewUnit(e.target.value)}>
            {DON_VI_OPTIONS.map(o => <option key={o}>{o}</option>)}
          </select>
          <label className="input-label">Danh mục</label>
          <select className="select-field" value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
            {DANH_MUC_OPTIONS.map(o => <option key={o}>{o}</option>)}
          </select>
          <button type="submit" className="submit-button" disabled={loading}>{loading ? "Đang thêm..." : "Thêm thực phẩm"}</button>
        </form>

        <MessageDisplay message={message} onDismiss={() => setMessage(null)} />

        {loading && foods.length === 0 ? (
          <p className="loading-text">Đang tải dữ liệu...</p>
        ) : (
          <ul className="list-container">
            {foods.length ? foods.map(renderFoodItem) : <p className="empty-text">Không có thực phẩm nào.</p>}
          </ul>
        )}
      </div>
    </div>
  );
};

export default App;
