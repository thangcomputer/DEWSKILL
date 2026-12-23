'use client';

import { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, LayoutTemplate, MessageSquareQuote, Tags, Upload, Save, RefreshCw } from 'lucide-react';
import { adminFetch } from './adminFetch';

const EDITORS = [
  { id: 'featuredCourses', label: 'Khóa học nổi bật', icon: BookOpen, description: '4 thẻ khóa học xuất hiện ở trang chủ và trang Khóa học.' },
  { id: 'instructors', label: 'Giảng viên', icon: GraduationCap, description: 'Danh sách giảng viên, chuyên môn, lịch học và ảnh chân dung.' },
  { id: 'testimonials', label: 'Cảm nhận học viên', icon: MessageSquareQuote, description: 'Đánh giá, vai trò, chương trình học và ảnh đại diện.' },
  { id: 'pricingPlans', label: 'Học phí & gói học', icon: Tags, description: 'Các gói tự học, học thử và kèm 1-1 qua Google Meet.' },
  { id: 'faqItems', label: 'Câu hỏi thường gặp', icon: LayoutTemplate, description: 'Câu hỏi và câu trả lời hiển thị trên trang FAQ.' },
];

export default function LandingContentTab() {
  const [active, setActive] = useState('featuredCourses');
  const [form, setForm] = useState(null);
  const [drafts, setDrafts] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    adminFetch('/api/admin/site')
      .then((res) => {
        setForm(res.data);
        const next = {};
        EDITORS.forEach((editor) => {
          next[editor.id] = JSON.stringify(res.data[editor.id] || [], null, 2);
        });
        setDrafts(next);
      })
      .catch((err) => setMessage(err.message));
  }, []);

  async function uploadImage(editorId) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/webp,image/svg+xml';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      setUploading(true);
      setMessage('');
      try {
        const data = new FormData();
        data.append('file', file);
        const res = await adminFetch('/api/admin/upload', { method: 'POST', body: data });
        const current = JSON.parse(drafts[editorId] || '[]');
        if (!Array.isArray(current) || current.length === 0) {
          setMessage(`Đã tải ảnh lên ${res.url}. Hãy thêm bản ghi trước rồi sử dụng đường dẫn này.`);
        } else {
          setMessage(`Đã tải ảnh lên ${res.url}. Dán đường dẫn này vào trường hình ảnh phù hợp.`);
        }
      } catch (err) {
        setMessage(err.message);
      } finally {
        setUploading(false);
      }
    };
    input.click();
  }

  async function saveActive() {
    if (!form) return;
    let value;
    try {
      value = JSON.parse(drafts[active] || '[]');
      if (!Array.isArray(value)) throw new Error('Nội dung phải là một mảng JSON.');
    } catch (err) {
      setMessage(err.message || 'JSON không hợp lệ.');
      return;
    }

    setSaving(true);
    setMessage('');
    try {
      const res = await adminFetch('/api/admin/site', { method: 'PUT', body: { [active]: value } });
      setForm(res.data);
      setDrafts((prev) => ({ ...prev, [active]: JSON.stringify(res.data[active] || [], null, 2) }));
      setMessage('Đã lưu và cập nhật trang công khai thành công.');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  }

  function resetActive() {
    if (!form) return;
    setDrafts((prev) => ({ ...prev, [active]: JSON.stringify(form[active] || [], null, 2) }));
    setMessage('Đã khôi phục nội dung đang lưu.');
  }

  if (!form) return <p className="text-sm font-semibold text-slate-500">{message || 'Đang tải nội dung trang...'}</p>;

  const activeEditor = EDITORS.find((item) => item.id === active);
  const ActiveIcon = activeEditor.icon;

  return (
    <div className="space-y-5">
      <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.12em] text-emerald-700">CMS toàn trang</p>
            <h2 className="mt-1 text-xl font-black text-[#374151]">Quản trị nội dung giao diện công khai</h2>
          </div>
          <button
            type="button"
            onClick={() => uploadImage(active)}
            disabled={uploading}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black text-slate-700 hover:border-emerald-300 hover:text-emerald-700 disabled:opacity-60"
          >
            <Upload size={14} />
            {uploading ? 'Đang tải ảnh...' : 'Tải ảnh/ảnh đại diện'}
          </button>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto border-b border-slate-100 pb-3">
          {EDITORS.map((editor) => {
            const Icon = editor.icon;
            return (
              <button
                key={editor.id}
                type="button"
                onClick={() => { setActive(editor.id); setMessage(''); }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-black transition ${
                  active === editor.id
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-200 hover:text-emerald-700'
                }`}
              >
                <Icon size={14} />
                {editor.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <ActiveIcon size={19} />
          </span>
          <div>
            <h3 className="font-black text-[#374151]">{activeEditor.label}</h3>
            <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-500">{activeEditor.description}</p>
          </div>
        </div>

        {message ? (
          <div className={`mt-4 rounded-xl border px-4 py-3 text-xs font-bold ${message.includes('thành công') || message.includes('Đã tải ảnh lên') ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-red-200 bg-red-50 text-red-700'}`}>
            {message}
          </div>
        ) : null}

        <label className="mt-4 block">
          <span className="mb-2 block text-xs font-black text-slate-700">Dữ liệu hiển thị (JSON)</span>
          <textarea
            value={drafts[active] || '[]'}
            onChange={(event) => setDrafts((prev) => ({ ...prev, [active]: event.target.value }))}
            spellCheck="false"
            className="min-h-[460px] w-full resize-y rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-[12px] leading-relaxed text-emerald-100 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />
        </label>

        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={resetActive}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-xs font-black text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw size={14} />
            Hoàn tác thay đổi
          </button>
          <button
            type="button"
            onClick={saveActive}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-black text-white shadow-md hover:bg-emerald-700 disabled:opacity-60"
          >
            <Save size={14} />
            {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
        </div>
      </div>
    </div>
  );
}
