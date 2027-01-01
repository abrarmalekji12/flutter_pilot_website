import React from "react";
import { Button } from "@mui/material";
import AndroidRoundedIcon from "@mui/icons-material/AndroidRounded";
import PhoneIphoneRoundedIcon from "@mui/icons-material/PhoneIphoneRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import { Link as RouterLink } from "react-router-dom";
import { makeStyles } from "@mui/styles";
import CustomAppBar from "../../componets/appbar";
import { Block, SiteLink, formatDate, useArticleStyles } from "../DocArticle/DocArticle";
import { costAndDelivery } from "../../content/pricing";
import { getRoute } from "../../seo/seo";
import {
  APP_STORE_URL,
  MAC_DOWNLOAD_URL,
  STORE_APP_NAME,
  WINDOWS_DOWNLOAD_URL,
  playStoreUrl,
  studioUrl,
} from "../../utils/studioLinks";
import useStudioCampaign from "../../utils/useStudioCampaign";

// The page people land on when they search for the apps by their store name.
// Every statement matches the homepage, the About page, or src/content/pricing.js;
// see docs/website-growth/PLATFORM_CAPABILITY_AUDIT.md (S1–S5, B1–B5).
const PATH = "/download/";

const useStyles = makeStyles((theme) => ({
  platformName: { display: "flex", alignItems: "center", gap: 8, "& svg": { fontSize: "1.2rem" } },
  question: { margin: theme.spacing(3, 0, 0), color: "#0f172a", fontSize: "1.12rem", lineHeight: 1.35, fontWeight: 800 },
}));

const newTab = { target: "_blank", rel: "noopener noreferrer" };

const features = [
  "Describe an app in a sentence and let AI generate an editable starter project with its screens. Generation starts at 1 credit per screen.",
  "Start from a template instead, if you'd rather begin from an existing design.",
  "Edit every screen visually with real Flutter widgets: a widget tree, a canvas, and a property panel for layout and styles.",
  "Add navigation and actions, page and app state, and REST endpoints, and bind widgets to your data.",
  "Ask the AI Agent (Beta) to create screens, add state, or change endpoints, then review what it did.",
  "Preview and run your screens at phone, tablet, and desktop sizes.",
];

const questions = [
  [
    `Is ${STORE_APP_NAME} the same as FlutterPilot?`,
    `Yes. ${STORE_APP_NAME} is the store name of FlutterPilot Studio, made by the team behind this website. It isn't a separate product.`,
  ],
  [
    "Is it free?",
    "Downloading the apps and editing projects is free, and there's no subscription. You buy credits only for AI generation and cloud builds, as listed above.",
  ],
  [
    "Can I publish to Google Play or the App Store from the app?",
    "Not yet. FlutterPilot builds an Android APK for testing and sharing, and publishes web apps. For a store release, export the Flutter project and build it with your own Flutter tools.",
  ],
  [
    "Can I make an iPhone app with it?",
    "You can build the app's screens and logic in FlutterPilot on any device, including an iPhone or iPad. FlutterPilot doesn't build iOS apps yet, so export the Flutter source and build it in Xcode on a Mac.",
  ],
  [
    "Do I have to install anything?",
    "No. The web Studio runs in your browser. Install a phone or desktop app only if you prefer one.",
  ],
];

const related = [
  ["/flutter-app-builder/", "Flutter app builder", "The six steps from an app idea to an exported Flutter project."],
  ["/ai-flutter-ui-generator/", "AI Flutter UI generator", "Example prompts and what the generated screens look like."],
  ["/docs/android-apk/", "Build an Android APK", "Turn a project into an installable APK in the cloud."],
];

