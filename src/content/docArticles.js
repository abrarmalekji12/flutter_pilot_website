// Task-level documentation pages under /docs/. Each statement is checked
// against FlutterPilot Studio's source (flutterpilot-pro); the file noted on
// each article is where to re-check it when the Studio changes. The title,
// H1, description and breadcrumb live in src/seo/routes.json.

const restApi = {
  path: "/docs/rest-api/",
  // Re-check: lib/ui/endpoint_connector/*, lib/ui/home/top_menu_bar.dart,
  // lib/ui/export/code_exporter.dart (apis.dart, dio_client.dart).
  eyebrow: "Docs · Connect data",
  intro:
    "Endpoint Connectors let you describe each request to your API once—its method, URL, headers, arguments, and body—and then use it from any screen or action in your FlutterPilot project. Type endpoints in by hand or import a whole Postman collection, and give each one a mock response so you can design screens without calling the real API.",
  facts: [
    ["Open it", "Integration menu → Endpoint Connectors"],
    ["Methods", "GET, POST, PUT, PATCH, DELETE"],
    ["Import", "Postman collection (JSON)"],
    ["In previews", "Mock responses only"],
  ],
  figure: {
    src: "/endpoint_preview.webp",
    width: 1181,
    height: 880,
    alt: "FlutterPilot Endpoint Connectors panel with Postman upload, arguments, request method, URL, headers, body, and mock response",
    caption: "An endpoint in Endpoint Connectors: method and URL, headers, arguments, body, and a mock response for previews.",
  },
  sections: [
    {
      id: "add-endpoint",
      heading: "Add an endpoint",
      blocks: [
        { p: "Open the Integration menu, choose Endpoint Connectors, and select Add Endpoint. Each endpoint has:" },
        {
          list: [
            "A name. You call the endpoint by this name from widgets, actions, and custom code.",
            "The HTTP method: GET, POST, PUT, PATCH, or DELETE.",
            "The URL.",
            "Headers, such as Content-Type or an Authorization header.",
            "Arguments: typed values the caller passes in each time, such as a user ID or a search term, for the request to use.",
            "A body for requests that send data: raw JSON or form data (multipart, with text fields and files), edited as a simple list of fields or as code.",
          ],
        },
        {
          p: "Values that every endpoint shares, such as a base URL or an API token, belong in Global Variables at the top of the panel, so you change them in one place.",
        },
        {
          note: "Prefer to describe it? Ask the AI Agent (Beta) to create or update an endpoint, then review the result in Endpoint Connectors.",
        },
      ],
    },
    {
      id: "postman",
      heading: "Import a Postman collection",
      blocks: [
        {
          p: "If your API is already in Postman, export the collection as JSON and choose Upload from Postman in Endpoint Connectors. FlutterPilot creates an endpoint for each request in the collection.",
        },
        {
          p: "Check the imported names, headers, and arguments afterwards, and move values that repeat across requests, like the base URL, into Global Variables.",
        },
      ],
    },
    {
      id: "response",
      heading: "Test the request and type the response",
      blocks: [
        {
          p: "Select the send button in the endpoint editor to call the API and see the status, body, headers, or error it really returns. When the endpoint has an output schema, View/Edit Output Schema lets you adjust its typed fields. Those fields are what you pick from when you bind a list or a text widget to the response.",
        },
      ],
    },
    {
      id: "mock",
      heading: "Design with mock responses",
      blocks: [
        {
          p: "Add/Edit Mock Response stores an example response: a status code, a body, and optional headers. During preview, FlutterPilot uses only this mock data and doesn't call the actual API.",
        },
        {
          p: "That means you can design every state of a screen, including errors, before the backend is ready, and previews never use up your API's rate limits.",
        },
      ],
    },
    {
      id: "show-data",
      heading: "Show the response on a screen",
      blocks: [
        { p: "The DataLoaderWidget calls an endpoint and gives you three slots to design:" },
        {
          list: [
            "onLoad, shown when the data arrives. Widgets inside it can read the response through the data variable.",
            "onLoading, shown while the request is in flight, usually with a progress indicator.",
            "onError, shown if the request fails, with the failure available as error.",
          ],
        },
        {
          p: "To show a list, put a ListView.builder inside onLoad, choose the response's list as the items to repeat, and bind the widgets in the item layout to each record's fields.",
        },
      ],
    },
    {
      id: "actions",
      heading: "Call an endpoint from an action",
      blocks: [
        {
          p: "To send data, such as submitting a form, saving a record, or deleting an item, add the Call Endpoint action to a button's action flow. It calls the endpoint and keeps the complete response for later actions in the same flow, so you can show a snackbar, update state, or open another screen depending on the result.",
        },
        { p: "In custom Dart code, endpoints are available on App.apis, with the endpoint's arguments passed as named arguments:" },
        { code: "App.apis.getUser.fetch(id: appState.userId)" },
      ],
    },
    {
      id: "export",
      heading: "When you export or publish",
      blocks: [
        {
          p: "Endpoints are part of the project. The exported Flutter source includes them as Dart code (an apis.dart file and an HTTP client), and Android and web builds use them too. Before you share an app:",
        },
        {
          list: [
            "Keep secrets out of the app. Anything inside a client app, including headers and global variables, can be read by its users. Put secret keys in a backend you control and call that instead.",
            "For a web app, the API must accept cross-origin (CORS) requests from your app's address, because the visitor's browser makes the calls.",
            "Android builds from FlutterPilot include the internet permission automatically.",
          ],
        },
      ],
    },
  ],
  related: [
    ["/flutter-app-builder/", "Flutter app builder guide", "The six-step path from app idea to an exported Flutter project."],
    ["/docs/publish-web-app/", "Publish a web app", "Put your app online at a shareable flutterpilot.com address."],
    ["/docs/#api-endpoints", "API endpoints overview", "Where endpoints fit among actions, state, and data."],
  ],
};

