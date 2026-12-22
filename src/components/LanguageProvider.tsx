import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { languageCookie, readLanguage, translateText, type Language } from "@/lib/i18n/language";

type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void };

const LanguageContext = createContext<LanguageContextValue>({ language: "sv", setLanguage: () => {} });

export function useLanguage() {
  return useContext(LanguageContext);
}

const originals = new WeakMap<Text, string>();
const translatedValues = new WeakMap<Text, string>();

function translateTree(root: Node, language: Language) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => {
      const parent = node.parentElement;
      if (!parent || parent.closest("script, style, textarea, [data-no-translate]")) return NodeFilter.FILTER_REJECT;
      return node.nodeValue?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  let node = walker.nextNode() as Text | null;
  while (node) {
    const current = node.nodeValue ?? "";
    // A text node changed by React since we last translated it holds new Swedish source text.
    if (!originals.has(node) || translatedValues.get(node) !== current) originals.set(node, current);
    const next = translateText(originals.get(node) ?? current, language);
    if (next !== current) node.nodeValue = next;
    translatedValues.set(node, next);
    node = walker.nextNode() as Text | null;
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("sv");

  useEffect(() => {
    setLanguageState(readLanguage(sessionStorage, document.cookie));
  }, []);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    sessionStorage.setItem("tc_language", next);
    const cookie = languageCookie(next, document.cookie);
    if (cookie) document.cookie = cookie;
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.querySelectorAll(".language-option").forEach((button) => {
      const isEnglish = button.textContent?.trim() === "English";
      button.setAttribute("aria-pressed", String(isEnglish === (language === "en")));
    });
    translateTree(document.body, language);
    if (language === "sv") return;
    let scheduled = false;
    const observer = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        observer.disconnect();
        translateTree(document.body, language);
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [language]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>(".language-option");
      if (!button) return;
      setLanguage(button.textContent?.trim() === "English" ? "en" : "sv");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [setLanguage]);

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}
