import React from 'react';
interface AvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'available' | 'busy' | 'on-leave';
}
export function Avatar({
  src,
  alt,
  size = 'md',
  status
}: AvatarProps) {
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
  return <div className="relative inline-block">
      <img src={src} alt={alt} className={`${sizeStyles[size]} rounded-full object-cover border-2 border-white shadow-sm`} />
      {status && <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${statusColors[status]}`} />}
    </div>;
}