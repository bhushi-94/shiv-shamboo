import MainVid from "../images/Hero-Video.mp4";

function HeroImage() {
  return (
    <div className="pt-8 px-4 md:pt-10 md:px-8 lg:pt-16 lg:px-16">
      <video
        src={MainVid}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-auto object-contain rounded-lg"
      />
    </div>
  );
}

export default HeroImage;
