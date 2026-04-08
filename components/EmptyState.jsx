import { Button } from './ui';

export default function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
    return (
        <div className="flex flex-col items-center justify-center py-24 px-10 text-center animate-fade-in group">
            <div className="w-24 h-24 rounded-[2.5rem] bg-slate-50 dark:bg-surface-950 flex items-center justify-center text-slate-300 mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-inner">
                <Icon size={48} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">{title}</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-10 font-medium leading-relaxed">
                {description}
            </p>
            {actionLabel && (
                <Button onClick={onAction} className="px-12 h-14">
                    {actionLabel}
                </Button>
            )}
        </div>
    );
}
