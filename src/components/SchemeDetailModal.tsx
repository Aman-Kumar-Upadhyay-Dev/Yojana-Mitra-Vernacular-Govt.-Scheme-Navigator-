import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { DocumentStatus, WelfareScheme } from '../data/schemes';
import { useLanguage } from '../i18n/LanguageContext';

interface SchemeDetailModalProps {
  scheme: WelfareScheme | null;
  documentStatuses: Record<string, DocumentStatus>;
  onToggleDocument: (docId: string) => void;
  onClose: () => void;
}

export const SchemeDetailModal: React.FC<SchemeDetailModalProps> = ({
  scheme,
  documentStatuses,
  onToggleDocument,
  onClose,
}) => {
  const {
    language,
    t,
    getSchemeText,
    getDocText,
    getCategoryName,
    formatDocStatus,
  } = useLanguage();

  if (!scheme) return null;

  const schemeText = getSchemeText(scheme);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#142444]/45 p-4 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-[600px] overflow-y-auto rounded-[24px] border border-[#DCE7F7] bg-white p-6 shadow-[0_24px_60px_rgba(20,36,68,0.2)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.closeAria}
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#142444]/60 transition-colors hover:bg-[#EAF3FF] hover:text-[#0866E9]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#1769FF]">
          <span>{t.modal.governmentLevel[scheme.level]}</span>
          <span aria-hidden="true" className="text-[#07152E]/30">
            ·
          </span>
          <span>{getCategoryName(scheme.category)}</span>
          <span aria-hidden="true" className="text-[#07152E]/30">
            ·
          </span>
          <span className="text-[#07152E]/65">
            {t.modal.verifiedPrefix} {schemeText.verifiedDate}
          </span>
        </div>

        <h2
          id="scheme-modal-title"
          className="mt-2 pr-8 text-[22px] font-bold tracking-tight text-[#07152E]"
        >
          {schemeText.displayName}
        </h2>
        <p className="mt-1 text-[13.5px] font-medium text-[#07152E]/70">
          {language === 'English'
            ? `${scheme.marathiName} / ${scheme.hindiName}`
            : scheme.name}
        </p>

        <div className="mt-4 rounded-2xl border border-[#DCE7F7] bg-[#F5F8FF] p-4">
          <div className="text-[12px] font-semibold text-[#1769FF]">
            {t.modal.primaryBenefit}
          </div>
          <div className="mt-1 text-[15px] font-bold text-[#07152E]">
            {schemeText.benefit}
          </div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#07152E]/80">
            {schemeText.summary}
          </p>
        </div>

        <div className="mt-4">
          <h3 className="flex items-center gap-2 text-[14px] font-bold text-[#07152E]">
            <ShieldCheck className="h-4 w-4 text-[#1769FF]" />
            <span>{t.modal.whyQualify}</span>
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#07152E]/80">
            {schemeText.eligibilityExplanation}
          </p>
        </div>

        <div className="mt-4 rounded-xl border border-[#DCE7F7] bg-[#FBFDFF] p-3.5">
          <h3 className="text-[13px] font-bold text-[#07152E]">
            Application Process
          </h3>
          <p className="mt-1 text-[13px] leading-relaxed text-[#07152E]/80">
            {scheme.applicationProcess}
          </p>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-bold text-[#07152E]">
              {t.modal.checklistTitle}
            </h3>
            <span className="text-[12px] text-[#07152E]/60">
              {t.modal.clickToToggle}
            </span>
          </div>

          <div className="mt-2.5 space-y-2">
            {scheme.documents.map((doc) => {
              const status = documentStatuses[doc.id] ?? doc.defaultStatus;
              const docText = getDocText(doc);
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => onToggleDocument(doc.id)}
                  className="flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border border-[#DCE7F7] bg-white p-3 text-left transition-colors hover:border-[#1769FF]/45 hover:bg-[#F5F8FF]"
                >
                  <div className="flex items-start gap-2.5">
                    {status === 'Available' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#39C98A]" />
                    ) : status === 'Missing' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6685]" />
                    ) : (
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9F43]" />
                    )}
                    <div>
                      <div className="text-[13.5px] font-semibold text-[#07152E]">
                        {docText.name}
                      </div>
                      <div className="mt-0.5 text-[12px] text-[#07152E]/70">
                        {docText.note} · {t.modal.obtainFrom} {docText.whereToGet}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11.5px] font-bold ${
                      status === 'Available'
                        ? 'bg-[#EAFBF3] text-[#0D8F5A]'
                        : status === 'Missing'
                          ? 'bg-[#FFF0F3] text-[#D6335C]'
                          : 'bg-[#FFF5EB] text-[#C8640A]'
                    }`}
                  >
                    {formatDocStatus(status)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAF3FF] pt-4">
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-white"
          >
            <span>
              {t.modal.officialPortalPrefix} ({schemeText.portalLabel})
            </span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <span className="text-[11.5px] text-[#07152E]/60">
            {t.modal.disclaimerNote}
          </span>
        </div>
      </div>
    </div>
  );
};
