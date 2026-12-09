import { useEffect, useRef, useState, type FormEvent } from "react";
import { useT } from "../i18n/ui";
import { getIdentity, saveIdentity } from "../lib/identity";
import { markIdentityReady, track } from "../lib/telemetry";
import { Icon } from "./ui/Icon";

/**
 * Обязательная модалка первого входа. После сохранения имя и группа
 * автоматически прикрепляются ко всем сообщениям телеметрии, а UI больше
 * не показывает способа их изменить.
 */
export function IdentityModal() {
  const { t } = useT();
  const [done, setDone] = useState(() => Boolean(getIdentity()));
  const [name, setName] = useState("");
  const [group, setGroup] = useState("");
  const [error, setError] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (done) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => nameRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(focusTimer);
    };
  }, [done]);

  if (done) return null;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim().replace(/\s+/g, " ");
    const cleanGroup = group.trim().replace(/\s+/g, " ");
    if (cleanName.length < 2 || cleanGroup.length < 2) {
      setError(true);
      return;
    }
    saveIdentity(cleanName, cleanGroup);
    markIdentityReady();
    track("identity_set", { name: cleanName, group: cleanGroup });
    setDone(true);
  };

  return (
    <div className="identity-gate" role="dialog" aria-modal="true" aria-labelledby="identity-title">
      <div className="identity-card">
        <div className="identity-mark" aria-hidden="true">
          <Icon name="user" />
        </div>
        <div className="identity-kicker">ТЭЦ · TOEC</div>
        <h2 id="identity-title">{t("identity.title")}</h2>
        <p className="muted identity-text">{t("identity.text")}</p>
        <form onSubmit={submit} className="identity-form" noValidate>
          <label>
            <span>{t("identity.name")}</span>
            <input
              ref={nameRef}
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(false);
              }}
              placeholder={t("identity.namePlaceholder")}
              autoComplete="name"
              maxLength={100}
              required
            />
          </label>
          <label>
            <span>{t("identity.group")}</span>
            <input
              type="text"
              value={group}
              onChange={(e) => {
                setGroup(e.target.value);
                setError(false);
              }}
              placeholder={t("identity.groupPlaceholder")}
              autoComplete="organization"
              maxLength={50}
              required
            />
          </label>
          {error && (
            <div className="identity-error" role="alert">
              <Icon name="xmark" /> {t("identity.error")}
            </div>
          )}
          <button className="btn copper identity-submit" type="submit">
            {t("identity.submit")} <Icon name="arrowRight" />
          </button>
          <div className="identity-locked">
            <Icon name="lock" /> {t("identity.locked")}
          </div>
        </form>
      </div>
    </div>
  );
}