const publishWebApp = {
  path: "/docs/publish-web-app/",
  // Re-check: lib/ui/export/export_build_widget.dart, lib/models/export/export_target.dart,
  // flutterpilot-cloudflare wrangler.hosting.toml, flutterpilot_builder web_export.yml.
  eyebrow: "Docs · Ship",
  intro:
    "FlutterPilot can build your project as a Flutter web app and host it for you at a stable flutterpilot.com address you can share. You can publish updates to the same address, and take the site offline again without deleting your project.",
  facts: [
    ["Open it", "Export & Publish → Export & Deploy → Web"],
    ["Cost", "5 credits per deployment"],
    ["Build time", "Usually 3–4 minutes"],
    ["Address", "your-app-name-app.flutterpilot.com"],
  ],
  sections: [
    {
      id: "before",
      heading: "Before you start",
      blocks: [
        {
          list: [
            "The project needs at least one screen and a main screen, which is the screen the app opens on. The Studio asks you to fix either before it builds.",
            "You need 5 available credits.",
            "Only the project's owner or an admin can publish it.",
          ],
        },
      ],
    },
    {
      id: "steps",
      heading: "Publish the web app",
      blocks: [
        {
          steps: [
            ["Open Export & Publish", "Select the rocket icon in the Studio toolbar."],
            ["Choose Export & Deploy", "Then pick the Web target."],
            ["Check the details", "Confirm the app name, the app version (such as 1.0.0), and the build number. The site address is shown under the app name: a stable address derived from your app name, confirmed after the first deploy."],
            ["Build & Deploy Web App", "The build runs in the cloud and usually takes 3–4 minutes. The panel shows its progress."],
            ["Open or share the link", "When the deployment finishes, the live address appears at the top of the dialog. Copy it or open it from there."],
          ],
        },
        {
          note: "Before a build starts, the Studio checks the project. If something must be fixed first, such as a collection binding that no longer matches its data, it lists what to fix. No deployment starts and no credits are used.",
        },
      ],
    },
    {
      id: "update",
      heading: "Update a live site",
      blocks: [
        {
          p: "Deploy again whenever you change the project. The new build replaces the old one at the same address, and the build history lists each deployment version. Raise the app version or build number so you can tell deployments apart.",
        },
        {
          p: "A project can run one deployment at a time, and an account can run two builds at once across all projects.",
        },
      ],
    },
    {
      id: "unpublish",
      heading: "Take a site offline",
      blocks: [
        {
          p: "Choose Unpublish in Export & Deploy to take the public site offline. Your FlutterPilot project and its build history are kept, and you can publish the site again at any time. You can't unpublish while a deployment is still running.",
        },
      ],
    },
    {
      id: "costs",
      heading: "Costs",
      blocks: [
        {
          list: [
            "Each deployment costs 5 credits.",
            "Cancelling a running deployment costs 1 credit.",
            "If the Studio stops a build before it starts because something needs fixing, no credits are used.",
          ],
        },
      ],
    },
    {
      id: "good-to-know",
      heading: "Good to know",
      blocks: [
        {
          list: [
            "Local collections keep their data on each visitor's own device, so visitors don't see each other's data. For shared data, use Firebase, Supabase, Google Sheets, or your own API.",
            "Your app calls APIs from the visitor's browser, so those APIs must accept cross-origin (CORS) requests from your site's address.",
            "Flutter web apps are made for app-like experiences. For text-heavy pages that need to rank in search engines, a regular website works better.",
          ],
        },
      ],
    },
  ],
  related: [
    ["/docs/android-apk/", "Build an Android APK", "Make an installable Android app from the same project."],
    ["/docs/rest-api/", "Connect a REST API", "Load and send data with Endpoint Connectors."],
    ["/#pricing-and-delivery", "What it costs", "Credits, delivery options, and what isn't built in yet."],
  ],
};

