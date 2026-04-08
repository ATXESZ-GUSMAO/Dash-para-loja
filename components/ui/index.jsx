import { Loader2 } from 'lucide-react';

export function Button({
    children,
    variant = 'primary',
    loading = false,
    icon: Icon,
    className = '',
    ...props
}) {
    const variants = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        ghost: 'hover:bg-slate-100 dark:hover:bg-surface-800 text-slate-600 dark:text-slate-400 font-semibold py-2 px-4 rounded-xl',
        danger: 'bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 hover:bg-red-100 font-bold py-3 px-6 rounded-2xl'
    };

    return (
        <button
            className={`${variants[variant]} ${className} flex items-center justify-center gap-2`}
            disabled={loading || props.disabled}
            {...props}
        >
            {loading ? (
                <Loader2 className="animate-spin" size={20} />
            ) : (
                <>
                    {Icon && <Icon size={20} />}
                    {children}
                </>
            )}
        </button>
    );
}

export function Card({ children, className = '', hover = true }) {
    return (
        <div className={`card ${hover ? 'card-hover' : ''} ${className}`}>
            {children}
        </div>
    );
}

export function Input({ label, error, ...props }) {
    return (
        <div className="space-y-2 w-full">
            {label && (
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">
                    {label}
                </label>
            )}
            <input className="input-field" {...props} />
            {error && <p className="text-xs text-red-500 font-medium ml-1">{error}</p>}
        </div>
    );
}

export function Badge({ children, variant = 'info' }) {
    const variants = {
        success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
        warning: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
        danger: 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400',
        info: 'bg-brand-100 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400',
    };

    return (
        <span className={`badge ${variants[variant]}`}>
            {children}
        </span>
    );
}
