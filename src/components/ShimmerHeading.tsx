import React from 'react';

interface ShimmerHeadingProps {
  as?: 'h1' | 'h2';
  tone?: 'dark-bg' | 'light-bg';
  id?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Reusable H1 / H2 heading enforcing consistent institutional red & white
 * horizontal luminous shimmer across every page without duplicating headings.
 */
export const ShimmerHeading: React.FC<ShimmerHeadingProps> = ({
  as = 'h2',
  tone = 'dark-bg',
  id,
  className = '',
  children,
}) => {
  const Tag = as;
  const shimmerClass =
    tone === 'dark-bg' ? 'heading-shimmer-dark' : 'heading-shimmer-light';

  return (
    <Tag id={id} className={`${shimmerClass} ${className}`}>
      {children}
    </Tag>
  );
};
