// @ts-nocheck
import * as __fd_glob_3 from "../content/docs/local-sdk.mdx?collection=docs"
import * as __fd_glob_2 from "../content/docs/index.mdx?collection=docs"
import * as __fd_glob_1 from "../content/docs/cloud-sync.mdx?collection=docs"
import * as __fd_glob_0 from "../content/docs/api.mdx?collection=docs"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>({"doc":{"passthroughs":["extractedReferences"]}});

export const docs = await create.docs("docs", "content\docs", {}, {"api.mdx": __fd_glob_0, "cloud-sync.mdx": __fd_glob_1, "index.mdx": __fd_glob_2, "local-sdk.mdx": __fd_glob_3, });