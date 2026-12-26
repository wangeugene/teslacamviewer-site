import i18n from "i18next";
import { initReactI18next } from "react-i18next";

export const supportedLocales = ["en", "zh-CN", "ja", "es"] as const;

export type Locale = (typeof supportedLocales)[number];
export type PageId = "marketing" | "support" | "privacy";

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
    en: "English",
    "zh-CN": "简体中文",
    ja: "日本語",
    es: "Español",
};

export const isSupportedLocale = (value: string | undefined): value is Locale =>
    supportedLocales.includes(value as Locale);

const getInitialLocale = (): Locale => {
    if (typeof window === "undefined") {
        return defaultLocale;
    }

    const firstPathSegment = window.location.pathname.split("/").filter(Boolean)[0];
    return isSupportedLocale(firstPathSegment) ? firstPathSegment : defaultLocale;
};

const resources = {
    en: {
        translation: {
            meta: {
                marketing: {
                    title: "DriveReplay & DriveFootage",
                    description:
                        "DriveReplay for macOS and DriveFootage for iPhone and iPad: independent dashcam footage review apps.",
                },
                support: {
                    title: "DriveReplay & DriveFootage Support",
                    description:
                        "Find support information and troubleshooting steps for DriveReplay and DriveFootage.",
                },
                privacy: {
                    title: "DriveReplay & DriveFootage Privacy Policy",
                    description: "Privacy policy for DriveReplay and DriveFootage.",
                },
            },
            nav: {
                demo: "Apps",
                support: "Support",
                privacy: "Privacy",
                languageLabel: "Language",
            },
            footer: {
                copyright: "© 2026 Eugene Wang",
                marketing: "Home",
                support: "Support",
                privacy: "Privacy",
            },
            shared: {
                brand: "DriveReplay & DriveFootage",
                affiliation: "DriveReplay and DriveFootage are independent apps and are not affiliated with Tesla, Inc.",
                contact: "Contact",
                loading: "Loading",
                loadingScreenshot: "Loading screenshot",
                preparingScreenshots: "Preparing screenshots.",
                loadingVideo: "Loading demo video",
            },
            products: {
                "eyebrow": "Our apps",
                "headline": "Review your drive, wherever you are.",
                "intro": "Two independent dashcam footage apps, each designed for the device you use.",
                "store": "View on the App Store",
                "replay": {
                    "platform": "macOS only",
                    "description": "A dedicated Mac app for reviewing compatible dashcam recordings on a larger screen.",
                    "features": [
                        "Import recordings from local folders or USB storage",
                        "Synchronized multi-camera playback and timeline navigation",
                        "Select frames and export evidence clips"
                    ]
                },
                "footage": {
                    "platform": "iPhone & iPad",
                    "description": "Review compatible dashcam footage on your iPhone or iPad.",
                    "features": [
                        "Browse and play recorded events",
                        "Inspect camera angles on your mobile device",
                        "Select and export relevant footage"
                    ]
                }
            },
            support: {
                eyebrow: "Support",
                title: "DriveReplay & DriveFootage Support",
                intro: "Find quick fixes for common DriveReplay & DriveFootage issues, then send the details below if you still need help.",
                troubleshootingTitle: "Troubleshooting",
                troubleshooting: [
                    "Confirm your TeslaCam USB drive or copied folder still contains the TeslaCam directory structure.",
                    "If clips do not appear, try opening the parent folder that contains SavedClips, SentryClips, or RecentClips.",
                    "If playback is choppy, copy the footage to your device first and open the local folder.",
                    "For missing location data, check whether the clip includes GPS metadata from the vehicle.",
                ],
                detailsTitle: "Include in your message",
                details: [
                    "macOS, iOS, or iPadOS version",
                    "App name and version",
                    "A short description of what happened",
                    "Whether the issue affects SavedClips, SentryClips, RecentClips, or all folders",
                    "A screenshot or screen recording if it helps explain the issue",
                ],
            },
            privacy: {
                eyebrow: "Privacy Policy",
                title: "DriveReplay & DriveFootage Privacy Policy",
                intro: "Last updated: December 26, 2026. DriveReplay and DriveFootage are designed to review compatible dashcam footage locally on your device.",
                contactPrefix: "For privacy questions, contact",
                sections: [
                    {
                        title: "Optional services",
                        body: "If you choose to configure an external route or location service, the app may communicate with that service as needed. The service is governed by its own privacy practices. Neither app controls vehicle hardware.",
                    },
                    {
                        title: "Data collection",
                        body: "DriveReplay and DriveFootage do not collect, sell, or share personal data. Neither app includes advertising SDKs, third-party analytics, or tracking technologies.",
                    },
                    {
                        title: "Dashcam files",
                        body: "Video files, screenshots, GPS metadata, and other compatible dashcam content are processed locally on your device. Your footage is not uploaded to our servers.",
                    },
                    {
                        title: "Exports and sharing",
                        body: "Any files you export, save, or share are controlled by you. We cannot control data after you choose to send it to another app, service, or person.",
                    },
                    {
                        title: "Support requests",
                        body: "If you contact support by email, the information you choose to include is used only to respond to your request. Avoid sending sensitive footage or personal information unless it is necessary for troubleshooting.",
                    },
                    {
                        title: "Changes",
                        body: "This policy may be updated when either app changes. The latest version will be posted on this page.",
                    },
                ],
            },
        },
    },
    "zh-CN": {
        translation: {
            meta: {
                marketing: {
                    title: "DriveReplay & DriveFootage",
                    description: "DriveReplay 适用于 macOS，DriveFootage 适用于 iPhone 和 iPad。两款独立的行车录像查看应用。",
                },
                support: {
                    title: "DriveReplay & DriveFootage 支持",
                    description: "查看 DriveReplay 和 DriveFootage 应用的支持信息和常见问题排查步骤。",
                },
                privacy: {
                    title: "DriveReplay & DriveFootage 隐私政策",
                    description: "DriveReplay 和 DriveFootage 的隐私政策。",
                },
            },
            nav: {
                demo: "应用",
                support: "支持",
                privacy: "隐私",
                languageLabel: "语言",
            },
            footer: {
                copyright: "© 2026 Eugene Wang",
                marketing: "首页",
                support: "支持",
                privacy: "隐私",
                filingLabel: "网站备案号",
            },
            shared: {
                brand: "DriveReplay & DriveFootage",
                affiliation: "DriveReplay 和 DriveFootage 是独立应用，与 Tesla, Inc. 没有关联。",
                contact: "联系",
                loading: "正在加载",
                loadingScreenshot: "正在加载截图",
                preparingScreenshots: "正在准备截图。",
                loadingVideo: "正在加载演示视频",
            },
            products: {
                "eyebrow": "我们的应用",
                "headline": "随时随地回看行车录像。",
                "intro": "两款独立的行车录像查看应用，分别为不同设备设计。",
                "store": "在 App Store 查看",
                "replay": {
                    "platform": "仅限 macOS",
                    "description": "专为 Mac 设计，在大屏幕上查看兼容的行车录像。",
                    "features": [
                        "从本地文件夹或 USB 存储设备导入录像",
                        "多摄像头同步播放与时间线导航",
                        "选择画面并导出证据片段"
                    ]
                },
                "footage": {
                    "platform": "iPhone 和 iPad",
                    "description": "在 iPhone 或 iPad 上查看兼容的行车录像。",
                    "features": [
                        "浏览和播放已录制的事件",
                        "在移动设备上查看不同摄像头角度",
                        "选择并导出相关录像"
                    ]
                }
            },
            support: {
                eyebrow: "支持",
                title: "DriveReplay & DriveFootage 支持",
                intro: "先查看常见问题的快速修复方法；如果仍需要帮助，请发送下面的信息。",
                troubleshootingTitle: "故障排查",
                troubleshooting: [
                    "确认你的 TeslaCam USB 盘或复制的文件夹仍保留 TeslaCam 目录结构。",
                    "如果片段没有显示，请尝试打开包含 SavedClips、SentryClips 或 RecentClips 的上级文件夹。",
                    "如果播放卡顿，请先将视频复制到设备本地，再打开本地文件夹。",
                    "如果缺少位置数据，请检查该片段是否包含车辆记录的 GPS 元数据。",
                ],
                detailsTitle: "请在邮件中包含",
                details: ["macOS、iOS 或 iPadOS 版本", "应用名称和版本", "问题的简短描述", "问题影响 SavedClips、SentryClips、RecentClips，还是所有文件夹", "如果有助于说明问题，请附上截图或录屏"],
            },
            privacy: {
                eyebrow: "隐私政策",
                title: "DriveReplay & DriveFootage 隐私政策",
                intro: "最后更新：2026 年 12 月 26 日。DriveReplay 和 DriveFootage 旨在本地设备上查看兼容的行车录像。",
                contactPrefix: "如有隐私问题，请联系",
                sections: [
                    {
                        title: "可选服务",
                        body: "如果你选择配置外部行程或位置服务，应用可能会按需与该服务通信。该服务遵循其自身的隐私规则。两款应用均不控制车辆硬件。",
                    },
                    {
                        title: "数据收集",
                        body: "DriveReplay & DriveFootage 不收集、出售或共享个人数据。两款应用均不包含广告 SDK、第三方分析或跟踪技术。",
                    },
                    {
                        title: "行车录像文件",
                        body: "视频文件、截图、GPS 元数据和其他兼容的行车录像内容都在你的设备本地处理。你的视频不会上传到 DriveReplay & DriveFootage 服务器。",
                    },
                    {
                        title: "导出和分享",
                        body: "你导出、保存或分享的任何文件均由你控制。一旦你选择将文件发送到其他应用、服务或个人，DriveReplay & DriveFootage 无法控制之后的数据使用。",
                    },
                    {
                        title: "支持请求",
                        body: "如果你通过电子邮件联系支持，你选择提供的信息仅用于回复你的请求。除非排查问题确有必要，请避免发送敏感视频或个人信息。",
                    },
                    {
                        title: "变更",
                        body: "当 DriveReplay & DriveFootage 发生变化时，本政策可能会更新。最新版本将发布在此页面。",
                    },
                ],
            },
        },
    },
    ja: {
        translation: {
            meta: {
                marketing: {
                    title: "DriveReplay & DriveFootage",
                    description: "DriveReplay は macOS 専用、DriveFootage は iPhone・iPad 用の独立したドライブレコーダー映像アプリです。",
                },
                support: {
                    title: "DriveReplay & DriveFootage サポート",
                    description: "DriveReplay と DriveFootage のアプリのサポート情報とトラブルシューティング手順です。",
                },
                privacy: {
                    title: "DriveReplay & DriveFootage プライバシーポリシー",
                    description: "DriveReplay と DriveFootage のアプリのプライバシーポリシーです。",
                },
            },
            nav: {
                demo: "アプリ",
                support: "サポート",
                privacy: "プライバシー",
                languageLabel: "言語",
            },
            footer: {
                copyright: "© 2026 Eugene Wang",
                marketing: "マーケティング",
                support: "サポート",
                privacy: "プライバシー",
            },
            shared: {
                brand: "DriveReplay & DriveFootage",
                affiliation: "DriveReplay と DriveFootage は独立したアプリであり、Tesla, Inc. とは提携していません。",
                contact: "お問い合わせ",
                loading: "読み込み中",
                loadingScreenshot: "スクリーンショットを読み込み中",
                preparingScreenshots: "スクリーンショットを準備しています。",
                loadingVideo: "デモ動画を読み込み中",
            },
            products: {
                "eyebrow": "アプリ",
                "headline": "いつでもドライブ映像を確認。",
                "intro": "お使いのデバイスに合わせて設計した、独立した2つのドライブレコーダー映像アプリ。",
                "store": "App Store で見る",
                "replay": {
                    "platform": "macOS 専用",
                    "description": "Mac の大きな画面で対応するドライブレコーダー映像を確認する専用アプリ。",
                    "features": [
                        "ローカルフォルダや USB ストレージから読み込み",
                        "複数カメラの同期再生とタイムライン操作",
                        "フレームを選択して映像をエクスポート"
                    ]
                },
                "footage": {
                    "platform": "iPhone・iPad",
                    "description": "iPhone や iPad で対応するドライブレコーダー映像を確認。",
                    "features": [
                        "録画イベントの閲覧と再生",
                        "モバイル端末でカメラアングルを確認",
                        "必要な映像を選択してエクスポート"
                    ]
                }
            },
            support: {
                eyebrow: "サポート",
                title: "DriveReplay & DriveFootage サポート",
                intro: "よくある問題の解決方法を確認し、それでも解決しない場合は以下の情報をお送りください。",
                troubleshootingTitle: "トラブルシューティング",
                troubleshooting: [
                    "TeslaCam USB ドライブまたはコピーしたフォルダに TeslaCam のディレクトリ構造が残っていることを確認してください。",
                    "クリップが表示されない場合は、SavedClips、SentryClips、RecentClips を含む親フォルダを開いてみてください。",
                    "再生が途切れる場合は、映像を先に デバイスにコピーし、ローカルフォルダを開いてください。",
                    "位置情報が表示されない場合は、クリップに車両の GPS メタデータが含まれているか確認してください。",
                ],
                detailsTitle: "メッセージに含める情報",
                details: ["macOS、iOS、iPadOS のバージョン", "アプリ名とバージョン", "発生した問題の短い説明", "SavedClips、SentryClips、RecentClips、またはすべてのフォルダのどれに影響するか", "説明に役立つ場合はスクリーンショットまたは画面収録"],
            },
            privacy: {
                eyebrow: "プライバシーポリシー",
                title: "DriveReplay & DriveFootage プライバシーポリシー",
                intro: "最終更新日：2026年12月26日。DriveReplay & DriveFootage は、デバイス上で対応するドライブレコーダー映像をローカルに確認するためのアプリです。",
                contactPrefix: "プライバシーに関するお問い合わせは、こちらまでご連絡ください:",
                sections: [
                    {
                        title: "オプションサービス",
                        body: "外部の経路・位置情報サービスを設定した場合、アプリは必要に応じてそのサービスと通信することがあります。当該サービス独自のプライバシー方針が適用されます。どちらのアプリも車両機器を制御しません。",
                    },
                    {
                        title: "データ収集",
                        body: "DriveReplay & DriveFootage は個人データを収集、販売、共有しません。どちらのアプリにも広告 SDK、第三者分析、トラッキング技術は含まれていません。",
                    },
                    {
                        title: "ドライブレコーダーのファイル",
                        body: "動画ファイル、スクリーンショット、GPS メタデータ、その他の対応する録画内容はデバイス上でローカルに処理されます。映像が DriveReplay & DriveFootage のサーバーにアップロードされることはありません。",
                    },
                    {
                        title: "書き出しと共有",
                        body: "書き出し、保存、共有したファイルはユーザー自身が管理します。他のアプリ、サービス、人物へ送信した後のデータについて、DriveReplay & DriveFootage は管理できません。",
                    },
                    {
                        title: "サポート依頼",
                        body: "メールでサポートに連絡する場合、提供された情報は返信のためだけに使用されます。問題調査に必要な場合を除き、機密性の高い映像や個人情報の送信は避けてください。",
                    },
                    {
                        title: "変更",
                        body: "DriveReplay & DriveFootage の変更に伴い、本ポリシーが更新される場合があります。最新版はこのページに掲載されます。",
                    },
                ],
            },
        },
    },
    es: {
        translation: {
            meta: {
                marketing: {
                    title: "DriveReplay & DriveFootage",
                    description: "DriveReplay para macOS y DriveFootage para iPhone y iPad: apps independientes para revisar grabaciones de conducción.",
                },
                support: {
                    title: "Soporte de DriveReplay & DriveFootage",
                    description: "Información de soporte y pasos de solución de problemas para DriveReplay y DriveFootage.",
                },
                privacy: {
                    title: "Política de privacidad de DriveReplay & DriveFootage",
                    description: "Política de privacidad de DriveReplay para macOS y DriveFootage para iPhone y iPad.",
                },
            },
            nav: {
                demo: "Apps",
                support: "Soporte",
                privacy: "Privacidad",
                languageLabel: "Idioma",
            },
            footer: {
                copyright: "© 2026 Eugene Wang",
                marketing: "Home",
                support: "Soporte",
                privacy: "Privacidad",
            },
            shared: {
                brand: "DriveReplay & DriveFootage",
                affiliation: "DriveReplay y DriveFootage son apps independientes y no están afiliadas con Tesla, Inc.",
                contact: "Contacto",
                loading: "Cargando",
                loadingScreenshot: "Cargando captura de pantalla",
                preparingScreenshots: "Preparando capturas de pantalla.",
                loadingVideo: "Cargando video de demostración",
            },
            products: {
                "eyebrow": "Nuestras apps",
                "headline": "Revisa tus trayectos estés donde estés.",
                "intro": "Dos aplicaciones independientes para revisar grabaciones de conducción, diseñadas para cada dispositivo.",
                "store": "Ver en App Store",
                "replay": {
                    "platform": "Solo macOS",
                    "description": "Una app dedicada a revisar grabaciones compatibles en la pantalla grande de tu Mac.",
                    "features": [
                        "Importa desde carpetas locales o almacenamiento USB",
                        "Reproducción multicámara sincronizada y navegación temporal",
                        "Selecciona fotogramas y exporta clips"
                    ]
                },
                "footage": {
                    "platform": "iPhone y iPad",
                    "description": "Revisa grabaciones compatibles en tu iPhone o iPad.",
                    "features": [
                        "Explora y reproduce eventos grabados",
                        "Consulta diferentes ángulos de cámara en tu dispositivo móvil",
                        "Selecciona y exporta los videos relevantes"
                    ]
                }
            },
            support: {
                eyebrow: "Soporte",
                title: "Soporte de DriveReplay & DriveFootage",
                intro: "Consulta soluciones rápidas para problemas comunes de DriveReplay & DriveFootage y envía los detalles siguientes si todavía necesitas ayuda.",
                troubleshootingTitle: "Solución de problemas",
                troubleshooting: [
                    "Confirma que tu unidad USB de TeslaCam o la carpeta copiada aún conserva la estructura de directorios de TeslaCam.",
                    "Si los clips no aparecen, intenta abrir la carpeta principal que contiene SavedClips, SentryClips o RecentClips.",
                    "Si la reproducción va lenta, copia primero los videos a tu dispositivo y abre la carpeta local.",
                    "Si faltan datos de ubicación, comprueba si el clip incluye metadatos GPS del vehículo.",
                ],
                detailsTitle: "Incluye en tu mensaje",
                details: ["Versión de macOS, iOS o iPadOS", "Nombre y versión de la app", "Una breve descripción de lo ocurrido", "Si el problema afecta a SavedClips, SentryClips, RecentClips o todas las carpetas", "Una captura de pantalla o grabación de pantalla si ayuda a explicar el problema"],
            },
            privacy: {
                eyebrow: "Política de privacidad",
                title: "Política de privacidad de DriveReplay & DriveFootage",
                intro: "Última actualización: 26 de diciembre de 2026. DriveReplay y DriveFootage están diseñadas para revisar grabaciones compatibles localmente en tu dispositivo.",
                contactPrefix: "Para preguntas sobre privacidad, contacta a",
                sections: [
                    {
                        title: "Servicios opcionales",
                        body: "Si configuras un servicio externo de rutas o ubicación, la app puede comunicarse con él según sea necesario. El servicio se rige por sus propias prácticas de privacidad. Ninguna app controla el hardware del vehículo.",
                    },
                    {
                        title: "Recopilación de datos",
                        body: "DriveReplay y DriveFootage no recopilan, venden ni comparten datos personales. Ninguna de las dos apps incluye SDK de publicidad, análisis de terceros ni tecnologías de seguimiento.",
                    },
                    {
                        title: "Archivos de grabaciones",
                        body: "Los archivos de video, capturas de pantalla, metadatos GPS y demás contenido compatible se procesan localmente en tu dispositivo. Tus videos no se suben a servidores de DriveReplay & DriveFootage.",
                    },
                    {
                        title: "Exportaciones y uso compartido",
                        body: "Todos los archivos que exportes, guardes o compartas están bajo tu control. No podemos controlar los datos después de que decidas enviarlos a otra app, servicio o persona.",
                    },
                    {
                        title: "Solicitudes de soporte",
                        body: "Si contactas al soporte por correo electrónico, la información que decidas incluir se usará solo para responder a tu solicitud. Evita enviar videos sensibles o información personal salvo que sea necesario para solucionar el problema.",
                    },
                    {
                        title: "Cambios",
                        body: "Esta política puede actualizarse cuando cambie alguna de las aplicaciones. La versión más reciente se publicará en esta página.",
                    },
                ],
            },
        },
    },
} as const;

void i18n.use(initReactI18next).init({
    resources,
    lng: getInitialLocale(),
    fallbackLng: defaultLocale,
    interpolation: {
        escapeValue: false,
    },
    returnNull: false,
});

export default i18n;
