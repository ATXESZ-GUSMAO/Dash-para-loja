export function Skeleton({ className }) {
    return (
        <div className={`animate-pulse bg-slate-200 dark:bg-surface-800 rounded-2xl ${className}`} />
    );
}

export function CardSkeleton() {
    return (
        <div className="card p-6 flex flex-col gap-4 shadow-none pointer-events-none">
            <div className="flex items-center justify-between">
                <Skeleton className="w-10 h-10 rounded-2xl shrink-0" />
                <Skeleton className="h-6 w-12 rounded-full" />
            </div>
            <div className="space-y-2">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-8 w-24" />
            </div>
        </div>
    );
}

export function ProductSkeleton() {
    return (
        <div className="card overflow-hidden shadow-none pointer-events-none">
            <Skeleton className="h-56 w-full rounded-none" />
            <div className="p-6 space-y-4">
                <div className="space-y-2">
                    <Skeleton className="h-6 w-3/4 rounded-lg" />
                    <Skeleton className="h-8 w-1/4 rounded-lg" />
                </div>
                <div className="flex gap-3 pt-4 border-t border-slate-100 dark:border-surface-800">
                    <Skeleton className="h-10 flex-1 rounded-xl" />
                    <Skeleton className="h-10 w-10 rounded-xl" />
                </div>
            </div>
        </div>
    );
}
