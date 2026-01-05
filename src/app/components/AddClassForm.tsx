import { useState } from 'react';
import { X, BookOpen } from 'lucide-react';
import { TaskClass } from '../types';

interface AddClassFormProps {
  onClose: () => void;
  onAddClass: (taskClass: Omit<TaskClass, 'id'>) => void;
}

export function AddClassForm({ onClose, onAddClass }: AddClassFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    lecturer: '',
    day: 'Monday',
    time: '',
    icon: '📚',
    color: '#0EA5E9'
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const icons = ['📚', '💻', '🔬', '📊', '🎨', '🏛️', '⚗️', '📐', '🌍', '📖'];
  const colors = ['#0EA5E9', '#9EDA39', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#10B981'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.lecturer && formData.time) {
      onAddClass(formData);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-[20px] p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[#1F2937]">Add New Class</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F3F4F6] rounded-lg transition-all"
          >
            <X className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 text-[#1F2937]">Class Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-[#F3F4F6] rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] transition-all"
              placeholder="e.g., Web Development, Database Systems"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-[#1F2937]">Lecturer Name *</label>
            <input
              type="text"
              value={formData.lecturer}
              onChange={(e) => setFormData({ ...formData, lecturer: e.target.value })}
              className="w-full px-4 py-3 bg-[#F3F4F6] rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] transition-all"
              placeholder="Enter lecturer name"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-[#1F2937]">Day *</label>
              <select
                value={formData.day}
                onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                className="w-full px-4 py-3 bg-[#F3F4F6] rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] transition-all"
                required
              >
                {days.map(day => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 text-[#1F2937]">Time *</label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-4 py-3 bg-[#F3F4F6] rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-[#1F2937]">Icon</label>
            <div className="flex gap-2 flex-wrap">
              {icons.map(icon => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setFormData({ ...formData, icon })}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all ${
                    formData.icon === icon
                      ? 'bg-[#0EA5E9] shadow-md scale-110'
                      : 'bg-[#E5E7EB] hover:bg-[#D1D5DB]'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block mb-2 text-[#1F2937]">Color Theme</label>
            <div className="flex gap-2 flex-wrap">
              {colors.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setFormData({ ...formData, color })}
                  className={`w-12 h-12 rounded-xl transition-all ${
                    formData.color === color
                      ? 'ring-4 ring-offset-2 ring-[#0EA5E9] scale-110'
                      : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="bg-[#F3F4F6] rounded-xl p-4">
            <p className="text-[#6B7280] text-sm mb-2">Preview</p>
            <div 
              className="rounded-xl p-4 text-white"
              style={{ backgroundColor: formData.color }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{formData.icon}</span>
                <div>
                  <h4>{formData.name || 'Class Name'}</h4>
                  <p className="text-white/80 text-sm">{formData.lecturer || 'Lecturer'}</p>
                  <p className="text-white/60 text-xs">{formData.day} - {formData.time || '00:00'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-[#E5E7EB] text-[#1F2937] rounded-xl hover:bg-[#D1D5DB] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02]"
            >
              Add Class
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
