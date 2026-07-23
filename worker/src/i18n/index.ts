import { LocaleMessages } from "./type";
import zh from "./zh";
import en from "./en";
import pt from "./pt";
import { Context } from "hono";

export default {
    getMessages: (
        locale: string | null | undefined
    ): LocaleMessages => {
        // multi-language support
        if (locale === "en") return en;
        if (locale === "zh") return zh;
        if (locale === "pt" || locale === "pt-BR") return pt;

        // fallback language (production defaults to pt-BR via DEFAULT_LANG)
        return en;
    },
    getMessagesbyContext: (
        c: Context<HonoCustomType>
    ): LocaleMessages => {
        const locale = c?.get?.("lang") || c.env?.DEFAULT_LANG;
        // multi-language support
        if (locale === "en") return en;
        if (locale === "zh") return zh;
        if (locale === "pt" || locale === "pt-BR") return pt;

        // fallback language (production defaults to pt-BR via DEFAULT_LANG)
        return en;
    }
}
