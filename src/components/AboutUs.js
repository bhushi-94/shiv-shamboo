import { useLanguage } from "../context/LanguageContext";

function AboutUs() {
  const { t } = useLanguage();
  return (
    <div className="pt-16 px-4 md:px-8 lg:px-16 max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center md:text-left">
        {/* आमच्या विषयी */}
        {t("aboutUs")}
      </h2>
      <p className="text-gray-700 text-base md:text-lg leading-relaxed">
        {t("aboutPara")}
      </p>
    </div>
  );
}

export default AboutUs;
