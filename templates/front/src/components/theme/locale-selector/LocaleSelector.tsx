import { Locale } from '@lib/locale-resolver/LocaleResolver';
import scss from './locale-selector.module.scss';

type LocaleSelectorProps = {
  availableLocales: Locale[],
  onLocaleSelected: (locale: Locale) => void,
  currentLocale: Locale,
};

export default function LocaleSelector(
  {
    availableLocales,
    onLocaleSelected,
    currentLocale,
  }: LocaleSelectorProps,
) {
  return (
    <div className={scss.localeSelector}>
      <ul className={scss.localeSelectorList}>
        {
          availableLocales.map((availableLocale: Locale) => (
            <li key={availableLocale.code} className={scss.localeSelectorItem}>
              {
                currentLocale === availableLocale
                  ? (
                    <span className={scss.localeSelectorCurrent}>
                      {availableLocale.name}
                    </span>
                  )
                  : (
                    <button
                      type="button"
                      className={scss.localeSelectorButton}
                      onClick={() => onLocaleSelected(availableLocale)}
                    >
                      {availableLocale.name}
                    </button>
                  )
              }
            </li>
          ))
        }
      </ul>
    </div>
  );
}
