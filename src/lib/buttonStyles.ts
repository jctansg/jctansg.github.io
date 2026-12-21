import { cx } from './cx'

export type ButtonVariant = 'primary' | 'cyan' | 'outline' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type Force = 'hover' | 'focus' | 'pressed'

/*
  Sticker buttons: a flat ink fill with a hard pink shadow that grows on hover
  and flattens when pressed. Every interactive state has a data-force twin so
  the style guide can pin it on the real component.
*/
const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-yellow text-night shadow-[4px_4px_0_var(--color-pink)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-pink)] data-[force=hover]:-translate-x-0.5 data-[force=hover]:-translate-y-0.5 data-[force=hover]:shadow-[6px_6px_0_var(--color-pink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_var(--color-pink)] data-[force=pressed]:translate-x-0.5 data-[force=pressed]:translate-y-0.5 data-[force=pressed]:shadow-[1px_1px_0_var(--color-pink)]',
  cyan:
    'bg-cyan text-night shadow-[4px_4px_0_var(--color-violet)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-violet)] data-[force=hover]:-translate-x-0.5 data-[force=hover]:-translate-y-0.5 data-[force=hover]:shadow-[6px_6px_0_var(--color-violet)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_var(--color-violet)] data-[force=pressed]:translate-x-0.5 data-[force=pressed]:translate-y-0.5 data-[force=pressed]:shadow-[1px_1px_0_var(--color-violet)]',
  outline:
    'border-2 border-cyan text-cyan hover:bg-cyan/12 data-[force=hover]:bg-cyan/12 active:bg-cyan/20 data-[force=pressed]:bg-cyan/20',
  ghost: 'text-yellow hover:bg-yellow/10 data-[force=hover]:bg-yellow/10 active:bg-yellow/18 data-[force=pressed]:bg-yellow/18',
  danger:
    'bg-danger-fill text-night shadow-[4px_4px_0_var(--color-night-deep)] hover:brightness-110 data-[force=hover]:brightness-110 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_var(--color-night-deep)] data-[force=pressed]:translate-x-0.5 data-[force=pressed]:translate-y-0.5',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-10 gap-1.5 px-4 text-[15px] rounded-[12px]',
  md: 'h-12 gap-2 px-5.5 text-[17px] rounded-[var(--radius-control)]',
  lg: 'h-14 gap-2.5 px-7 text-[19px] rounded-[16px]',
}

export const buttonClass = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) =>
  cx(
    'relative inline-flex shrink-0 select-none items-center justify-center font-display font-extrabold whitespace-nowrap transition-[background-color,color,transform,box-shadow,filter] duration-150 ease-out',
    'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cyan data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-cyan',
    'disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none aria-disabled:pointer-events-none aria-disabled:opacity-45',
    VARIANTS[variant],
    SIZES[size],
    className,
  )
