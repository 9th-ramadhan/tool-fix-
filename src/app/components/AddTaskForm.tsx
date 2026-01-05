import { useState, useEffect } from 'react';
import { X, Calendar } from 'lucide-react';
import { Task, TaskClass } from '../types';

interface AddTaskFormProps {
  classes: TaskClass[];
  preselectedDate?: Date | null;
  onClose: () => void;
  onAddTask: (task: Omit<Task, 'id'>) => void;
}

export function AddTaskForm({ classes, preselectedDate, onClose, onAddTask }: AddTaskFormProps) {
  // Convert preselected date to datetime-local format
  const getDefaultDeadline = () => {
    if (preselectedDate) {
      const date = new Date(preselectedDate);
      date.setHours(23, 59);
      return date.toISOString().slice(0, 16);
    }
    return '';
  };

  const [formData, setFormData] = useState({
    classId: classes[0]?.id || 0,
    title: '',
    deadline: getDefaultDeadline(),
    difficulty: 'medium' as Task['difficulty'],
    description: '',
    status: 'pending' as Task['status']
  });

  useEffect(() => {
    if (preselectedDate) {
      setFormData(prev => ({
        ...prev,
        deadline: getDefaultDeadline()
      }));
    }
  }, [preselectedDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.deadline) {
      onAddTask(formData);
      onClose();
    }
  };

  const selectedClass = classes.find(c => c.id === formData.classId);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[#1F2937] font-bold">Add New Task</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F3F4F6] rounded-lg transition-all"
          >
            <X className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {preselectedDate && (
          <div className="bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white rounded-xl p-4 mb-6 flex items-center gap-3">
            <Calendar className="w-5 h-5" />
            <div>
              <p className="text-sm">Selected Date:</p>
              <p className="font-bold">{preselectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 text-[#1F2937] text-sm font-semibold">Task Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 bg-[#F3F4F6] rounded-xl border-2 border-transparent focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all"
              placeholder="Enter task title"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-[#1F2937] text-sm font-semibold">Class *</label>
            <select
              value={formData.classId}
              onChange={(e) => setFormData({ ...formData, classId: Number(e.target.value) })}
              className="w-full px-4 py-3 bg-[#F3F4F6] rounded-xl border-2 border-transparent focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all"
              required
            >
              {classes.map(cls => (
                <option key={cls.id} value={cls.id}>
                  {cls.icon} {cls.name} - {cls.lecturer}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 text-[#1F2937] text-sm font-semibold">Deadline *</label>
            <input
              type="datetime-local"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="w-full px-4 py-3 bg-[#F3F4F6] rounded-xl border-2 border-transparent focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-[#1F2937] text-sm font-semibold">Difficulty</label>
            <div className="grid grid-cols-3 gap-3">
              {(['easy', 'medium', 'hard'] as const).map(difficulty => (
                <button
                  key={difficulty}
                  type="button"
                  onClick={() => setFormData({ ...formData, difficulty })}
                  className={`px-4 py-3 rounded-xl transition-all font-semibold ${
                    formData.difficulty === difficulty
                      ? difficulty === 'easy'
                        ? 'bg-green-500 text-white shadow-md'
                        : difficulty === 'medium'
                        ? 'bg-yellow-500 text-white shadow-md'
                        : 'bg-red-500 text-white shadow-md'
                      : 'bg-[#E5E7EB] text-[#6B7280] hover:bg-[#D1D5DB]'
                  }`}
                >
                  {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block mb-2 text-[#1F2937] text-sm font-semibold">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 bg-[#F3F4F6] rounded-xl border-2 border-transparent focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all min-h-[120px] resize-y"
              placeholder="Enter task description (optional)"
            />
          </div>

          {/* Preview Card */}
          {selectedClass && formData.title && (
            <div className="bg-[#F3F4F6] rounded-xl p-4 border-2 border-[#E5E7EB]">
              <p className="text-[#6B7280] text-xs mb-2 font-semibold">Preview</p>
              <div 
                className="rounded-xl p-4 text-white"
                style={{ backgroundColor: selectedClass.color }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{selectedClass.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-bold mb-1">{formData.title}</h4>
                    <p className="text-white/80 text-sm">{selectedClass.name}</p>
                    {formData.deadline && (
                      <p className="text-white/60 text-xs mt-2">
                        Due: {new Date(formData.deadline).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-[#E5E7EB] text-[#1F2937] rounded-xl hover:bg-[#D1D5DB] transition-all font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white rounded-xl hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] font-semibold"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}