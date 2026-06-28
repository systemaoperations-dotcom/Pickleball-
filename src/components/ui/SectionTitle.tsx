interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionTitle({ title, subtitle, centered = true, light = false, className = '' }: SectionTitleProps) {
  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''} mb-12 ${className}`}>
      <h2 className={`text-3xl md:text-4xl font-bold ${light ? 'text-white' : 'text-text'} mb-4`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg ${light ? 'text-white/80' : 'text-text-muted'} leading-relaxed`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