const androidApk = {
  path: "/docs/android-apk/",
  // Re-check: lib/models/export/export_target.dart, lib/ui/export/export_build_widget.dart,
  // flutterpilot_builder build_apk.yaml.
  eyebrow: "Docs · Ship",
  intro:
    "FlutterPilot compiles your project into an installable Android APK on cloud build servers, so you don't need Android Studio or a local Flutter setup. Use it to test your app on a real phone and to share it with testers.",
  facts: [
    ["Open it", "Export & Publish → Export & Deploy → Android"],
    ["Cost", "3 credits per build"],
    ["Build time", "Usually 5–7 minutes"],
    ["Output", "Release-mode APK for testing and sharing"],
  ],
  sections: [
    {
      id: "before",
      heading: "Before you start",
      blocks: [
        {
          list: [
            "The project needs at least one screen and a main screen. The Studio asks you to fix either before it builds.",
            "You need 3 available credits.",
            "The package name, shown under the app name, comes from your project settings.",
          ],
        },
      ],
    },
    {
      id: "steps",
      heading: "Build the APK",
      blocks: [
        {
          steps: [
            ["Open Export & Publish", "Select the rocket icon in the Studio toolbar."],
            ["Choose Export & Deploy", "Then pick the Android target."],
            ["Check the details", "Confirm the app name, the app version (such as 1.0.0), and the version code."],
            ["Generate Android APK", "The build runs on secure cloud infrastructure and usually takes 5–7 minutes. You can close the dialog and come back later."],
            ["Download it", "When the build is done, download the APK from the build list. On an Android device, the Studio opens it for installation."],
          ],
        },
      ],
    },
    {
      id: "install",
      heading: "Install and share it",
      blocks: [
        {
          list: [
            "Open the APK on an Android phone. If Android asks, allow installs from the app you opened it with, such as your browser or file manager.",
            "To share the app, send the APK file to testers. Each person installs it the same way.",
            "Use a higher version code for every build you share, so testers can tell builds apart.",
            "Builds aren't kept for download forever. If an older build is no longer available, export again.",
          ],
        },
        { p: "The build adds Android's internet permission automatically, so API calls work in the installed app." },
      ],
    },
    {
      id: "costs",
      heading: "Costs",
      blocks: [
        {
          list: [
            "Each build costs 3 credits.",
            "Cancelling a running build costs 1.5 credits.",
            "If the Studio stops a build before it starts because something needs fixing, no credits are used.",
          ],
        },
      ],
    },
    {
      id: "google-play",
      heading: "Getting to Google Play",
      blocks: [
        {
          p: "Use an APK for direct testing and sharing. For a Google Play release, prepare a signed Android App Bundle (.aab) instead.",
        },
        {
          steps: [
            ["Open Play Publishing", "In Studio, go to Export & Publish → Export & Deploy → Android. If the Google Play publishing option is available for your project, open it."],
            ["Prepare and download the signed bundle", "Follow the signing and build steps in Studio. Review the build price shown there before starting."],
            ["Upload it yourself", "Open your app in Google Play Console and upload the signed .aab to the release track you want to use. FlutterPilot prepares the bundle, but does not upload it for you."],
          ],
        },
        {
          p: "If the Play publishing option isn't available, export your Flutter source, then use your local Flutter toolchain and upload key to build a signed bundle (flutter build appbundle). Upload that bundle in Play Console.",
        },
        {
          note: "For iOS, the Studio's Publish to TestFlight (iOS) guide walks through building the exported project with Xcode on a Mac.",
        },
      ],
    },
  ],
  related: [
    ["/docs/publish-web-app/", "Publish a web app", "Share a live web version of the same project."],
    ["/docs/rest-api/", "Connect a REST API", "Load and send data with Endpoint Connectors."],
    ["/#pricing-and-delivery", "What it costs", "Credits, delivery options, and what isn't built in yet."],
  ],
};

