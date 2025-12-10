// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  docs: create.doc("docs", {"api.mdx": () => import("../content/docs/api.mdx?collection=docs"), "cloud-sync.mdx": () => import("../content/docs/cloud-sync.mdx?collection=docs"), "index.mdx": () => import("../content/docs/index.mdx?collection=docs"), "local-sdk.mdx": () => import("../content/docs/local-sdk.mdx?collection=docs"), }),
};
export default browserCollections;