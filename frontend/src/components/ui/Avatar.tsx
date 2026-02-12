import { cn } from '@/lib/utils';
import React from 'react';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'available' | 'busy' | 'on-leave';
  className?: string;
}

export function Avatar({
  src,
  alt,
  size = 'md',
  status,
  className
}: AvatarProps) {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
  const fullSrc = src && src.startsWith('/static') ? `${API_BASE_URL}${src}` : src;

  const sizeStyles = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const statusColors = {
    available: 'bg-green-500',
    busy: 'bg-orange-500',
    'on-leave': 'bg-gray-400'
  };

  return (
    <div className={cn("relative inline-block", sizeStyles[size], className)}>
      <img src={fullSrc} alt={alt} className="w-full h-full rounded-full object-cover border-2 border-white shadow-sm" />
      {status && <span className={`absolute bottom-0 right-0 w-[25%] h-[25%] rounded-full border-2 border-white ${statusColors[status]}`} />}
    </div>
  );
}
