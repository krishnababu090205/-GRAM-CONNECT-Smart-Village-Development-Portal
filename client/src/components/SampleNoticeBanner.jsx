import { ShieldAlert } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SampleNoticeBanner() {
  const { t } = useLanguage();

  return (
    <div className="sample-banner" role="note">
      <ShieldAlert size={18} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
      <div>
        <strong>{t.sampleNoticeTitle} </strong>
        <span>{t.sampleNoticeText}</span>
      </div>
    </div>
  );
}
