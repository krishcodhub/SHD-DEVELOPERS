interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="bg-slate-50 py-16 md:py-24 border-b border-border">
      <div className="container-width">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{title}</h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
