# Urban3 Story Telling Website

This application is meant to be the first iteration on developing a way for
Urban3 to tell stories on the web. This application is built with Tina.io,
React, Astro and DaisyUI.

## Start Here!!!

Whether you are wanting to edit this for a new client or you want to make some
updates as a developer your first move should be to open your terminal in this
root folder and use the below command.

This will require that you have NodeJS and pnpm installed on your computer.

```
pnpm i
pnpm tina
```

Moving forward it would be ideal for us to be able to have a more simple way to
do this, but trade offs were made to make this simple to deploy and update.

## Editing

Once you have your project running go to `localhost:1235/admin/index.html` and
this should take you to the Tina configuration page.If you open another window
to `localhost:1235` you should be able to see the updates that you are makingH
live.

## Deployment

This application is meant to build out into a static site and will allow for
users to deploy a simple html site with javascript. Simply run the below command
in the terminal.

```
pnpm build
```

If everything is configured properly this should produce an updated folder
called `/dist` in this root directory that has your website ready to be
deployed.

## Updating add adding collections and pages

In order for you to add Tina collections you need to do 2 things.

1. Update the `/tina/config` with a new collection defined in
   `/tina/collection/` and add it to the collections array.
2. Define the data type that you are building in `/src/content/config`

## Adding images and files

If you want to store any static files like images or pdf's you can store them in
`/public` directory. Once you have stored them their they will be accessible to
the Tina editor.

## Markdown/MDX

We use markdown to render text that is being served by Tina and this data
contains components that are rendered with react. It is important to us the
`<Content />` component from Astro as this allows us to pass in client only
components. This was done using markdown renderer but hit a wall when trying to
use maps which can only be loaded on client.

Markdown Renderer example

```
     <MarkdownRenderer
        className="prose-xl space-y-6 grid"
        components={RichTextComponents}
        markdown={entry.body}
      />
```

In order to make sure everything is working correctly we are passing in react
components into astro files and then loading those components to Content. This
may work for client side components, but it will not work when you need to use
`client:load="react"`.

## GIS Files

## Sections

Open TinaCMS in Your Browser

Visit: http://localhost:1235

You’ll see the visual editing interface load. You might be prompted to log in —
use the credentials your team provided. 3. Navigate to the Page or Section You
Want to Edit

Use the left-hand menu or navigate directly on the preview to select the content
you want to edit. 4. Make Your Changes

    Text fields can be updated directly

    Images can be uploaded or selected from a media library

    Tags, dates, and other fields will be available as needed

Click around and edit the fields you want to update. 5. Save & Publish

