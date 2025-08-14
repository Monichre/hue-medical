> /sc:spawn is running… Read this documentation, I need you and a tearm of
agents to work in parallel setting this project up accordingly
<https://thebcms.com/docs/integrations> . The content modelling can be scaffolded
 by reviewing the components on @src/app/page.tsx and in @src/components/home/
. We dont need anything more complicated or any additional pages right now.
Review this as well: # Getting Started with Next.js and BCMS

This guide will show you how to integrate BCMS with a Next.js project. Let's
begin!

The fastest way to go from 0 to a simple Next.js blog + BCMS is to locally run

```BASH
npx @thebcms/cli create next starter simple-blog
```

and follow the prompts.

The command will:

- Create a new BCMS project
- Populate it with some simple content
- Create a scaffold Next.js project locally
- Create an .env file and update codebase with necessary BCMS config

Afterward, just run

```BASH
npm install
npm run dev
```

However, if you want a step-by-step process, here it is:

---

## Open your BCMS project

Go to [https://app.thebcms.com](https://app.thebcms.com). Make sure you have
some entries in your BCMS project to fetch and display in Next.js. For example,
 create a template called Blog and add a media property called Cover Image.

![Create a Blog template](<https://app.thebcms.com/api/v3/org/620528baca65b6578d>
29868d/instance/670e90c0cedcf9e4d34d1a23/media/670e90c0cedcf9e4d34d2474/bin2/1.
png?apiKey=670e90c0cedcf9e4d34d24e7.a2132a1499ac4abf17c3c3183070d09975292fb5fe5
c0f15d2d8c9288171554b)

---

## Create a Blog Entry

Create a new blog entry with the title My First Blog, add a cover image, and
write some content (e.g., lorem ipsum).

![Create new Blog entry](<https://app.thebcms.com/api/v3/org/620528baca65b6578d2>
9868d/instance/670e90c0cedcf9e4d34d1a23/media/670e90c0cedcf9e4d34d2475/bin2/2.p
ng?apiKey=670e90c0cedcf9e4d34d24e7.a2132a1499ac4abf17c3c3183070d09975292fb5fe5c
0f15d2d8c9288171554b)

---

## Create an API Key

Navigate to Administration > Settings > API Keys. Create a new API key, and
leave the page open for the next steps. Ensure the key has permission to access
 entries from the Blog template.

![Create an API Key](<https://app.thebcms.com/api/v3/org/620528baca65b6578d29868>
d/instance/670e90c0cedcf9e4d34d1a23/media/670e90c0cedcf9e4d34d2476/bin2/3.png?a
piKey=670e90c0cedcf9e4d34d24e7.a2132a1499ac4abf17c3c3183070d09975292fb5fe5c0f15
d2d8c9288171554b)

---

## Create a Next.js Project

Open your terminal and create a new Next.js project using the following
command:

```BASH
npx create-next-app@latest
```

## Install BCMS Packages

Run the following command to install BCMS-related packages:

```BASH
npm i --save @thebcms/cli @thebcms/client @thebcms/components-react
```

Update package.json

Modify the scripts section in package.json as follows:

```
"scripts": {
  "dev": "bcms --pull types --lng ts && next dev",
  "build": "bcms --pull types --lng ts && next build",
  "start": "bcms --pull types --lng ts && next start",
  "lint": "bcms --pull types --lng ts && next lint"
}
```

The bcms --pull types --lng ts command starts the BCMS CLI and pulls types from
 BCMS, saving them in /bcms/types/. These types work for both JavaScript and
TypeScript.

## Update TypeScript Configuration

If you’re using TypeScript, open tsconfig.json and set moduleResolution to
Node:

```
{
   "compilerOptions":{
      "lib":[
         "dom",
         "dom.iterable",
         "esnext"
      ],
      "allowJs":true,
      "skipLibCheck":true,
      "strict":true,
      "noEmit":true,
      "esModuleInterop":true,
      "module":"esnext",
      "moduleResolution":"Node",
      "resolveJsonModule":true,
      "isolatedModules":true,
      "jsx":"preserve",
      "incremental":true,
      "plugins":[
         {
            "name":"next"
         }
      ],
      "paths":{
         "@/*":[
            "./src/*"
         ]
      }
   },
   "include":[
      "next-env.d.ts",
      "**/*.ts",
      "**/*.tsx",
      ".next/types/**/*.ts"
   ],
   "exclude":[
      "node_modules"
   ]
}
```

## Create bcms.config.cjs

In the root of your project, create a file called bcms.config.cjs and add the
following configuration:

```
module.exports = {
    client: {
        orgId: "YOUR_PROJECT_ORG_ID",
        instanceId: "YOUR_PROJECT_INSTANCE_ID",
        apiKey: {
            id: "API_KEY_ID",
            secret: "API_KEY_SECRET",
        },
    },
};
```

All the information for this configuration can be found on the API key page you
 created earlier.

## Initialize BCMS Client

In the /src directory, create a new file called bcms.ts. Inside, initialize the
 BCMS client:

```
import { Client } from "@thebcms/client";
export const bcms = new Client(
  "ORG_ID",
  "INSTANCE_ID",
  {
    id: "API_KEY_ID",
    secret: "API_KEY_SECRET",
  },
  {
    injectSvg: true,
  }
);
```

## Fetch and Display Data

In /src/app/page.tsx, fetch data from the BCMS project and display it on the
page:

```
import { bcms } from "@/bcms";
import { BlogEntry } from "../../bcms/types/ts";
import { BCMSContentManager, BCMSImage } from "@thebcms/components-react";
export default async function Home() {
  const blogs = (await bcms.entry.getAll("blog")) as BlogEntry[];
  return (
    <main>
      <div className="flex flex-col gap-4">
        {blogs.map((blog, blogIdx) => {
          if (!blog.meta.en || !blog.content.en) {
            return "";
          }
          return (
            <div key={blogIdx} className="flex flex-col gap-8">
              <h1 className="mb-10 text-3xl">{blog.meta.en.title}</h1>
              <BCMSImage
                className="w-full h-60 object-cover"
                media={blog.meta.en.cover_image}
                clientConfig={bcms.getConfig()}
              />
              <BCMSContentManager items={blog.content.en} />
            </div>
          );
        })}
      </div>
    </main>
  );
}
```

That's it — happy coding!
  ⎿  Read src/app/page.tsx (40 lines)
  ⎿  Listed directory src/components/home/
  ⎿  Allowed 8 tools for this command

⏺ I'll help you set up BCMS integration for your Hue Medical project. Let me
  first analyze your existing components and then orchestrate the BCMS setup
  with a team of agents working in parallel.

⏺ Update Todos
  ⎿  ☐ Analyze existing component structure to design BCMS content models
     ☐ Install BCMS packages and dependencies
     ☐ Update package.json scripts for BCMS integration
     ☐ Create bcms.config.cjs configuration file
     ☐ Initialize BCMS client in src/bcms.ts
     ☐ Update TypeScript configuration for BCMS compatibility
     ☐ Design content models based on existing components
     ☐ Update existing components to integrate with BCMS

⏺ Read(src/components/home/Hero.tsx)
  ⎿  Read 123 lines (ctrl+r to expand)

⏺ Read(src/components/home/Services.tsx)
  ⎿  Read 107 lines (ctrl+r to expand)

⏺ Read(src/components/home/ExpertQA.tsx)
  ⎿  Read 105 lines (ctrl+r to expand)

⏺ Read(src/components/MythFact.tsx)
  ⎿  Read 84 lines (ctrl+r to expand)

⏺ Update Todos
  ⎿  ☒ Analyze existing component structure to design BCMS content models
     ☐ Install BCMS packages and dependencies
     ☐ Update package.json scripts for BCMS integration
     ☐ Create bcms.config.cjs configuration file
     ☐ Initialize BCMS client in src/bcms.ts
     ☐ Update TypeScript configuration for BCMS compatibility
     ☐ Design content models based on existing components
     ☐ Update existing components to integrate with BCMS

⏺ Now I'll deploy multiple agents to work in parallel on setting up BCMS
  integration:

⏺ backend-architect(Install BCMS packages)
  ⎿  Done (5 tool uses · 35.7k tokens · 1m 4.7s)

⏺ backend-architect(Configure BCMS client)
  ⎿  Write(bcms.config.cjs)
     Wrote 10 lines to bcms.config.cjs
  ⎿  No (tell Claude what to do differently)

⏺ backend-architect(Update TypeScript config)
  ⎿  Done (2 tool uses · 31.8k tokens · 15.8s)

  ui-designer(Design BCMS content models)
  ⎿  Read 128 lines (ctrl+r to expand)
     Write(BCMS-Content-Model-Specification.md)
     +13 more tool uses
