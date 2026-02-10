import React from 'react'
import BubbleMenu from './BubbleMenu'

function Header() {
    const items = [
  {
    label: 'Home',
    href: '#',
    ariaLabel: 'Home',
    rotation: -8,
    hoverStyles: { bgColor: 'orange', textColor: '#ffffff' }
  },
  {
    label: 'About',
    href: '#',
    ariaLabel: 'About',
    rotation: 8,
    hoverStyles: { bgColor: 'purple', textColor: '#ffffff' }
  },
  {
    label: 'Projects',
    href: '#',
    ariaLabel: 'Projects',
    rotation: 8,
    hoverStyles: { bgColor: 'red', textColor: '#ffffff' }
  },
//   {
//     label: 'blog',
//     href: '#',
//     ariaLabel: 'Blog',
//     rotation: 8,
//     hoverStyles: { bgColor: '#ef4444', textColor: '#ffffff' }
//   },
  {
    label: 'Contact',
    href: '#',
    ariaLabel: 'Contact',
    rotation: -8,
    hoverStyles: { bgColor: 'blue', textColor: '#ffffff' }
  }
];
  return (
    <>
    <BubbleMenu
   logo={
  <div className="flex items-center gap-2">
    <img
      src="/logo2.png"
      alt="RB Logo"
      className="h-30 w-auto"
    />
    <span className="text-sm font-semibold tracking-wide">
      
    </span>
  </div>
}

  items={items}
  menuAriaLabel="Toggle navigation"
  menuBg="#ffffff"
  menuContentColor="#111111"
  useFixedPosition={false}
  animationEase="back.out(1.5)"
  animationDuration={0.9}
  staggerDelay={0.12}
/>
</>
  )
}

export default Header