After making edits:

    Click “Save” to apply changes

    Then click “Publish” to make them live (if you're working with Git-backed content)

If you don’t see a "Publish" button, your site may save changes immediately.

### Chapters

Your website’s Chapters are stored in the src/content/chapters folder and edited
visually using TinaCMS at http://localhost:1235.

This guide walks you through editing and updating chapter content safely and
easily. 🚪 Step 1: Open the Editor

    Make sure your local site is running:

    npm run dev

    Visit http://localhost:1235 in your browser.

    Log in if prompted.

📂 Step 2: Locate the "Chapters" Collection

    In the TinaCMS sidebar, look for Chapters.

    Click it to view a list of existing chapter pages.

    Select an existing chapter to edit, or click "Create new" to add one.

✍️ Step 3: Edit Chapter Fields

You’ll see a form with the following fields: Field Description Title The main
heading for your chapter Published Date The date this chapter was or will be
published Large Image Main full-width image for the chapter Preview Image
Smaller image shown in previews Image Inline image shown within the content
Category Select a category for filtering and organization Tags Add keywords to
help organize and search chapters Body Main content area, supports rich layouts
(see below) 🧱 Body Layout Options

In the Body field, you can add and arrange pre-defined content blocks:

    Text and Image – Split layout with text and image side-by-side

    Quote – Pull quote or testimonial

    Callout – Highlight important information

    Map Section – Embed a map with related content

    Button – Add a call-to-action button

Use the "+" button in the editor to insert these blocks. 💾 Step 4: Save and
Publish

After editing:

    Click “Save” in the top right.

    If using Git-based editing, click “Publish” to commit changes.

    Refresh your site to view updates.

🛠 Troubleshooting

    Missing images? Make sure the file path is correct or re-upload the image.

    Broken layout? Check your use of templates in the body field.

    Not saving? Make sure your local server is running and Tina is connected.

### Timeline

The Timeline section allows you to showcase a series of events or milestones —
each with a title, image, and description.

You can manage these items visually through TinaCMS at http://localhost:1235. ✏️
What You Can Edit

Each timeline item contains: Field Description Title The main headline for the
timeline item Label A short tag or subheading (e.g., a year or milestone
category) Image An image that visually represents the item (e.g., event photo,
icon) Image Alt A short description of the image for accessibility Description A
few sentences describing what happened or why this is important ➕ Adding a
Timeline Item

    In TinaCMS, locate the Timeline collection or page.

    Scroll to the list of timeline entries.

    Click "Add Item" to create a new event.

    Fill in the form fields with your content.

    Reorder items by dragging if supported in your setup.

💾 Save & Publish

    Click Save to keep your changes.

    Click Publish to apply them to the live site.

✅ Tips

    Use clear, concise titles and descriptions for readability.

    Make sure each image has a relevant alt text for accessibility.

    Keep a consistent format across all entries to maintain visual harmony.

### 🏠 How to Edit the Home Page in TinaCMS

Your Home Page is editable via the TinaCMS editor at http://localhost:1235.
Here's how you can update the content, images, and featured sections with no
coding required. 🧭 Step-by-Step Guide

1. Start the Local Server

Make sure your site is running locally by navigating to your project directory
and running:

npm run dev

Then visit http://localhost:1235 in your browser. 2. Open the Home Page in Tina

    In the sidebar, look for a collection or page labeled "Home Page".

    Click to open it — this will bring up a form for editing content fields.

3. Edit Home Page Fields Field Description Title Main heading text of the
   homepage About Snippet A short sentence or teaser describing what the site is
   about About Paragraph A longer description of the site, organization, or
   purpose Image A visual shown near the top of the homepage Nav Icon Small
   image/icon used in the site navigation (e.g., logo)
4. Update Lead-In Sections

Lead-in is a repeating list of content blocks shown as intro sections or
highlights.

Each lead-in item includes: Field Description Paragraph Text shown in the
section (can be used as a caption or description) Image Image that accompanies
the paragraph

➕ You can click “Add Item” to create more lead-in sections.

## 🧱 Rich Text Layout Blocks (Body Field)

When editing a Chapter, the Body field lets you build dynamic content using rich
blocks. Here’s how each one works: 💬 Quote

Use this for: Highlighting a quote with optional attribution.

Fields: Field Description Content The main quote content (textarea) Quote
Optional name of the speaker or source

    📝 Example:
    "We need to rethink how we plan service."
    — Jane Doe, Planner

📣 Callout

Use this for: Drawing attention to an important message or action, optionally
with a button and image.

Fields: Field Description Content Main text to display (large font) Credit
Optional small caption or attribution Button Text CTA button label (e.g., “Learn
More”) Button Link URL the button should go to Image Optional image displayed
alongside the text

    🧠 Pro tip: Use this to highlight policy changes, news, or reports.

🗺️ Map Sections

Use this for: Showing spatial changes or data updates on a map.

Fields: Field Description Map Start Initial map position (from mapFields) Layers
Upload layers from /public and name them Map Sections A list of steps/updates
with:

    Title

    Description

    Map update

    Layer filter changes |

    This is great for step-by-step walkthroughs of planning updates, changes to routes, or before/after visuals.

🖼️ Image and Citation

Use this for: Placing text with an image.

Fields: Field Description Content Main body of text (textarea) Image Upload or
select an image to show next to the text

    📝 Ideal for articles or context paired with diagrams, maps, or visual notes.

🔘 Button

Use this for: Creating a standalone call-to-action button.

Fields: Field Description Text The button label (e.g., “Submit Feedback”)

    Use sparingly — ideal for directing users to a survey, contact form, or downloadable report.

## Arcgis building

- Notes on arcgis core building issues
  https://developers.arcgis.com/javascript/latest/get-started-npm/

### Local assets[](https://developers.arcgis.com/javascript/latest/get-started-npm//#local-assets)

There are scenarios where the assets need to be managed locally, such as when
working in an environment with no access to the public internet. In these cases,
you need to copy the assets into your project from the following directories:

- @arcgis/core: `/node_modules/@arcgis/core/assets`
- @arcgis/map-components:
  `/node_modules/@arcgis/map-components/dist/arcgis-map-components/assets/`
- @esri/calcite-components:
  `/node_modules/@esri/calcite-components/dist/calcite/assets/`

### Warning

Working with a local copy of the assets will increase the on-disk size of your
build.

A simple way to accomplish this is to configure an npm script that runs during
your build process. Here is a Vite example that copies the assets to the correct
project folder using [`cpx2`](https://www.npmjs.com/package/cpx2). Follow the
`cpx2` documentation for installing the package. Then add the copy commands to
your package.json scripts for components, the Core API and Calcite. Check your
framework or bundler documentation for best practices on using npm scripts or
plugins for copying files.

```json
// package.json
{
  "scripts": {
    "dev": "npm run copy:all && vite",
    "build": "npm run copy:all && vite build",
    "copy:all": "npm run copy:components && npm run copy:core",
    "copy:components": "cpx ./node_modules/@arcgis/map-components/dist/arcgis-map-components/assets/**/*.* /path-to-your-assets/",
    "copy:core": "cpx ./node_modules/@arcgis/core/assets/**/*.* /path-to-your-assets/",
    "copy:calcite": "cpx ./node_modules/@esri/calcite-components/dist/calcite/assets/**/*.* /path-to-your-assets/",
    "postinstall": "npm run copy:all"
  }
}
```

After copying, the next step is to configure the asset paths in your code to
ensure the SDK can correctly locate and load these resources. This step is
crucial in a local build environment, because the default asset paths may not
align with your project's structure.

```javascript
// index.js
// Configure the asset path to your desired directory for components and core
import esriConfig from '@arcgis/core/config.js';
import { setAssetPath as setMapAssetPath } from '@arcgis/map-components';

// @arcgis/core assets
esriConfig.assetsPath = '/path-to-your-assets/';

// map-components assets
setMapAssetPath('/path-to-your-assets/');
```

For more information on working with Calcite components and local assets, refer
to
[Calcite's Get started](https://developers.arcgis.com/calcite-design-system/get-started/)
and the
[Use the SDK in a disconnected environment](https://developers.arcgis.com/javascript/latest/disconnected-environment/)
guide topic.

## Large Files/Map Layers

Github has a limit of 100mb for files that can be transfered via CLI so this
limits the ability to upload map layers and large files through code and github.

The current workaround for this is to work with the files locally and then when
deploying onsite you need to upload them manually.

### S3 Files

To work around files that are too large for us to host on github, the workaround
is to host files that cannot be feature services on AWS S3. This is for files
like CSV's that ArcGIS online struggles with to host and visualize because of
its lack of GPU support.

## Layers

We are storing all of our layers in the tina configs, but you can see the raw
data for debugging if you got to `localhost:1235/layers`.

Example Layer:

```json
{
  "id": "bike-lane-uprising.mdx",
  "data": {
    "name": "Bike Lane Uprising",
    "layerID": "bike",
    "url": "http://data.walterkjenkins.com.s3-website-us-east-1.amazonaws.com/files/stl_bike_lane_uprising.geojson",
    "renderer": "/map-layers/bike-lane-uprising/renderer.json",
    "type": "geojson"
  },
  "filePath": "src/content/layers/bike-lane-uprising.mdx",
  "digest": "25243cab9ac47ce3",
  "deferredRender": true,
  "collection": "layers",
  "slug": "bike-lane-uprising"
}
```

### Note:

There is a chance that you might need to restart the tina server in the terminal
in order to have the layser show up.

## Map Sections

When you are configuring maps you will need to configure the layers

## Renderers

[ArcGIS documentation](https://developers.arcgis.com/javascript/latest/api-reference/esri-renderers-Renderer.html)

With feature layers
