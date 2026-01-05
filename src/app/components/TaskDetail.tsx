import { ArrowLeft, Upload, Trash2, Clock, Flag } from 'lucide-react';
import { Task, TaskClass } from '../types';

interface TaskDetailProps {
  task: Task;
  taskClass: TaskClass | undefined;
  onBack: () => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: number) => void;
}

export function TaskDetail({ task, taskClass, onBack, onUpdateTask, onDeleteTask }: TaskDetailProps) {
  const handleStatusChange = (status: Task['status']) => {
    onUpdateTask({ ...task, status });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In a real app, this would upload to server
      // For now, we just store the filename
      onUpdateTask({ 
        ...task, 
        fileName: file.name,
        filePath: URL.createObjectURL(file)
      });
    }
  };

  const difficultyColors = {
    easy: { bg: 'bg-green-500', text: 'text-green-500', bgLight: 'bg-green-50' },
    medium: { bg: 'bg-yellow-500', text: 'text-yellow-500', bgLight: 'bg-yellow-50' },
    hard: { bg: 'bg-red-500', text: 'text-red-500', bgLight: 'bg-red-50' }
  };

  const statusColors = {
    pending: { bg: 'bg-gray-500', text: 'text-gray-500' },
    'in-progress': { bg: 'bg-blue-500', text: 'text-blue-500' },
    completed: { bg: 'bg-green-500', text: 'text-green-500' }
  };

  return (
    <div className="flex-1 bg-[#F3F4F6] min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-[#6B7280] hover:text-[#1F2937] transition-all px-4 py-2 rounded-xl hover:bg-white"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back</span>
        </button>

        {/* Task Header Card */}
        {taskClass && (
          <div 
            className="rounded-2xl p-6 mb-6 text-white shadow-lg relative overflow-hidden"
            style={{ backgroundColor: taskClass.color }}
          >
            <div className="absolute top-0 right-0 opacity-10">
              <span className="text-9xl">{taskClass.icon}</span>
            </div>
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-4xl">{taskClass.icon}</span>
                    <div>
                      <p className="text-white/80 text-sm">{taskClass.name}</p>
                      <p className="text-white/60 text-xs">{taskClass.lecturer}</p>
                    </div>
                  </div>
                  <h1 className="text-2xl font-bold" style={{ wordWrap: 'break-word' }}>
                    {task.title}
                  </h1>
                </div>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="p-2 text-white hover:bg-white/20 rounded-lg transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="flex gap-3 flex-wrap">
                <span className={`px-3 py-1.5 rounded-full ${difficultyColors[task.difficulty].bg} text-white text-sm font-semibold flex items-center gap-2`}>
                  <Flag className="w-4 h-4" />
                  {task.difficulty}
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <span className={`px-3 py-1.5 rounded-full ${statusColors[task.status].bg} text-white text-sm font-semibold`}>
                  {task.status.replace('-', ' ')}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Task Description */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg">
          <h3 className="text-[#1F2937] font-bold mb-3 flex items-center gap-2">
            <div className="w-1 h-6 bg-[#0EA5E9] rounded-full" />
            Description
          </h3>
          <p className="text-[#6B7280] leading-relaxed" style={{ wordWrap: 'break-word' }}>
            {task.description || 'No description provided.'}
          </p>
        </div>

        {/* Status Update */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg">
          <h3 className="text-[#1F2937] font-bold mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-[#0EA5E9] rounded-full" />
            Update Status
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {(['pending', 'in-progress', 'completed'] as const).map(status => (
              <button
                key={status}
                onClick={() => handleStatusChange(status)}
                className={`px-4 py-3 rounded-xl transition-all font-semibold ${
                  task.status === status
                    ? `${statusColors[status].bg} text-white shadow-md scale-105`
                    : 'bg-[#E5E7EB] text-[#6B7280] hover:bg-[#D1D5DB]'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* File Upload */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg">
          <h3 className="text-[#1F2937] font-bold mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-[#0EA5E9] rounded-full" />
            Attachment
          </h3>
          {task.fileName ? (
            <div className="bg-gradient-to-r from-[#F3F4F6] to-white rounded-xl p-5 flex items-center justify-between border-2 border-[#E5E7EB] hover:border-[#0EA5E9] transition-all">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] rounded-xl flex items-center justify-center shadow-md">
                  <Upload className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-[#1F2937] font-semibold">{task.fileName}</p>
                  <p className="text-xs text-[#6B7280] mt-1">Uploaded successfully</p>
                </div>
              </div>
              {task.filePath && (
                <a
                  href={task.filePath}
                  download={task.fileName}
                  className="px-4 py-2 bg-[#0EA5E9] text-white rounded-lg hover:bg-[#0284C7] transition-all text-sm font-semibold"
                >
                  Download
                </a>
              )}
            </div>
          ) : (
            <label className="block">
              <input
                type="file"
                onChange={handleFileUpload}
                className="hidden"
                accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
              />
              <div className="bg-gradient-to-br from-[#F3F4F6] to-white border-2 border-dashed border-[#D1D5DB] rounded-xl p-8 text-center cursor-pointer hover:border-[#0EA5E9] hover:bg-[#F3F4F6] transition-all group">
                <div className="w-16 h-16 bg-[#0EA5E9]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#0EA5E9]/20 transition-all">
                  <Upload className="w-8 h-8 text-[#0EA5E9]" />
                </div>
                <p className="text-[#1F2937] font-semibold mb-1">Click to upload file</p>
                <p className="text-xs text-[#6B7280]">PDF, DOC, TXT, or Image (max 100MB)</p>
              </div>
            </label>
          )}
        </div>

        {/* Class Details */}
        {taskClass && (
          <div className="bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] rounded-2xl p-6 text-white shadow-lg">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <div className="w-1 h-6 bg-white rounded-full" />
              Class Schedule
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-white/70 text-sm mb-1">Day</p>
                <p className="font-bold text-lg">{taskClass.day}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-white/70 text-sm mb-1">Time</p>
                <p className="font-bold text-lg">{taskClass.time}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}