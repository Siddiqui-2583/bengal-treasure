export function VideoHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-black" style={{ height: "calc(100vh - 112px)", minHeight: "400px" }}>
      {/* YouTube background video — autoplay, muted, looping, no controls */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <iframe
          src="https://www.youtube.com/embed/auTo1KW-zM4?showinfo=0&modestbranding=1&rel=0&autoplay=1&controls=0&mute=1&playlist=auTo1KW-zM4&loop=1&cc_load_policy=0&fs=0&iv_load_policy=3&playsinline=1"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: "177.78vh",
            height: "56.25vw",
            minWidth: "100%",
            minHeight: "100%",
          }}
          allow="autoplay; encrypted-media"
          allowFullScreen={false}
          title="Beni Boonon"
        />
      </div>
    </section>
  );
}