const googleSheets = {
  path: "/docs/google-sheets/",
  // Re-check: lib/ai/doc_sections.dart (_sheetIntegration), lib/ui/home/top_menu_bar.dart,
  // sheet* and sheetsExport* strings in lib/l10n/app_localizations_en.dart, web/index.html (Picker, drive.file).
  eyebrow: "Docs · Connect data (Beta)",
  intro:
    "The Google Sheets integration (Beta) turns a spreadsheet into a data source for your FlutterPilot project. Rows become records your Flutter UI can list, show, add, edit, and delete, and the preview reads real rows from the sheet while you design.",
  facts: [
    ["Open it", "Integration menu → Sheet Integrations"],
    ["Access", "Only the spreadsheets you pick"],
    ["Templates", "List, detail card, and form"],
    ["Status", "Beta"],
  ],
  sections: [
    {
      id: "before",
      heading: "Before you start",
      blocks: [
        {
          list: [
            "Put column names in the first row of the sheet. FlutterPilot reads them as field names, and data that has no header row won't appear.",
            "Use a Google account that can open the spreadsheet.",
          ],
        },
      ],
    },
    {
      id: "connect",
      heading: "Connect a sheet",
      blocks: [
        {
          steps: [
            ["Open Sheet Integrations", "Choose Sheet Integrations from the Integration menu."],
            ["Connect your Google account", "Select Connect Google and finish signing in. FlutterPilot uses Google's file picker, so it can only open the spreadsheets you choose."],
            ["Connect New Sheet", "Pick the spreadsheet and the tab, then review the schema FlutterPilot generates from your columns: each column's name and type."],
            ["Enable it for the project", "Connected sheets are saved to your account, so other projects can reuse them. Turn a sheet on in each project that should use it."],
          ],
        },
      ],
    },
    {
      id: "templates",
      heading: "Insert ready-made screens",
      blocks: [
        {
          p: "Choose Template offers list, detail-card, and form layouts that are already bound to the sheet's columns. Review how the columns map to the template, insert it on the canvas, and then style it like any other screen.",
        },
        {
          p: "While you design, the preview loads real rows from the sheet, so you see your actual data instead of placeholders.",
        },
      ],
    },
    {
      id: "bind",
      heading: "Bind your own widgets",
      blocks: [
        { p: "Templates are optional. You can wire any widget to the sheet with three binding properties:" },
        {
          list: [
            "bindWith on a ListView.builder, Column, or Form names the collection, such as students. A list repeats its item for each row; a form edits one row.",
            "bind on a Text, TextField, or Switch names a field, such as students.name, to show the value or edit it in a form.",
            "action on a button runs a data operation, such as students.save. The available operations are add, edit, save, delete, search, and refresh.",
          ],
        },
        { code: "bindWith: students    bind: students.name    action: students.save" },
      ],
    },
    {
      id: "export",
      heading: "Choose how the exported app reaches the sheet",
      blocks: [
        { p: "When you export a project that uses Google Sheets, you choose how the app talks to the sheet:" },
        {
          list: [
            "FlutterPilot Cloud: recommended. It works straight away with no extra setup.",
            "Standalone (Direct API): the app talks to Google directly, which requires your own Google Cloud project.",
            "No Sheets: leaves the Google Sheets code out of the export.",
          ],
        },
      ],
    },
    {
      id: "manage",
      heading: "Disable, remove, or disconnect",
      blocks: [
        {
          list: [
            "Disable for this project hides the sheet in one project and keeps it connected elsewhere. You can enable it again at any time.",
            "Delete permanently removes the saved sheet connection.",
            "Disconnect Account revokes FlutterPilot's access to your Google Sheets until you reconnect. Your saved sheet integrations and project bindings are kept.",
          ],
        },
        {
          note: "Google Sheets support is in Beta. Sheets suit small datasets and simple apps; for larger or private multi-user data, consider Firebase or Supabase. The privacy policy explains how FlutterPilot handles Google user data.",
        },
      ],
    },
  ],
  related: [
    ["/docs/#sheet-integration", "Sheet integration overview", "Where Google Sheets fits among FlutterPilot's data sources."],
    ["/docs/rest-api/", "Connect a REST API", "Load and send data from your own API with Endpoint Connectors."],
    ["/privacy-policy/", "Privacy policy", "How FlutterPilot handles authorized Google user data."],
  ],
};

