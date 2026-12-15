import { useLanguage } from "../context/LanguageContext";

function ActivityServices() {
  const { t } = useLanguage();

  return (
    <div className="pt-16 px-4 md:px-8 lg:px-16 max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center md:text-left">
        {t("activity")}
      </h2>

      <div className="text-gray-700 text-base md:text-lg leading-relaxed">
        <h3 className="font-bold mb-2">{t("religious")}</h3>

        <ul className="list-disc pl-6 space-y-2">
          <li>महाशिवरात्री निमित्त विशेष धार्मिक कार्यक्रमांचे आयोजन</li>
          <li>होळी उत्सव</li>
          <li>रामनवमी उत्सव</li>
          <li>श्रावण मास उत्सव</li>
          <li>दहीहंडी (दहीकाला)</li>
          <li>नवरात्रोत्सव उत्सव</li>
          <li>शिवपुराण</li>
        </ul>

        <h3 className="font-bold mt-6 mb-2">{t("serviceInit")}</h3>

        <p className="mb-3">
          महाप्रसाद सेवेचे आयोजन सामाजिक व सांस्कृतिक उपक्रम
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>सामाजिक उपक्रमांचे आयोजन</li>
          <li>सांस्कृतिक व आध्यात्मिक कार्यक्रम</li>
          <li>बालसंस्कार व धार्मिक शिक्षण उपक्रम</li>
          <li>
            मुलांसाठी, महिलांसाठी व प्रौढांसाठी सर्व स्तरांवर विविध खेळांच्या
            स्पर्धांचे आयोजन
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ActivityServices;
