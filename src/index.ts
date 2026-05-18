/**
 * @amlplugins/vercel-ai-cohere
 *
 * Thin namespaced re-export of the native @ai-sdk/cohere SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Vercel AI SDK Cohere provider — Command R/R+/A chat and Cohere embeddings adapters.
 */

import * as _sdk from "@ai-sdk/cohere";
export * from "@ai-sdk/cohere";
export { _sdk as sdk };
export default _sdk;

import * as _secondary from "ai";
export * as secondary from "ai";
export { _secondary };
