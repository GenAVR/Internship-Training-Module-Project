interface SkeletonBannerProps {
  title?: string
}

export default function SkeletonBanner({
  title = 'Skeleton mode — no real authentication or data persistence yet.',
}: SkeletonBannerProps) {
  return (
    <div className="mb-6 rounded-xl border border-accent-orange/30 bg-accent-orange/10 px-4 py-3 text-sm text-accent-orange">
      <span className="mr-2 font-semibold">⚠ Wireframe:</span>
      {title}
    </div>
  )
}
