export function AnimatedGardenScene() {
  return (
    <section
      aria-label="Portfolio top banner"
      className="m-0 w-full overflow-hidden border-b border-[var(--line-2)] p-0"
    >
      <video
        src="/konoha-sunset-banner.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="block h-auto w-full"
      />
    </section>
  );
}
