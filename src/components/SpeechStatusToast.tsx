import React, { useEffect, useState } from 'react';
import {
  copyKoreanText,
  dismissSpeechIssue,
  getGoogleTranslateUrl,
  speakKorean,
  SpeechIssue,
  subscribeSpeechStatus,
} from '../utils/speech';
import { MaterialIcon } from './MaterialIcon';

interface SpeechStatusToastProps {
  hasBottomNav?: boolean;
}

export const SpeechStatusToast: React.FC<SpeechStatusToastProps> = ({
  hasBottomNav = false,
}) => {
  const [issue, setIssue] = useState<SpeechIssue | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return subscribeSpeechStatus((next) => {
      setIssue(next);
      setCopied(false);
    });
  }, []);

  if (!issue) return null;

  const handleCopy = async () => {
    const ok = await copyKoreanText(issue.text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`fixed left-0 right-0 z-30 px-page-margin pointer-events-none ${
        hasBottomNav
          ? 'bottom-[calc(5.25rem+env(safe-area-inset-bottom))] lg:bottom-6'
          : 'bottom-[calc(5.5rem+env(safe-area-inset-bottom))] lg:bottom-6'
      }`}
    >
      <div className="max-w-md mx-auto pointer-events-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md shadow-md flex flex-col gap-gutter-sm">
        <div className="flex items-start justify-between gap-gutter-sm">
          <div className="flex items-start gap-gutter-sm min-w-0">
            <MaterialIcon
              name="volume_up"
              className="text-title-md text-light-secondary shrink-0 mt-0.5"
            />
            <div className="flex flex-col gap-0.5 min-w-0">
              <p className="font-title text-label-lg text-light-on-surface">
                {issue.message}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {issue.tip}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={dismissSpeechIssue}
            aria-label="關閉語音提示"
            className="inline-flex items-center justify-center w-7 h-7 rounded-full text-light-on-surface-variant hover:bg-light-surface-container shrink-0"
          >
            <MaterialIcon name="close" className="text-title-md" />
          </button>
        </div>

        <div className="flex items-center gap-gutter-xs flex-wrap pt-0.5">
          <a
            href={getGoogleTranslateUrl(issue.text)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-gutter-md py-1.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <MaterialIcon name="translate" className="text-label-lg" />
            <span>Google 翻譯聽發音</span>
          </a>

          <button
            type="button"
            onClick={() => speakKorean(issue.text)}
            className="inline-flex items-center gap-1 px-gutter-md py-1.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <MaterialIcon name="replay" className="text-label-lg" />
            <span>再試一次</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-gutter-md py-1.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <MaterialIcon
              name={copied ? 'check' : 'content_copy'}
              className="text-label-lg"
            />
            <span>{copied ? '已複製' : '複製韓文'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
