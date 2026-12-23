import {
  siFlask,
  siGunicorn,
  siNumpy,
  siOptuna,
  siPandas,
  siPytorch,
  siRender,
  siScikitlearn,
  siPython,
  siTelegram,
  type SimpleIcon,
} from 'simple-icons';
import {
  Activity,
  BarChart2,
  BrainCircuit,
  Cpu,
  Eye,
  Filter,
  Scale,
  Shapes,
  TrendingUp,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';

interface ToolIconRowProps {
  tags: string[];
  label: string;
}

const BRAND_ICONS: Record<string, SimpleIcon> = {
  Python: siPython,
  Pandas: siPandas,
  NumPy: siNumpy,
  'Scikit-Learn': siScikitlearn,
  PyTorch: siPytorch,
  Optuna: siOptuna,
  Flask: siFlask,
  Gunicorn: siGunicorn,
  Render: siRender,
  Telegram: siTelegram,
};

const LUCIDE_ICONS: Record<string, LucideIcon> = {
  Clustering: Shapes,
  SMOTE: Scale,
  Pipelines: Workflow,
  LSTM: BrainCircuit,
  'Time Series': TrendingUp,
  Matplotlib: BarChart2,
  Seaborn: Activity,
  'Deep Learning': Cpu,
  'Computer Vision': Eye,
  XGBoost: Zap,
  Boruta: Filter,
};

export function ToolIconRow({ tags, label }: ToolIconRowProps) {
  return (
    <div>
      <p className="mb-3 text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <div className="flex flex-wrap items-center gap-3.5">
        {tags.map((tag) => {
          const brand = BRAND_ICONS[tag];
          const FallbackIcon = LUCIDE_ICONS[tag] ?? Wrench;

          return (
            <div
              key={tag}
              tabIndex={0}
              aria-label={tag}
              className="group relative flex h-9 w-9 cursor-default items-center justify-center rounded-lg text-slate-600 outline-none transition-all duration-200 hover:-translate-y-0.5 hover:text-slate-950 focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-300 dark:hover:text-white"
            >
              {brand ? (
                <svg
                  role="img"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-6 w-6 fill-current"
                >
                  <path d={brand.path} />
                </svg>
              ) : (
                <FallbackIcon className="h-6 w-6 stroke-[1.8]" aria-hidden="true" />
              )}

              {/* Hover tooltip */}
              <span
                role="tooltip"
                className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-200 bg-slate-900 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-all duration-150 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100 dark:border-white/15 dark:bg-slate-800"
              >
                {tag}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