const mcp = {
  path: "/docs/mcp/",
  // Re-check: flutterpilot-pro docs/claude-mcp.md, lib/ui/settings/claude_mcp_settings_card.dart,
  // lib/mcp/flutterpilot_mcp_relay.dart (server URL, Claude Code command, Codex config);
  // flutterpilot-cloudflare mcp/billing.js (MCP_PRICING), wrangler.mcp.toml (MCP_HOSTED_RUNNER).
  eyebrow: "Docs · AI assistants",
  intro:
    "FlutterPilot's MCP connection lets AI assistants such as Claude, ChatGPT, Claude Code, and Codex read and edit the project you have open in FlutterPilot. MCP (Model Context Protocol) is the open standard these assistants use to connect to tools. Turn on Remote access in Settings, connect your assistant once, and then ask it to build screens, wire up actions and data, or test the app in the Preview. Its changes appear in the editor as it makes them and are saved like your own.",
  facts: [
    ["Open it", "Settings → MCP connections → Remote access"],
    ["Works with", "Claude, ChatGPT, Claude Code, Codex"],
    ["Runs on", "Desktop, web, Android, and iOS apps"],
    ["Cost", "From 0.01 credits per call"],
  ],
  sections: [
    {
      id: "what-it-can-do",
      heading: "What an assistant can do",
      blocks: [
        { p: "Once connected, the assistant works on the project open in FlutterPilot with the same editing tools the Studio uses. It can:" },
        {
          list: [
            "Read the project: its screens, custom components, app and page states, collections, endpoints, and settings.",
            "Edit a screen's widget tree: change properties, and add, move, replace, or delete widgets.",
            "Set up actions, bindings, data loaders, and form fields that save to a collection.",
            "Add screens, custom components, states, page parameters, collections, and REST endpoints.",
            "Change the project and its App Settings: entry screen, sign-in, theme, languages, platforms, version, and icon.",
            "Check its own work: read the issues the editor reports and the console, and take screenshots of a screen.",
            "Run the app in the Preview and use it as a person would: tap, type, scroll, and go back.",
            "On the desktop app, export the project and check the generated Flutter code with flutter analyze or a full web build.",
          ],
        },
        {
          note: "Connecting Firebase or Supabase, and managing collaborators and sharing, stay with you in the Studio. The assistant can see whether a backend is connected, but never its keys.",
        },
      ],
    },
    {
      id: "turn-on",
      heading: "Turn on remote access",
      blocks: [
        {
          p: "Remote access connects FlutterPilot to the FlutterPilot MCP relay, which forwards your assistant's requests to the app. Any signed-in account can turn it on; it's off until you do.",
        },
        {
          steps: [
            ["Sign in", "Use your FlutterPilot account. Guest sessions don't show MCP connections."],
            ["Open Settings", "On desktop, or in a wide browser window, select the gear icon in the top bar. On a phone or in a narrow window, open the editor's menu and choose Settings. Settings is also on the projects page."],
            ["Turn on Remote access", "Under MCP connections, switch on Remote access. The status changes from Connecting to Connected once the app reaches the relay."],
            ["Copy what your assistant needs", "Settings shows the server URL and your connection key, plus ready-to-copy setup for each assistant under Connect a client."],
            ["Open your project", "The assistant always works on the project open in the app. Open a different project in FlutterPilot to switch, or ask the assistant to open one."],
          ],
        },
        {
          p: "The switch is remembered on that device, so the next time you open FlutterPilot it reconnects by itself.",
        },
      ],
    },
    {
      id: "connect",
      heading: "Connect your assistant",
      blocks: [
        { p: "The server URL is the same for everyone:" },
        { code: "https://flutterpilot-mcp.flutterpilot.workers.dev/mcp" },
        {
          p: "Claude or ChatGPT: add a custom connector and paste the server URL. When the FlutterPilot sign-in page opens, paste your connection key. The connector then keeps its own sign-in, so you don't paste the key again until you replace it.",
        },
        {
          p: "Claude Code: copy the command from Connect a client → Claude Code and run it once in a terminal, on any computer. It looks like this, with your key in place of the placeholder:",
        },
        {
          code: 'claude mcp add --transport http flutterpilot-remote https://flutterpilot-mcp.flutterpilot.workers.dev/mcp --header "Authorization: Bearer <connection key>"',
        },
        {
          p: "Codex or ChatGPT desktop: copy the configuration from Connect a client → Codex, add it to ~/.codex/config.toml, and restart the app:",
        },
        {
          code: '[mcp_servers.flutterpilot_remote]\nurl = "https://flutterpilot-mcp.flutterpilot.workers.dev/mcp"\nhttp_headers = { Authorization = "Bearer <connection key>" }',
        },
        {
          note: "The assistant can check whether FlutterPilot is connected at any time with the get_connection_status tool, which is free.",
        },
      ],
    },
    {
      id: "working",
      heading: "Work with an assistant",
      blocks: [
        {
          p: "Ask for what you want in plain words. The assistant reads the project, makes the change, checks the editor's issues and console, and can open the Preview to try the result before it reports back. For example:",
        },
        {
          list: [
            "\"Add a login screen with email and password fields, and open Home after sign-in.\"",
            "\"Show the products collection in a grid on the Shop screen, newest first.\"",
            "\"Create an endpoint for GET /users/{id} and show the user's name on the Profile screen.\"",
            "\"Tap through checkout in the Preview and fix anything that fails.\"",
          ],
        },
        {
          p: "Select a widget in the editor and the assistant can read your selection, so you can say \"make this bigger\" or \"why doesn't this button do anything?\".",
        },
        {
          p: "With Show changes as they happen turned on (the default, in MCP connections), the editor opens each screen the assistant changes and selects the changed widget, and a toast names each change. On desktop and wide layouts, an MCP chip in the top bar shows the tool running and counts the session's changes.",
        },
      ],
    },
    {
      id: "review-undo",
      heading: "Review and undo changes",
      blocks: [
        {
          list: [
            "MCP activity lists every change with its details and a Show button that opens the changed screen. Open it from the MCP chip, or with View activity in Settings.",
            "Before the first change of each session, FlutterPilot saves a Before MCP changes checkpoint to Local history. To roll the whole session back, choose Local history in MCP activity and restore that checkpoint.",
            "Each set of tree edits the assistant applies is one undo step, and it can undo or redo its last tree change. Deleting a screen, state, parameter, or endpoint can't be undone this way; restore the checkpoint instead.",
            "The change log is kept on the device (in the desktop and mobile apps) so an assistant can read earlier sessions. The web app keeps it for the open tab only.",
          ],
        },
      ],
    },
    {
      id: "platforms",
      heading: "Desktop, web, and mobile",
      blocks: [
        { p: "Remote access works the same way in every FlutterPilot app. What to keep in mind on each:" },
        {
          list: [
            "macOS, Windows, and Linux: every tool is available, including export checks, which use the Flutter SDK set in Settings → Flutter SDK Path.",
            "Web app: keep the tab open while the assistant works. Closing or reloading it disconnects until the page is open again. Export checks need the desktop app.",
            "Android and iOS: keep FlutterPilot in the foreground. The system pauses the connection in the background, and the app reconnects as soon as it's back in front. Export checks need the desktop app.",
          ],
        },
        {
          p: "Remote access runs on one device at a time. Turning it on on a second device, such as your phone while the desktop app is connected, takes over the link. Each device has its own key, so connect your assistants again with the new device's key, and leave the switch off on devices that shouldn't serve it.",
        },
      ],
    },
    {
      id: "offline",
      heading: "When FlutterPilot isn't open",
      blocks: [
        {
          p: "If the app is closed, the assistant can still list your projects and open one, or create a new blank project, in FlutterPilot's hosted editor: a copy of the editor that runs on FlutterPilot's servers. Its changes are saved to the project as usual, and you see them the next time you open it. Export checks still need the desktop app.",
        },
      ],
    },
    {
      id: "credits",
      heading: "Credits",
      blocks: [
        { p: "Each tool call costs a small number of credits, charged only when it succeeds:" },
        {
          list: [
            "With FlutterPilot open: 0.01 to read, 0.02 for a change or a Preview action, and 0.05 for an export check.",
            "In the hosted editor: 0.02 to read and 0.05 for other calls. Opening or creating a project there costs 0.25.",
            "Listing your projects costs 0.01, and checking the connection is free.",
          ],
        },
        {
          p: "A long session of a few hundred calls usually costs a few credits. If your account doesn't have enough, the call doesn't run and the assistant gets a link to buy more. When FlutterPilot is connected, the purchase window also opens in the app.",
        },
      ],
    },
    {
      id: "security",
      heading: "Keep your key private",
      blocks: [
        {
          p: "Anyone with your connection key, or with a connector signed in with it, can change the project open in FlutterPilot, open your other projects, and create projects in your account. Treat it like a password.",
        },
        {
          list: [
            "New key, under Remote access, replaces the key. Every assistant connected with the old one stops working, so connect each again with the new key.",
            "Turning off Remote access disconnects the app, and assistants see it as offline.",
            "When you sign out, or another account signs in, FlutterPilot refuses the connection's calls at once.",
            "An assistant can't change a project you only have view access to.",
            "The relay stores only a hash of your key, never the key itself.",
          ],
        },
      ],
    },
  ],
  related: [
    ["/docs/#ai-generation", "AI generation", "The Studio's built-in AI: project creation, screen generation, and the AI Agent (Beta)."],
    ["/docs/rest-api/", "Connect a REST API", "The endpoints an assistant creates, and how screens load their data."],
    ["/docs/publish-web-app/", "Publish a web app", "Put what you and your assistant built online at a flutterpilot.com address."],
  ],
};

const docArticles = [restApi, googleSheets, publishWebApp, androidApk, mcp];

export const getDocArticle = (path) => docArticles.find((article) => article.path === path) || null;

export default docArticles;
