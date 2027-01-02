# EIDOMA — Open creative platform and MCP roadmap

Status: proposed requirements, 2026-12-30. Not an implementation or release.
Owner direction: make EIDOMA a reusable project that other users can connect to through MCP and use to create their own character assets, instead of just browsing the built-in cast.

## Scope and architecture

- EIDOMA is a character identity, consistency and creative workflow system. The existing Explore prototype is a discovery surface, not the generation engine.
- Preserve the 35 design principles, approved character canon, black-purple-gold brand, Dasha C · GRAPHIC mark and formal wardrobe data. User-created characters belong in separate workspaces.
- Provide structured character, outfit, pose, expression, style and output-format specifications. Users may bring authorized references, edit drafts, validate consistency, and export transparent avatars, character sheets and animation-ready asset packs.
- Separate the core schema, asset store, authoring workflow, validation, and model/provider interface. Creation tools should clearly describe capabilities and limitations, apply the selected service's safety requirements, and return actionable status when an operation is unsupported. No safety-policy bypass or hidden fallback.
- Mature-audience asset management: label content by audience and context, default to general-audience display, gate adult-only material appropriately, isolate it from public examples/previews and sharing, and require authorized sources. Exclude minors, nonconsensual intimate imagery, and unauthorized real-person likeness use. Content rating must not be interpreted as permission to generate otherwise prohibited content.

## Existing baseline

At feat/eidoma-explore-site, 53d945701f260bc72b92bfa1047ec0f8e8764142:
- mcp/server.py is an existing stdio MCP server with list_characters, get_principles, list_categories, validate_video_pack and export_video_pack. It does not implement image generation.
- README and SKILL retain the legacy muse-persona name on this branch. Preserve compatibility until coordinated with feat/eidoma-brand.
- Repo LICENSE is CC BY-NC 4.0. Before describing the software as open source, review code licensing separately from art, documentation, character canon and third-party images; do not relicense or publish without owner approval.
- Investigate path containment in pack_dir, source_dir, character and output_dir before exposing any tools to external clients. Unrestricted absolute paths, traversal, symlinks and overwrites need explicit negative tests and user-approved workspace roots.

## Development gates

1. Review MCP contract, capability discovery, names and errors, workspace boundaries, input validation and supported client interoperability; retain compatibility with the existing five tools.
2. Build user-scoped character and asset metadata, authorization/provenance, audience labels, opt-in visibility, import/export schemas and tests.
3. Introduce generic creation requests for character sheets, wardrobe, poses and avatars; validate draft output against user-specified identity and reference requirements. Use non-explicit sample fixtures and respect model/provider policy.
4. Connect Explore to user-local data after prototype and accessibility acceptance; keep public gallery general-audience by default.
5. Document local setup and supported MCP clients, verify with a real client in a clean environment, audit licenses, privacy and security, then obtain explicit approval before publishing.

## Handoff

Read README.md, SKILL.md, PRINCIPLES.md, mcp/README.md and the Explore handoff before implementation. Confirm branch/head and working-tree status first. Record actual capability and QA evidence; do not claim generation or public release exists yet. Preserve prior work; no main merge, deployment, public repository conversion or asset publication without owner approval. Coordinate with Skill Atlas checkpoint/handoff and Closeout at the end of each accepted phase.