export default function Download() {
  const classes = useArticleStyles();
  const local = useStyles();
  const campaign = useStudioCampaign();
  const route = getRoute(PATH);
  const playStore = playStoreUrl({ campaign, content: "download-hero" });

  const platforms = [
    {
      name: "Android",
      icon: <AndroidRoundedIcon aria-hidden="true" />,
      text: "Google Play, package com.builder.flutterpilot",
      link: { href: playStoreUrl({ campaign, content: "download-platforms" }), ...newTab },
    },
    {
      name: "iPhone and iPad",
      icon: <PhoneIphoneRoundedIcon aria-hidden="true" />,
      text: "App Store, for iOS and iPadOS",
      link: { href: APP_STORE_URL, ...newTab },
    },
    { name: "macOS", text: "Desktop installer (.dmg)", link: { href: MAC_DOWNLOAD_URL } },
    { name: "Windows", text: "Desktop installer (.exe)", link: { href: WINDOWS_DOWNLOAD_URL } },
    {
      name: "Web browser",
      icon: <LanguageRoundedIcon aria-hidden="true" />,
      text: "studio.flutterpilot.com, nothing to install",
      link: { href: studioUrl({ campaign, content: "download-platforms" }), ...newTab },
    },
  ];

  const sections = [
    {
      id: "platforms",
      heading: "Choose your device",
      content: (
        <>
          <div className={classes.related}>
            {platforms.map(({ name, icon, text, link }) => (
              <a className={classes.relatedCard} key={name} {...link}>
                <span className={`${classes.relatedTitle} ${local.platformName}`}>{icon}{name}</span>
                <span className={classes.relatedText}>{text}</span>
              </a>
            ))}
          </div>
          <Block
            classes={classes}
            block={{
              p: "Your projects are saved to your account, so you can start on your phone and carry on at a computer, or the other way round.",
            }}
          />
        </>
      ),
    },
    {
      id: "features",
      heading: "What you can do in the app",
      content: (
        <>
          <Block
            classes={classes}
            block={{
              p: `${STORE_APP_NAME} is the full FlutterPilot Studio, not a viewer. On a phone or tablet you can:`,
            }}
          />
          <Block classes={classes} block={{ list: features }} />
        </>
      ),
    },
    {
      id: "devices",
      heading: "Phone, desktop, or browser?",
      content: (
        <>
          <Block
            classes={classes}
            block={{ p: "All versions open the same FlutterPilot Studio, with the same editor and AI tools." }}
          />
          <Block
            classes={classes}
            block={{
              p: "One difference: downloading the complete Flutter project as a ZIP works in the web and desktop Studio. On a phone or tablet you can view the generated code, and the app points you to the web or desktop Studio to download it. Long editing sessions are also easier on a bigger screen.",
            }}
          />
        </>
      ),
    },
    {
      id: "cost",
      heading: "What it costs",
      content: (
        <>
          <Block
            classes={classes}
            block={{
              p: "The apps are free to download and there is no subscription. AI generation and cloud builds use pay-as-you-go credits; editing and Flutter source export don't.",
            }}
          />
          <Block
            classes={classes}
            block={{ list: costAndDelivery.items.map(({ title, description }) => `${title}: ${description}`) }}
          />
          <Block classes={classes} block={{ note: costAndDelivery.note }} />
        </>
      ),
    },
    {
      id: "questions",
      heading: "Common questions",
      content: questions.map(([question, answer]) => (
        <React.Fragment key={question}>
          <h3 className={local.question}>{question}</h3>
          <p className={classes.text}>{answer}</p>
        </React.Fragment>
      )),
    },
  ];

  return (
    <CustomAppBar type="download">
      <main className={classes.page}>
        <section className={classes.hero} aria-labelledby="download-title">
          <nav aria-label="Breadcrumb">
            <ol className={classes.breadcrumb}>
              <li><RouterLink to="/">Home</RouterLink></li>
              <li aria-current="page">{route.breadcrumb}</li>
            </ol>
          </nav>
          <span className={classes.eyebrow}>Download FlutterPilot</span>
          <h1 id="download-title" className={classes.title}>{route.h1}</h1>
          <p className={classes.intro}>
            {STORE_APP_NAME} is what FlutterPilot is called on Google Play and the App Store. It's FlutterPilot
            Studio, the AI-assisted visual builder for Flutter apps, on your phone or tablet. The same Studio runs
            on macOS and Windows, and in your browser.
          </p>
          <dl className={classes.facts}>
            {[
              ["Android", "Google Play"],
              ["iPhone and iPad", "App Store"],
              ["Desktop", "macOS and Windows"],
              ["Browser", "No install needed"],
            ].map(([label, value]) => (
              <div className={classes.fact} key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className={classes.heroActions}>
            <Button
              component="a"
              href={playStore}
              {...newTab}
              className={classes.primaryButton}
              startIcon={<AndroidRoundedIcon />}
            >
              Get it on Google Play
            </Button>
            <Button
              component="a"
              href={APP_STORE_URL}
              {...newTab}
              className={classes.secondaryButton}
              startIcon={<PhoneIphoneRoundedIcon />}
            >
              Download on the App Store
            </Button>
          </div>
          <p className={classes.updated}>Last updated {formatDate(route.lastmod)}</p>
        </section>

        <nav className={classes.anchorBar} aria-label="On this page">
          {sections.map(({ id, heading }) => (
            <a className={classes.anchor} href={`#${id}`} key={id}>{heading}</a>
          ))}
        </nav>

        {sections.map(({ id, heading, content }) => (
          <section className={classes.section} id={id} key={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className={classes.sectionTitle}>{heading}</h2>
            {content}
          </section>
        ))}

        <section className={classes.relatedSection} aria-labelledby="download-related-title">
          <h2 id="download-related-title" className={classes.sectionTitle}>Learn what you can build</h2>
          <div className={classes.related}>
            {related.map(([to, title, text]) => (
              <SiteLink className={classes.relatedCard} to={to} key={to}>
                <span className={classes.relatedTitle}>{title}</span>
                <span className={classes.relatedText}>{text}</span>
              </SiteLink>
            ))}
          </div>
        </section>

        <section className={classes.cta}>
          <div>
            <h2 className={classes.ctaTitle}>Prefer the browser?</h2>
            <p className={classes.ctaText}>
              Open FlutterPilot Studio at studio.flutterpilot.com and start from a prompt or a template. Nothing to
              install.
            </p>
          </div>
          <Button
            component="a"
            href={studioUrl({ campaign, content: "download-footer" })}
            {...newTab}
            className={classes.primaryButton}
            startIcon={<LanguageRoundedIcon />}
          >
            Open Web Studio
          </Button>
        </section>
      </main>
    </CustomAppBar>
  );
}
