import { useLanguage } from "../context/LanguageContext";

function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  const toggle = () => {
    setLang(lang === "mr" ? "en" : "mr");
    localStorage.setItem("lang", lang === "mr" ? "en" : "mr");
  };

  return (
    <button
      onClick={toggle}
      className="ml-3 px-3 py-1 text-sm font-semibold rounded-md 
                 border border-orange-400 text-orange-400
                 hover:bg-orange-400 hover:text-black transition"
    >
      {lang === "mr" ? "English" : "मराठी"}
    </button>
  );
}

export default LanguageToggle;
