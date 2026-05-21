import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => {
        let bgColor = 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800';
        let textColor = 'text-slate-800 dark:text-slate-100';
        let Icon = Info;
        let iconColor = 'text-blue-500';

        if (toast.type === 'success') {
          bgColor = 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/30';
          textColor = 'text-emerald-800 dark:text-emerald-200';
          Icon = CheckCircle2;
          iconColor = 'text-emerald-500';
        } else if (toast.type === 'error') {
          bgColor = 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/30';
          textColor = 'text-rose-800 dark:text-rose-200';
          Icon = AlertCircle;
          iconColor = 'text-rose-500';
        } else if (toast.type === 'info') {
          bgColor = 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800/30';
          textColor = 'text-sky-800 dark:text-sky-200';
          Icon = Info;
          iconColor = 'text-sky-500';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-lg glassmorphism animate-slide-in transition-all duration-300 ${bgColor}`}
          >
            <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${iconColor}`} />
            <div className={`flex-1 text-sm font-medium ${textColor}`}>
              {toast.message}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 shrink-0 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
