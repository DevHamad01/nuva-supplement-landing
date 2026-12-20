export default function Logo({ className = '', dot = 'bg-brand' }: { className?: string; dot?: string }) {
  return (
    <span className={`inline-flex items-end font-display font-extrabold tracking-[-0.06em] ${className}`}>
      nuva
      <span className={`mb-[0.18em] ml-[0.06em] inline-block h-[0.2em] w-[0.2em] rounded-full ${dot}`} />
    </span>
  )
}
