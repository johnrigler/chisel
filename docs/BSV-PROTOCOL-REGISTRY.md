# BSV protocol registry

The existing BSV media library now dispatches B://, 1Sat Ordinals and MAP independently. The initial ordinal decoder handles a single typed payload push in an envelope at script start or after standard P2PKH. It does not certify ordinal ownership or all script variants. Truncated previews are explicitly marked; complete retrieval checks output identity, protocol, length, declared MIME and available prefix, not independent transaction inclusion. GLB metadata is parsed from the bounded JSON chunk; download is explicit. No 3D renderer, writing, signing or FileProxy dependency is added. Test with the Zoide transaction e8f394c79169cad3f6cbdf9889c1eca2dfde773bf778f6b3e02cb997b4e1c46e, output 0 and MAP output 3. The regression test uses the exact script prefix and MAP output plus a synthetic complete GLB. See Commons for the research essay.

## Encrypted BSV wrapper

The BSVWRAPPER_MERKLE_E OP_RETURN marker identifies a separate envelope format. Indelible's indelible.claude-code JSON contains protocol, encrypted and wrap_owner. Sample transaction a18479a46e4b4053bc639e2db3dd178ad4e8e26f9a553f85f8bb2a93204d3904 output 0 contains a 17,046-byte JSON push with Base64 component sizes 12, 16 and 12,559 bytes. Algorithm and plaintext remain unverified. Chisel displays metadata and downloads original JSON push bytes, preserving the key wrap. No decryption is attempted.

## Twetch / compound Bitcoin Schema

Pipe-delimited B + MAP + AIP sections are recognized independently. MAP app=twetch identifies an asserted application, not verified operator provenance. The sample 82630acc3c5d284ba07520a6dad3d749be32c67acee2ea308c438614c509837c (block 976662) contains a Markdown post and a separate truncated PNG. The AIP signing address is not verified and its scope is not established. Existing image retrieval and row thumbnail machinery applies. Explore Twetch filters the loaded catalog; it is not an exhaustive index. Legacy marker support and social graph traversal remain future work. See Commons: https://johnrigler.github.io/commons/reading/commentary/2026-11-26-twetch-after-the-platform.html

### Display terminology

The exact Bitcom B identifier `19HxigV4QyBv3tHpQVcUEQyq1pzZVdoAut` is displayed as **Bitcom B** in file interpretations and transaction output labels. The internal protocol key remains `B` so existing cached summaries and file retrieval remain compatible. Application names such as Twetch stay separate from the file protocol. The original address remains in the source script and newly decoded file metadata.

## Structured records and presentation source

The portal gives decoded JSON its own sourced card and compact feed summary. HTML/CSS presentation source is collapsed and inert. Generic categories are descriptive: an image field plus style/CSS/presentation fields does not establish an application identity. Explicit p/protocol/schema/format values are shown as declared identifiers.

`js/chisel.portal.json.js` names the observed `p=BSV_SECTION_1` + array-valued `f` layout **BSV section feed**. The supplied 7f137c54145aa78fa04adb7a256157fb504a275cb0fa74534c1776f157198665 output 0 has section deepdive and 37 media entries. Its publisher and a formal spec are unverified. JSON uses a colored lazy tree, independently collapsible objects/arrays, 100-child pages and long-string disclosures; exact formatted source and JSON download remain available. A clickable format tag applies `format:<declared-identifier>` to the loaded catalog. Unknown JSON uses a JSON tag. Plain prose and existing image previews remain separate.

Commons keeps the provenance, field table, intentional legacy authoring example and limits: https://johnrigler.github.io/commons/reading/formats/ledger-media.html . No format writer or new ledger bytes are introduced. The specific image fade effect still needs an identified transaction before assigning its original application or rendering rules.
