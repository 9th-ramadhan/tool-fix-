import { useState } from 'react';
import { User, Mail, LogOut, Plus, Trash2, Camera, X } from 'lucide-react';
import { TaskClass } from '../types';

interface ProfilePageProps {
  user: { name: string; email: string };
  classes: TaskClass[];
  onLogout: () => void;
  onAddClass: () => void;
  onDeleteClass: (classId: number) => void;
}

export function ProfilePage({ user, classes, onLogout, onAddClass, onDeleteClass }: ProfilePageProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<number | null>(null);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string>('');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setUploadError('');

    if (file) {
      // Check file size (20MB = 20 * 1024 * 1024 bytes)
      const maxSize = 20 * 1024 * 1024;
      if (file.size > maxSize) {
        setUploadError('File size must be less than 20MB');
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        setUploadError('Please upload an image file');
        return;
      }

      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setProfilePhoto(null);
    setUploadError('');
  };

  return (
    <div className="flex-1 bg-[var(--tomo-gray-bg)] dark:bg-[var(--tomo-gray-bg)] min-h-screen p-6 smooth-transition">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-2xl p-8 shadow-lg mb-6 hover-lift animate-fade-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10">
          <div className="flex items-center gap-6 mb-6">
            {/* Profile Photo */}
            <div className="relative group">
              <div className="w-28 h-28 rounded-full overflow-hidden shadow-xl ring-4 ring-white dark:ring-[var(--tomo-gray-light)] hover:scale-105 transition-transform duration-300">
                {profilePhoto ? (
                  <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] flex items-center justify-center">
                    <span className="text-5xl">👤</span>
                  </div>
                )}
              </div>
              
              {/* Upload/Remove Photo Buttons */}
              <div className="absolute -bottom-2 -right-2 flex gap-1">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] rounded-full flex items-center justify-center hover:shadow-xl dark:hover:shadow-[#0EA5E9]/30 transition-all duration-300 shadow-md hover-lift">
                    <Camera className="w-5 h-5 text-white" />
                  </div>
                </label>
                
                {profilePhoto && (
                  <button
                    onClick={handleRemovePhoto}
                    className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center hover:shadow-xl dark:hover:shadow-red-500/30 transition-all duration-300 shadow-md hover-lift"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                )}
              </div>
            </div>
            
            <div className="flex-1">
              <h1 className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] mb-2 font-bold">{user.name}</h1>
              <div className="flex items-center gap-2 text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mb-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{user.email}</span>
              </div>
              {uploadError && (
                <p className="text-red-500 text-xs flex items-center gap-1 animate-scale-in font-medium">
                  <span>⚠️</span>
                  {uploadError}
                </p>
              )}
              <p className="text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mt-1">
                Upload photo (max 20MB) • jpg, png, gif
              </p>
            </div>
            
            <button
              onClick={onLogout}
              className="bg-gradient-to-br from-red-500 to-red-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 hover:shadow-xl dark:hover:shadow-red-500/30 transition-all duration-300 font-semibold hover-lift"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Classes Section */}
        <div className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-2xl p-8 shadow-lg hover-lift animate-fade-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-[#0EA5E9] to-[#0284C7] rounded-full" />
              <h2 className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-bold">My Classes</h2>
            </div>
            <button
              onClick={onAddClass}
              className="bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white px-5 py-2.5 rounded-xl flex items-center gap-2 hover:shadow-xl dark:hover:shadow-[#0EA5E9]/30 transition-all duration-300 font-semibold hover-lift"
            >
              <Plus className="w-4 h-4" />
              <span>Add Class</span>
            </button>
          </div>

          {classes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {classes.map((classItem, index) => (
                <div
                  key={classItem.id}
                  className="bg-gradient-to-br from-[var(--tomo-gray-bg)] to-transparent dark:from-[var(--tomo-gray-light)]/30 dark:to-transparent rounded-xl p-5 border-2 border-transparent hover:border-[var(--tomo-gray-light)] dark:hover:border-[var(--tomo-gray-light)]/50 transition-all duration-300 hover-lift stagger-item"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl shadow-lg"
                      style={{ backgroundColor: `${classItem.color}30` }}
                    >
                      {classItem.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-bold mb-1">{classItem.name}</h3>
                      <p className="text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mb-2">{classItem.lecturer}</p>
                      <div className="flex items-center gap-2 text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">
                        <span className="bg-white dark:bg-[var(--tomo-gray-light)] px-2 py-1 rounded-lg">📅 {classItem.day}</span>
                        <span className="bg-white dark:bg-[var(--tomo-gray-light)] px-2 py-1 rounded-lg">🕐 {classItem.time}</span>
                      </div>
                    </div>
                    <div className="relative">
                      <button
                        onClick={() => setShowDeleteConfirm(classItem.id)}
                        className="w-9 h-9 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition-all hover-lift flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      {showDeleteConfirm === classItem.id && (
                        <div className="absolute right-0 top-12 bg-white dark:bg-[var(--tomo-card)] rounded-xl shadow-2xl p-4 z-10 w-64 animate-scale-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10">
                          <p className="text-sm text-[var(--tomo-text)] dark:text-[var(--tomo-text)] mb-3 font-semibold">Delete this class?</p>
                          <p className="text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mb-4">This will also delete all tasks for this class.</p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                onDeleteClass(classItem.id);
                                setShowDeleteConfirm(null);
                              }}
                              className="flex-1 bg-gradient-to-br from-red-500 to-red-600 text-white px-3 py-2 rounded-lg hover:shadow-lg dark:hover:shadow-red-500/30 transition-all font-semibold text-sm hover-lift"
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => setShowDeleteConfirm(null)}
                              className="flex-1 bg-[var(--tomo-gray-bg)] dark:bg-[var(--tomo-gray-light)] text-[var(--tomo-text)] dark:text-[var(--tomo-text)] px-3 py-2 rounded-lg hover:bg-[var(--tomo-gray-light)] dark:hover:bg-[var(--tomo-gray-light)]/70 transition-all font-semibold text-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-[var(--tomo-gray-bg)] dark:bg-[var(--tomo-gray-light)] rounded-2xl flex items-center justify-center mx-auto mb-4 text-4xl">
                📚
              </div>
              <p className="text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mb-2">No classes yet</p>
              <p className="text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] opacity-70">Add your first class to get started! 🚀</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}